"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks/use-translation";
import { Cloud, CloudRain, Sun, CloudSun, type LucideIcon, Loader2 } from "lucide-react";
import { useRef, MouseEvent, useState, useEffect } from "react";
import type { Location } from "@/hooks/use-location";
import { getLiveWeather } from "@/ai/flows/get-live-weather";
import type { WeatherData } from "@/types/weather";


const ICONS: { [key: string]: LucideIcon } = {
  Cloud,
  CloudRain,
  Sun,
  CloudSun,
};

const WeatherIcon = ({ iconName, ...props }: { iconName: string, className?: string }) => {
  const Icon = ICONS[iconName] || Cloud;
  return <Icon {...props} />;
}

interface WeatherCardProps {
  location: Location | null;
}

export default function WeatherCard({ location }: WeatherCardProps) {
  const { t } = useTranslation();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchWeather() {
      if (!location) return;

      setIsLoading(true);
      setWeatherData(null);
      try {
        const input = location.latitude && location.longitude 
          ? { latitude: location.latitude, longitude: location.longitude }
          : { location: `${location.district}, ${location.state}` };
          
        const data = await getLiveWeather(input);
        setWeatherData(data);
      } catch (error) {
        console.error("Failed to fetch live weather:", error);
        // Optionally, set some error state to show in the UI
      } finally {
        setIsLoading(false);
      }
    }

    fetchWeather();
  }, [location]);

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
      id="weather"
      className="perspective-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={containerRef}
    >
      <Card className="flex flex-col h-full perspective-card">
        <CardHeader>
          <CardTitle className="font-headline flex items-center justify-between">
            <span>{t("weather")}</span>
            <span className="text-lg font-normal text-muted-foreground">{location?.district || '...'}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-grow flex-col justify-center">
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-2">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-muted-foreground">Fetching live weather...</p>
            </div>
          )}
          {weatherData && !isLoading && (
            <>
              <div className="flex flex-grow items-center gap-4">
                <WeatherIcon iconName={weatherData.icon} className="h-20 w-20 text-accent" />
                <div>
                  <p className="font-headline text-5xl font-bold">{weatherData.temperature}°C</p>
                  <p className="text-muted-foreground">{weatherData.condition}</p>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="grid grid-cols-4 gap-4 text-center">
                {weatherData.forecast.map((item) => (
                  <div key={item.time} className="flex flex-col items-center gap-1">
                    <span className="text-sm text-muted-foreground">{item.time}</span>
                    <WeatherIcon iconName={item.icon} className="h-8 w-8 text-primary" />
                    <span className="font-bold">{item.temperature}°</span>
                  </div>
                ))}
              </div>
            </>
          )}
          {!weatherData && !isLoading && (
             <div className="flex flex-col items-center justify-center gap-2">
              <p className="text-muted-foreground">Select a location to see the weather.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
