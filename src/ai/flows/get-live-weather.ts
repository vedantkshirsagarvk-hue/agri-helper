'use server';

/**
 * @fileOverview A Genkit flow to get live weather information.
 *
 * - getLiveWeather - Fetches live weather data for a given city.
 * - GetLiveWeatherInput - The input type for the getLiveWeather function.
 * - GetLiveWeatherOutput - The return type for the getLiveWeather function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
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
} from 'lucide-react';

const GetLiveWeatherInputSchema = z.object({
  city: z.string().describe('The city for which to get the weather forecast.'),
});
export type GetLiveWeatherInput = z.infer<typeof GetLiveWeatherInputSchema>;

const WeatherConditionSchema = z.enum([
  'Clear',
  'Clouds',
  'Drizzle',
  'Rain',
  'Thunderstorm',
  'Snow',
  'Mist',
  'Smoke',
  'Haze',
  'Dust',
  'Fog',
]);

const ForecastSchema = z.object({
  time: z.string(),
  temperature: z.number(),
  condition: WeatherConditionSchema,
});

const GetLiveWeatherOutputSchema = z.object({
  city: z.string(),
  temperature: z.number(),
  condition: WeatherConditionSchema,
  minTemp: z.number(),
  maxTemp: z.number(),
  humidity: z.number(),
  windSpeed: z.number(),
  forecast: z.array(ForecastSchema),
});
export type GetLiveWeatherOutput = z.infer<typeof GetLiveWeatherOutputSchema>;

// Mock function to simulate fetching weather data
const fetchWeatherData = async (city: string): Promise<GetLiveWeatherOutput> => {
  console.log(`Fetching weather for ${city}`);
  // In a real app, you would fetch this from a weather API
  // For this demo, we'll generate some plausible-looking mock data.
  const seed = city.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const conditions: z.infer<typeof WeatherConditionSchema>[] = [
    'Clear',
    'Clouds',
    'Rain',
    'Drizzle',
    'Fog',
  ];

  const currentCondition = conditions[seed % conditions.length];
  const baseTemp = 20 + (seed % 15); // Base temperature between 20 and 34

  return {
    city: city,
    temperature: baseTemp + Math.sin(new Date().getHours()) * 5,
    condition: currentCondition,
    minTemp: baseTemp - 3,
    maxTemp: baseTemp + 4,
    humidity: 40 + (seed % 50),
    windSpeed: 5 + (seed % 15),
    forecast: [
      { time: '6 PM', temperature: baseTemp + 2, condition: 'Clouds' },
      { time: '9 PM', temperature: baseTemp, condition: currentCondition },
      { time: '12 AM', temperature: baseTemp - 2, condition: 'Clear' },
      { time: '3 AM', temperature: baseTemp - 4, condition: 'Clear' },
    ],
  };
};

const getWeatherTool = ai.defineTool(
  {
    name: 'getWeatherTool',
    description: 'Get the current weather for a given city.',
    inputSchema: GetLiveWeatherInputSchema,
    outputSchema: GetLiveWeatherOutputSchema,
  },
  async (input) => {
    return await fetchWeatherData(input.city);
  }
);

const getLiveWeatherFlow = ai.defineFlow(
  {
    name: 'getLiveWeatherFlow',
    inputSchema: GetLiveWeatherInputSchema,
    outputSchema: GetLiveWeatherOutputSchema,
  },
  async (input) => {
    const weather = await getWeatherTool(input);
    return weather;
  }
);


export async function getLiveWeather(input: GetLiveWeatherInput): Promise<GetLiveWeatherOutput> {
    return getLiveWeatherFlow(input);
}
