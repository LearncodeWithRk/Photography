import Link from 'next/link';
import { Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

const Logo = ({ className }: LogoProps) => {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold font-headline", className)}>
      <Camera className="h-6 w-6 text-primary" />
      <span>Moment Lens</span>
    </Link>
  );
};

export default Logo;
