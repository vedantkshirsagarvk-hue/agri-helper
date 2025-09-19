'use server';

/**
 * @fileOverview An AI chatbot for answering agriculture-related queries.
 *
 * - askAIchatbot - A function that handles the chatbot interaction.
 * - AIChatbotInput - The input type for the askAIchatbot function.
 * - AIChatbotOutput - The return type for the askAIchatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotInputSchema = z.object({
  query: z.string().describe('The agriculture-related query from the farmer.'),
});
export type AIChatbotInput = z.infer<typeof AIChatbotInputSchema>;

const AIChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the farmer query.'),
});
export type AIChatbotOutput = z.infer<typeof AIChatbotOutputSchema>;

export async function askAIchatbot(input: AIChatbotInput): Promise<AIChatbotOutput> {
  return aiChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatbotPrompt',
  input: {schema: AIChatbotInputSchema},
  output: {schema: AIChatbotOutputSchema},
  prompt: `You are an expert agricultural advisor, skilled in providing information about crops, fertilizers, and pest control. Answer the following question from a farmer:

Question: {{{query}}}

Answer: `,
});

const aiChatbotFlow = ai.defineFlow(
  {
    name: 'aiChatbotFlow',
    inputSchema: AIChatbotInputSchema,
    outputSchema: AIChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
