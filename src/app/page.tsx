import Link from 'next/link';
import {
  ArrowRightIcon,
  BlocksIcon,
  FileCode2Icon,
  LibraryBigIcon,
  SmartphoneIcon,
} from 'lucide-react';

import { DocsSearch } from '@/components/docs/docs-search';
import { SiteHeader } from '@/components/docs/site-header';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button-variants';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  getAllDocs,
  getAllSearchItems,
  getDocSections,
  getFeaturedDocs,
} from '@/lib/docs';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

export default function Home() {
  const docs = getAllDocs();
  const sections = getDocSections();
  const featuredDocs = getFeaturedDocs();
  const searchItems = getAllSearchItems();

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(244,240,232,0.78),rgba(250,248,243,0.98))]">
      <SiteHeader searchItems={searchItems} sections={sections} />
      <main
        className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 xl:px-8"
        id="main"
      >
        <section className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_420px]">
          <div className="border-border/70 bg-background/82 space-y-6 rounded-[36px] border p-8 shadow-sm backdrop-blur xl:p-10">
            <div className="flex flex-wrap gap-2">
              <Badge
                className="bg-primary/10 text-primary border-none"
                variant="secondary"
              >
                Static export for GitHub Pages
              </Badge>
              <Badge
                className="bg-secondary text-secondary-foreground border-none"
                variant="secondary"
              >
                MDN-inspired information architecture
              </Badge>
            </div>
            <div className="space-y-4">
              <p className="text-muted-foreground text-sm font-semibold tracking-[0.24em] uppercase">
                Multi-format engineering library
              </p>
              <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl">
                Build one documentation hub for JavaScript, Python, diagrams,
                math, PDFs, and data files.
              </h1>
              <p className="text-muted-foreground max-w-3xl text-lg leading-8 sm:text-xl">
                Atlas Docs gives you a structured publishing surface, live
                Monaco examples, syntax-highlighted references, and mobile-first
                navigation without giving up static hosting.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'rounded-full px-6',
                )}
                href="/docs"
              >
                Explore the library
                <ArrowRightIcon />
              </Link>
              <Link
                className={cn(
                  buttonVariants({ size: 'lg', variant: 'outline' }),
                  'rounded-full px-6',
                )}
                href="/docs/reference/authoring-guide"
              >
                Add new docs
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="bg-card/75 border-none shadow-none">
                <CardHeader>
                  <CardTitle>{docs.length}</CardTitle>
                  <CardDescription>
                    Sample documentation entries
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-card/75 border-none shadow-none">
                <CardHeader>
                  <CardTitle>{sections.length}</CardTitle>
                  <CardDescription>Top-level knowledge areas</CardDescription>
                </CardHeader>
              </Card>
              <Card className="bg-card/75 border-none shadow-none">
                <CardHeader>
                  <CardTitle>{siteConfig.supportedFormats.length}</CardTitle>
                  <CardDescription>
                    Supported renderable formats
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
          <div className="border-border/70 bg-background/82 space-y-4 rounded-[36px] border p-6 shadow-sm backdrop-blur xl:p-8">
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm font-semibold tracking-[0.24em] uppercase">
                Search everything
              </p>
              <h2 className="text-foreground text-2xl font-semibold">
                Instant access to guides and references
              </h2>
            </div>
            <DocsSearch items={searchItems} />
          </div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              icon: LibraryBigIcon,
              title: 'Structured hierarchy',
              description:
                'Section navigation, breadcrumbs, previous and next navigation, and landing pages that scale like a proper reference library.',
            },
            {
              icon: FileCode2Icon,
              title: 'Language-aware code rendering',
              description:
                'Highlighted blocks in markdown plus Monaco viewers that can copy and format structured source files directly in the browser.',
            },
            {
              icon: BlocksIcon,
              title: 'Rich content rendering',
              description:
                'Markdown, MDX, LaTeX via KaTeX, Mermaid diagrams, PDFs, JSON, YAML, CSV, SVG, and more under one shell.',
            },
            {
              icon: SmartphoneIcon,
              title: 'Mobile-first navigation',
              description:
                'Sticky header, drawer navigation, touch-friendly spacing, and readable content widths for handheld reading sessions.',
            },
          ].map((feature) => (
            <Card key={feature.title} className="bg-background/82">
              <CardHeader>
                <div className="bg-primary/10 text-primary mb-3 flex size-11 items-center justify-center rounded-2xl">
                  <feature.icon className="size-5" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>

        <section className="mt-8 grid gap-4 xl:grid-cols-[minmax(0,1fr)_440px]">
          <Card className="bg-background/82">
            <CardHeader>
              <CardTitle>Knowledge areas</CardTitle>
              <CardDescription>
                Organize docs by language, domain, or product area. The sidebar
                is generated automatically from your content tree.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              {sections.map((section) => (
                <Link
                  className="border-border/70 bg-card/80 hover:border-primary/30 rounded-[28px] border p-5 transition-transform hover:-translate-y-0.5"
                  href={section.docs[0]?.href ?? '/docs'}
                  key={section.slug}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-foreground text-xl font-semibold">
                      {section.title}
                    </h3>
                    <Badge
                      className="bg-muted text-muted-foreground border-none"
                      variant="secondary"
                    >
                      {section.docs.length}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mt-3 text-sm leading-6">
                    {section.docs[0]?.description}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>
          <Card className="bg-background/82">
            <CardHeader>
              <CardTitle>Supported formats</CardTitle>
              <CardDescription>
                Ship tutorials, reference material, diagrams, and static assets
                from one content directory.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {siteConfig.supportedFormats.map((format) => (
                <Badge
                  className="bg-primary/10 text-primary rounded-full border-none px-4 py-2 text-sm"
                  key={format}
                  variant="secondary"
                >
                  {format}
                </Badge>
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="mt-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-muted-foreground text-sm font-semibold tracking-[0.24em] uppercase">
                Featured content
              </p>
              <h2 className="text-foreground mt-2 text-3xl font-semibold">
                Example documentation entries
              </h2>
            </div>
            <Link
              className={cn(
                buttonVariants({ size: 'sm', variant: 'outline' }),
                'rounded-full',
              )}
              href="/docs"
            >
              View all docs
            </Link>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {featuredDocs.map((doc) => (
              <Link
                className="border-border/70 bg-background/82 hover:border-primary/30 rounded-[28px] border p-6 shadow-sm transition-transform hover:-translate-y-0.5"
                href={doc.href}
                key={doc.href}
              >
                <div className="text-muted-foreground flex items-center gap-2 text-xs font-semibold tracking-[0.24em] uppercase">
                  <span>{doc.sectionTitle}</span>
                  <span>•</span>
                  <span>{doc.extension.replace('.', '').toUpperCase()}</span>
                </div>
                <h3 className="text-foreground mt-3 text-2xl font-semibold">
                  {doc.title}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-6">
                  {doc.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
