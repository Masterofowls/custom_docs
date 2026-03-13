import type { ReactNode } from 'react';

import { DocToc } from '@/components/docs/doc-toc';
import { SidebarNav } from '@/components/docs/sidebar-nav';
import { SiteHeader } from '@/components/docs/site-header';
import type { DocSection, Heading, SearchItem } from '@/lib/docs';

interface DocsShellProps {
  children: ReactNode;
  sections: DocSection[];
  searchItems: SearchItem[];
  currentPath?: string | undefined;
  headings?: Heading[] | undefined;
}

export function DocsShell({
  children,
  sections,
  searchItems,
  currentPath,
  headings = [],
}: DocsShellProps) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(244,240,232,0.9),rgba(250,248,243,0.98))]">
      <SiteHeader
        currentPath={currentPath}
        searchItems={searchItems}
        sections={sections}
      />
      <div className="mx-auto grid max-w-[1600px] gap-6 px-4 py-6 sm:px-6 xl:grid-cols-[280px_minmax(0,1fr)_240px] xl:px-8">
        <aside className="hidden xl:block">
          <div className="sticky top-24">
            <SidebarNav currentPath={currentPath} sections={sections} />
          </div>
        </aside>
        <main className="min-w-0" id="main">
          {children}
        </main>
        <aside className="hidden xl:block">
          <div className="sticky top-24">
            <DocToc headings={headings} />
          </div>
        </aside>
      </div>
    </div>
  );
}
