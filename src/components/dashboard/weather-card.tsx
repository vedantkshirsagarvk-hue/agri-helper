"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import { Cloud, CloudRain, Sun, CloudSun, type LucideIcon } from "lucide-react";
import { useRef, MouseEvent } from "react";


type WeatherData = {
  city: string;
  temperature: number;
  condition: string;
  icon: LucideIcon;
  forecast: {
    time: string;
    temperature: number;
    icon: LucideIcon;
  }[];
};

const mockWeatherData: WeatherData = {
  city: "Nashik",
  temperature: 28,
  condition: "Partly Cloudy",
  icon: CloudSun,
  forecast: [
    { time: "3 PM", temperature: 29, icon: Sun },
    { time: "6 PM", temperature: 26, icon: Cloud },
    { time: "9 PM", temperature: 24, icon: Cloud },
    { time: "12 AM", temperature: 22, icon: CloudRain },
  ],
};

const WeatherIcon = ({ icon: Icon, ...props }: { icon: LucideIcon, className?: string }) => <Icon {...props} />;

export default function WeatherCard() {
  const { t } = useTranslation();
  const { city, temperature, condition, icon: CurrentIcon, forecast } = mockWeatherData;
  const containerRef = useRef<HTMLDivElement>(null);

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
      className="perspective-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={containerRef}
    >
      <Card className="flex flex-col h-full perspective-card">
        <CardHeader>
          <CardTitle className="font-headline flex items-center justify-between">
            <span>{t("weather")}</span>
            <span className="text-lg font-normal text-muted-foreground">{city}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-grow flex-col">
          <div className="flex flex-grow items-center gap-4">
            <WeatherIcon icon={CurrentIcon} className="h-20 w-20 text-accent" />
            <div>
              <p className="font-headline text-5xl font-bold">{temperature}°C</p>
              <p className="text-muted-foreground">{condition}</p>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="grid grid-cols-4 gap-4 text-center">
            {forecast.map((item) => (
              <div key={item.time} className="flex flex-col items-center gap-1">
                <span className="text-sm text-muted-foreground">{item.time}</span>
                <WeatherIcon icon={item.icon} className="h-8 w-8 text-primary" />
                <span className="font-bold">{item.temperature}°</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
