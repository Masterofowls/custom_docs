import Link from 'next/link';

import { DocsShell } from '@/components/docs/docs-shell';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getAllSearchItems, getDocSections } from '@/lib/docs';

export default function DocsIndexPage() {
  const sections = getDocSections();
  const searchItems = getAllSearchItems();

  return (
    <DocsShell searchItems={searchItems} sections={sections}>
      <div className="border-border/70 bg-background/86 space-y-6 rounded-[36px] border p-6 shadow-sm backdrop-blur sm:p-8">
        <div className="space-y-3">
          <p className="text-muted-foreground text-sm font-semibold tracking-[0.24em] uppercase">
            Documentation hub
          </p>
          <h1 className="text-foreground text-4xl font-semibold tracking-tight">
            Browse the entire library
          </h1>
          <p className="text-muted-foreground max-w-3xl text-lg leading-8">
            The docs shell is generated from the content directory. Add
            markdown, MDX, PDF, JSON, YAML, CSV, SVG, or other supported source
            files and they will become part of the navigation automatically.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {sections.map((section) => (
          <Card className="bg-background/86" key={section.slug}>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>{section.title}</CardTitle>
                <Badge
                  className="bg-muted text-muted-foreground border-none"
                  variant="secondary"
                >
                  {section.docs.length}
                </Badge>
              </div>
              <CardDescription>
                Explore {section.title.toLowerCase()} guides, references, and
                format-specific assets.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {section.docs.map((doc) => (
                <Link
                  className="border-border/70 bg-card/70 hover:border-primary/30 block rounded-[24px] border px-4 py-3 transition-transform hover:-translate-y-0.5"
                  href={doc.href}
                  key={doc.href}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-foreground font-medium">{doc.title}</h2>
                    <span className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                      {doc.extension.replace('.', '')}
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">
                    {doc.description}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </DocsShell>
  );
}
