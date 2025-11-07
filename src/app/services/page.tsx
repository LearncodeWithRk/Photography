
"use client";

import Image from 'next/image';
import { placeholderImages, services } from '@/lib/data';
import { CheckCircle, Aperture, Camera, Film, Image as ImageIcon, Mountain, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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
      <path d="M16.75 13.96c.25.13.4.2.46.3.05.1.06.18.02.32-.04.14-.2.28-.4.4s-.37.22-.6.28c-.24.06-.48.04-.68-.02-.2-.06-.42-.15-.68-.28-.26-.13-.5-.28-.72-.44s-.4-.3-.55-.44c-.16-.14-.3-.27-.42-.38-.12-.1-.23-.2-.32-.3s-.17-.18-.24-.25c-.07-.07-.13-.14-.18-.18-.05-.04-.1-.08-.14-.13s-.08-.08-.1-.1c-.03-.03-.05-.05-.06-.06l-.02-.02c-1.2-1.4-1.8-2.6-2-3.4-.1-.4.1-.8.4-1.1.3-.3.6-.4.8-.4h.1c.2 0 .4.1.6.3s.3.4.4.6v.1l.1.2c.1.2.2.4.3.6.1.2.2.4.3.5.1.1.1.2.2.3.1.1.1.1.2.2.2.2.3.2.4.2s.2 0 .3-.1c.1-.1.2-.2.3-.3.1-.1.2-.2.3-.4.1-.1.2-.3.2-.4.1-.1.1-.3.2-.4 0-.1.1-.3.1-.4s.1-.3.1-.4v-.1c0-.2-.1-.4-.2-.5s-.2-.3-.4-.3h-.4c-.1 0-.2 0-.3.1s-.2.1-.3.2c-.1.1-.2.2-.3.4-.1.1-.2.3-.3.5-.1.2-.2.4-.3.5s-.2.3-.3.4c-.1.1-.2.2-.3.3-.1.1-.2.1-.3.1s-.2.0-.3,0c-.1,0-.2,0-.3-.1s-.2-.1-.3-.2c-.1-.1-.2-.2-.3-.3-.1-.1-.2-.2-.4-.4-.1-.1-.3-.3-.4-.4s-.3-.3-.5-.5-.3-.3-.5-.5c-.2-.2-.3-.4-.5-.6s-.3-.4-.4-.6c-.1-.2-.2-.4-.2-.6s-.1-.4-.1-.6v-.2c0-.2.1-.4.2-.6s.2-.3.4-.5.3-.2.5-.2h.4c.2 0 .4,0 .5.1l.3.1.1.1.2.2c.1.1.2.2.3.3.1.1.2.2.2.4s.1.3.1.5.1.4.1.6.1.3.1.4c0 .1 0 .2.1.3s.1.2.1.3.1.2.2.3c.1.1.2.2.3.3s.2.1.3.1.3,0 .4-.1.3-.1.4-.2c.1-.1.2-.2.3-.3.1-.1.2-.3.3-.4.1-.1.2-.3.3-.5.1-.2.2-.4.3-.6.1-.2.2-.4.2-.6.04-.2.06-.4.06-.5.01-.2 0-.4-.1-.6s-.1-.4-.3-.5c-.1-.1-.3-.2-.5-.2h-.1c-.3 0-.6.1-.8.2-.2.2-.4.4-.5.6-.1.3-.2.6-.2.8s-.1.5-.1.7-.1.4-.1.6c-.03.2-.06.4-.1.6-.05.2-.1.4-.2.6s-.2.4-.3.5c-.2.2-.4.3-.6.4-.2.1-.5.2-.8.2s-.6.0-1-.1c-.3-.1-.6-.2-.9-.4-.3-.2-.6-.4-.8-.6s-.5-.5-.7-.8c-.2-.3-.4-.6-.5-.9-.1-.3-.2-.6-.2-1s0-.7.1-1c.1-.3.2-.6.4-.9.2-.3.4-.5.7-.7.3-.2.6-.4.9-.5s.7-.2 1-.2h.1c.3 0 .6.0.9.1.3.1.6.2.8.4.2.2.4.4.6.6.2.2.3.5.5.8.1.3.2.6.2.9.1.3.1.6.1.9s-.1.7-.2.9c-.1.3-.3.6-.5.8-.2.3-.5.5-.8.6-.3.2-.6.3-.9.4-.3.1-.6.1-.9.1-.3,0-.6,0-.9-.1s-.6-.2-.8-.3c-.3-.2-.5-.4-.7-.6-.2-.2-.4-.5-.6-.7-.1-.3-.2-.6-.3-.9 0-.3-.1-.6-.1-.9s0-.6.1-.8c.03-.3.1-.5.2-.7l.2-.5.1-.2.1-.2c0-.2.2-.4.3-.5.1-.1.3-.2.5-.3.2-.1.4-.1.6-.1.3,0,.5,0,.7.1.2.1.4.2.5.3.1.1.2.3.3.4.1.1.1.3.2.4.0.1.1.3.1.4.0.1.1.3.1.5s.1.3.1.4c0 .2.1.4.1.5.05.2.1.4.2.6.1.2.2.4.4.6.2.2.4.4.6.6.2.2.5.4.8.5.3.1.6.2.9.2.3.0.6.0.9-.1s.6-.2.8-.3c.2-.2.5-.4.7-.6.2-.2.4-.4.5-.7.1-.2.2-.5.3-.7s.1-.5.1-.7.1-.4.1-.6c0-.2,0-.4-.1-.6-.05-.2-.1-.4-.2-.6-.1-.2-.2-.4-.3-.5-.1-.2-.3-.3-.4-.4-.1-.1-.2-.1-.4-.1h-.3c-.2,0-.3.1-.5.2s-.3.3-.4.4c-.1.1-.2.3-.3.4s-.2.3-.2.4c0,.1-.1.2-.1.4s-.1.3-.1.4c0,.1,0,.3,0,.4v.2c0,.2,0,.4.1.6s.1.4.2.6c.1.2.2.4.3.5s.2.3.4.5.3.3.4.4.3.2.5.3c.1.1.3.2.5.2.2.0.4.0.6-.1.2-.05.4-.1.6-.2.2-.1.4-.2.6-.4.2-.2.4-.4.5-.6.1-.2.3-.5.3-.7.1-.2.1-.5.1-.7s0-.5-.1-.7c-.05-.3-.1-.5-.2-.7-.1-.2-.2-.4-.4-.6-.2-.2-.3-.3-.5-.4-.2-.1-.4-.2-.6-.2-.3,0-.5.0-.7.1-.2.1-.4.2-.5.3-.1.1-.3.3-.3.4-.1.1-.2.3-.2.4s-.1.3-.1.5v.4c-.2.2-.4.3-.6.4z"></path>
    </svg>
  );

