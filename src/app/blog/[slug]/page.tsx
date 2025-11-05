import { notFound } from 'next/navigation';
import Image from 'next/image';
import { blogPosts, placeholderImages } from '@/lib/data';
import type { BlogPost } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { use } from 'react';

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  // Directly returning the array of objects to avoid enumeration issues.
  return [
    { slug: 'how-to-choose-the-perfect-wedding-photographer' },
    { slug: 'top-wedding-photography-trends-in-2024' },
    { slug: 'planning-the-perfect-wedding-timeline' },
    { slug: 'the-best-locations-for-engagement-photos' },
    { slug: 'how-to-make-the-most-of-your-wedding-day-photos' },
  ];
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Moment Lens Blog`,
    description: post.description,
  };
}

const getPost = (slug: string): BlogPost | undefined => {
  return blogPosts.find((p) => p.slug === slug);
};

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = use(Promise.resolve(params));
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const image = placeholderImages.find(p => p.id === post.imageId);

  return (
    <article>
        <header className="bg-muted py-12 md:py-20">
            <div className="container text-center">
                <p className="text-primary font-semibold">{post.date}</p>
                 <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mt-2">
                    {post.title}
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
                    {post.description}
                </p>
            </div>
        </header>
      
      <div className="container max-w-4xl py-12 md:py-16">
        {image && (
          <div className="relative aspect-[16/9] mb-8 rounded-lg overflow-hidden">
            <Image
              src={image.imageUrl}
              alt={post.title}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="prose prose-lg max-w-none dark:prose-invert prose-p:text-muted-foreground prose-headings:font-headline">
          {post.content.split('\n\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
         <div className="mt-12 pt-8 border-t">
            <Button asChild variant="outline">
                <Link href="/blog"><ArrowLeft className="mr-2 h-4 w-4" />Back to Blog</Link>
            </Button>
        </div>
      </div>
    </article>
  );
}
