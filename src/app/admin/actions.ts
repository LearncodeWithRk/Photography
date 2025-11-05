'use server';

import { suggestPortfolioCategories } from '@/ai/flows/ai-suggest-portfolio-categories';
import { portfolio } from '@/lib/data';
import type { SuggestPortfolioCategoriesOutput } from '@/ai/flows/ai-suggest-portfolio-categories';

async function imageToDataUri(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch image: ${response.statusText}`);
  const blob = await response.blob();
  const buffer = await blob.arrayBuffer();
  const base64 = Buffer.from(buffer).toString('base64');
  return `data:${blob.type};base64,${base64}`;
}

export async function getCategorySuggestions(photoDataUri: string): Promise<SuggestPortfolioCategoriesOutput> {
  const uniqueCategories = [...new Set(portfolio.map(p => p.category))];
  const portfolioExamples = await Promise.all(
    uniqueCategories.map(async (category) => {
      const image = portfolio.find(p => p.category === category);
      if (!image) {
        // This should not happen if data is consistent
        throw new Error(`No example found for category: ${category}`);
      }
      const exampleDataUri = await imageToDataUri(image.imageUrl);
      return { category, exampleDataUri };
    })
  );

  const result = await suggestPortfolioCategories({
    photoDataUri,
    portfolioExamples,
  });
  return result;
}
