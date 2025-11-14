'use client';

import { useState } from 'react';
import Image from 'next/image';
import { portfolio } from '@/lib/data';
import type { PortfolioImage } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { placeholderImages } from '@/lib/data';


export default function PortfolioPage() {
  const [filter, setFilter] = useState<PortfolioImage['category'] | 'all'>('all');

  const categories: (PortfolioImage['category'] | 'all')[] = ['all', 'weddings', 'engagements', 'corporate', 'business'];

  const filteredImages = portfolio.filter(image => filter === 'all' || image.category === filter);
  const heroImage = placeholderImages.find(p => p.id === 'portfolio-wedding3');

  const masonryImages = [
    ...filteredImages.slice(0, 1), // Tall image
    ...filteredImages.slice(1, 3), // Two standard images
    ...filteredImages.slice(3, 5), // Two standard images
    ...filteredImages.slice(5, 6), // Tall image
    ...filteredImages.slice(6, 9)  // Three standard images
  ].filter(Boolean); // Ensure no undefined images are in the array

  return (
    <>
      <section className="relative h-[50vh] bg-background text-foreground flex items-center justify-center">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                fill
                className="object-cover object-center"
            />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center text-white space-y-2">
          <h1 className="font-headline text-5xl md:text-7xl font-bold">Gallery Full Width</h1>
          <p className="text-lg">
            <Link href="/" className="hover:underline">Home</Link> / <span>Gallery</span>
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="flex justify-between items-center mb-8 flex-wrap">
            <div>
              <p className='text-sm uppercase text-accent font-bold'>it's our great ideas</p>
              <h2 className="font-headline text-4xl font-bold">From Our Gallery</h2>
            </div>
            <div className="flex flex-wrap gap-4 md:gap-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={cn(
                    "capitalize text-sm font-medium transition-colors pb-1",
                    filter === category ? 'text-accent border-b-2 border-accent' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-fr gap-4">
              {masonryImages.map((image, index) => {
                  if (!image) return null;
                  const isTall = index === 0 || index === 5;
                  return (
                    <Dialog key={`${image.id}-${index}`}>
                        <DialogTrigger asChild>
                        <div className={cn(
                            "group relative overflow-hidden rounded-lg cursor-pointer w-full h-full",
                            isTall ? "md:col-span-1 col-span-2 row-span-2" : "col-span-1 row-span-1",
                            "min-h-[250px]"
                        )}>
                            <Image
                                src={image.imageUrl}
                                alt={image.description}
                                data-ai-hint={image.imageHint}
                                fill
                                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20 flex items-end justify-start p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                               <div className="bg-background/80 p-4 rounded-md text-sm">
                                  <h3 className="font-bold">{image.title}</h3>
                                  <p className="text-muted-foreground">{image.category}</p>
                               </div>
                            </div>
                        </div>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl">
                        <DialogHeader>
                            <DialogTitle className="font-headline">{image.title}</DialogTitle>
                            <DialogDescription className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" /> {image.location}
                            </DialogDescription>
                        </DialogHeader>
                        <div className="relative mt-4 aspect-[4/3]">
                            <Image
                            src={image.imageUrl}
                            alt={image.description}
                            fill
                            className="rounded-md object-contain"
                            />
                        </div>
                        </DialogContent>
                    </Dialog>
                  )
              })}
          </div>
        </div>
      </section>
    </>
  );
}
