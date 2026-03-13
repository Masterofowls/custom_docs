'use client';

import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { DocSection } from '@/lib/docs';
import { cn } from '@/lib/utils';

interface SidebarNavProps {
  sections: DocSection[];
  currentPath?: string | undefined;
  className?: string;
}

export function SidebarNav({
  sections,
  currentPath,
  className,
}: SidebarNavProps) {
  return (
    <nav
      aria-label="Documentation navigation"
      className={cn(
        'border-border/70 bg-background/85 rounded-[28px] border p-2 shadow-sm backdrop-blur',
        className,
      )}
    >
      <ScrollArea className="max-h-[calc(100vh-11rem)]">
        <div className="space-y-5 p-3">
          {sections.map((section) => (
            <section key={section.slug} className="space-y-2">
              <div className="flex items-center justify-between gap-3 px-2">
                <h2 className="text-muted-foreground text-xs font-semibold tracking-[0.24em] uppercase">
                  {section.title}
                </h2>
                <Badge
                  className="bg-muted text-muted-foreground border-none"
                  variant="secondary"
                >
                  {section.docs.length}
                </Badge>
              </div>
              <ul className="space-y-1">
                {section.docs.map((doc) => {
                  const isActive = currentPath === doc.slugPath;

                  return (
                    <li key={doc.href}>
                      <Link
                        aria-current={isActive ? 'page' : undefined}
                        className={cn(
                          'hover:bg-muted/70 focus-visible:bg-muted/80 flex flex-col gap-1 rounded-2xl px-3 py-2.5 text-sm transition-colors focus-visible:outline-none',
                          isActive
                            ? 'bg-primary text-primary-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground',
                        )}
                        href={doc.href}
                      >
                        <span className="font-medium">{doc.title}</span>
                        <span
                          className={cn(
                            'text-xs',
                            isActive
                              ? 'text-primary-foreground/80'
                              : 'text-muted-foreground',
                          )}
                        >
                          {doc.extension.replace('.', '').toUpperCase()}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </ScrollArea>
    </nav>
  );
}
