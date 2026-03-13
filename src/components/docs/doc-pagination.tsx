import Link from 'next/link';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';

import type { DocEntry } from '@/lib/docs';

interface DocPaginationProps {
  previous: DocEntry | undefined;
  next: DocEntry | undefined;
}

export function DocPagination({ previous, next }: DocPaginationProps) {
  if (!previous && !next) {
    return null;
  }

  return (
    <div className="grid gap-4 pt-6 sm:grid-cols-2">
      {previous ? (
        <Link
          className="group border-border/70 bg-background/80 hover:border-primary/30 focus-visible:ring-ring rounded-[28px] border p-5 transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none"
          href={previous.href}
        >
          <div className="text-muted-foreground flex items-center gap-2 text-sm">
            <ArrowLeftIcon className="size-4" />
            Previous
          </div>
          <p className="text-foreground mt-3 text-lg font-semibold">
            {previous.title}
          </p>
          <p className="text-muted-foreground mt-2 text-sm leading-6">
            {previous.description}
          </p>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link
          className="group border-border/70 bg-background/80 hover:border-primary/30 focus-visible:ring-ring rounded-[28px] border p-5 text-right transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:outline-none"
          href={next.href}
        >
          <div className="text-muted-foreground flex items-center justify-end gap-2 text-sm">
            Next
            <ArrowRightIcon className="size-4" />
          </div>
          <p className="text-foreground mt-3 text-lg font-semibold">
            {next.title}
          </p>
          <p className="text-muted-foreground mt-2 text-sm leading-6">
            {next.description}
          </p>
        </Link>
      ) : null}
    </div>
  );
}
