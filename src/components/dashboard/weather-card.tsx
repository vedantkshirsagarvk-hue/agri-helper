
"use client";

import { useState, useEffect, useMemo, useRef, MouseEvent } from 'react';
import {
  getLiveWeather,
  GetLiveWeatherOutput,
} from '@/ai/flows/get-live-weather';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
    Cloud,
    CloudDrizzle,
    CloudFog,
    CloudLightning,
    CloudRain,
    CloudSnow,
    Cloudy,
    Sun,
    Sunrise,
    Sunset,
    Wind,
    Droplets,
    Thermometer,
} from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { type Location } from '@/hooks/use-location';

type WeatherData = GetLiveWeatherOutput;

const weatherIcons: { [key: string]: React.FC<{ className?: string }> } = {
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

const WeatherIcon: React.FC<{ condition: string; className?: string }> = ({
  condition,
  className,
}) => {
  const Icon = weatherIcons[condition] || weatherIcons.Default;
  return <Icon className={className} />;
};

const getGreeting = (t: (key: string) => string) => {
  const hour = new Date().getHours();
  if (hour < 12) return t('goodMorning');
  if (hour < 18) return t('goodAfternoon');
  return t('goodEvening');
};

interface WeatherCardProps {
  location: Location | null;
}

export default function WeatherCard({ location }: WeatherCardProps) {
  const { t } = useTranslation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    setGreeting(getGreeting(t));
    const timer = setInterval(() => {
      setGreeting(getGreeting(t));
    }, 60000);
    return () => clearInterval(timer);
  }, [t]);

  useEffect(() => {
    const fetchWeather = async () => {
      if (!location) {
          setLoading(false);
          return
      };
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
      <Card id="weather">
        <CardHeader>
          <CardTitle>{t('weather')}</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Loading weather...</p>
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
    <Card className="h-full" id="weather">
      <CardHeader>
        <CardTitle>{greeting}</CardTitle>
        <CardDescription>{t('weatherIn')} {weather.city}</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-6">
        <div className="flex flex-col items-center justify-center gap-2">
            <WeatherIcon condition={weather.condition} className="h-16 w-16 text-accent" />
            <p className="text-4xl font-bold">{Math.round(weather.temperature)}°C</p>
            <p className="text-muted-foreground">{weather.condition}</p>
        </div>
        <div className="space-y-4">
            <div className="flex justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Thermometer className="h-5 w-5" />
                    <span>{t('highLow')}</span>
                </div>
                <span className="font-medium">{Math.round(weather.maxTemp)}°/{Math.round(weather.minTemp)}°</span>
            </div>
            <div className="flex justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Wind className="h-5 w-5" />
                    <span>{t('wind')}</span>
                </div>
                <span className="font-medium">{weather.windSpeed} km/h</span>
            </div>
            <div className="flex justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Droplets className="h-5 w-5" />
                    <span>{t('humidity')}</span>
                </div>
                <span className="font-medium">{weather.humidity}%</span>
            </div>
        </div>
         <div className="col-span-2 mt-4">
          <p className="mb-2 font-semibold text-muted-foreground">{t('hourlyForecast')}</p>
          <div className="grid grid-cols-4 gap-2 text-center">
            {weather.forecast.map((item, index) => (
              <div key={index} className="flex flex-col items-center rounded-lg bg-muted/50 p-2">
                <p className="text-sm">{item.time}</p>
                <WeatherIcon condition={item.condition} className="my-1 h-6 w-6 text-muted-foreground" />
                <p className="font-semibold">{Math.round(item.temperature)}°</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
