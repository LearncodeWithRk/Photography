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

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16.75 13.96c.25.13.4.2.46.3.05.1.06.18.02.32-.04.14-.2.28-.4.4s-.37.22-.6.28c-.24.06-.48.04-.68-.02-.2-.06-.42-.15-.68-.28-.26-.13-.5-.28-.72-.44s-.4-.3-.55-.44c-.16-.14-.3-.27-.42-.38-.12-.1-.23-.2-.32-.3s-.17-.18-.24-.25c-.07-.07-.13-.14-.18-.18-.05-.04-.1-.08-.14-.13s-.08-.08-.1-.1c-.03-.03-.05-.05-.06-.06l-.02-.02c-1.2-1.4-1.8-2.6-2-3.4-.1-.4.1-.8.4-1.1.3-.3.6-.4.8-.4h.1c.2 0 .4.1.6.3s.3.4.4.6v.1l.1.2c.1.2.2.4.3.6.1.2.2.4.3.5.1.1.1.2.2.3.1.1.1.1.2.2.2.2.3.2.4.2s.2 0 .3-.1c.1-.1.2-.2.3-.3.1-.1.2-.2.3-.4.1-.1.2-.3.2-.4.1-.1.1-.3.2-.4 0-.1.1-.3.1-.4s.1-.3.1-.4v-.1c0-.2-.1-.4-.2-.5s-.2-.3-.4-.3h-.4c-.1 0-.2 0-.3.1s-.2.1-.3.2c-.1.1-.2.2-.3.4-.1.1-.2.3-.3.5-.1.2-.2.4-.3.5s-.2.3-.3.4c-.1.1-.2.2-.3.3-.1.1-.2.1-.3.1s-.2.0-.3,0c-.1,0-.2,0-.3-.1s-.2-.1-.3-.2c-.1-.1-.2-.2-.3-.3-.1-.1-.2-.2-.4-.4-.1-.1-.3-.3-.4-.4s-.3-.3-.5-.5-.3-.3-.5-.5c-.2-.2-.3-.4-.5-.6s-.3-.4-.4-.6c-.1-.2-.2-.4-.2-.6s-.1-.4-.1-.6v-.2c0-.2.1-.4.2-.6s.2-.3.4-.5.3-.2.5-.2h.4c.2 0 .4,0 .5.1l.3.1.1.1.2.2c.1.1.2.2.3.3.1.1.2.2.2.4s.1.3.1.5.1.4.1.6.1.3.1.4c0 .1 0 .2.1.3s.1.2.1.3.1.2.2.3c.1.1.2.2.3.3s.2.1.3.1.3,0 .4-.1.3-.1.4-.2c.1-.1.2-.2.3-.3.1-.1.2-.3.3-.4.1-.1.2-.3.3-.5.1-.2.2-.4.3-.6.1-.2.2-.4.2-.6.04-.2.06-.4.06-.5.01-.2 0-.4-.1-.6s-.1-.4-.3-.5c-.1-.1-.3-.2-.5-.2h-.1c-.3 0-.6.1-.8.2-.2.2-.4.4-.5.6-.1.3-.2.6-.2.8s-.1.5-.1.7-.1.4-.1.6c-.03.2-.06.4-.1.6-.05.2-.1.4-.2.6s-.2.4-.3.5c-.2.2-.4.3-.6.4-.2.1-.5.2-.8.2s-.6.0-1-.1c-.3-.1-.6-.2-.9-.4-.3-.2-.6-.4-.8-.6s-.5-.5-.7-.8c-.2-.3-.4-.6-.5-.9-.1-.3-.2-.6-.2-1s0-.7.1-1c.1-.3.2-.6.4-.9.2-.3.4-.5.7-.7.3-.2.6-.4.9-.5s.7-.2 1-.2h.1c.3 0 .6.0.9.1.3.1.6.2.8.4.2.2.4.4.6.6.2.2.3.5.5.8.1.3.2.6.2.9.1.3.1.6.1.9s-.1.7-.2.9c-.1.3-.3.6-.5.8-.2.3-.5.5-.8.6-.3.2-.6.3-.9.4-.3.1-.6.1-.9.1-.3,0-.6,0-.9-.1s-.6-.2-.8-.3c-.3-.2-.5-.4-.7-.6-.2-.2-.4-.5-.6-.7-.1-.3-.2-.6-.3-.9 0-.3-.1-.6-.1-.9s0-.6.1-.8c.03-.3.1-.5.2-.7l.2-.5.1-.2.1-.2c0-.2.2-.4.3-.5.1-.1.3-.2.5-.3.2-.1.4-.1.6-.1.3,0,.5,0,.7.1.2.1.4.2.5.3.1.1.2.3.3.4.1.1.1.3.2.4.0.1.1.3.1.4.0.1.1.3.1.5s.1.3.1.4c0 .2.1.4.1.5.05.2.1.4.2.6.1.2.2.4.4.6.2.2.4.4.6.6.2.2.5.4.8.5.3.1.6.2.9.2.3.0.6.0.9-.1s.6-.2.8-.3c.2-.2.5-.4.7-.6.2-.2.4-.4.5-.7.1-.2.2-.5.3-.7s.1-.5.1-.7s0-.5-.1-.7c-.05-.3-.1-.5-.2-.7-.1-.2-.2-.4-.4-.6-.2-.2-.3-.3-.5-.4-.2-.1-.4-.2-.6-.2-.3,0-.5.0-.7.1-.2.1-.4.2-.5.3-.1.1-.3.3-.3.4-.1.1-.2.3-.2.4s-.1.3-.1.5v.4c-.2.2-.4.3-.6.4z"></path>
    </svg>
  );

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
            {packages.map((pkg) => {
                const whatsappLink = `https://api.whatsapp.com/send?phone=919599695872&text=${encodeURIComponent(`I'm interested in the ${pkg.name} package for ${pkg.price}.`)}`;
                return (
                    <div key={pkg.name} className={cn('flex flex-col rounded-lg overflow-hidden border', pkg.popular ? 'border-accent' : 'border-card')}>
                        <div className={cn('p-8', pkg.popular ? 'bg-accent text-accent-foreground' : 'bg-card')}>
                        {pkg.popular && (
                            <div className="text-sm font-bold uppercase tracking-wider mb-2">Best value</div>
                        )}
                        <h3 className="font-headline text-3xl">{pkg.name}</h3>
                        <div className="text-5xl font-bold my-4">{pkg.price}</div>
                        <p className="h-12">{pkg.description}</p>
                        <Button asChild className="w-full mt-6" variant={pkg.popular ? 'secondary' : 'accent'}>
                            <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
                                <WhatsAppIcon className="mr-2 h-5 w-5" /> Book on WhatsApp
                            </Link>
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
                );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
