import { Shield } from 'lucide-react';
import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="bg-muted text-muted-foreground border-b">
        <div className="container flex items-center justify-between p-3 text-sm">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            <p>
              <span className="font-semibold">Admin Tool:</span> For portfolio management.
            </p>
          </div>
          <Link href="/" className="font-semibold hover:text-primary transition-colors">
            &larr; Back to Main Site
          </Link>
        </div>
      </div>
      {children}
    </div>
  );
}
