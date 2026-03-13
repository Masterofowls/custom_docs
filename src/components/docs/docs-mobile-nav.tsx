'use client';

import { MenuIcon } from 'lucide-react';

import { DocsSearch } from '@/components/docs/docs-search';
import { SidebarNav } from '@/components/docs/sidebar-nav';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import type { DocSection, SearchItem } from '@/lib/docs';

interface DocsMobileNavProps {
  sections: DocSection[];
  searchItems: SearchItem[];
  currentPath?: string | undefined;
}

export function DocsMobileNav({
  sections,
  searchItems,
  currentPath,
}: DocsMobileNavProps) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            aria-label="Open documentation navigation"
            size="icon-sm"
            variant="outline"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent
        className="border-border/80 bg-background/95 w-[92vw] max-w-md gap-0 p-0 backdrop-blur"
        side="left"
      >
        <SheetHeader className="border-border/70 border-b px-5 py-4">
          <SheetTitle>Browse Atlas Docs</SheetTitle>
        </SheetHeader>
        <div className="space-y-4 p-4">
          <DocsSearch
            compact
            items={searchItems}
            placeholder="Search the library"
          />
          <SidebarNav currentPath={currentPath} sections={sections} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
