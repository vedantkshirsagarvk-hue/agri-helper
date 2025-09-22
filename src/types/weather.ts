import { z } from 'zod';

export const GetLiveWeatherInputSchema = z.object({
  location: z.string().optional().describe('The city and state, e.g., "Pune, Maharashtra".'),
  latitude: z.number().optional().describe('The latitude.'),
  longitude: z.number().optional().describe('The longitude.'),
});
export type GetLiveWeatherInput = z.infer<typeof GetLiveWeatherInputSchema>;

export const WeatherDataSchema = z.object({
  city: z.string().describe('The name of the city for the weather report.'),
  temperature: z.number().describe('The current temperature in Celsius.'),
  condition: z.string().describe('A brief description of the current weather conditions (e.g., "Partly Cloudy", "Sunny", "Rainy").'),
  icon: z.enum(["Cloud", "CloudRain", "Sun", "CloudSun"]).describe('An appropriate icon name for the current weather condition.'),
  forecast: z.array(z.object({
    time: z.string().describe('The time for the forecast (e.g., "3 PM", "6 PM").'),
    temperature: z.number().describe('The forecasted temperature in Celsius.'),
    icon: z.enum(["Cloud", "CloudRain", "Sun", "CloudSun"]).describe('An appropriate icon name for the forecasted condition.'),
  })).describe('An array of 4 forecast items for the next few hours.'),
  humidity: z.number().describe('The current humidity percentage.'),
  windSpeed: z.number().describe('The current wind speed in km/h.'),
  pressure: z.number().describe('The current atmospheric pressure in mbar.'),
  aqi: z.number().describe('The Air Quality Index.'),
  realFeel: z.number().describe('The "real feel" temperature.'),
});
export type WeatherData = z.infer<typeof WeatherDataSchema>;
