import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import katex from 'katex';

interface MathRenderContextValue {
  /** True once KaTeX webfont metrics are loaded and ready for zero-shift rendering */
  isMathReady: boolean;
  /** True while fonts are initializing or an exam formula batch is typesetting */
  isMathLoading: boolean;
  /** Number of active formula typesetting batches */
  activeTypesetCount: number;
  /** Optional status message describing the active math loading step */
  loadingMessage: string | null;
  /** Resolves once KaTeX fonts are loaded (with safety timeout) */
  ensureMathFontsLoaded: () => Promise<void>;
  /** Pre-warms KaTeX parsing and waits for font/frame settlement before revealing quiz questions */
  prepareExamMath: (contents: string[], message?: string) => Promise<void>;
}

const MathRenderContext = createContext<MathRenderContextValue | undefined>(undefined);

const KATEX_CORE_FONT_FACES = [
  '400 1em KaTeX_Main',
  '700 1em KaTeX_Main',
  'italic 400 1em KaTeX_Main',
  'italic 400 1em KaTeX_Math',
  'italic 700 1em KaTeX_Math',
  '400 1em KaTeX_Size1',
  '400 1em KaTeX_Size2',
  '400 1em KaTeX_Size3',
  '400 1em KaTeX_Size4',
  '400 1em KaTeX_AMS',
];

const LATEX_CACHE_LIMIT = 1800;
const renderedLatexSegmentCache = new Map<string, string>();

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Shared KaTeX segment renderer with bounded memoization cache so pre-warmed exam
 * questions render synchronously on reveal without recomputing identical expressions.
 */
export function renderCachedLatexSegments(text: string): string {
  if (!text) return '';

  const cached = renderedLatexSegmentCache.get(text);
  if (cached !== undefined) {
    return cached;
  }

  const tokenRegex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$[^\$\n]+?\$)/g;
  let result = '';
  let lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const plain = text.slice(lastIndex, match.index);
      result += escapeHtml(plain).replace(/\n/g, '<br/>');
    }

    const raw = match[0];
    let math = raw;
    let displayMode = false;

    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      math = raw.slice(2, -2);
      displayMode = true;
    } else if (raw.startsWith('\\[') && raw.endsWith('\\]')) {
      math = raw.slice(2, -2);
      displayMode = true;
    } else if (raw.startsWith('\\(') && raw.endsWith('\\)')) {
      math = raw.slice(2, -2);
      displayMode = false;
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      math = raw.slice(1, -1);
      displayMode = false;
    }

    try {
      result += katex.renderToString(math.trim(), {
        displayMode,
        throwOnError: false,
      });
    } catch {
      result += escapeHtml(raw);
    }

    lastIndex = match.index + raw.length;
  }

  if (lastIndex < text.length) {
    result += escapeHtml(text.slice(lastIndex)).replace(/\n/g, '<br/>');
  }

  if (renderedLatexSegmentCache.size >= LATEX_CACHE_LIMIT) {
    const firstKey = renderedLatexSegmentCache.keys().next().value;
    if (firstKey !== undefined) {
      renderedLatexSegmentCache.delete(firstKey);
    }
  }
  renderedLatexSegmentCache.set(text, result);
  return result;
}

let sharedFontsPromise: Promise<void> | null = null;

function loadKatexFontsOnce(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) {
    return Promise.resolve();
  }
  if (sharedFontsPromise) {
    return sharedFontsPromise;
  }

  sharedFontsPromise = new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    const timeoutId = window.setTimeout(finish, 2000);

    try {
      const loadCalls = KATEX_CORE_FONT_FACES.map((descriptor) =>
        document.fonts.load(descriptor, 'x+y=∑∫√αβ→').catch(() => undefined)
      );

      Promise.allSettled([document.fonts.ready, ...loadCalls])
        .then(() => {
          window.clearTimeout(timeoutId);
          finish();
        })
        .catch(() => {
          window.clearTimeout(timeoutId);
          finish();
        });
    } catch {
      window.clearTimeout(timeoutId);
      finish();
    }
  });

  return sharedFontsPromise;
}

