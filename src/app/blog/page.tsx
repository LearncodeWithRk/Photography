import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { blogPosts, placeholderImages } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Blog | photography',
  description: 'Explore our latest blog posts with tips on wedding planning, photography advice, and behind-the-scenes stories.',
};

export default function BlogPage() {
  const heroImage = placeholderImages.find(p => p.id === 'blog2');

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
            Tips & Insights
          </h1>
          <p className="mx-auto max-w-[700px] text-lg md:text-xl">
            Explore our latest blog posts with tips on wedding planning, photography advice, and behind-the-scenes stories.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => {
              const image = placeholderImages.find(p => p.id === post.imageId);
              return (
                <Link href={`/blog/${post.slug}`} key={post.slug} className="group">
                  <Card className="overflow-hidden h-full flex flex-col">
                    {image && (
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={image.imageUrl}
                          alt={post.title}
                          data-ai-hint={image.imageHint}
                          fill
                          className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline group-hover:text-primary transition-colors">{post.title}</CardTitle>
                      <p className="text-sm text-muted-foreground pt-2">{post.date}</p>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardDescription>{post.description}</CardDescription>
                    </CardContent>
                    <div className="p-6 pt-0">
                      <div className="inline-flex items-center font-semibold text-primary">
                        Read More <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
