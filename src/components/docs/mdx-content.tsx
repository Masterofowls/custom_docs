import Link from 'next/link';
import type { ReactNode } from 'react';

import { compileMDX } from 'next-mdx-remote/rsc';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeKatex from 'rehype-katex';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

import { CodePlayground } from '@/components/docs/code-playground';
import { MermaidChart } from '@/components/docs/mermaid-chart';
import { PdfViewer } from '@/components/docs/pdf-viewer';
import { cn } from '@/lib/utils';

const prettyCodeOptions = {
  keepBackground: false,
  theme: {
    dark: 'github-dark-dimmed',
    light: 'github-light',
  },
  onVisitLine(node: { children: unknown[] }) {
    if (node.children.length === 0) {
      node.children = [{ type: 'text', value: ' ' }];
    }
  },
};

const extractText = (children: ReactNode): string => {
  if (typeof children === 'string' || typeof children === 'number') {
    return `${children}`;
  }

  if (Array.isArray(children)) {
    return children.map((child) => extractText(child)).join('');
  }

  if (children && typeof children === 'object' && 'props' in children) {
    const node = children as { props: { children?: ReactNode } };

    return extractText(node.props.children);
  }

  return '';
};

const MdxAnchor = ({
  children,
  className,
  href = '',
  ...props
}: React.ComponentProps<'a'>) => {
  if (href.startsWith('http')) {
    return (
      <a
        className={cn(
          'text-primary decoration-primary/30 font-medium underline underline-offset-4',
          className,
        )}
        href={href}
        rel="noreferrer"
        target="_blank"
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      className={cn(
        'text-primary decoration-primary/30 font-medium underline underline-offset-4',
        className,
      )}
      href={href}
    >
      {children}
    </Link>
  );
};

const MdxPre = (
  props: React.ComponentProps<'pre'> & { 'data-language'?: string },
) => {
  const language = props['data-language'];

  if (language === 'mermaid') {
    return <MermaidChart chart={extractText(props.children)} />;
  }

  return (
    <div className="not-prose border-border/70 bg-card/90 overflow-hidden rounded-[28px] border shadow-sm">
      <pre
        {...props}
        className={cn('overflow-x-auto px-4 py-5 text-sm', props.className)}
      />
    </div>
  );
};

interface MdxContentProps {
  source: string;
}

export async function MdxContent({ source }: MdxContentProps) {
  const { content } = await compileMDX({
    source,
    components: {
      a: MdxAnchor,
      pre: MdxPre,
      CodePlayground,
      PdfViewer,
    },
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: 'append',
              properties: {
                className: ['heading-anchor'],
              },
            },
          ],
          [rehypePrettyCode, prettyCodeOptions],
          rehypeKatex,
        ],
      },
    },
  });

  return <div className="prose-docs">{content}</div>;
}
