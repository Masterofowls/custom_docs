import Link from 'next/link';
import { DownloadIcon } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button-variants';
import { withBasePath } from '@/lib/site-config';
import { cn } from '@/lib/utils';

interface PdfViewerProps {
  src: string;
  title: string;
}

export function PdfViewer({ src, title }: PdfViewerProps) {
  const resolvedSrc = src.startsWith('/') ? withBasePath(src) : src;

  return (
    <div className="not-prose border-border/70 bg-card/90 overflow-hidden rounded-[28px] border shadow-sm">
      <div className="border-border/70 flex items-center justify-between gap-3 border-b px-4 py-3">
        <div>
          <p className="text-foreground font-medium">{title}</p>
          <p className="text-muted-foreground text-sm">Embedded PDF viewer</p>
        </div>
        <Link
          className={cn(
            buttonVariants({ size: 'sm', variant: 'outline' }),
            'rounded-full',
          )}
          download
          href={resolvedSrc}
        >
          <DownloadIcon />
          Download
        </Link>
      </div>
      <iframe
        className="h-[70vh] w-full bg-white"
        src={resolvedSrc}
        title={title}
      />
    </div>
  );
}
