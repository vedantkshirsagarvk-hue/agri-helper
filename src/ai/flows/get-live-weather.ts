'use server';

/**
 * @fileOverview A Genkit flow to get live weather data for a location.
 *
 * - getLiveWeather - Fetches weather data for a given location.
 */

import { ai } from '@/ai/genkit';
import { GetLiveWeatherInputSchema, WeatherDataSchema, type GetLiveWeatherInput, type WeatherData } from '@/types/weather';
import { z } from 'zod';

// Select the weather API provider: 'openweathermap' or 'weatherapi'
const WEATHER_API_PROVIDER: 'openweathermap' | 'weatherapi' = 'openweathermap';

// Schemas for OpenWeatherMap
const GeocodeOutputSchema = z.array(z.object({
  lat: z.number(),
  lon: z.number(),
}));

const OWMWeatherAPIDataSchema = z.object({
    name: z.string(),
    main: z.object({
        temp: z.number(),
        humidity: z.number(),
        pressure: z.number(),
    }),
    wind: z.object({
        speed: z.number(),
    }),
    weather: z.array(z.object({
        main: z.string(),
        description: z.string(),
    })),
});

const OWMForecastAPIDataSchema = z.object({
    list: z.array(z.object({
        dt_txt: z.string(),
        main: z.object({
            temp: z.number(),
        }),
        weather: z.array(z.object({
            main: z.string(),
        })),
    })),
});

// Schemas for WeatherAPI
const WeatherAPIAPIDataSchema = z.object({
    location: z.object({
        name: z.string(),
    }),
    current: z.object({
        temp_c: z.number(),
        humidity: z.number(),
        pressure_mb: z.number(),
        wind_kph: z.number(),
        condition: z.object({
            text: z.string(),
            code: z.number(),
        }),
    }),
    forecast: z.object({
        forecastday: z.array(z.object({
             hour: z.array(z.object({
                time_epoch: z.number(),
                time: z.string(),
                temp_c: z.number(),
                condition: z.object({
                    code: z.number(),
                }),
            })),
        })),
    }),
});


// Tools for OpenWeatherMap
const getGeocodeForLocation = ai.defineTool(
    {
        name: 'getGeocodeForLocation',
        description: 'Get latitude and longitude for a given location using OpenWeatherMap.',
        inputSchema: z.object({ location: z.string() }),
        outputSchema: GeocodeOutputSchema,
    },
    async ({ location }) => {
        const apiKey = process.env.OPENWEATHERMAP_API_KEY;
        if (!apiKey) throw new Error("OPENWEATHERMAP_API_KEY is not set.");
        const url = `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${apiKey}`;
        const response = await fetch(url);
        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`Failed to fetch geocoding data from OWM: ${response.status} ${errorBody}`);
        }
        return response.json();
    }
);

const fetchWeatherFromOWM = ai.defineTool(
    {
        name: 'fetchWeatherFromOWM',
        description: 'Fetch current weather and forecast from OpenWeatherMap API.',
        inputSchema: z.object({ latitude: z.number(), longitude: z.number() }),
        outputSchema: z.object({ weather: OWMWeatherAPIDataSchema, forecast: OWMForecastAPIDataSchema }),
    },
    async ({ latitude, longitude }) => {
        const apiKey = process.env.OPENWEATHERMAP_API_KEY;
        if (!apiKey) throw new Error("OPENWEATHERMAP_API_KEY is not set.");

        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

        const [weatherResponse, forecastResponse] = await Promise.all([fetch(weatherUrl), fetch(forecastUrl)]);

        if (!weatherResponse.ok) {
            const errorBody = await weatherResponse.text();
            throw new Error(`Failed to fetch weather from OWM: ${weatherResponse.status} ${errorBody}`);
        }
        if (!forecastResponse.ok) {
            const errorBody = await forecastResponse.text();
            throw new Error(`Failed to fetch forecast from OWM: ${forecastResponse.status} ${errorBody}`);
        }

        const weather = await weatherResponse.json();
        const forecast = await forecastResponse.json();

        return { weather, forecast };
    }
);

