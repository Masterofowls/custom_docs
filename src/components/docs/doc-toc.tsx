import type { Heading } from '@/lib/docs';

interface DocTocProps {
  headings: Heading[];
}

export function DocToc({ headings }: DocTocProps) {
  if (headings.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Table of contents"
      className="border-border/70 bg-background/85 rounded-[28px] border p-5 shadow-sm backdrop-blur"
    >
      <p className="text-muted-foreground text-xs font-semibold tracking-[0.24em] uppercase">
        On this page
      </p>
      <ul className="mt-4 space-y-3 text-sm">
        {headings.map((heading) => (
          <li key={heading.slug}>
            <a
              className="text-muted-foreground hover:bg-muted/70 hover:text-foreground focus-visible:bg-muted/80 block rounded-xl px-3 py-2 transition-colors focus-visible:outline-none"
              href={`#${heading.slug}`}
            >
              {heading.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
