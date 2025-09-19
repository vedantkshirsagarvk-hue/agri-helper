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
  plant: z.string().describe("The type of plant, flower, fruit, or vegetable identified in the image."),
  soil: z.string().describe("The type of soil identified in the image."),
  diagnosis: z.string().describe('The diagnosis of the crop issue, including pest, disease, or nutrient deficiency detected.'),
  remedy: z.string().describe('Suggested remedies for the detected issue, including pesticides or fertilizers.'),
});
export type DetectPestDiseaseAndRemedyOutput = z.infer<typeof DetectPestDiseaseAndRemedyOutputSchema>;

export async function detectPestDiseaseAndRemedy(input: DetectPestDiseaseAndRemedyInput): Promise<DetectPestDiseaseAndRemedyOutput> {
  return detectPestDiseaseAndRemedyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectPestDiseaseAndRemedyPrompt',
  input: {schema: DetectPestDiseaseAndRemedyInputSchema},
  output: {schema: DetectPestDiseaseAndRemedyOutputSchema},
  prompt: `You are an expert agriculturalist and botanist. Analyze the provided image of a plant and its surrounding soil.

Your task is to:
1.  Identify the type of plant, flower, fruit, or vegetable.
2.  Identify the type of soil visible in the image.
3.  Diagnose any issues with the plant, such as diseases, pest infestations, or nutrient deficiencies (lack of vitamins).
4.  Suggest detailed remedies. This should include recommendations for specific pesticides, fertilizers, or other treatments to address the diagnosed problem.

Analyze the following crop image and provide your comprehensive analysis:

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
