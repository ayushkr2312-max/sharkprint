import type { ReactNode } from 'react';
import { SHARK } from '@/components/ui/Icon';

// Small line marks for the flow charts, on a 24 grid, stroked in the text colour of wherever
// they sit.
const GLYPHS = {
  trophy: <path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H3.8v1.2A3.3 3.3 0 0 0 7 10.5M17 6h3.2v1.2a3.3 3.3 0 0 1-3.2 3.3M12 14v3.5M8 20h8M9.5 20c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5" />,
  film: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M10 9.2v5.6l4.8-2.8z" /></>,
  signal: <><circle cx="12" cy="12" r="2" /><path d="M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 19a10 10 0 0 1 0-14M19 5a10 10 0 0 1 0 14" /></>,
  heart: <path d="M12 19.5 4.8 12.6a4.5 4.5 0 0 1 6.4-6.4l.8.8.8-.8a4.5 4.5 0 0 1 6.4 6.4z" />,
  people: <><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19a6 6 0 0 1 12 0M15.5 5.6a3.2 3.2 0 0 1 0 5.8M17.5 14a6 6 0 0 1 3.5 5" /></>,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  aim: <><circle cx="12" cy="12" r="6.5" /><path d="M12 2.5v5M12 16.5v5M2.5 12h5M16.5 12h5" /></>,
  bag: <><path d="M5.5 8h13l1 12h-15z" /><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" /></>,
  talk: <><path d="M4 5h16v11h-9l-4.5 3.8V16H4z" /><path d="M8 9h8M8 12h5" /></>,
  plan: <><path d="M6 3h8.5L18 6.5V21H6z" /><path d="M9 9h6M9 12.5h6M9 16h3" /></>,
  build: <><rect x="3.5" y="13" width="8" height="7.5" rx="1.5" /><rect x="12.5" y="13" width="8" height="7.5" rx="1.5" /><rect x="8" y="4" width="8" height="7.5" rx="1.5" /></>,
  launch: <path d="M4 20 20.5 3.5 14 20.5l-3.5-7zM10.5 13.5l10-10" />,
  loop: <path d="M19.5 9A8 8 0 0 0 5 8.2M4.5 15A8 8 0 0 0 19 15.8M4.5 4v4.5H9M19.5 20v-4.5H15" />,
  crown: <path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z" />,
} satisfies Record<string, ReactNode>;
export type GlyphId = keyof typeof GLYPHS;

/** A glyph centred on 0,0 inside a chart, `s` units across. */
export function Glyph({ id, s = 32, x = 0, y = 0, className = 'g-line' }: { id: GlyphId; s?: number; x?: number; y?: number; className?: string }) {
  const k = s / 24;
  return <g className={className} strokeWidth={2.6 / k} transform={`translate(${x - s / 2} ${y - s / 2}) scale(${k})`}>{GLYPHS[id]}</g>;
}

/** The same glyph as an icon of its own, for use in the page. */
export function GlyphIcon({ id }: { id: GlyphId }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="g-line" strokeWidth={1.5}>{GLYPHS[id]}</svg>;
}

/** One person: a disc with a head and shoulders. Players, creators and insiders. */
export function Person({ r = 20, blue = false }: { r?: number; blue?: boolean }) {
  return (
    <g className={blue ? 'pn is-blue' : 'pn'} transform={`scale(${r / 20})`}>
      <circle r="20" className="pn__disc" />
      <circle cy="-5" r="5.8" className="pn__on" />
      <path d="M-10.5 11.5a10.5 9 0 0 1 21 0z" className="pn__on" />
    </g>
  );
}

/** The shark, `w` units wide, centred on 0,0. */
export function Shark({ w = 84 }: { w?: number }) {
  const k = w / 2000;
  return (
    <g transform={`translate(${-w / 2} ${-600 * k}) scale(${k})`}>
      <path d={SHARK.body} fill="currentColor" />
      <path d={SHARK.dot} style={{ fill: 'var(--dot, currentColor)' }} />
    </g>
  );
}

export function Tick({ s = 40, className = 'g-line' }: { s?: number; className?: string }) {
  return <path className={className} strokeWidth={s / 6} d={`M${-0.42 * s} ${0.02 * s}L${-0.12 * s} ${0.32 * s}L${0.44 * s} ${-0.32 * s}`} />;
}
