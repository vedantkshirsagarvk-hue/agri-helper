
"use client";

import { useState, useEffect } from 'react';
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
} from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { type Location } from '@/hooks/use-location';
import './weather-card.css';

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


interface WeatherCardProps {
  location: Location | null;
}

export default function WeatherCard({ location }: WeatherCardProps) {
  const { t } = useTranslation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');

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
    
    const timer = setInterval(() => {
        const now = new Date();
        setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        setCurrentDate(now.toLocaleDateString([], { weekday: 'short', month: '2-digit', day: '2-digit' }).toUpperCase());
    }, 1000);
    
    return () => clearInterval(timer);

  }, [location]);

  if (loading) {
    return (
        <div className="card-weather">
            <div className="flex items-center justify-center h-full">
                <p>Loading weather...</p>
            </div>
        </div>
    );
  }

  if (!weather) {
    return (
        <div className="card-weather">
            <div className="flex items-center justify-center h-full">
                <p>{t('selectLocation')}</p>
            </div>
        </div>
    );
  }

  return (
    <div className="card-weather">
      <section className="info-section">
        <div className="background-design">
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
        </div>
        <div className="left-side">
          <div className="weather">
            <div>
              <WeatherIcon condition={weather.condition} className="h-full w-full" />
            </div>
            <div className="capitalize">{weather.condition}</div>
          </div>
          <div className="temperature">{Math.round(weather.temperature)}°</div>
          <div className="range">{Math.round(weather.maxTemp)}°/{Math.round(weather.minTemp)}°</div>
        </div>
        <div className="right-side">
          <div>
            <div className="hour">{currentTime}</div>
            <div className="date">{currentDate}</div>
          </div>
          <div className="city">{weather.city}</div>
        </div>
      </section>
      <section className="days-section">
          {weather.forecast.map((day, index) => (
             <button key={index}>
                <span className="day">{new Date(new Date().getTime() + (index + 1) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}</span>
                <span className="icon-weather-day">
                    <WeatherIcon condition={day.condition} />
                </span>
             </button>
          ))}
      </section>
    </div>
  );
}