function waitNextFrame(): Promise<void> {
  if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    window.requestAnimationFrame(() => resolve());
  });
}

export const MathRenderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMathReady, setIsMathReady] = useState<boolean>(() => {
    if (typeof document === 'undefined' || !('fonts' in document)) {
      return true;
    }
    return false;
  });
  const [activeTypesetCount, setActiveTypesetCount] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState<string | null>('Đang tải phông chữ công thức toán...');
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    loadKatexFontsOnce().then(() => {
      if (mountedRef.current) {
        setIsMathReady(true);
        setLoadingMessage((prev) => (activeTypesetCount === 0 ? null : prev));
      }
    });
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const ensureMathFontsLoaded = useCallback(async () => {
    await loadKatexFontsOnce();
    if (mountedRef.current && !isMathReady) {
      setIsMathReady(true);
    }
  }, [isMathReady]);

  const prepareExamMath = useCallback(async (contents: string[], message?: string) => {
    if (!mountedRef.current) return;
    setActiveTypesetCount((c) => c + 1);
    if (message) {
      setLoadingMessage(message);
    }

    try {
      await loadKatexFontsOnce();

      // Pre-warm KaTeX output in small chunks so the main thread stays responsive
      const validContents = contents.filter((item) => typeof item === 'string' && item.length > 0);
      const CHUNK_SIZE = 24;
      for (let i = 0; i < validContents.length; i += CHUNK_SIZE) {
        const chunk = validContents.slice(i, i + CHUNK_SIZE);
        for (const text of chunk) {
          if (!text.includes('[graph:')) {
            renderCachedLatexSegments(text);
          }
        }
        if (i + CHUNK_SIZE < validContents.length) {
          await waitNextFrame();
        }
      }

      // Allow font metrics & layout frame to settle cleanly before revealing questions
      await waitNextFrame();
    } finally {
      if (mountedRef.current) {
        setIsMathReady(true);
        setActiveTypesetCount((c) => {
          const next = Math.max(0, c - 1);
          if (next === 0) {
            setLoadingMessage(null);
          }
          return next;
        });
      }
    }
  }, []);

  const isMathLoading = !isMathReady || activeTypesetCount > 0;

  const value = useMemo<MathRenderContextValue>(
    () => ({
      isMathReady,
      isMathLoading,
      activeTypesetCount,
      loadingMessage: isMathLoading ? loadingMessage : null,
      ensureMathFontsLoaded,
      prepareExamMath,
    }),
    [isMathReady, isMathLoading, activeTypesetCount, loadingMessage, ensureMathFontsLoaded, prepareExamMath]
  );

  return <MathRenderContext.Provider value={value}>{children}</MathRenderContext.Provider>;
};

export function useMathRender(): MathRenderContextValue {
  const ctx = useContext(MathRenderContext);
  if (!ctx) {
    // Safe fallback if a component renders outside MathRenderProvider
    return {
      isMathReady: true,
      isMathLoading: false,
      activeTypesetCount: 0,
      loadingMessage: null,
      ensureMathFontsLoaded: async () => undefined,
      prepareExamMath: async () => undefined,
    };
  }
  return ctx;
}

/**
 * Slim top progress bar visible only while KaTeX fonts or exam formula batches are loading.
 */
export const GlobalMathLoadingBar: React.FC = () => {
  const { isMathLoading, loadingMessage } = useMathRender();

  if (!isMathLoading) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-blue-100/80 overflow-hidden pointer-events-none"
      role="progressbar"
      aria-busy="true"
      aria-label={loadingMessage || 'Đang tải và định dạng công thức toán KaTeX'}
    >
      <div className="h-full w-1/3 bg-blue-600 rounded-full animate-[math-loading-slide_1.1s_ease-in-out_infinite]" />
    </div>
  );
};
