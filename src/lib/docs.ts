import { cache } from 'react';
import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';
import { z } from 'zod';

import { withBasePath } from '@/lib/site-config';

const DOCS_ROOT = path.join(process.cwd(), 'content', 'docs');

const markdownExtensions = new Set(['.md', '.mdx']);
const assetExtensions = new Set([
  '.pdf',
  '.json',
  '.yaml',
  '.yml',
  '.csv',
  '.txt',
  '.svg',
  '.toml',
  '.xml',
]);

const frontmatterSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  summary: z.string().optional(),
  order: z.number().int().default(100),
  tags: z.array(z.string()).default([]),
  hero: z.boolean().default(false),
  published: z.boolean().default(true),
  updated: z.union([z.string(), z.date()]).optional(),
});

export interface Heading {
  depth: number;
  title: string;
  slug: string;
}

export interface DocEntry {
  slug: string[];
  slugPath: string;
  href: string;
  title: string;
  description: string;
  summary: string;
  order: number;
  tags: string[];
  extension: string;
  section: string;
  sectionTitle: string;
  kind: 'markdown' | 'asset';
  sourcePath: string;
  assetHref?: string;
  content?: string;
  headings: Heading[];
  hero: boolean;
  updated?: string;
}

export interface DocSection {
  slug: string;
  title: string;
  docs: DocEntry[];
}

export interface SearchItem {
  href: string;
  title: string;
  description: string;
  section: string;
  tags: string[];
  extension: string;
}

const titleCase = (value: string): string =>
  value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((segment) => segment[0]?.toUpperCase() + segment.slice(1))
    .join(' ');

