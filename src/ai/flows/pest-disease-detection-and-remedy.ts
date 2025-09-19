'use server';
/**
 * @fileOverview Detects pests and diseases in crop images and suggests remedies.
 *
 * - detectPestDiseaseAndRemedy - A function that handles the pest and disease detection process.
 * - DetectPestDiseaseAndRemedyInput - The input type for the detectPestDiseaseAndRemedy function.
 * - DetectPestDiseaseAndRemedyOutput - The return type for the detectPestDiseaseAndRemedy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectPestDiseaseAndRemedyInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a crop, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectPestDiseaseAndRemedyInput = z.infer<typeof DetectPestDiseaseAndRemedyInputSchema>;

const DetectPestDiseaseAndRemedyOutputSchema = z.object({
  diagnosis: z.string().describe('The diagnosis of the crop issue, including pest or disease detected.'),
  remedy: z.string().describe('Suggested remedies for the detected pest or disease.'),
});
export type DetectPestDiseaseAndRemedyOutput = z.infer<typeof DetectPestDiseaseAndRemedyOutputSchema>;

export async function detectPestDiseaseAndRemedy(input: DetectPestDiseaseAndRemedyInput): Promise<DetectPestDiseaseAndRemedyOutput> {
  return detectPestDiseaseAndRemedyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectPestDiseaseAndRemedyPrompt',
  input: {schema: DetectPestDiseaseAndRemedyInputSchema},
  output: {schema: DetectPestDiseaseAndRemedyOutputSchema},
  prompt: `You are an expert in diagnosing crop diseases and pest infestations.  A farmer will upload an image of their crop, and you will analyze the image to detect any diseases or pests.  Based on your diagnosis, you will suggest remedies to treat the problem.

Analyze the following crop image and provide a diagnosis and suggested remedies:

{{media url=photoDataUri}}`,
});

const detectPestDiseaseAndRemedyFlow = ai.defineFlow(
  {
    name: 'detectPestDiseaseAndRemedyFlow',
    inputSchema: DetectPestDiseaseAndRemedyInputSchema,
    outputSchema: DetectPestDiseaseAndRemedyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
