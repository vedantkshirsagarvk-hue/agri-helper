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
import { useState, useRef, MouseEvent, useEffect } from "react";
import type { MarketData } from "@/types";
import type { Location } from "@/hooks/use-location";


const allMarketData: { [key: string]: MarketData[] } = {
  "default": [
    {
        crop: "Tomato",
        prices: [
            { mandi: "Mumbai", price: 2500 },
            { mandi: "Pune", price: 2300 },
            { mandi: "Nagpur", price: 2200 },
        ],
        trend: [ { month: "Jan", price: 2100 }, { month: "Feb", price: 2250 }, { month: "Mar", price: 2300 }, { month: "Apr", price: 2400 }, { month: "May", price: 2550 }, { month: "Jun", price: 2500 }, ],
    },
    {
        crop: "Onion",
        prices: [ { mandi: "Lasalgaon", price: 1800 }, { mandi: "Mumbai", price: 2000 }, { mandi: "Delhi", price: 1900 }, ],
        trend: [ { month: "Jan", price: 1500 }, { month: "Feb", price: 1600 }, { month: "Mar", price: 1750 }, { month: "Apr", price: 1850 }, { month: "May", price: 1900 }, { month: "Jun", price: 1800 }, ],
    },
    {
        crop: "Soybean",
        prices: [ { mandi: "Indore", price: 4500 }, { mandi: "Nagpur", price: 4600 }, { mandi: "Ujjain", price: 4450 }, ],
        trend: [ { month: "Jan", price: 4200 }, { month: "Feb", price: 4300 }, { month: "Mar", price: 4400 }, { month: "Apr", price: 4550 }, { month: "May", price: 4500 }, { month: "Jun", price: 4600 }, ],
    },
    {
        crop: "Cotton",
        prices: [ { mandi: "Adilabad", price: 7200 }, { mandi: "Nagpur", price: 7300 }, { mandi: "Amravati", price: 7100 }, ],
        trend: [ { month: "Jan", price: 6800 }, { month: "Feb", price: 6900 }, { month: "Mar", price: 7000 }, { month: "Apr", price: 7150 }, { month: "May", price: 7250 }, { month: "Jun", price: 7200 }, ],
    },
  ],
  "Pune": [
    {
        crop: "Grapes",
        prices: [ { mandi: "Pune", price: 6000 }, { mandi: "Mumbai", price: 6200 }, { mandi: "Nashik", price: 5800 }, ],
        trend: [ { month: "Jan", price: 5500 }, { month: "Feb", price: 5700 }, { month: "Mar", price: 6000 }, { month: "Apr", price: 6100 }, { month: "May", price: 5900 }, { month: "Jun", price: 6000 }, ],
    },
    {
        crop: "Sugarcane",
        prices: [ { mandi: "Kolhapur", price: 3200 }, { mandi: "Pune", price: 3100 }, { mandi: "Satara", price: 3000 }, ],
        trend: [ { month: "Jan", price: 2900 }, { month: "Feb", price: 3000 }, { month: "Mar", price: 3150 }, { month: "Apr", price: 3200 }, { month: "May", price: 3100 }, { month: "Jun", price: 3200 }, ],
    },
    {
        crop: "Onion",
        prices: [ { mandi: "Pune", price: 2100 }, { mandi: "Mumbai", price: 2200 }, { mandi: "Lasalgaon", price: 2000 }, ],
        trend: [ { month: "Jan", price: 1800 }, { month: "Feb", price: 1900 }, { month: "Mar", price: 2050 }, { month: "Apr", price: 2150 }, { month: "May", price: 2200 }, { month: "Jun", price: 2100 }, ],
    },
    {
        crop: "Tomato",
        prices: [ { mandi: "Pune", price: 2400 }, { mandi: "Mumbai", price: 2600 }, { mandi: "Nashik", price: 2300 }, ],
        trend: [ { month: "Jan", price: 2000 }, { month: "Feb", price: 2150 }, { month: "Mar", price: 2200 }, { month: "Apr", price: 2300 }, { month: "May", price: 2450 }, { month: "Jun", price: 2400 }, ],
    },
  ],
  "Nagpur": [
     {
        crop: "Oranges",
        prices: [ { mandi: "Nagpur", price: 4000 }, { mandi: "Mumbai", price: 4200 }, { mandi: "Amravati", price: 3800 }, ],
        trend: [ { month: "Jan", price: 3500 }, { month: "Feb", price: 3700 }, { month: "Mar", price: 4000 }, { month: "Apr", price: 4100 }, { month: "May", price: 3900 }, { month: "Jun", price: 4000 }, ],
    },
    {
        crop: "Soybean",
        prices: [ { mandi: "Nagpur", price: 4600 }, { mandi: "Akola", price: 4550 }, { mandi: "Wardha", price: 4500 }, ],
        trend: [ { month: "Jan", price: 4200 }, { month: "Feb", price: 4300 }, { month: "Mar", price: 4400 }, { month: "Apr", price: 4550 }, { month: "May", price: 4500 }, { month: "Jun", price: 4600 }, ],
    },
    {
        crop: "Cotton",
        prices: [ { mandi: "Nagpur", price: 7300 }, { mandi: "Yavatmal", price: 7250 }, { mandi: "Amravati", price: 7100 }, ],
        trend: [ { month: "Jan", price: 6800 }, { month: "Feb", price: 6900 }, { month: "Mar", price: 7000 }, { month: "Apr", price: 7150 }, { month: "May", price: 7250 }, { month: "Jun", price: 7200 }, ],
    },
  ],
  "Ludhiana": [
    {
        crop: "Wheat",
        prices: [ { mandi: "Ludhiana", price: 2100 }, { mandi: "Moga", price: 2050 }, { mandi: "Jalandhar", price: 2080 }, ],
        trend: [ { month: "Jan", price: 1900 }, { month: "Feb", price: 1950 }, { month: "Mar", price: 2000 }, { month: "Apr", price: 2100 }, { month: "May", price: 2150 }, { month: "Jun", price: 2100 }, ],
    },
    {
        crop: "Rice",
        prices: [ { mandi: "Amritsar", price: 3500 }, { mandi: "Ludhiana", price: 3600 }, { mandi: "Patiala", price: 3400 }, ],
        trend: [ { month: "Jan", price: 3200 }, { month: "Feb", price: 3300 }, { month: "Mar", price: 3450 }, { month: "Apr", price: 3550 }, { month: "May", price: 3600 }, { month: "Jun", price: 3500 }, ],
    },
    {
        crop: "Maize",
        prices: [ { mandi: "Ludhiana", price: 1900 }, { mandi: "Jalandhar", price: 1850 }, { mandi: "Hoshiarpur", price: 1880 }, ],
        trend: [ { month: "Jan", price: 1700 }, { month: "Feb", price: 1750 }, { month: "Mar", price: 1800 }, { month: "Apr", price: 1880 }, { month: "May", price: 1920 }, { month: "Jun", price: 1900 }, ],
    },
    {
        crop: "Potato",
        prices: [ { mandi: "Jalandhar", price: 1200 }, { mandi: "Ludhiana", price: 1250 }, { mandi: "Hoshiarpur", price: 1150 }, ],
        trend: [ { month: "Jan", price: 1000 }, { month: "Feb", price: 1050 }, { month: "Mar", price: 1100 }, { month: "Apr", price: 1200 }, { month: "May", price: 1250 }, { month: "Jun", price: 1200 }, ],
    }
  ],
  "Bengaluru Urban": [
    {
      crop: "Ragi",
      prices: [ { mandi: "Bengaluru", price: 2800 }, { mandi: "Mysuru", price: 2700 }, { mandi: "Kolar", price: 2750 } ],
      trend: [ { month: "Jan", price: 2500 }, { month: "Feb", price: 2600 }, { month: "Mar", price: 2700 }, { month: "Apr", price: 2800 }, { month: "May", price: 2850 }, { month: "Jun", price: 2800 } ],
    },
    {
      crop: "Tomato",
      prices: [ { mandi: "Kolar", price: 2200 }, { mandi: "Bengaluru", price: 2400 }, { mandi: "Chikkaballapur", price: 2100 } ],
      trend: [ { month: "Jan", price: 1800 }, { month: "Feb", price: 1950 }, { month: "Mar", price: 2100 }, { month: "Apr", price: 2250 }, { month: "May", price: 2400 }, { month: "Jun", "price": 2300 } ],
    },
    {
      crop: "Silk Cocoon",
      prices: [ { mandi: "Ramanagara", price: 650 }, { mandi: "Kolar", price: 640 }, { mandi: "Bengaluru", price: 660 } ],
      trend: [ { month: "Jan", price: 600 }, { month: "Feb", price: 620 }, { month: "Mar", price: 630 }, { month: "Apr", price: 650 }, { month: "May", price: 660 }, { month: "Jun", price: 650 } ],
    }
  ],
   "Lucknow": [
    {
      crop: "Wheat",
      prices: [ { mandi: "Lucknow", price: 2050 }, { mandi: "Kanpur", price: 2000 }, { mandi: "Barabanki", price: 2020 } ],
      trend: [ { month: "Jan", price: 1850 }, { month: "Feb", price: 1900 }, { month: "Mar", price: 1950 }, { month: "Apr", price: 2050 }, { month: "May", price: 2100 }, { month: "Jun", price: 2050 } ],
    },
    {
      crop: "Sugarcane",
      prices: [ { mandi: "Meerut", price: 3400 }, { mandi: "Lucknow", price: 3350 }, { mandi: "Sitapur", price: 3300 } ],
      trend: [ { month: "Jan", price: 3100 }, { month: "Feb", price: 3200 }, { month: "Mar", price: 3300 }, { month: "Apr", price: 3400 }, { month: "May", price: 3350 }, { month: "Jun", price: 3400 } ],
    },
    {
      crop: "Mango",
      prices: [ { mandi: "Lucknow", price: 5000 }, { mandi: "Saharanpur", price: 4800 }, { mandi: "Malihabad", price: 5200 } ],
      trend: [ { month: "May", price: 4500 }, { month: "Jun", price: 5000 }, { month: "Jul", price: 4800 } ],
    }
  ]
};

interface MarketPricesCardProps {
  location: Location | null;
}

export default function MarketPricesCard({ location }: MarketPricesCardProps) {
  const { t } = useTranslation();
  const [marketData, setMarketData] = useState<MarketData[]>(allMarketData.default);
  const [selectedCrop, setSelectedCrop] = useState<string>(marketData[0].crop);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const districtKey = location?.district || "default";
    const newMarketData = allMarketData[districtKey] || allMarketData.default;
    setMarketData(newMarketData);
    if (newMarketData.length > 0) {
      setSelectedCrop(newMarketData[0].crop);
    }
  }, [location]);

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
          <CardDescription>Price per quintal (₹)</CardDescription>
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
                  tickFormatter={(value) => `₹${value / 1000}k`}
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
                  <TableCell className="text-right font-medium">₹{item.price.toLocaleString("en-IN")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
