import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Instagram, Facebook, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import Image from 'next/image';
import { placeholderImages } from '@/lib/data';

export const metadata = {
  title: 'Contact | Moment Lens',
  description: 'Get in touch with Moment Lens to discuss your wedding or event photography needs.',
};

const PinterestIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4c-5 0-9 4-9 9 0 3.5 2 6.5 5 8 .5-2 .5-3.5 0-5-.5-1-1-2.5-1-3.5 0-2.5 1.5-4.5 4-4.5 2 0 3 1.5 3 3 0 2-1 4-1.5 5.5-.5 2 1.5 3.5 3.5 3.5 4 0 6-3.5 6-7.5 0-4-3-7-7-7" />
    </svg>
  );

export default function ContactPage() {
  const heroImage = placeholderImages.find(p => p.id === 'portfolio-destination2');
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
        <div className="relative z-10 text-center text-white space-y-4 container">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Get In Touch
          </h1>
          <p className="mx-auto max-w-[700px] text-lg md:text-xl">
            We’d love to hear from you and discuss how we can help capture your special day!
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter mb-6">Send a Message</h2>
              <ContactForm />
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="font-headline text-2xl font-bold tracking-tighter mb-4">Contact Details</h3>
                <div className="space-y-4 text-lg">
                  <a href="mailto:hello@momentlens.com" className="flex items-center gap-4 hover:text-primary transition-colors">
                    <Mail className="h-6 w-6 text-muted-foreground" />
                    <span>hello@momentlens.com</span>
                  </a>
                  <a href="tel:+1234567890" className="flex items-center gap-4 hover:text-primary transition-colors">
                    <Phone className="h-6 w-6 text-muted-foreground" />
                    <span>(123) 456-7890</span>
                  </a>
                  <div className="flex items-center gap-4">
                    <MapPin className="h-6 w-6 text-muted-foreground" />
                    <span>New York, NY</span>
                  </div>
                </div>
              </div>
               <div>
                <h3 className="font-headline text-2xl font-bold tracking-tighter mb-4">Follow Us</h3>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" asChild>
                    <Link href="#" aria-label="Instagram">
                        <Instagram className="h-6 w-6" />
                    </Link>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                    <Link href="#" aria-label="Facebook">
                        <Facebook className="h-6 w-6" />
                    </Link>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                    <Link href="#" aria-label="Pinterest">
                        <PinterestIcon className="h-6 w-6" />
                    </Link>
                    </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
