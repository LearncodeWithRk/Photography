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
import { MapPin, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function PortfolioPage() {
  const [filter, setFilter] = useState<PortfolioImage['category'] | 'all'>('all');

  const categories: (PortfolioImage['category'] | 'all')[] = ['all', 'weddings', 'engagements', 'events', 'destination'];

  const filteredImages = portfolio.filter(image => filter === 'all' || image.category === filter);

  return (
    <>
      <section className="bg-muted">
        <div className="container px-4 md:px-6 py-12 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Our Portfolio
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Explore our photography sessions from weddings, engagements, events, and more.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="flex justify-center mb-8">
            <div className="bg-muted rounded-lg p-1.5 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={filter === category ? 'accent' : 'ghost'}
                  onClick={() => setFilter(category)}
                  className="capitalize rounded-md px-4 py-2 text-sm font-medium transition-colors"
                >
                  {category === 'weddings' ? 'Wedding' : 
                   category === 'engagements' ? 'Engagement' :
                   category === 'events' ? 'Corporate' :
                   category === 'destination' ? 'Business' : 
                   'All'}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map(image => (
              <Dialog key={image.id}>
                <DialogTrigger asChild>
                  <div className="group relative overflow-hidden rounded-lg cursor-pointer aspect-w-1 aspect-h-1">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      fill
                      className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="p-3 bg-white/20 rounded-full">
                        <Plus className="h-8 w-8 text-white" />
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
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
