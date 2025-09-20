'use server';

/**
 * @fileOverview A Genkit flow to get live weather data for a location.
 *
 * - getLiveWeather - Fetches weather data for a given location.
 */

import { ai } from '@/ai/genkit';
import { GetLiveWeatherInputSchema, WeatherDataSchema, type GetLiveWeatherInput, type WeatherData } from '@/types/weather';
import { z } from 'zod';

// Define the schema for the OpenWeatherMap API response for simplicity
const GeocodeOutputSchema = z.array(z.object({
  lat: z.number(),
  lon: z.number(),
}));

const WeatherAPIDataSchema = z.object({
    name: z.string(),
    main: z.object({
        temp: z.number(),
    }),
    weather: z.array(z.object({
        main: z.string(),
        description: z.string(),
    })),
});

const ForecastAPIDataSchema = z.object({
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


const getGeocodeForLocation = ai.defineTool(
    {
        name: 'getGeocodeForLocation',
        description: 'Get latitude and longitude for a given location.',
        inputSchema: z.object({ location: z.string() }),
        outputSchema: GeocodeOutputSchema,
    },
    async ({ location }) => {
        const apiKey = process.env.OPENWEATHERMAP_API_KEY;
        if (!apiKey) throw new Error("OPENWEATHERMAP_API_KEY is not set.");
        const url = `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=${apiKey}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch geocoding data.');
        return response.json();
    }
);


const fetchWeatherFromAPI = ai.defineTool(
    {
        name: 'fetchWeatherFromAPI',
        description: 'Fetch current weather and forecast from OpenWeatherMap API.',
        inputSchema: z.object({ latitude: z.number(), longitude: z.number() }),
        outputSchema: z.object({ weather: WeatherAPIDataSchema, forecast: ForecastAPIDataSchema }),
    },
    async ({ latitude, longitude }) => {
        const apiKey = process.env.OPENWEATHERMAP_API_KEY;
        if (!apiKey) throw new Error("OPENWEATHERMAP_API_KEY is not set.");

        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

        const [weatherResponse, forecastResponse] = await Promise.all([fetch(weatherUrl), fetch(forecastUrl)]);

        if (!weatherResponse.ok || !forecastResponse.ok) {
            throw new Error('Failed to fetch weather or forecast data.');
        }

        const weather = await weatherResponse.json();
        const forecast = await forecastResponse.json();

        return { weather, forecast };
    }
);

export async function getLiveWeather(input: GetLiveWeatherInput): Promise<WeatherData> {
  return getLiveWeatherFlow(input);
}


const mapWeatherToIcon = (weatherMain: string): "Sun" | "CloudSun" | "Cloud" | "CloudRain" => {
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

const getLiveWeatherFlow = ai.defineFlow(
  {
    name: 'getLiveWeatherFlow',
    inputSchema: GetLiveWeatherInputSchema,
    outputSchema: WeatherDataSchema,
    tools: [getGeocodeForLocation, fetchWeatherFromAPI],
  },
  async (input) => {
    let { latitude, longitude } = input;

    if (!latitude || !longitude) {
        if (!input.location) {
            throw new Error("Either location or latitude/longitude must be provided.");
        }
        const geocodeResult = await getGeocodeForLocation({ location: input.location });
        if (geocodeResult.length === 0) {
            throw new Error(`Could not find location: ${input.location}`);
        }
        latitude = geocodeResult[0].lat;
        longitude = geocodeResult[0].lon;
    }
    
    const { weather, forecast } = await fetchWeatherFromAPI({ latitude, longitude });
    
    // Process forecast data to get 4 intervals
    const processedForecast = forecast.list.slice(0, 4).map(item => {
        const date = new Date(item.dt_txt);
        const time = date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
        return {
            time,
            temperature: Math.round(item.main.temp),
            icon: mapWeatherToIcon(item.weather[0].main),
        };
    });

    return {
        city: weather.name,
        temperature: Math.round(weather.main.temp),
        condition: weather.weather[0].description,
        icon: mapWeatherToIcon(weather.weather[0].main),
        forecast: processedForecast,
    };
  }
);
