import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/data';
import { CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'About | Moment Lens',
  description: 'Learn more about the photographer behind Moment Lens, their style, and their passion for capturing unforgettable moments.',
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-muted">
        <div className="container px-4 md:px-6 py-12 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            About Moment Lens
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            The story, passion, and person behind the lens.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-2 flex justify-center">
              <Image
                src={placeholderImages.find(p => p.id === 'about')?.imageUrl || ''}
                alt={placeholderImages.find(p => p.id === 'about')?.description || ''}
                data-ai-hint={placeholderImages.find(p => p.id === 'about')?.imageHint}
                width={400}
                height={400}
                className="rounded-full object-cover aspect-square shadow-lg"
              />
            </div>
            <div className="lg:col-span-3 space-y-6">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Hi, I’m Alex, the eye behind Moment Lens.
              </h2>
              <p className="text-muted-foreground text-lg">
                For over a decade, I've had the privilege of turning fleeting moments into timeless memories. My journey into photography began with a simple love for storytelling. I discovered that a single photograph could capture a novel's worth of emotion, love, and history.
              </p>
              <p className="text-muted-foreground text-lg">
                Today, I specialize in wedding and event photography, where I blend a creative, documentary style with classic portraiture. My goal is to capture the authentic, candid moments of your day—the laughter, the tears, the quiet glances—as well as the beautiful, composed portraits you'll treasure for a lifetime.
              </p>
              <Button asChild size="lg" variant="accent">
                <Link href="/contact">Let&apos;s Tell Your Story</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">My Photography Style</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
              Creative, candid, and timeless.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
            <div className="flex flex-col items-center text-center p-4">
              <CheckCircle className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-headline text-xl font-bold">Candid & Documentary</h3>
              <p className="text-muted-foreground mt-2">Capturing the real, unposed moments as they happen naturally.</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <CheckCircle className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-headline text-xl font-bold">Cinematic & Editorial</h3>
              <p className="text-muted-foreground mt-2">Creating artistic, story-driven images with a high-end, magazine-like feel.</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
               <CheckCircle className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-headline text-xl font-bold">Timeless Portraits</h3>
              <p className="text-muted-foreground mt-2">Crafting classic, elegant portraits of you and your loved ones.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
