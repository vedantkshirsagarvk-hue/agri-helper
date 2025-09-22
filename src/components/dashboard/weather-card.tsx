"use client";

import { useState, useEffect, useMemo, FC } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  getLiveWeather,
  GetLiveWeatherOutput,
} from '@/ai/flows/get-live-weather';
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Cloudy,
  Sun,
  Wind,
  Droplets,
} from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { type Location } from '@/hooks/use-location';

type WeatherData = GetLiveWeatherOutput;

const weatherIcons: { [key: string]: FC<{ className?: string }> } = {
  Clear: Sun,
  Clouds: Cloud,
  Drizzle: CloudDrizzle,
  Rain: CloudRain,
  Thunderstorm: CloudLightning,
  Snow: CloudSnow,
  Mist: CloudFog,
  Smoke: CloudFog,
  Haze: CloudFog,
  Dust: CloudFog,
  Fog: CloudFog,
  Default: Cloudy,
};

const WeatherIcon: FC<{ condition: string; className?: string }> = ({
  condition,
  className,
}) => {
  const Icon = weatherIcons[condition] || weatherIcons.Default;
  return <Icon className={className} />;
};

interface WeatherCardProps {
  location: Location | null;
}

export default function WeatherCard({ location }: WeatherCardProps) {
  const { t } = useTranslation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      if (!location) return;
      setLoading(true);
      try {
        const data = await getLiveWeather({ city: location.district });
        setWeather(data);
      } catch (error) {
        console.error('Failed to fetch weather data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [location]);

  if (loading) {
    return (
      <Card className="h-full">
        <CardHeader>
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-4 w-24" />
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-4">
          <Skeleton className="h-16 w-16 rounded-full" />
          <Skeleton className="h-10 w-24" />
          <div className="flex gap-8">
            <Skeleton className="h-10 w-16" />
            <Skeleton className="h-10 w-16" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!weather) {
    return (
      <Card id="weather">
        <CardHeader>
          <CardTitle>{t('weather')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{t('selectLocation')}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card id="weather" className="relative h-full overflow-hidden bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-lg">
      <div className="absolute inset-0 bg-black/10"></div>
      <CardHeader className="relative z-10">
        <CardTitle className="font-headline">{t('weather')}</CardTitle>
        <CardDescription className="text-blue-100">{weather.city}</CardDescription>
      </CardHeader>
      <CardContent className="relative z-10 flex flex-col items-center justify-center gap-2 text-center">
        <WeatherIcon condition={weather.condition} className="h-20 w-20 drop-shadow-lg" />
        <p className="text-6xl font-bold drop-shadow-md">
          {Math.round(weather.temperature)}°C
        </p>
        <p className="font-medium capitalize text-blue-100">{weather.condition}</p>
        <div className="mt-4 flex w-full justify-around rounded-lg bg-white/20 p-3 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-1">
            <Wind className="h-5 w-5 text-blue-200" />
            <span className="text-sm font-bold">{weather.windSpeed} km/h</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Droplets className="h-5 w-5 text-blue-200" />
            <span className="text-sm font-bold">{weather.humidity}%</span>
          </div>
           <div className="flex flex-col items-center gap-1">
            <div className="flex h-5 w-5 items-center justify-center font-bold">
                <span>H/L</span>
            </div>
            <span className="text-sm font-bold">{Math.round(weather.maxTemp)}°/{Math.round(weather.minTemp)}°</span>
          </div>
        </div>
        <div className="mt-4 grid w-full grid-cols-4 gap-2">
            {weather.forecast.map((f, i) => (
                <div key={i} className="flex flex-col items-center gap-1 rounded-lg bg-white/10 p-2">
                    <span className="text-xs text-blue-200">{f.time}</span>
                    <WeatherIcon condition={f.condition} className="h-6 w-6"/>
                    <span className="text-sm font-bold">{Math.round(f.temperature)}°</span>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
