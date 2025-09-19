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
    setSelectedCrop(newMarketData[0].crop);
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
