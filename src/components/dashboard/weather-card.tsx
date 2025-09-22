
"use client";

import { useTranslation } from "@/hooks/use-translation";
import { Loader2, Sun, Cloud, CloudRain } from "lucide-react";
import { useState, useEffect } from "react";
import type { Location } from "@/hooks/use-location";
import { getLiveWeather } from "@/ai/flows/get-live-weather";
import type { WeatherData } from "@/types/weather";
import './weather-card.css';

interface WeatherCardProps {
  location: Location | null;
}

const WeatherIcon = ({ iconName, ...props }: { iconName: "Sun" | "Cloud" | "CloudRain" | "CloudSun", [key: string]: any }) => {
  switch (iconName) {
    case "Sun":
      return <Sun {...props} />;
    case "Cloud":
      return <Cloud {...props} />;
    case "CloudRain":
      return <CloudRain {...props} />;
    case "CloudSun":
    default:
      return <Cloud {...props} />;
  }
};


export default function WeatherCard({ location }: WeatherCardProps) {
  const { t } = useTranslation();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentTime(new Date());
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000 * 60); // Update every minute
    return () => clearInterval(timer);
  }, []);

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
      } finally {
        setIsLoading(false);
      }
    }

    fetchWeather();
  }, [location]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
  };
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' }).toUpperCase();
  };

  const CardSkeleton = () => (
     <div className="flex items-center justify-center rounded-lg h-48 w-full bg-muted">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
  )

  if (isLoading) {
    return <CardSkeleton />;
  }

  if (!location && !isLoading) {
    return (
      <div className="flex items-center justify-center rounded-lg h-48 w-full bg-muted p-4 text-center">
        <p className="text-muted-foreground">Select a location to see the weather.</p>
      </div>
    );
  }

  if (!weatherData || !currentTime) {
    return <CardSkeleton />;
  }

  return (
    <div className="card h-full w-full">
      <section className="info-section">
        <div className="background-design">
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
        </div>
        <div className="left-side">
          <div className="weather">
            <div>
              <WeatherIcon iconName={weatherData.icon} stroke="#ffffff" fill="#ffffff"/>
            </div>
            <div>{weatherData.condition}</div>
          </div>
          <div className="temperature">{weatherData.temperature}°</div>
           <div className="range">{weatherData.realFeel}°/{weatherData.temperature}°</div>
        </div>
        <div className="right-side">
          <div>
            <div className="hour">{formatTime(currentTime)}</div>
            <div className="date">{formatDate(currentTime)}</div>
          </div>
          <div className="city">{weatherData.city}</div>
        </div>
      </section>
      <section className="days-section">
        {weatherData.forecast.map((day, index) => (
            <button key={index}>
              <span className="day">{day.time}</span>
              <span className="icon-weather-day">
                <WeatherIcon iconName={day.icon} stroke="#ffffff" fill="#ffffff" />
              </span>
            </button>
        ))}
      </section>
    </div>
  );
}
