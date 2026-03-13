import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button-variants';
import { cn } from '@/lib/utils';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 px-4 py-16 sm:px-6">
      <p className="text-muted-foreground text-sm font-semibold tracking-[0.24em] uppercase">
        404
      </p>
      <h1 className="text-foreground text-4xl font-semibold tracking-tight">
        That documentation page does not exist.
      </h1>
      <p className="text-muted-foreground max-w-2xl text-lg leading-8">
        Check the sidebar, use search from the header, or return to the docs
        index.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          className={cn(buttonVariants({ size: 'lg' }), 'rounded-full')}
          href="/docs"
        >
          Browse docs
        </Link>
        <Link
          className={cn(
            buttonVariants({ size: 'lg', variant: 'outline' }),
            'rounded-full',
          )}
          href="/"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
