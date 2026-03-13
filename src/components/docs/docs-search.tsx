'use client';

import { useDeferredValue, useMemo, useState } from 'react';

import Fuse from 'fuse.js';
import Link from 'next/link';
import { SearchIcon } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import type { SearchItem } from '@/lib/docs';
import { cn } from '@/lib/utils';

interface DocsSearchProps {
  items: SearchItem[];
  className?: string;
  placeholder?: string;
  compact?: boolean;
}

export function DocsSearch({
  items,
  className,
  placeholder = 'Search docs, APIs, and guides',
  compact = false,
}: DocsSearchProps) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = deferredQuery.trim();

  const search = useMemo(
    () =>
      new Fuse(items, {
        keys: ['title', 'description', 'section', 'tags'],
        threshold: 0.32,
        ignoreLocation: true,
      }),
    [items],
  );

  const results = normalizedQuery
    ? search
        .search(normalizedQuery)
        .slice(0, 8)
        .map((result) => result.item)
    : items.slice(0, compact ? 4 : 6);

  return (
    <div className={cn('space-y-3', className)}>
      <label className="sr-only" htmlFor="docs-search-input">
        Search documentation
      </label>
      <div className="relative">
        <SearchIcon className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
        <Input
          id="docs-search-input"
          aria-describedby="docs-search-status"
          className="border-border/70 bg-background/90 h-11 rounded-full pl-10 shadow-sm backdrop-blur"
          placeholder={placeholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <p id="docs-search-status" aria-live="polite" className="sr-only">
        {results.length} results available.
      </p>
      <div className="border-border/70 bg-background/85 overflow-hidden rounded-3xl border shadow-sm backdrop-blur">
        <ul className="divide-border/70 divide-y">
          {results.length > 0 ? (
            results.map((item) => (
              <li key={item.href}>
                <Link
                  className="hover:bg-muted/70 focus-visible:bg-muted/80 flex flex-col gap-2 px-4 py-3 transition-colors focus-visible:outline-none"
                  href={item.href}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-foreground font-medium">
                      {item.title}
                    </span>
                    <Badge
                      className="bg-primary/10 text-primary border-none"
                      variant="secondary"
                    >
                      {item.section}
                    </Badge>
                  </div>
                  {!compact ? (
                    <p className="text-muted-foreground text-sm leading-6">
                      {item.description}
                    </p>
                  ) : null}
                  <div className="text-muted-foreground flex flex-wrap gap-2 text-xs">
                    <span>{item.extension}</span>
                    {item.tags.slice(0, 3).map((tag) => (
                      <span key={`${item.href}-${tag}`}>#{tag}</span>
                    ))}
                  </div>
                </Link>
              </li>
            ))
          ) : (
            <li className="text-muted-foreground px-4 py-5 text-sm">
              No docs match “{query}”.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
