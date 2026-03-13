'use client';

import { useEffect, useId, useState } from 'react';

import mermaid from 'mermaid';

interface MermaidChartProps {
  chart: string;
}

export function MermaidChart({ chart }: MermaidChartProps) {
  const [svg, setSvg] = useState('');
  const [error, setError] = useState<string | null>(null);
  const chartId = useId().replace(/:/g, '-');

  useEffect(() => {
    let cancelled = false;

    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      theme: 'neutral',
    });

    mermaid
      .render(`atlas-mermaid-${chartId}`, chart)
      .then(({ svg: renderedSvg }) => {
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(null);
        }
      })
      .catch((reason: unknown) => {
        if (!cancelled) {
          setError(
            reason instanceof Error
              ? reason.message
              : 'Unable to render diagram.',
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [chart, chartId]);

  if (error) {
    return (
      <div className="border-destructive/30 bg-destructive/10 text-destructive rounded-[28px] border p-4 text-sm">
        {error}
      </div>
    );
  }

  return (
    <div className="mermaid not-prose border-border/70 bg-card/80 overflow-x-auto rounded-[28px] border p-4 shadow-sm">
      {svg ? (
        <div dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <p>Rendering diagram…</p>
      )}
    </div>
  );
}
