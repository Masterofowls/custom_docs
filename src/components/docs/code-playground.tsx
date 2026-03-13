'use client';

import { DataViewer } from '@/components/docs/data-viewer';

interface CodePlaygroundProps {
  code: string;
  language: string;
  title?: string;
  height?: string;
}

export function CodePlayground({
  code,
  language,
  title = 'Interactive example',
  height = '420px',
}: CodePlaygroundProps) {
  return (
    <DataViewer
      height={height}
      initialValue={code}
      language={language}
      readOnly={false}
      title={title}
    />
  );
}
