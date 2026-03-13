import Link from 'next/link';
import { BookMarkedIcon, LibraryBigIcon } from 'lucide-react';

import { DocsMobileNav } from '@/components/docs/docs-mobile-nav';
import { DocsSearch } from '@/components/docs/docs-search';
import { buttonVariants } from '@/components/ui/button-variants';
import type { DocSection, SearchItem } from '@/lib/docs';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

interface SiteHeaderProps {
  sections: DocSection[];
  searchItems: SearchItem[];
  currentPath?: string | undefined;
}

export function SiteHeader({
  sections,
  searchItems,
  currentPath,
}: SiteHeaderProps) {
  return (
    <header className="border-border/60 bg-background/80 sticky top-0 z-40 border-b backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] items-center gap-3 px-4 py-3 sm:px-6 xl:px-8">
        <div className="lg:hidden">
          <DocsMobileNav
            currentPath={currentPath}
            searchItems={searchItems}
            sections={sections}
          />
        </div>
        <Link className="flex min-w-0 items-center gap-3" href="/">
          <div className="bg-primary text-primary-foreground flex size-11 items-center justify-center rounded-2xl shadow-sm">
            <LibraryBigIcon className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-foreground truncate font-semibold">
              {siteConfig.name}
            </p>
            <p className="text-muted-foreground hidden truncate text-xs sm:block">
              {siteConfig.tagline}
            </p>
          </div>
        </Link>
        <nav
          aria-label="Primary navigation"
          className="ml-3 hidden items-center gap-2 lg:flex"
        >
          {siteConfig.navigation.map((item) => (
            <Link
              className={cn(
                buttonVariants({ size: 'sm', variant: 'ghost' }),
                'text-muted-foreground hover:text-foreground rounded-full',
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden w-full max-w-xl lg:block">
          <DocsSearch compact items={searchItems} />
        </div>
        <Link
          className={cn(
            buttonVariants({ size: 'sm', variant: 'outline' }),
            'ml-auto rounded-full lg:ml-3',
          )}
          href="/docs/reference/rendering-capabilities"
        >
          <BookMarkedIcon />
          Formats
        </Link>
      </div>
    </header>
  );
}
