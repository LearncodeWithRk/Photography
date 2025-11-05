import { Instagram, Facebook } from 'lucide-react';
import { Button } from './ui/button';
import Logo from './logo';
import Link from 'next/link';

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


const Footer = () => {
  return (
    <footer className="bg-[#18181b]">
      <div className="container py-8 px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Moment Lens. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="Pinterest">
                <PinterestIcon className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
