import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star } from 'lucide-react';
import { packages } from '@/lib/data';
import { cn } from '@/lib/utils';
import { placeholderImages } from '@/lib/data';

export const metadata = {
  title: 'Pricing | photography',
  description: 'Find the perfect photography package for your wedding or event. We offer packages designed to suit all budgets and styles.',
};

export default function PricingPage() {
  const pricingHeroImage = placeholderImages.find(p => p.id === 'pricing-hero');

  return (
    <div className="bg-background text-foreground">
      <section className="py-12 md:py-20 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-sm font-bold uppercase tracking-wider text-accent">PRICING</p>
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Explore Phota's popular service offerings
              </h1>
            </div>
            <div className="space-y-4">
              <div className="border-l-4 border-accent pl-4">
                <p className="text-muted-foreground">
                  Discover Phota's competitive pricing for professional photography services.
                  We offer tailored packages to suit your needs, ensuring high-quality results at
                  great value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-32">
        {pricingHeroImage && (
          <Image
            src={pricingHeroImage.imageUrl}
            alt={pricingHeroImage.description}
            data-ai-hint={pricingHeroImage.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container text-center">
          <h2 className="font-headline text-5xl md:text-7xl font-bold text-white">PRICING</h2>
        </div>
      </section>
      
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {packages.map((pkg) => (
              <div key={pkg.name} className={cn('flex flex-col rounded-lg overflow-hidden border', pkg.popular ? 'border-accent' : 'border-card')}>
                <div className={cn('p-8', pkg.popular ? 'bg-accent text-accent-foreground' : 'bg-card')}>
                  {pkg.popular && (
                    <div className="text-sm font-bold uppercase tracking-wider mb-2">Best value</div>
                  )}
                  <h3 className="font-headline text-3xl">{pkg.name}</h3>
                  <div className="text-5xl font-bold my-4">{pkg.price}</div>
                  <p className="h-12">{pkg.description}</p>
                  <Button asChild className="w-full mt-6" variant={pkg.popular ? 'secondary' : 'default'}>
                    <Link href="/contact">Select</Link>
                  </Button>
                </div>
                <div className="bg-card p-8 flex-grow">
                  <ul className="space-y-4">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-4 border-b border-border pb-4">
                        <Check className="h-5 w-5 text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
