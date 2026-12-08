import React, { useMemo } from 'react';
import { MathGraph, GraphSpec } from './MathGraph.tsx';
import { renderCachedLatexSegments, useMathRender } from '../context/MathRenderContext.tsx';

interface MathViewProps {
  content: string;
  className?: string;
  inline?: boolean;
}

type Segment =
  | { type: 'text'; html: string }
  | { type: 'graph'; spec: GraphSpec };

export const MathView: React.FC<MathViewProps> = ({ content, className = '', inline = false }) => {
  const { isMathReady } = useMathRender();

  const segments = useMemo<Segment[]>(() => {
    if (!content) return [];

    if (inline || !content.includes('[graph:')) {
      return [{ type: 'text', html: renderCachedLatexSegments(content) }];
    }

    const out: Segment[] = [];
    let cursor = 0;
    while (cursor < content.length) {
      const idx = content.indexOf('[graph:', cursor);
      if (idx === -1) {
        const tail = content.slice(cursor);
        if (tail.trim()) {
          out.push({ type: 'text', html: renderCachedLatexSegments(tail) });
        }
        break;
      }

      if (idx > cursor) {
        const before = content.slice(cursor, idx);
        if (before.trim()) {
          out.push({ type: 'text', html: renderCachedLatexSegments(before) });
        }
      }

      // Find balanced JSON object inside [graph:{...}]
      const jsonStart = content.indexOf('{', idx + 7);
      if (jsonStart === -1) {
        out.push({ type: 'text', html: renderCachedLatexSegments(content.slice(idx)) });
        break;
      }

      let depth = 0;
      let inStr = false;
      let escape = false;
      let jsonEnd = -1;
      for (let i = jsonStart; i < content.length; i++) {
        const ch = content[i];
        if (escape) {
          escape = false;
          continue;
        }
        if (ch === '\\' && inStr) {
          escape = true;
          continue;
        }
        if (ch === '"') {
          inStr = !inStr;
          continue;
        }
        if (!inStr) {
          if (ch === '{') depth++;
          else if (ch === '}') {
            depth--;
            if (depth === 0) {
              jsonEnd = i;
              break;
            }
          }
        }
      }

      if (jsonEnd !== -1 && content[jsonEnd + 1] === ']') {
        const jsonStr = content.slice(jsonStart, jsonEnd + 1);
        try {
          const spec = JSON.parse(jsonStr) as GraphSpec;
          out.push({ type: 'graph', spec });
          cursor = jsonEnd + 2;
          continue;
        } catch {
          // fall through to plain text if invalid JSON
        }
      }

      out.push({ type: 'text', html: renderCachedLatexSegments(content.slice(idx, idx + 7)) });
      cursor = idx + 7;
    }

    return out;
  }, [content, inline]);

  if (!isMathReady) {
    if (inline) {
      return (
        <span
          className={`inline-block align-middle h-[1.15em] min-w-[3.25rem] rounded bg-slate-200/75 animate-pulse ${className}`}
          aria-busy="true"
          aria-label="Đang tải công thức toán"
        />
      );
    }

    const hasGraph = segments.some((seg) => seg.type === 'graph');
    return (
      <div
        className={`space-y-2 py-0.5 min-h-[1.75rem] ${className}`}
        aria-busy="true"
        aria-label="Đang tải công thức toán"
      >
        <div className="h-[1.25em] w-4/5 max-w-md rounded bg-slate-200/75 animate-pulse" />
        {content.length > 75 && (
          <div className="h-[1.25em] w-3/5 max-w-sm rounded bg-slate-200/60 animate-pulse" />
        )}
        {hasGraph && (
          <div className="h-48 w-full max-w-md rounded-xl bg-slate-100 border border-slate-200/60 animate-pulse mt-2" />
        )}
      </div>
    );
  }

  if (inline) {
    return (
      <span
        className={`math-render inline ${className}`}
        dangerouslySetInnerHTML={{ __html: segments[0]?.type === 'text' ? segments[0].html : '' }}
      />
    );
  }

  return (
    <div className={`math-render math-render-block leading-relaxed ${className}`}>
      {segments.map((seg, i) =>
        seg.type === 'graph' ? (
          <MathGraph key={`g-${i}`} spec={seg.spec} />
        ) : (
          <div key={`t-${i}`} dangerouslySetInnerHTML={{ __html: seg.html }} />
        )
      )}
    </div>
  );
};

export default MathView;
