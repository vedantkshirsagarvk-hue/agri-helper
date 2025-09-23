
"use client";

import { useState, useEffect } from 'react';
import {
  getLiveWeather,
  GetLiveWeatherOutput,
} from '@/ai/flows/get-live-weather';
import {
    Card,
    CardContent,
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
    Wind,
    Droplets,
    Thermometer,
} from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { type Location } from '@/hooks/use-location';
import { Skeleton } from '../ui/skeleton';
import { cn } from '@/lib/utils';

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

const getTimeOfDay = () => {
    const hour = new Date().getHours();
    if (hour < 6) return 'night';
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
};

interface WeatherCardProps {
  location: Location | null;
}

export default function WeatherCard({ location }: WeatherCardProps) {
  const { t } = useTranslation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState('');
  const [timeOfDay, setTimeOfDay] = useState('day');

  useEffect(() => {
    setGreeting(getGreeting(t));
    setTimeOfDay(getTimeOfDay());
    const timer = setInterval(() => {
      setGreeting(getGreeting(t));
      setTimeOfDay(getTimeOfDay());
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
    return <Skeleton className="h-64 w-full" id="weather" />;
  }

  const backgroundClasses = {
      morning: 'from-sky-400 to-blue-500',
      afternoon: 'from-orange-400 to-amber-500',
      evening: 'from-indigo-500 to-purple-700',
      night: 'from-slate-800 to-gray-900'
  };

  return (
    <Card className={cn("h-full w-full overflow-hidden relative text-white", `bg-gradient-to-br ${backgroundClasses[timeOfDay as keyof typeof backgroundClasses]}`)} id="weather">
        <CardContent className="p-6 h-full flex flex-col justify-between">
            {!weather ? (
                 <div className="flex flex-col items-center justify-center h-full">
                    <p className="text-xl font-semibold">{t('selectLocation')}</p>
                    <p className="text-sm opacity-80">{t('selectLocationDescription').split('.')[0]}</p>
                </div>
            ) : (
                <>
                <div>
                    <p className="text-lg font-medium">{greeting}</p>
                    <p className="text-sm opacity-80">{t('weatherIn')} {weather.city}</p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <WeatherIcon condition={weather.condition} className="h-20 w-20 drop-shadow-lg" />
                        <div>
                            <p className="text-6xl font-bold">{Math.round(weather.temperature)}°C</p>
                            <p className="text-lg font-medium -mt-1">{weather.condition}</p>
                        </div>
                    </div>
                    <div className="space-y-2 text-sm w-full md:w-auto">
                        <div className="flex justify-between items-center gap-4">
                            <div className="flex items-center gap-2 opacity-80"><Thermometer className="h-5 w-5" /><span>{t('highLow')}</span></div>
                            <span className="font-bold">{Math.round(weather.maxTemp)}°/{Math.round(weather.minTemp)}°</span>
                        </div>
                        <div className="flex justify-between items-center gap-4">
                            <div className="flex items-center gap-2 opacity-80"><Wind className="h-5 w-5" /><span>{t('wind')}</span></div>
                            <span className="font-bold">{weather.windSpeed} km/h</span>
                        </div>
                        <div className="flex justify-between items-center gap-4">
                            <div className="flex items-center gap-2 opacity-80"><Droplets className="h-5 w-5" /><span>{t('humidity')}</span></div>
                            <span className="font-bold">{weather.humidity}%</span>
                        </div>
                    </div>
                </div>

                <div>
                    <p className="mb-2 text-sm font-medium opacity-80">{t('hourlyForecast')}</p>
                    <div className="grid grid-cols-4 gap-2 text-center">
                        {weather.forecast.map((item, index) => (
                        <div key={index} className="flex flex-col items-center rounded-lg bg-white/10 backdrop-blur-sm p-2">
                            <p className="text-xs">{item.time}</p>
                            <WeatherIcon condition={item.condition} className="my-1 h-6 w-6 text-white/80" />
                            <p className="font-semibold text-sm">{Math.round(item.temperature)}°</p>
                        </div>
                        ))}
                    </div>
                </div>
                </>
            )}
        </CardContent>
    </Card>
  );
}
