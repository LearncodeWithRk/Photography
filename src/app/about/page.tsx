import Image from 'next/image';
import { placeholderImages } from '@/lib/data';
import { Camera, Mountain, Briefcase, Heart } from 'lucide-react';

export const metadata = {
  title: 'About | Moment Lens',
  description: 'Learn more about the photographer behind Moment Lens, their style, and their passion for capturing unforgettable moments.',
};

const skills = [
  {
    icon: <Camera className="w-8 h-8 text-accent" />,
    title: 'Portraits',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    icon: <Mountain className="w-8 h-8 text-accent" />,
    title: 'Landscapes',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    icon: <Briefcase className="w-8 h-8 text-accent" />,
    title: 'Commercial / Corporate',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
  {
    icon: <Heart className="w-8 h-8 text-accent" />,
    title: 'Weddings',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  },
];

const clients = [
    { name: 'Vant Garde', logoUrl: 'https://picsum.photos/seed/vant/150/50' },
    { name: 'Fastlane', logoUrl: 'https://picsum.photos/seed/fastlane/150/50' },
    { name: 'Lily\'s Flowers', logoUrl: 'https://picsum.photos/seed/lily/150/50' },
    { name: 'Golden', logoUrl: 'https://picsum.photos/seed/golden/150/50' },
    { name: 'Designlovers', logoUrl: 'https://picsum.photos/seed/design/150/50' },
    { name: 'Geekheaven', logoUrl: 'https://picsum.photos/seed/geek/150/50' },
];

const featuredProjects = placeholderImages.filter(p => p.id.startsWith('featured-'));

export default function AboutPage() {
  const aboutImage1 = placeholderImages.find(p => p.id === 'about-photographer-1');
  const aboutImage2 = placeholderImages.find(p => p.id === 'about-photographer-2');
  const skillset1 = placeholderImages.find(p => p.id === 'skillset-1');
  const skillset2 = placeholderImages.find(p => p.id === 'skillset-2');
  const skillset3 = placeholderImages.find(p => p.id === 'skillset-3');

  return (
    <div className="bg-background text-foreground">
      <section className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="grid grid-cols-2 gap-4">
             <div className="col-span-2">
                {aboutImage1 && (
                    <Image
                        src={aboutImage1.imageUrl}
                        alt={aboutImage1.description}
                        data-ai-hint={aboutImage1.imageHint}
                        width={550}
                        height={367}
                        className="rounded-lg object-cover"
                    />
                )}
             </div>
             <div className="col-span-2">
                {aboutImage2 && (
                    <Image
                        src={aboutImage2.imageUrl}
                        alt={aboutImage2.description}
                        data-ai-hint={aboutImage2.imageHint}
                        width={550}
                        height={367}
                        className="rounded-lg object-cover"
                    />
                )}
             </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
                <span className="text-sm font-bold uppercase tracking-wider text-accent">About Me</span>
                <h1 className="font-headline text-4xl lg:text-5xl font-bold">Hi! My name is John Doe, I&apos;m a photographer.</h1>
            </div>
            <div className="space-y-4 text-muted-foreground">
                <p>Nunc pulvinar sagittis turpis, eleifend ultrices magna pharetra vitae. Vivamus in metus ligula. Cras vitae dolor vel tellus laoreet mattis. Donec quis aliquet lorem, ac dapibus velit.</p>
                <p>Mauris accumsan quis purus ut pretium. Suspendisse nunc magna, mollis vel pellentesque quis, consectetur eget neque. Phasellus posuere lacus lacus. Nunc consectetur, nulla at sagittis aliquam, velit diam molestie quam, nec congue orci odio vitae leo. Praesent id purus neque. Integer ultricies, quam vel sagittis dictum, risus felis placerat erat, ac volutpat orci lacus vel velit.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
                <div className="space-y-2">
                    <span className="text-sm font-bold uppercase tracking-wider text-accent">My Skillset</span>
                    <h2 className="font-headline text-3xl lg:text-4xl font-bold">I&apos;m very talented. Check what I can do!</h2>
                </div>
                <div className="grid grid-cols-2 gap-8 pt-4">
                    {skills.map(skill => (
                        <div key={skill.title} className="flex gap-4">
                            {skill.icon}
                            <div>
                                <h3 className="font-headline text-xl font-bold mb-1">{skill.title}</h3>
                                <p className="text-muted-foreground text-sm">{skill.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {skillset1 && (
                    <div className="col-span-2">
                        <Image src={skillset1.imageUrl} alt={skillset1.description} data-ai-hint={skillset1.imageHint} width={550} height={367} className="rounded-lg object-cover"/>
                    </div>
                )}
                {skillset2 && (
                    <Image src={skillset2.imageUrl} alt={skillset2.description} data-ai-hint={skillset2.imageHint} width={267} height={178} className="rounded-lg object-cover w-full h-auto"/>
                )}
                {skillset3 && (
                    <Image src={skillset3.imageUrl} alt={skillset3.description} data-ai-hint={skillset3.imageHint} width={267} height={178} className="rounded-lg object-cover w-full h-auto"/>
                )}
            </div>
        </div>
      </section>

      <section className="container text-center">
         <span className="text-sm font-bold uppercase tracking-wider text-accent">I Was Working With</span>
         <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12 mt-8">
            {clients.map(client => (
                <Image key={client.name} src={client.logoUrl} alt={client.name} width={100} height={30} className="grayscale brightness-200 invert contrast-200 object-contain" />
            ))}
         </div>
      </section>

      <section className="container">
        <div className="text-center mb-12">
            <span className="text-sm font-bold uppercase tracking-wider text-accent">Featured Projects</span>
            <h2 className="font-headline text-3xl lg:text-4xl font-bold mt-2">A Glimpse of My Work</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredProjects.map(image => (
                <div key={image.id} className="overflow-hidden rounded-lg">
                    <Image
                        src={image.imageUrl}
                        alt={image.description}
                        data-ai-hint={image.imageHint}
                        width={400}
                        height={500}
                        className="w-full h-full object-cover"
                    />
                </div>
            ))}
        </div>
      </section>

    </div>
  );
}
