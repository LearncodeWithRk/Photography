import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Camera,
  Heart,
  Calendar,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { placeholderImages, testimonials as allTestimonials } from '@/lib/data';
import { cn } from '@/lib/utils';

const services = [
  {
    title: 'Basic Wedding Package',
    description: 'Coverage for the ceremony and reception, 200+ edited photos, and a secure online gallery.',
    icon: <Heart className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Premium Wedding Package',
    description: 'Full-day coverage, 400+ photos, an engagement shoot, a luxury album, and a 1-minute highlight video.',
    icon: <Camera className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Destination Wedding',
    description: 'A custom package tailored for weddings abroad, including travel and multiple-day coverage.',
    icon: <Calendar className="h-8 w-8 text-primary" />,
  },
];

const testimonials = allTestimonials.slice(0, 2);

const portfolioHighlights = placeholderImages.filter(p => p.id.startsWith('portfolio-wedding') || p.id.startsWith('portfolio-engagement')).slice(0, 6);

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full h-[80vh] min-h-[500px] flex items-center justify-center text-center">
        <Image
          src={placeholderImages.find(p => p.id === 'hero')?.imageUrl || ''}
          alt={placeholderImages.find(p => p.id === 'hero')?.description || ''}
          data-ai-hint={placeholderImages.find(p => p.id === 'hero')?.imageHint}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 container px-4 md:px-6 text-white">
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Capturing the Moments That Matter
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl">
              Creative Wedding & Event Photography to Make Your Special Day Unforgettable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="accent">
                <Link href="/contact">Book a Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black">
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-4">
            <Badge variant="outline">About Me</Badge>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Hi, I’m Alex.
            </h2>
            <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              I&apos;m a passionate photographer with over 10 years of experience in capturing beautiful weddings, intimate moments, and unforgettable events. My style blends creative, candid shots with timeless portraits, ensuring that every photo tells a unique story.
            </p>
            <Button asChild>
              <Link href="/about">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="flex justify-center">
            <Image
              src={placeholderImages.find(p => p.id === 'about')?.imageUrl || ''}
              alt={placeholderImages.find(p => p.id === 'about')?.description || ''}
              data-ai-hint={placeholderImages.find(p => p.id === 'about')?.imageHint}
              width={500}
              height={500}
              className="rounded-full object-cover aspect-square"
            />
          </div>
        </div>
      </section>

      <section id="portfolio" className="bg-muted">
        <div className="container px-4 md:px-6 space-y-8">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Work</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Browse through our gallery to see the magic we create.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {portfolioHighlights.map((image, index) => (
              <Link key={image.id} href="/portfolio" className={cn("group relative overflow-hidden rounded-lg", index > 2 ? "hidden md:block" : "")}>
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  data-ai-hint={image.imageHint}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white font-semibold">View Gallery</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Button asChild variant="accent">
              <Link href="/portfolio">Explore Full Portfolio <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="services" className="container px-4 md:px-6">
        <div className="text-center space-y-4">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Services</h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
            Tailored Packages for Your Big Day
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col">
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="font-headline mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-center text-muted-foreground">{service.description}</p>
              </CardContent>
              <CardFooter className="justify-center">
                <Button asChild variant="outline">
                  <Link href="/pricing">View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section id="testimonials" className="bg-[#18181b] text-white">
        <div className="container px-4 md:px-6 space-y-8">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Our Clients Say</h2>
            <p className="mx-auto max-w-[700px] text-gray-400 md:text-xl/relaxed">
              We love making our clients happy with our photography and service!
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => {
              const avatar = placeholderImages.find(p => p.id === testimonial.avatarId);
              return (
                <Card key={testimonial.name} className="bg-zinc-800/50 border-zinc-700/50 text-white">
                  <CardContent className="p-6">
                    <blockquote className="text-lg italic leading-relaxed">&quot;{testimonial.quote}&quot;</blockquote>
                  </CardContent>
                  <CardFooter className="flex items-center gap-4 p-6 pt-0">
                    <Avatar>
                      <AvatarImage src={avatar?.imageUrl} alt={testimonial.name} data-ai-hint={avatar?.imageHint} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">{testimonial.event}</div>
                    </div>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
          <div className="text-center">
             <Button asChild variant="accent">
                <Link href="/testimonials">Read More Testimonials</Link>
              </Button>
          </div>
        </div>
      </section>

      <section id="cta" className="container px-4 md:px-6 text-center">
        <div className="bg-card text-card-foreground rounded-lg p-8 md:p-12 space-y-4 border">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Let&apos;s Create Your Perfect Story Together</h2>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Ready to capture your special moments? Get in touch to schedule a free consultation.
          </p>
          <Button asChild size="lg" variant="accent">
            <Link href="/contact">Book a Session Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