export default function ServicesPage() {
    const expertImage = placeholderImages.find(p => p.id === 'expert-photographer');
    const heroImage = placeholderImages.find(p => p.id === 'portfolio-destination3');

    return (
        <div className="bg-background text-foreground">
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
                        Our Services
                    </h1>
                    <p className="mx-auto max-w-[700px] text-lg md:text-xl">
                        Discover the range of professional photography services we offer.
                    </p>
                </div>
            </section>

            <section className="bg-card">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <h1 className="font-headline text-4xl lg:text-5xl font-bold">
                                We Are Expert For <br /> Professional Photography
                            </h1>
                            <p className="text-muted-foreground">
                                There are many variations of passages of Lorem Ipsum available, but the majority have suffered
                                alteration in some form, by injected humour, or randomised words which don't look even slightly
                                believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn&apos;t
                                anything embarrassing hidden in the middle of text.
                            </p>
                            <ul className="space-y-3">
                                {['Take a look at our round up of the best shows', 'It has survived not only five centuries', 'Lorem Ipsum has been the industry standard dummy text', 'At vero eos et accusamus et iusto odio dignissimos'].map((item, index) => (
                                    <li key={index} className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-accent" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button variant="outline" asChild>
                                <Link href="/contact">Discover More</Link>
                            </Button>
                        </div>
                        <div className="relative h-[500px]">
                            {expertImage && (
                                <>
                                    <Image
                                        src={expertImage.imageUrl}
                                        alt={expertImage.description}
                                        data-ai-hint={expertImage.imageHint}
                                        fill
                                        className="object-cover rounded-lg"
                                    />
                                    <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-6 rounded-lg w-48 text-center">
                                        <div className="font-headline text-5xl font-bold">25+</div>
                                        <div className="text-sm">Years Of Experience</div>
                                    </div>
                                </>
                            )}
                             <div className="absolute -top-4 -right-4 w-20 h-20 bg-dots"></div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-background">
                <div className="container">
                    <div className="text-center mb-12">
                        <h2 className="font-headline text-4xl lg:text-5xl font-bold">Best Services</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
                            It is a long established fact that a reader will be distracted by the readable
                            content of a page when looking at its layout.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => {
                            const Icon = {
                                aperture: Aperture,
                                camera: Camera,
                                image: ImageIcon,
                                mountain: Mountain,
                                video: Video,
                                film: Film,
                            }[service.icon] || Aperture;
                            const whatsappLink = `https://api.whatsapp.com/send?phone=919599695872&text=${encodeURIComponent(`I'm interested in the ${service.title} service.`)}`;
                            return (
                                <Card key={index} className="bg-card text-card-foreground p-6 text-left relative overflow-hidden group">
                                     <div className="absolute bottom-0 right-0 w-24 h-24 bg-accent/10 rounded-tl-full transition-transform duration-500 transform group-hover:scale-[8]"></div>
                                    <div className="relative z-10 flex flex-col h-full">
                                        {Icon && <Icon className="w-12 h-12 text-accent mb-4" />}
                                        <CardTitle className="font-headline text-2xl mb-2">{service.title}</CardTitle>
                                        <CardContent className="p-0 text-muted-foreground flex-grow">
                                            <p>{service.description}</p>
                                        </CardContent>
                                        <div className="mt-4 flex flex-col sm:flex-row gap-2">
                                            <Button variant="outline" asChild className="flex-1">
                                                <Link href="/contact" >Learn More</Link>
                                            </Button>
                                            <Button asChild className="flex-1" variant="accent">
                                                <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
                                                    <WhatsAppIcon className="mr-2 h-5 w-5" /> Book on WhatsApp
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </section>
            <style jsx>{`
                .bg-dots {
                    background-image: radial-gradient(hsl(var(--muted-foreground) / 0.5) 1px, transparent 1px);
                    background-size: 10px 10px;
                }
            `}</style>
        </div>
    );
}
