import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star } from 'lucide-react';
import { packages, addons } from '@/lib/data';
import { cn } from '@/lib/utils';

export const metadata = {
  title: 'Pricing | Moment Lens',
  description: 'Find the perfect photography package for your wedding or event. We offer packages designed to suit all budgets and styles.',
};

export default function PricingPage() {
  return (
    <>
      <section className="bg-muted">
        <div className="container px-4 md:px-6 py-12 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Our Pricing
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            We offer packages designed to suit all budgets and wedding styles.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {packages.map((pkg) => (
              <Card key={pkg.name} className={cn('flex flex-col h-full', pkg.popular && 'border-primary border-2 shadow-lg relative')}>
                {pkg.popular && (
                  <div className="absolute -top-4 right-4 bg-primary text-primary-foreground px-3 py-1 text-sm font-bold rounded-full flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline text-3xl">{pkg.name}</CardTitle>
                  <CardDescription className="text-lg font-semibold">{pkg.price}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full" variant={pkg.popular ? 'default' : 'outline'}>
                    <Link href="/contact">Book Package</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Custom Packages & Add-ons
                </h2>
                <p className="text-muted-foreground mt-4 text-lg">
                    Every celebration is unique. If our standard packages don&apos;t quite fit, we can create a custom one just for you. You can also enhance any package with our à la carte add-ons.
                </p>
                <Button asChild variant="accent" className="mt-6" size="lg">
                    <Link href="/contact">Get a Personalized Quote</Link>
                </Button>
            </div>
            <div>
                 <Card className="h-full">
                    <CardHeader>
                        <CardTitle className="font-headline">{addons.name}</CardTitle>
                         <CardDescription>{addons.price}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {addons.features.map((feature) => (
                                <li key={feature} className="flex items-start">
                                    <Check className="h-5 w-5 text-primary mr-2 mt-1 shrink-0" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                 </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
