'use server';
/**
 * @fileOverview A Genkit flow for generating concise summaries of report sections or chapters.
 *
 * - generateSectionSummary - A function that generates a summary of provided text.
 * - GenerateSectionSummaryInput - The input type for the generateSectionSummary function.
 * - GenerateSectionSummaryOutput - The return type for the generateSectionSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateSectionSummaryInputSchema = z.object({
  sectionContent: z
    .string()
    .describe('The content of the report section or chapter to be summarized.'),
});
export type GenerateSectionSummaryInput = z.infer<typeof GenerateSectionSummaryInputSchema>;

const GenerateSectionSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the provided section content.'),
});
export type GenerateSectionSummaryOutput = z.infer<typeof GenerateSectionSummaryOutputSchema>;

export async function generateSectionSummary(
  input: GenerateSectionSummaryInput
): Promise<GenerateSectionSummaryOutput> {
  return generateSectionSummaryFlow(input);
}

const generateSectionSummaryPrompt = ai.definePrompt({
  name: 'generateSectionSummaryPrompt',
  input: { schema: GenerateSectionSummaryInputSchema },
  output: { schema: GenerateSectionSummaryOutputSchema },
  prompt: `Please provide a concise summary of the following report section or chapter. Focus on the key information and main points, suitable for quick comprehension and review.

Report Section Content:
{{{sectionContent}}}

Your summary should be focused and to the point.`,
});

const generateSectionSummaryFlow = ai.defineFlow(
  {
    name: 'generateSectionSummaryFlow',
    inputSchema: GenerateSectionSummaryInputSchema,
    outputSchema: GenerateSectionSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await generateSectionSummaryPrompt(input);
    return output!;
  }
);
