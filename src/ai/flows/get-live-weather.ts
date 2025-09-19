'use server';

/**
 * @fileOverview A Genkit flow to get live weather data for a location.
 *
 * - getLiveWeather - Fetches weather data for a given location.
 */

import { ai } from '@/ai/genkit';
import { GetLiveWeatherInputSchema, WeatherDataSchema, type GetLiveWeatherInput, type WeatherData } from '@/types/weather';

export async function getLiveWeather(input: GetLiveWeatherInput): Promise<WeatherData> {
  return getLiveWeatherFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getLiveWeatherPrompt',
  input: { schema: GetLiveWeatherInputSchema },
  output: { schema: WeatherDataSchema },
  prompt: `You are a weather API. Based on the real, current weather for the provided location, generate a weather report.
  
  The output must be in the specified JSON format.
  Provide a forecast for four 3-hour intervals, starting from the next upcoming 3-hour block (e.g., if it's 1 PM, start with 3 PM, 6 PM, 9 PM, 12 AM).
  
  Location: {{{location}}}`,
});

const getLiveWeatherFlow = ai.defineFlow(
  {
    name: 'getLiveWeatherFlow',
    inputSchema: GetLiveWeatherInputSchema,
    outputSchema: WeatherDataSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