// Tool for WeatherAPI
const fetchWeatherFromWeatherAPI = ai.defineTool(
    {
        name: 'fetchWeatherFromWeatherAPI',
        description: 'Fetch current weather and forecast from WeatherAPI.',
        inputSchema: z.object({ query: z.string().describe('Can be city name, lat,lon, etc.') }),
        outputSchema: WeatherAPIAPIDataSchema,
    },
    async ({ query }) => {
        const apiKey = process.env.WEATHERAPI_API_KEY;
        if (!apiKey) throw new Error("WEATHERAPI_API_KEY is not set.");
        const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${query}&days=1&aqi=yes&alerts=no`;
        const response = await fetch(url);
        if (!response.ok) {
             const errorBody = await response.json();
             throw new Error(`Failed to fetch from WeatherAPI: ${errorBody.error.message}`);
        }
        return response.json();
    }
);

export async function getLiveWeather(input: GetLiveWeatherInput): Promise<WeatherData> {
  if (WEATHER_API_PROVIDER === 'weatherapi') {
      return getLiveWeatherWeatherAPI(input);
  }
  return getLiveWeatherOWM(input);
}


const mapOwmIcon = (weatherMain: string): "Sun" | "CloudSun" | "Cloud" | "CloudRain" => {
    switch (weatherMain.toLowerCase()) {
        case 'clear':
            return 'Sun';
        case 'clouds':
            return 'CloudSun';
        case 'rain':
        case 'drizzle':
        case 'thunderstorm':
            return 'CloudRain';
        default:
            return 'Cloud';
    }
};

const mapWeatherApiIcon = (code: number, isDay?: number): "Sun" | "CloudSun" | "Cloud" | "CloudRain" => {
    if (code === 1000) return 'Sun'; // Sunny / Clear
    if ([1003, 1006, 1009].includes(code)) return 'CloudSun'; // Partly cloudy, Cloudy, Overcast
    if (code >= 1030 && code <= 1282) return 'CloudRain'; // Mist, Patchy rain, Heavy rain, Snow, Sleet, etc.
    return 'Cloud';
};

const getLiveWeatherOWM = ai.defineFlow(
  {
    name: 'getLiveWeatherOWM',
    inputSchema: GetLiveWeatherInputSchema,
    outputSchema: WeatherDataSchema,
    tools: [getGeocodeForLocation, fetchWeatherFromOWM],
  },
  async (input) => {
    let { latitude, longitude } = input;

    if (!latitude || !longitude) {
        if (!input.location) {
            throw new Error("Either location or latitude/longitude must be provided for OpenWeatherMap.");
        }
        const geocodeResult = await getGeocodeForLocation({ location: input.location });
        if (geocodeResult.length === 0) {
            throw new Error(`Could not find location: ${input.location}`);
        }
        latitude = geocodeResult[0].lat;
        longitude = geocodeResult[0].lon;
    }
    
    const { weather, forecast } = await fetchWeatherFromOWM({ latitude, longitude });
    
    const processedForecast = forecast.list.slice(0, 4).map(item => {
        const date = new Date(item.dt_txt);
        const time = date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
        return {
            time,
            temperature: Math.round(item.main.temp),
            icon: mapOwmIcon(item.weather[0].main),
        };
    });

    return {
        city: weather.name,
        temperature: Math.round(weather.main.temp),
        condition: weather.weather[0].description,
        icon: mapOwmIcon(weather.weather[0].main),
        forecast: processedForecast,
        humidity: weather.main.humidity,
        windSpeed: Math.round(weather.wind.speed * 3.6), // m/s to km/h
        pressure: weather.main.pressure,
        aqi: 30, // Placeholder
        realFeel: Math.round(weather.main.temp), // Placeholder
    };
  }
);


const getLiveWeatherWeatherAPI = ai.defineFlow(
  {
    name: 'getLiveWeatherWeatherAPI',
    inputSchema: GetLiveWeatherInputSchema,
    outputSchema: WeatherDataSchema,
    tools: [fetchWeatherFromWeatherAPI],
  },
  async (input) => {
    let query: string;
     if (input.latitude && input.longitude) {
        query = `${input.latitude},${input.longitude}`;
    } else if (input.location) {
        query = input.location;
    } else {
        throw new Error("Either location or latitude/longitude must be provided for WeatherAPI.");
    }
    
    const data = await fetchWeatherFromWeatherAPI({ query });

    const now = Math.floor(Date.now() / 1000);
    const hourlyForecast = data.forecast.forecastday[0].hour;

    const futureForecasts = hourlyForecast.filter(hour => hour.time_epoch > now);
    
    const processedForecast = futureForecasts.slice(0, 4).map(item => {
        const date = new Date(item.time_epoch * 1000);
        const time = date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
        return {
            time,
            temperature: Math.round(item.temp_c),
            icon: mapWeatherApiIcon(item.condition.code),
        };
    });

    return {
        city: data.location.name,
        temperature: Math.round(data.current.temp_c),
        condition: data.current.condition.text,
        icon: mapWeatherApiIcon(data.current.condition.code),
        forecast: processedForecast,
        humidity: data.current.humidity,
        windSpeed: Math.round(data.current.wind_kph),
        pressure: Math.round(data.current.pressure_mb),
        aqi: 30, // Placeholder
        realFeel: Math.round(data.current.temp_c), // Placeholder
    };
  }
);
