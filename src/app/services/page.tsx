
"use client";

import Image from 'next/image';
import { placeholderImages, services } from '@/lib/data';
import { CheckCircle, Aperture, Camera, Film, Image as ImageIcon, Mountain, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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
                            return (
                                <Card key={index} className="bg-card text-card-foreground p-6 text-left relative overflow-hidden group">
                                     <div className="absolute bottom-0 right-0 w-24 h-24 bg-accent/10 rounded-tl-full transition-transform duration-500 transform group-hover:scale-[8]"></div>
                                    <div className="relative z-10">
                                        {Icon && <Icon className="w-12 h-12 text-accent mb-4" />}
                                        <CardTitle className="font-headline text-2xl mb-2">{service.title}</CardTitle>
                                        <CardContent className="p-0 text-muted-foreground">
                                            <p>{service.description}</p>
                                            <Link href="/contact" className="text-accent font-semibold mt-4 inline-block hover:underline">Learn More</Link>
                                        </CardContent>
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
