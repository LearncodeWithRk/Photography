'use client';

import { useState } from 'react';
import { suggestPortfolioCategories } from '@/ai/flows/ai-suggest-portfolio-categories';
import { portfolio } from '@/lib/data';
import type { SuggestPortfolioCategoriesOutput } from '@/ai/flows/ai-suggest-portfolio-categories';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import { Spinner } from '@/components/ui/spinner';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { FileUp, Sparkles } from 'lucide-react';

async function imageToDataUri(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch image: ${response.statusText}`);
  const blob = await response.blob();
  const buffer = await blob.arrayBuffer();
  const base64 = Buffer.from(buffer).toString('base64');
  return `data:${blob.type};base64,${base64}`;
}

async function getCategorySuggestions(photoDataUri: string): Promise<SuggestPortfolioCategoriesOutput> {
  'use server';
  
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

export default function StyleGuidePage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setSuggestions(null);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyze = async () => {
    if (!preview) return;

    setLoading(true);
    setError(null);
    setSuggestions(null);

    try {
      const result = await getCategorySuggestions(preview);
      setSuggestions(result.suggestedCategories);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <section className="bg-muted/40">
        <div className="container px-4 md:px-6 py-12 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            AI Style Guide
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Upload a new photo to get category suggestions based on your existing portfolio&apos;s style.
            </p>
        </div>
    </section>
    <section>
        <div className="container px-4 md:px-6">
            <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                <CardTitle>Portfolio Photo Analyzer</CardTitle>
                <CardDescription>
                    Choose an image file and let our AI suggest where it belongs.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                <div className="space-y-2">
                    <label htmlFor="photo-upload" className="font-medium">Upload Photo</label>
                    <Input id="photo-upload" type="file" accept="image/*" onChange={handleFileChange} />
                </div>

                {preview && (
                    <div className="space-y-6">
                        <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                            <Image src={preview} alt="Uploaded preview" fill className="object-contain" />
                        </div>
                        <Button onClick={handleAnalyze} disabled={loading || !file} className="w-full" size="lg" variant="accent">
                            {loading ? <Spinner className="mr-2" /> : <Sparkles className="mr-2 h-4 w-4" />}
                            {loading ? 'Analyzing...' : 'Analyze Photo'}
                        </Button>
                    </div>
                )}
                
                {error && (
                    <Alert variant="destructive">
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {suggestions && (
                    <div className="space-y-4">
                        <h3 className="font-headline text-xl font-semibold">AI Suggestions</h3>
                        <p className="text-muted-foreground">This photo seems to fit well in the following categories:</p>
                        <div className="flex flex-wrap gap-2">
                            {suggestions.map(cat => (
                                <Badge key={cat} variant="secondary" className="text-base px-3 py-1 capitalize">{cat}</Badge>
                            ))}
                        </div>
                    </div>
                )}
                </CardContent>
            </Card>
            </div>
        </div>
    </section>
    </>
  );
}
