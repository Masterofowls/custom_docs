const normalizeBasePath = (value?: string): string => {
  if (!value) {
    return '';
  }

  const trimmed = value.trim();

  if (!trimmed || trimmed === '/') {
    return '';
  }

  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;

  return withLeadingSlash.replace(/\/$/, '');
};

export const siteConfig = {
  name: 'Atlas Docs',
  shortName: 'Atlas',
  description:
    'A static-first documentation platform for JavaScript, Python, and multi-format engineering references.',
  tagline:
    'Structured docs for code, math, diagrams, assets, and live examples.',
  basePath: normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH),
  navigation: [
    { href: '/', label: 'Home' },
    { href: '/docs', label: 'Documentation' },
    { href: '/docs/reference/authoring-guide', label: 'Authoring' },
  ],
  supportedFormats: [
    'Markdown',
    'MDX',
    'LaTeX',
    'Mermaid',
    'PDF',
    'JSON',
    'YAML',
    'CSV',
    'SVG',
  ],
} as const;

export const withBasePath = (pathname: string): string => {
  if (!siteConfig.basePath) {
    return pathname;
  }

  if (pathname === '/') {
    return siteConfig.basePath;
  }

  return `${siteConfig.basePath}${pathname}`;
};
