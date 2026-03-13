import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { DownloadIcon } from 'lucide-react';

import { DataViewer } from '@/components/docs/data-viewer';
import { DocPagination } from '@/components/docs/doc-pagination';
import { DocsShell } from '@/components/docs/docs-shell';
import { MdxContent } from '@/components/docs/mdx-content';
import { PdfViewer } from '@/components/docs/pdf-viewer';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button-variants';
import {
  getAdjacentDocs,
  getAllDocs,
  getAllSearchItems,
  getDocBySlug,
  getDocSections,
  getLanguageFromExtension,
} from '@/lib/docs';
import { cn } from '@/lib/utils';

export const dynamicParams = false;

interface DocPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  return getAllDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: DocPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    return {};
  }

  return {
    title: doc.title,
    description: doc.description,
  };
}

export default async function DocPage({ params }: DocPageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  const sections = getDocSections();
  const searchItems = getAllSearchItems();
  const adjacentDocs = getAdjacentDocs(slug);

  return (
    <DocsShell
      currentPath={doc.slugPath}
      headings={doc.headings}
      searchItems={searchItems}
      sections={sections}
    >
      <article className="border-border/70 bg-background/88 rounded-[36px] border p-6 shadow-sm backdrop-blur sm:p-8 xl:p-10">
        <header className="border-border/70 space-y-5 border-b pb-8">
          <div className="flex flex-wrap gap-2">
            <Badge
              className="bg-primary/10 text-primary border-none"
              variant="secondary"
            >
              {doc.sectionTitle}
            </Badge>
            <Badge
              className="bg-secondary text-secondary-foreground border-none"
              variant="secondary"
            >
              {doc.extension.replace('.', '').toUpperCase()}
            </Badge>
            {doc.tags.map((tag) => (
              <Badge
                className="bg-muted text-muted-foreground border-none"
                key={tag}
                variant="secondary"
              >
                {tag}
              </Badge>
            ))}
          </div>
          <div className="space-y-3">
            <h1 className="text-foreground max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {doc.title}
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8">
              {doc.description}
            </p>
          </div>
          {doc.assetHref ? (
            <Link
              className={cn(
                buttonVariants({ size: 'sm', variant: 'outline' }),
                'rounded-full',
              )}
              download
              href={doc.assetHref}
            >
              <DownloadIcon />
              Download source asset
            </Link>
          ) : null}
        </header>

        <div className="mt-8 space-y-8">
          {doc.kind === 'markdown' && doc.content ? (
            <MdxContent source={doc.content} />
          ) : null}

          {doc.kind === 'asset' && doc.extension === '.pdf' && doc.assetHref ? (
            <PdfViewer src={doc.assetHref} title={doc.title} />
          ) : null}

          {doc.kind === 'asset' && doc.extension === '.svg' && doc.assetHref ? (
            <div className="space-y-6">
              <div className="border-border/70 bg-card/90 overflow-hidden rounded-[28px] border p-5 shadow-sm">
                <object
                  aria-label={`${doc.title} preview`}
                  className="h-[320px] w-full"
                  data={doc.assetHref}
                  type="image/svg+xml"
                />
              </div>
              {doc.content ? (
                <DataViewer
                  initialValue={doc.content}
                  language={getLanguageFromExtension(doc.extension)}
                  title={`${doc.title} source`}
                />
              ) : null}
            </div>
          ) : null}

          {doc.kind === 'asset' &&
          doc.extension !== '.pdf' &&
          doc.extension !== '.svg' &&
          doc.content ? (
            <DataViewer
              initialValue={doc.content}
              language={getLanguageFromExtension(doc.extension)}
              title={`${doc.title} source`}
            />
          ) : null}
        </div>

        <footer className="border-border/70 mt-10 border-t pt-8">
          <DocPagination
            next={adjacentDocs.next}
            previous={adjacentDocs.previous}
          />
        </footer>
      </article>
    </DocsShell>
  );
}
