'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting portfolio categories for new images based on style and content.
 * 
 * - suggestPortfolioCategories - A function that suggests portfolio categories for a given image.
 * - SuggestPortfolioCategoriesInput - The input type for the suggestPortfolioCategories function.
 * - SuggestPortfolioCategoriesOutput - The return type for the suggestPortfolioCategories function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPortfolioCategoriesInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to categorize, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  portfolioExamples: z
    .array(z.object({category: z.string(), exampleDataUri: z.string()}))
    .describe(
      'Example images for each category, as data URIs.  Must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
});
export type SuggestPortfolioCategoriesInput = z.infer<
  typeof SuggestPortfolioCategoriesInputSchema
>;

const SuggestPortfolioCategoriesOutputSchema = z.object({
  suggestedCategories: z
    .array(z.string())
    .describe('The categories the image is most likely to belong to.'),
});
export type SuggestPortfolioCategoriesOutput = z.infer<
  typeof SuggestPortfolioCategoriesOutputSchema
>;

export async function suggestPortfolioCategories(
  input: SuggestPortfolioCategoriesInput
): Promise<SuggestPortfolioCategoriesOutput> {
  return suggestPortfolioCategoriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPortfolioCategoriesPrompt',
  input: {schema: SuggestPortfolioCategoriesInputSchema},
  output: {schema: SuggestPortfolioCategoriesOutputSchema},
  prompt: `You are an expert photographer assistant.  Given a portfolio of images with categories, you will suggest the most appropriate categories for a new image.

Portfolio Examples:
{{#each portfolioExamples}}
Category: {{this.category}}
Image: {{media url=this.exampleDataUri}}
{{/each}}

New Image: {{media url=photoDataUri}}

Suggest the most appropriate categories for the new image.`,
});

const suggestPortfolioCategoriesFlow = ai.defineFlow(
  {
    name: 'suggestPortfolioCategoriesFlow',
    inputSchema: SuggestPortfolioCategoriesInputSchema,
    outputSchema: SuggestPortfolioCategoriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