const toSlug = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/<[^>]+>/g, '')
    .replace(/[`~!@#$%^&*()+={}\[\]|\\:;"'<>?,./]+/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');

const walkDirectory = (directory: string): string[] => {
  const entries = fs.readdirSync(directory, { withFileTypes: true });

  return entries.flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      return walkDirectory(fullPath);
    }

    return [fullPath];
  });
};

const normalizeSlug = (filePath: string): string[] => {
  const relativePath = path.relative(DOCS_ROOT, filePath);
  const withoutExtension = relativePath.replace(path.extname(relativePath), '');
  const normalizedPath = withoutExtension.split(path.sep).filter(Boolean);

  if (normalizedPath.at(-1) === 'index') {
    normalizedPath.pop();
  }

  return normalizedPath;
};

const extractHeadings = (content: string): Heading[] => {
  const matches = [...content.matchAll(/^(#{2,4})\s+(.+)$/gm)];

  return matches.map((match) => {
    const hashes = match[1] ?? '##';
    const title = match[2] ?? '';

    return {
      depth: hashes.length,
      title: title.trim(),
      slug: toSlug(title),
    };
  });
};

const getAssetHref = (filePath: string): string => {
  const relativePath = path
    .relative(DOCS_ROOT, filePath)
    .split(path.sep)
    .join('/');

  return withBasePath(`/generated-doc-assets/${relativePath}`);
};

const languageByExtension: Record<string, string> = {
  '.csv': 'plaintext',
  '.json': 'json',
  '.pdf': 'plaintext',
  '.svg': 'xml',
  '.toml': 'ini',
  '.txt': 'plaintext',
  '.xml': 'xml',
  '.yaml': 'yaml',
  '.yml': 'yaml',
};

const compareDocs = (left: DocEntry, right: DocEntry): number => {
  if (left.section !== right.section) {
    return left.section.localeCompare(right.section);
  }

  if (left.order !== right.order) {
    return left.order - right.order;
  }

  return left.title.localeCompare(right.title);
};

const createDocEntry = (filePath: string): DocEntry | null => {
  const extension = path.extname(filePath).toLowerCase();

  if (!markdownExtensions.has(extension) && !assetExtensions.has(extension)) {
    return null;
  }

  const slug = normalizeSlug(filePath);

  if (slug.length === 0) {
    return null;
  }

  const slugPath = slug.join('/');
  const section = slug[0] ?? 'reference';
  const sectionTitle = titleCase(section);
  const fallbackTitle = titleCase(slug.at(-1) ?? section);

  if (markdownExtensions.has(extension)) {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const parsed = matter(fileContents);
    const frontmatter = frontmatterSchema.parse(parsed.data);

    if (!frontmatter.published) {
      return null;
    }

    const description =
      frontmatter.description ?? `${fallbackTitle} documentation.`;
    const summary = frontmatter.summary ?? description;
    const updated = frontmatter.updated
      ? new Date(frontmatter.updated).toISOString().slice(0, 10)
      : undefined;

    return {
      slug,
      slugPath,
      href: `/docs/${slugPath}`,
      title: frontmatter.title ?? fallbackTitle,
      description,
      summary,
      order: frontmatter.order,
      tags: frontmatter.tags,
      extension,
      section,
      sectionTitle,
      kind: 'markdown',
      sourcePath: filePath,
      content: parsed.content,
      headings: extractHeadings(parsed.content),
      hero: frontmatter.hero,
      ...(updated ? { updated } : {}),
    };
  }

  const description = `${fallbackTitle} rendered directly from a ${extension.replace('.', '').toUpperCase()} source file.`;
  const summary = `Open, inspect, and download the ${fallbackTitle} source asset.`;
  const content =
    extension === '.pdf' ? undefined : fs.readFileSync(filePath, 'utf8');

  return {
    slug,
    slugPath,
    href: `/docs/${slugPath}`,
    title: fallbackTitle,
    description,
    summary,
    order: 900,
    tags: [sectionTitle, extension.replace('.', '').toUpperCase()],
    extension,
    section,
    sectionTitle,
    kind: 'asset',
    sourcePath: filePath,
    assetHref: getAssetHref(filePath),
    ...(content ? { content } : {}),
    headings: [],
    hero: false,
  };
};

const readDocs = cache((): DocEntry[] => {
  if (!fs.existsSync(DOCS_ROOT)) {
    return [];
  }

  return walkDirectory(DOCS_ROOT)
    .map((filePath) => createDocEntry(filePath))
    .filter((entry): entry is DocEntry => entry !== null)
    .sort(compareDocs);
});

/**
 * Returns every published documentation entry discovered under content/docs.
 */
export const getAllDocs = (): DocEntry[] => readDocs();

/**
 * Returns the grouped navigation sections used across the docs shell.
 */
export const getDocSections = cache((): DocSection[] => {
  const groups = new Map<string, DocSection>();

  for (const doc of readDocs()) {
    const existingSection = groups.get(doc.section);

    if (existingSection) {
      existingSection.docs.push(doc);
      continue;
    }

    groups.set(doc.section, {
      slug: doc.section,
      title: doc.sectionTitle,
      docs: [doc],
    });
  }

  return [...groups.values()].sort((left, right) =>
    left.title.localeCompare(right.title),
  );
});

/**
 * Returns a single documentation entry for a route slug.
 */
export const getDocBySlug = cache((slug: string[]): DocEntry | undefined => {
  const slugPath = slug.join('/');

  return readDocs().find((doc) => doc.slugPath === slugPath);
});

/**
 * Returns lightweight search items for client-side filtering.
 */
export const getAllSearchItems = cache((): SearchItem[] =>
  readDocs().map((doc) => ({
    href: doc.href,
    title: doc.title,
    description: doc.description,
    section: doc.sectionTitle,
    tags: doc.tags,
    extension:
      languageByExtension[doc.extension] ?? doc.extension.replace('.', ''),
  })),
);

/**
 * Returns the docs that should be surfaced on the landing page.
 */
export const getFeaturedDocs = (): DocEntry[] =>
  readDocs()
    .filter((doc) => doc.hero)
    .slice(0, 6);

/**
 * Returns the previous and next docs in navigation order.
 */
export const getAdjacentDocs = (
  slug: string[],
): { previous: DocEntry | undefined; next: DocEntry | undefined } => {
  const docs = readDocs();
  const slugPath = slug.join('/');
  const currentIndex = docs.findIndex((doc) => doc.slugPath === slugPath);

  if (currentIndex === -1) {
    return { previous: undefined, next: undefined };
  }

  return {
    previous: docs[currentIndex - 1],
    next: docs[currentIndex + 1],
  };
};

/**
 * Maps a source extension to the Monaco language used for asset previews.
 */
export const getLanguageFromExtension = (extension: string): string =>
  languageByExtension[extension] ?? extension.replace('.', '');
