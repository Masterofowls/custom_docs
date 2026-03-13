'use client';

import { useState, useTransition } from 'react';

import Editor from '@monaco-editor/react';
import * as prettierPluginBabel from 'prettier/plugins/babel';
import * as prettierPluginEstree from 'prettier/plugins/estree';
import * as prettierPluginHtml from 'prettier/plugins/html';
import * as prettierPluginMarkdown from 'prettier/plugins/markdown';
import * as prettierPluginPostcss from 'prettier/plugins/postcss';
import * as prettierPluginTypeScript from 'prettier/plugins/typescript';
import * as prettierPluginYaml from 'prettier/plugins/yaml';
import prettier from 'prettier/standalone';
import { CopyIcon, WandSparklesIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const parserByLanguage: Record<string, string | undefined> = {
  css: 'css',
  html: 'html',
  javascript: 'babel',
  json: 'json',
  markdown: 'markdown',
  scss: 'scss',
  typescript: 'typescript',
  yaml: 'yaml',
};

const prettierPlugins = [
  prettierPluginBabel,
  prettierPluginEstree,
  prettierPluginHtml,
  prettierPluginMarkdown,
  prettierPluginPostcss,
  prettierPluginTypeScript,
  prettierPluginYaml,
];

interface DataViewerProps {
  initialValue: string;
  language: string;
  title: string;
  height?: string;
  readOnly?: boolean;
  className?: string;
}

export function DataViewer({
  initialValue,
  language,
  title,
  height = '65vh',
  readOnly = true,
  className,
}: DataViewerProps) {
  const [value, setValue] = useState(initialValue);
  const [status, setStatus] = useState('Ready.');
  const [isFormatting, startFormatting] = useTransition();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setStatus('Copied to clipboard.');
  };

  const handleFormat = async () => {
    const parser = parserByLanguage[language];

    if (!parser) {
      setStatus(`Formatting is unavailable for ${language}.`);
      return;
    }

    try {
      const formatted = await prettier.format(value, {
        parser,
        plugins: prettierPlugins,
      });

      startFormatting(() => {
        setValue(formatted);
        setStatus('Content formatted.');
      });
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : 'Unable to format the content.',
      );
    }
  };

  return (
    <div
      className={cn(
        'not-prose border-border/70 bg-card/90 overflow-hidden rounded-[28px] border shadow-sm',
        className,
      )}
    >
      <div className="border-border/70 flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
        <div>
          <p className="text-foreground font-medium">{title}</p>
          <p className="text-muted-foreground text-sm">
            Monaco editor with language-aware formatting.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={handleCopy}
            size="sm"
            type="button"
            variant="outline"
          >
            <CopyIcon />
            Copy
          </Button>
          <Button
            disabled={isFormatting}
            onClick={handleFormat}
            size="sm"
            type="button"
            variant="outline"
          >
            <WandSparklesIcon />
            {isFormatting ? 'Formatting…' : 'Format'}
          </Button>
        </div>
      </div>
      <p aria-live="polite" className="sr-only">
        {status}
      </p>
      <Editor
        height={height}
        language={language}
        options={{
          automaticLayout: true,
          fontSize: 14,
          minimap: { enabled: false },
          overviewRulerLanes: 0,
          padding: { top: 16, bottom: 16 },
          readOnly,
          scrollBeyondLastLine: false,
          wordWrap: 'on',
        }}
        theme="vs-light"
        value={value}
        onChange={(nextValue) => {
          setValue(nextValue ?? '');
        }}
      />
    </div>
  );
}
