import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { testimonials, placeholderImages } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Testimonials | Moment Lens',
  description: 'Read what our happy clients have to say about their experience with Moment Lens photography.',
};

export default function TestimonialsPage() {
  const heroImage = placeholderImages.find(p => p.id === 'portfolio-wedding2');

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
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            What Our Clients Say
          </h1>
          <p className="mx-auto max-w-[700px] text-lg md:text-xl mt-4">
            We love making our clients happy with our photography and service!
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => {
              const avatar = placeholderImages.find(p => p.id === testimonial.avatarId);
              return (
                <Card key={testimonial.name} className="flex flex-col">
                  <CardContent className="p-6 flex-grow">
                    <blockquote className="text-lg italic leading-relaxed text-center">
                      &quot;{testimonial.quote}&quot;
                    </blockquote>
                  </CardContent>
                  <CardFooter className="flex flex-col items-center justify-center gap-2 p-6 pt-0 border-t mt-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={avatar?.imageUrl} alt={testimonial.name} data-ai-hint={avatar?.imageHint} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="text-center">
                      <div className="font-semibold font-headline text-lg">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.event}</div>
                    </div>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
