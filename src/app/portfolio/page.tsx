import Image from 'next/image';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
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

export const metadata = {
  title: 'Portfolio | Moment Lens',
  description: 'Explore our portfolio of wedding, engagement, event, and destination photography.',
};

const PortfolioGrid = ({ category }: { category: PortfolioImage['category'] }) => {
  const images = portfolio.filter(image => image.category === category);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map(image => (
        <Dialog key={image.id}>
          <DialogTrigger asChild>
            <div className="group relative overflow-hidden rounded-lg cursor-pointer aspect-w-4 aspect-h-3">
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white font-semibold">View Photo</span>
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
  );
};

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-muted">
        <div className="container px-4 md:px-6 py-12 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Our Latest Work
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Explore our photography sessions from weddings, engagements, events, and more.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="weddings" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="weddings">Weddings</TabsTrigger>
              <TabsTrigger value="engagements">Engagements</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
              <TabsTrigger value="destination">Destination</TabsTrigger>
            </TabsList>
            <TabsContent value="weddings">
              <PortfolioGrid category="weddings" />
            </TabsContent>
            <TabsContent value="engagements">
              <PortfolioGrid category="engagements" />
            </TabsContent>
            <TabsContent value="events">
              <PortfolioGrid category="events" />
            </TabsContent>
            <TabsContent value="destination">
              <PortfolioGrid category="destination" />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}
