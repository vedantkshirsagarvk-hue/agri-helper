
"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/hooks/use-translation";
import { useState, useRef, MouseEvent, useEffect, useMemo } from "react";
import type { MarketData } from "@/types";
import type { Location } from "@/hooks/use-location";
import allLocations from '@/lib/india-locations.json';


const baseMarketData: Omit<MarketData, 'prices' | 'trend'>[] = [
    { crop: "Tomato" },
    { crop: "Onion" },
    { crop: "Soybean" },
    { crop: "Cotton" },
    { crop: "Grapes" },
    { crop: "Sugarcane" },
    { crop: "Oranges" },
    { crop: "Wheat" },
    { crop: "Rice" },
    { crop: "Maize" },
    { crop: "Potato" },
    { crop: "Ragi" },
    { crop: "Silk Cocoon" },
    { crop: "Mango" },
];

// Function to get nearby districts for a given state and district
const getNearbyDistricts = (state: string, district: string): string[] => {    
    const stateData = allLocations.states.find(s => s.name === state);
    if (!stateData) return [district];

    const districtIndex = stateData.districts.indexOf(district);
    if (districtIndex === -1) return [district];

    const nearby = new Set<string>([district]);
    if (districtIndex > 0) nearby.add(stateData.districts[districtIndex - 1]);
    if (districtIndex < stateData.districts.length - 1) nearby.add(stateData.districts[districtIndex + 1]);
    if (districtIndex > 1) nearby.add(stateData.districts[districtIndex - 2]);
    if (districtIndex < stateData.districts.length - 2) nearby.add(stateData.districts[districtIndex + 2]);
    
    return Array.from(nearby).slice(0, 3);
};


// Simple hash function to create a seed from a string
const getSeed = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash);
};


const generateMarketDataForLocation = (location: Location | null): MarketData[] => {
    const district = location?.district || "default";
    const state = location?.state || "";

    const nearbyMandis = state ? getNearbyDistricts(state, district) : [district];
    
    return baseMarketData.map(baseCrop => {
        const cropSeed = getSeed(baseCrop.crop);
        const districtSeed = getSeed(district);
        
        // Base price determined by crop type for consistency
        const basePrice = (cropSeed % 5000) + 1000; 

        // Generate prices for nearby mandis
        const prices = nearbyMandis.map(mandi => {
            const mandiSeed = getSeed(mandi);
            // Price variation based on mandi and district
            const priceFluctuation = ((mandiSeed + districtSeed) % 20) / 100; // -10% to +10%
            const direction = (mandiSeed % 2 === 0) ? 1 : -1;
            const price = Math.round(basePrice * (1 + (priceFluctuation * direction)) / 50) * 50; // Round to nearest 50
            return { mandi, price };
        });

        // Generate price trend data
        const trend = Array.from({ length: 6 }).map((_, i) => {
            const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            const currentMonth = new Date().getMonth();
            const monthIndex = (currentMonth - 5 + i + 12) % 12;
            
            // Trend fluctuation based on month and crop
            const trendFluctuation = Math.sin(i * 0.5 + cropSeed) * 0.15; // Seasonal variation
            const price = Math.round(basePrice * (1 + trendFluctuation) / 50) * 50;

            return {
                month: monthNames[monthIndex],
                price
            };
        });

        return { ...baseCrop, prices, trend };
    });
};


interface MarketPricesCardProps {
  location: Location | null;
}

export default function MarketPricesCard({ location }: MarketPricesCardProps) {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);

  const marketData = useMemo(() => generateMarketDataForLocation(location), [location]);
  const [selectedCrop, setSelectedCrop] = useState<string>(marketData[0].crop);
  
  useEffect(() => {
    if (marketData.length > 0 && !marketData.find(d => d.crop === selectedCrop)) {
      setSelectedCrop(marketData[0].crop);
    }
  }, [marketData, selectedCrop]);

  const data = marketData.find(d => d.crop === selectedCrop);
  
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);

    const rotateY = x * 10;
    const rotateX = -y * 10;

    containerRef.current.style.setProperty('--rotate-x', `${rotateX}deg`);
    containerRef.current.style.setProperty('--rotate-y', `${rotateY}deg`);
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    containerRef.current.style.setProperty('--rotate-x', '0deg');
    containerRef.current.style.setProperty('--rotate-y', '0deg');
  };

  return (
    <div 
      id="market-prices"
      className="perspective-container lg:col-span-2"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={containerRef}
    >
      <Card className="h-full perspective-card">
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="font-headline">{t("marketPrices")}</CardTitle>
              <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                  <SelectTrigger className="w-full sm:w-[180px]">
                      <SelectValue placeholder={t('selectCrop')} />
                  </SelectTrigger>
                  <SelectContent>
                      {marketData.map(d => (
                          <SelectItem key={d.crop} value={d.crop}>{d.crop}</SelectItem>
                      ))}
                  </SelectContent>
              </Select>
          </div>
          <CardDescription>Price in Indian Rupees (₹) per quintal</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.trend}>
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `₹${new Intl.NumberFormat('en-IN').format(Number(value))}`}
                />
                <Bar dataKey="price" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Mandi</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.prices.map((item) => (
                <TableRow key={item.mandi}>
                  <TableCell className="font-medium">{item.mandi}</TableCell>
                  <TableCell className="text-right font-medium">₹{new Intl.NumberFormat('en-IN').format(item.price)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
