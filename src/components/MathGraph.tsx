import React, { useId } from 'react';
import katex from 'katex';

export interface GraphCurve {
  kind: 'linear' | 'quadratic' | 'cubic' | 'rational' | 'exp_log' | 'circle' | 'ellipse' | 'hyperbola' | 'parabola_y2' | 'polyline';
  a?: number;
  b?: number;
  c?: number;
  m?: number;
  p?: number;
  q?: number;
  fn?: 'exp' | 'ln' | 'sin' | 'cos';
  cx?: number;
  cy?: number;
  r?: number;
  d?: number;
  num?: number[];
  den?: number[];
  pts?: [number, number][];
  color?: string;
  strokeWidth?: number;
  dashed?: boolean;
  label?: string;
  labelPos?: [number, number];
}

export interface GraphHalfPlane {
  a: number;
  b: number;
  c: number;
  op: '<=' | '>=' | '<' | '>';
  fill?: string;
}

export interface GraphPoint {
  x: number;
  y: number;
  label?: string;
  proj?: boolean;
  color?: string;
  dx?: number;
  dy?: number;
  open?: boolean;
  hideDot?: boolean;
}

export interface GraphSegment {
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  from?: [number, number];
  to?: [number, number];
  arrow?: boolean;
  dashed?: boolean;
  color?: string;
  label?: string;
  labelDx?: number;
  labelDy?: number;
  tickMarks?: 1 | 2 | 3;
}

export interface VariationNode {
  val: string;
  level: 'high' | 'mid' | 'low';
  valLeft?: string;
  levelLeft?: 'high' | 'mid' | 'low';
  valRight?: string;
  levelRight?: 'high' | 'mid' | 'low';
}

export interface VariationTableSpec {
  xLabel?: string;
  xVals: string[];
  signLabel?: string;
  signCells?: string[]; // length = xVals.length - 1
  signDividers?: Array<'0' | '||' | ''>; // length = xVals.length - 2
  yLabel?: string;
  yNodes: VariationNode[];
  arrows: Array<'up' | 'down'>;
}

export interface SignTableRow {
  label: string;
  signs: string[]; // length = xVals.length - 1
  dividers?: Array<'0' | '||' | ''>; // length = xVals.length - 2
}

export interface SignTableSpec {
  xLabel?: string;
  xVals: string[];
  rows: SignTableRow[];
}

export interface NumberLineInterval {
  from?: number | null;
  to?: number | null;
  leftBracket?: '[' | '(' | 'dot' | 'open';
  rightBracket?: ']' | ')' | 'dot' | 'open';
  color?: string;
  hatch?: boolean;
  label?: string;
}

export interface NumberLineSpec {
  min?: number;
  max?: number;
  ticks?: Array<{ x: number; label?: string }>;
  intervals?: NumberLineInterval[];
  crossed?: Array<{ from?: number | null; to?: number | null }>;
  points?: Array<{ x: number; label?: string; open?: boolean; color?: string }>;
}

export interface VennSpec {
  universeLabel?: string;
  universeCount?: string;
  sets: Array<{ label: string; color?: string }>;
  regions?: Record<string, string>;
}

export interface GeometrySpec {
  polygons?: Array<{ pts: [number, number][]; fill?: string; stroke?: string; dashed?: boolean }>;
  circles?: Array<{ cx: number; cy: number; r: number; fill?: string; stroke?: string; dashed?: boolean }>;
  segments?: GraphSegment[];
  rightAngles?: Array<{ vertex: [number, number]; p1: [number, number]; p2: [number, number]; size?: number }>;
  angleArcs?: Array<{
    vertex: [number, number];
    p1: [number, number];
    p2: [number, number];
    label?: string;
    radius?: number;
    color?: string;
  }>;
  points?: GraphPoint[];
  texts?: Array<{ x: number; y: number; text: string; color?: string; size?: number }>;
}

export interface StatChartSpec {
  chartType: 'bar' | 'boxplot';
  yLabel?: string;
  xLabel?: string;
  unit?: string;
  bars?: Array<{ label: string; value: number; color?: string }>;
  boxes?: Array<{
    label?: string;
    min: number;
    q1: number;
    median: number;
    q3: number;
    max: number;
    outliers?: number[];
    color?: string;
  }>;
}

export interface GraphSpec {
  kind?: 'axes' | 'variation_table' | 'sign_table' | 'number_line' | 'venn' | 'geometry' | 'stat_chart';
  width?: number;
  height?: number;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  axes?: boolean;
  grid?: boolean;
  tickStep?: number;
  curves?: GraphCurve[];
  polygons?: Array<{ pts: [number, number][]; fill?: string; stroke?: string }>;
  halfPlanes?: GraphHalfPlane[];
  segments?: GraphSegment[];
  points?: GraphPoint[];
  variation?: VariationTableSpec;
  signTable?: SignTableSpec;
  numberLine?: NumberLineSpec;
  venn?: VennSpec;
  geometry?: GeometrySpec;
  statChart?: StatChartSpec;
  caption?: string;
}

function renderInlineMath(expr: string): string {
  const clean = expr.trim();
  const inner = clean.startsWith('$') && clean.endsWith('$') ? clean.slice(1, -1) : clean;
  try {
    return katex.renderToString(inner, { displayMode: false, throwOnError: false });
  } catch {
    return inner;
  }
}

const MathCell: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => (
  <span
    className={className}
    dangerouslySetInnerHTML={{ __html: renderInlineMath(text) }}
  />
);

// 1. BẢNG BIẾN THIÊN (SGK Toán 12)
const VariationTableView: React.FC<{ spec: VariationTableSpec; caption?: string }> = ({ spec, caption }) => {
  const uid = useId().replace(/:/g, '');
  const n = spec.xVals.length;
  const hasSignRow = Boolean(spec.signCells && spec.signCells.length > 0);
  const colW = 92;
  const labelW = 64;
  const totalW = labelW + (n - 1) * colW + 48;

  const yRowH = 96;
  const yTop = 18;
  const yMid = 48;
  const yBot = 78;
  const levelToY = (lvl: 'high' | 'mid' | 'low') =>
    lvl === 'high' ? yTop : lvl === 'mid' ? yMid : yBot;

  const nodeX = (idx: number) => 24 + idx * colW;

  return (
    <div className="my-3 flex flex-col items-center">
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs inline-block max-w-full overflow-x-auto">
        <table className="border-collapse text-sm text-slate-900 select-none" style={{ minWidth: `${totalW}px` }}>
          <tbody>
            {/* Row x */}
            <tr className="border-b border-slate-400">
              <th className="w-16 py-2 px-3 border-r border-slate-400 font-semibold bg-slate-50 text-center">
                <MathCell text={spec.xLabel || 'x'} />
              </th>
              <td className="p-0 relative" style={{ width: `${(n - 1) * colW + 48}px`, height: '34px' }}>
                {spec.xVals.map((xv, i) => (
                  <div
                    key={`xv-${i}`}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 font-medium whitespace-nowrap"
                    style={{ left: `${nodeX(i)}px` }}
                  >
                    <MathCell text={xv} />
                  </div>
                ))}
              </td>
            </tr>

            {/* Optional sign row */}
            {hasSignRow && spec.signCells && (
              <tr className="border-b border-slate-400">
                <th className="w-16 py-2 px-3 border-r border-slate-400 font-semibold bg-slate-50 text-center">
                  <MathCell text={spec.signLabel || "y'"} />
                </th>
                <td className="p-0 relative" style={{ width: `${(n - 1) * colW + 48}px`, height: '34px' }}>
                  {spec.signCells.map((sg, i) => (
                    <div
                      key={`sg-${i}`}
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 font-bold text-indigo-700"
                      style={{ left: `${(nodeX(i) + nodeX(i + 1)) / 2}px` }}
                    >
                      {sg}
                    </div>
                  ))}
                  {spec.xVals.slice(1, -1).map((_, i) => {
                    const div = spec.signDividers?.[i] ?? '0';
                    return (
                      <div
                        key={`sdiv-${i}`}
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 font-semibold text-slate-700"
                        style={{ left: `${nodeX(i + 1)}px` }}
                      >
                        {div === '||' ? '‖' : div}
                      </div>
                    );
                  })}
                </td>
              </tr>
            )}

            {/* Row y */}
            <tr>
              <th className="w-16 py-2 px-3 border-r border-slate-400 font-semibold bg-slate-50 text-center">
                <MathCell text={spec.yLabel || 'y'} />
              </th>
              <td className="p-0 relative" style={{ width: `${(n - 1) * colW + 48}px`, height: `${yRowH}px` }}>
                <svg
                  width={(n - 1) * colW + 48}
                  height={yRowH}
                  className="block"
                  role="img"
                  aria-label={caption || 'Bảng biến thiên'}
                >
                  <defs>
                    <marker
                      id={`bbt-arrow-${uid}`}
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb" />
                    </marker>
                  </defs>
                  {spec.xVals.slice(1, -1).map((_, i) => {
                    if (spec.signDividers?.[i] !== '||') return null;
                    const vx = nodeX(i + 1);
                    return (
                      <g key={`vbar-${i}`} stroke="#475569" strokeWidth={1.4}>
                        <line x1={vx - 2.5} y1={0} x2={vx - 2.5} y2={yRowH} />
                        <line x1={vx + 2.5} y1={0} x2={vx + 2.5} y2={yRowH} />
                      </g>
                    );
                  })}
                  {spec.arrows.map((_dir, i) => {
                    const n1 = spec.yNodes[i];
                    const n2 = spec.yNodes[i + 1];
                    if (!n1 || !n2) return null;
                    const n1HasSplit = Boolean(n1.valRight !== undefined);
                    const n2HasSplit = Boolean(n2.valLeft !== undefined);
                    const x1 = nodeX(i) + (n1HasSplit ? 28 : 18);
                    const x2 = nodeX(i + 1) - (n2HasSplit ? 28 : 18);
                    const y1 = levelToY(n1HasSplit && n1.levelRight ? n1.levelRight : n1.level);
                    const y2 = levelToY(n2HasSplit && n2.levelLeft ? n2.levelLeft : n2.level);
                    return (
                      <line
                        key={`arr-${i}`}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#2563eb"
                        strokeWidth={2}
                        markerEnd={`url(#bbt-arrow-${uid})`}
                      />
                    );
                  })}
                </svg>

                {spec.yNodes.map((yn, i) => {
                  if (yn.valLeft !== undefined && yn.valRight !== undefined) {
                    return (
                      <React.Fragment key={`yn-split-${i}`}>
                        <div
                          className="absolute -translate-x-1/2 -translate-y-1/2 font-semibold text-slate-900 whitespace-nowrap bg-white/90 px-0.5 rounded text-xs"
                          style={{
                            left: `${nodeX(i) - 18}px`,
                            top: `${levelToY(yn.levelLeft || yn.level)}px`,
                          }}
                        >
                          <MathCell text={yn.valLeft} />
                        </div>
                        <div
                          className="absolute -translate-x-1/2 -translate-y-1/2 font-semibold text-slate-900 whitespace-nowrap bg-white/90 px-0.5 rounded text-xs"
                          style={{
                            left: `${nodeX(i) + 18}px`,
                            top: `${levelToY(yn.levelRight || yn.level)}px`,
                          }}
                        >
                          <MathCell text={yn.valRight} />
                        </div>
                      </React.Fragment>
                    );
                  }
                  return (
                    <div
                      key={`yn-${i}`}
                      className="absolute -translate-x-1/2 -translate-y-1/2 font-semibold text-slate-900 whitespace-nowrap bg-white/85 px-1 rounded"
                      style={{ left: `${nodeX(i)}px`, top: `${levelToY(yn.level)}px` }}
                    >
                      <MathCell text={yn.val} />
                    </div>
                  );
                })}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {caption && <span className="text-[11px] text-slate-500 italic mt-1">{caption}</span>}
    </div>
  );
};

// 2. BẢNG XÉT DẤU
const SignTableView: React.FC<{ spec: SignTableSpec; caption?: string }> = ({ spec, caption }) => {
  const n = spec.xVals.length;
  const colW = 78;
  const bodyW = (n - 1) * colW + 44;
  const nodeX = (idx: number) => 22 + idx * colW;

  return (
    <div className="my-3 flex flex-col items-center">
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs inline-block max-w-full overflow-x-auto">
        <table className="border-collapse text-sm text-slate-900 select-none">
          <tbody>
            <tr className="border-b border-slate-400">
              <th className="py-2 px-3 border-r border-slate-400 font-semibold bg-slate-50 text-center min-w-[74px]">
                <MathCell text={spec.xLabel || 'x'} />
              </th>
              <td className="p-0 relative" style={{ width: `${bodyW}px`, height: '34px' }}>
                {spec.xVals.map((xv, i) => (
                  <div
                    key={`sxv-${i}`}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 font-medium whitespace-nowrap"
                    style={{ left: `${nodeX(i)}px` }}
                  >
                    <MathCell text={xv} />
                  </div>
                ))}
              </td>
            </tr>
            {spec.rows.map((row, rIdx) => (
              <tr key={`srow-${rIdx}`} className={rIdx < spec.rows.length - 1 ? 'border-b border-slate-300' : ''}>
                <th className="py-2 px-3 border-r border-slate-400 font-semibold bg-slate-50 text-center whitespace-nowrap">
                  <MathCell text={row.label} />
                </th>
                <td className="p-0 relative" style={{ width: `${bodyW}px`, height: '34px' }}>
                  {row.signs.map((sg, i) => (
                    <div
                      key={`rsg-${i}`}
                      className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 font-bold text-base ${
                        sg.includes('+') ? 'text-emerald-700' : sg.includes('-') ? 'text-rose-700' : 'text-slate-700'
                      }`}
                      style={{ left: `${(nodeX(i) + nodeX(i + 1)) / 2}px` }}
                    >
                      {sg}
                    </div>
                  ))}
                  {spec.xVals.slice(1, -1).map((_, i) => {
                    const div = row.dividers?.[i] ?? '0';
                    return (
                      <div
                        key={`rdiv-${i}`}
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 font-semibold text-slate-800"
                        style={{ left: `${nodeX(i + 1)}px` }}
                      >
                        {div === '||' ? '‖' : div}
                      </div>
                    );
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <span className="text-[11px] text-slate-500 italic mt-1">{caption}</span>}
    </div>
  );
};

// 3. TRỤC SỐ TẬP HỢP
const NumberLineView: React.FC<{ spec: NumberLineSpec; caption?: string; width?: number }> = ({
  spec,
  caption,
  width = 380,
}) => {
  const uid = useId().replace(/:/g, '');
  const height = 96;
  const padX = 28;
  const lineY = 50;
  const min = spec.min ?? -6;
  const max = spec.max ?? 6;
  const span = Math.max(1, max - min);
  const toX = (v: number) => padX + ((v - min) / span) * (width - 2 * padX);

  return (
    <div className="my-3 flex flex-col items-center">
      <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs inline-block max-w-full overflow-x-auto">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block select-none">
          <defs>
            <marker id={`nl-arr-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#334155" />
            </marker>
            <pattern id={`nl-cross-${uid}`} width="7" height="7" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="7" stroke="#94a3b8" strokeWidth="1.5" />
            </pattern>
          </defs>

          {/* Main axis */}
          <line
            x1={12}
            y1={lineY}
            x2={width - 12}
            y2={lineY}
            stroke="#334155"
            strokeWidth={1.8}
            markerEnd={`url(#nl-arr-${uid})`}
          />

          {/* Crossed out regions */}
          {spec.crossed?.map((cr, idx) => {
            const x1 = cr.from === null || cr.from === undefined ? 14 : toX(cr.from);
            const x2 = cr.to === null || cr.to === undefined ? width - 20 : toX(cr.to);
            if (x2 <= x1) return null;
            return (
              <rect
                key={`cr-${idx}`}
                x={x1}
                y={lineY - 9}
                width={x2 - x1}
                height={18}
                fill={`url(#nl-cross-${uid})`}
              />
            );
          })}

          {/* Highlighted intervals */}
          {spec.intervals?.map((iv, idx) => {
            const x1 = iv.from === null || iv.from === undefined ? 14 : toX(iv.from);
            const x2 = iv.to === null || iv.to === undefined ? width - 20 : toX(iv.to);
            const col = iv.color || '#2563eb';
            return (
              <g key={`iv-${idx}`}>
                <line x1={x1} y1={lineY} x2={x2} y2={lineY} stroke={col} strokeWidth={4} />
                {iv.from !== null && iv.from !== undefined && (
                  iv.leftBracket === 'dot' ? (
                    <circle cx={x1} cy={lineY} r={4.5} fill={col} />
                  ) : iv.leftBracket === 'open' ? (
                    <circle cx={x1} cy={lineY} r={4.5} fill="#ffffff" stroke={col} strokeWidth={2} />
                  ) : (
                    <text x={x1} y={lineY + 5.5} textAnchor="middle" fontSize="18" fontWeight="800" fill={col}>
                      {iv.leftBracket || '['}
                    </text>
                  )
                )}
                {iv.to !== null && iv.to !== undefined && (
                  iv.rightBracket === 'dot' ? (
                    <circle cx={x2} cy={lineY} r={4.5} fill={col} />
                  ) : iv.rightBracket === 'open' ? (
                    <circle cx={x2} cy={lineY} r={4.5} fill="#ffffff" stroke={col} strokeWidth={2} />
                  ) : (
                    <text x={x2} y={lineY + 5.5} textAnchor="middle" fontSize="18" fontWeight="800" fill={col}>
                      {iv.rightBracket || ']'}
                    </text>
                  )
                )}
                {iv.label && (
                  <text x={(x1 + x2) / 2} y={lineY - 16} textAnchor="middle" fontSize="11" fontWeight="700" fill={col}>
                    {iv.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Tick labels */}
          {spec.ticks?.map((tk, idx) => {
            const tx = toX(tk.x);
            return (
              <g key={`tk-${idx}`}>
                <line x1={tx} y1={lineY - 4} x2={tx} y2={lineY + 4} stroke="#475569" strokeWidth={1.3} />
                <text x={tx} y={lineY + 24} textAnchor="middle" fontSize="12" fontWeight="600" fill="#0f172a">
                  {tk.label ?? tk.x}
                </text>
              </g>
            );
          })}

          {/* Standalone points */}
          {spec.points?.map((pt, idx) => {
            const px = toX(pt.x);
            const col = pt.color || '#dc2626';
            return (
              <g key={`npt-${idx}`}>
                <circle
                  cx={px}
                  cy={lineY}
                  r={4.5}
                  fill={pt.open ? '#ffffff' : col}
                  stroke={col}
                  strokeWidth={2}
                />
                {pt.label && (
                  <text x={px} y={lineY + 24} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
                    {pt.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      {caption && <span className="text-[11px] text-slate-500 italic mt-1">{caption}</span>}
    </div>
  );
};

// 4. BIỂU ĐỒ VEN (2 hoặc 3 tập hợp)
const VennView: React.FC<{ spec: VennSpec; caption?: string }> = ({ spec, caption }) => {
  const isThree = spec.sets.length >= 3;
  const w = 340;
  const h = isThree ? 250 : 210;
  const r = spec.regions || {};

  return (
    <div className="my-3 flex flex-col items-center">
      <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs inline-block max-w-full overflow-x-auto">
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block select-none">
          <rect x={8} y={8} width={w - 16} height={h - 16} rx={10} fill="#f8fafc" stroke="#94a3b8" strokeWidth={1.5} />
          <text x={20} y={26} fontSize="12" fontWeight="700" fill="#334155">
            {spec.universeLabel || 'U'}
            {spec.universeCount ? ` (${spec.universeCount})` : ''}
          </text>

          {!isThree ? (
            <>
              <circle
                cx={130}
                cy={112}
                r={64}
                fill={spec.sets[0]?.color || 'rgba(37, 99, 235, 0.14)'}
                stroke="#2563eb"
                strokeWidth={2}
              />
              <circle
                cx={210}
                cy={112}
                r={64}
                fill={spec.sets[1]?.color || 'rgba(16, 185, 129, 0.14)'}
                stroke="#059669"
                strokeWidth={2}
              />
              <text x={78} y={48} fontSize="13" fontWeight="800" fill="#1d4ed8">
                {spec.sets[0]?.label || 'A'}
              </text>
              <text x={248} y={48} fontSize="13" fontWeight="800" fill="#047857">
                {spec.sets[1]?.label || 'B'}
              </text>
              {r.onlyA && (
                <text x={102} y={117} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
                  {r.onlyA}
                </text>
              )}
              {r.AB && (
                <text x={170} y={117} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
                  {r.AB}
                </text>
              )}
              {r.onlyB && (
                <text x={238} y={117} textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
                  {r.onlyB}
                </text>
              )}
              {r.outside && (
                <text x={w - 28} y={h - 22} textAnchor="end" fontSize="12" fontWeight="700" fill="#475569">
                  {r.outside}
                </text>
              )}
            </>
          ) : (
            <>
              <circle cx={136} cy={104} r={58} fill="rgba(37, 99, 235, 0.12)" stroke="#2563eb" strokeWidth={2} />
              <circle cx={204} cy={104} r={58} fill="rgba(16, 185, 129, 0.12)" stroke="#059669" strokeWidth={2} />
              <circle cx={170} cy={156} r={58} fill="rgba(217, 119, 6, 0.12)" stroke="#d97706" strokeWidth={2} />
              <text x={82} y={56} fontSize="13" fontWeight="800" fill="#1d4ed8">
                {spec.sets[0]?.label || 'A'}
              </text>
              <text x={254} y={56} fontSize="13" fontWeight="800" fill="#047857">
                {spec.sets[1]?.label || 'B'}
              </text>
              <text x={170} y={228} textAnchor="middle" fontSize="13" fontWeight="800" fill="#b45309">
                {spec.sets[2]?.label || 'C'}
              </text>
              {r.onlyA && <text x={112} y={92} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{r.onlyA}</text>}
              {r.onlyB && <text x={228} y={92} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{r.onlyB}</text>}
              {r.onlyC && <text x={170} y={185} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{r.onlyC}</text>}
              {r.AB && <text x={170} y={86} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{r.AB}</text>}
              {r.AC && <text x={138} y={142} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{r.AC}</text>}
              {r.BC && <text x={202} y={142} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">{r.BC}</text>}
              {r.ABC && <text x={170} y={122} textAnchor="middle" fontSize="12" fontWeight="800" fill="#dc2626">{r.ABC}</text>}
              {r.outside && <text x={w - 22} y={h - 18} textAnchor="end" fontSize="11" fontWeight="700" fill="#475569">{r.outside}</text>}
            </>
          )}
        </svg>
      </div>
      {caption && <span className="text-[11px] text-slate-500 italic mt-1">{caption}</span>}
    </div>
  );
};

// 5. HÌNH HỌC PHẲNG KHÔNG HỆ TRỤC (Tam giác, góc, đường cao, đường tròn, vectơ)
const GeometryView: React.FC<{ spec: GraphSpec }> = ({ spec }) => {
  const uid = useId().replace(/:/g, '');
  const g = spec.geometry || {};
  const width = spec.width || 340;
  const height = spec.height || 240;
  const pad = 26;

  const rawXMin = spec.xMin ?? 0;
  const rawXMax = spec.xMax ?? 10;
  const rawYMin = spec.yMin ?? 0;
  const rawYMax = spec.yMax ?? 7;

  const plotW = width - 2 * pad;
  const plotH = height - 2 * pad;
  const scale = Math.min(plotW / Math.max(1, rawXMax - rawXMin), plotH / Math.max(1, rawYMax - rawYMin));
  const cxDomain = (rawXMin + rawXMax) / 2;
  const cyDomain = (rawYMin + rawYMax) / 2;
  const xMin = cxDomain - plotW / (2 * scale);
  const yMax = cyDomain + plotH / (2 * scale);

  const toPxX = (x: number) => pad + (x - xMin) * scale;
  const toPxY = (y: number) => pad + (yMax - y) * scale;

  return (
    <div className="my-3 flex flex-col items-center">
      <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs inline-block max-w-full overflow-x-auto">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block select-none">
          <defs>
            <marker id={`geo-arr-${uid}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563eb" />
            </marker>
          </defs>
          <rect x={4} y={4} width={width - 8} height={height - 8} fill="#fafbfc" rx="6" />

          {g.polygons?.map((poly, i) => (
            <polygon
              key={`gp-${i}`}
              points={poly.pts.map(([x, y]) => `${toPxX(x).toFixed(1)},${toPxY(y).toFixed(1)}`).join(' ')}
              fill={poly.fill || 'rgba(37, 99, 235, 0.06)'}
              stroke={poly.stroke || '#0f172a'}
              strokeWidth={1.8}
              strokeDasharray={poly.dashed ? '5,4' : undefined}
              strokeLinejoin="round"
            />
          ))}

          {g.circles?.map((c, i) => (
            <circle
              key={`gc-${i}`}
              cx={toPxX(c.cx)}
              cy={toPxY(c.cy)}
              r={c.r * scale}
              fill={c.fill || 'none'}
              stroke={c.stroke || '#0f172a'}
              strokeWidth={1.8}
              strokeDasharray={c.dashed ? '5,4' : undefined}
            />
          ))}

          {/* Right angle markers */}
          {g.rightAngles?.map((ra, i) => {
            const vx = toPxX(ra.vertex[0]);
            const vy = toPxY(ra.vertex[1]);
            const p1x = toPxX(ra.p1[0]);
            const p1y = toPxY(ra.p1[1]);
            const p2x = toPxX(ra.p2[0]);
            const p2y = toPxY(ra.p2[1]);
            const len1 = Math.hypot(p1x - vx, p1y - vy) || 1;
            const len2 = Math.hypot(p2x - vx, p2y - vy) || 1;
            const sz = ra.size ?? 11;
            const u1x = ((p1x - vx) / len1) * sz;
            const u1y = ((p1y - vy) / len1) * sz;
            const u2x = ((p2x - vx) / len2) * sz;
            const u2y = ((p2y - vy) / len2) * sz;
            const d = `M ${(vx + u1x).toFixed(1)} ${(vy + u1y).toFixed(1)} L ${(vx + u1x + u2x).toFixed(1)} ${(vy + u1y + u2y).toFixed(1)} L ${(vx + u2x).toFixed(1)} ${(vy + u2y).toFixed(1)}`;
            return <path key={`ra-${i}`} d={d} fill="none" stroke="#dc2626" strokeWidth={1.4} />;
          })}

          {/* Angle arcs */}
          {g.angleArcs?.map((arc, i) => {
            const vx = toPxX(arc.vertex[0]);
            const vy = toPxY(arc.vertex[1]);
            const a1 = Math.atan2(toPxY(arc.p1[1]) - vy, toPxX(arc.p1[0]) - vx);
            const a2 = Math.atan2(toPxY(arc.p2[1]) - vy, toPxX(arc.p2[0]) - vx);
            const rad = arc.radius ?? 22;
            let diff = a2 - a1;
            while (diff <= -Math.PI) diff += 2 * Math.PI;
            while (diff > Math.PI) diff -= 2 * Math.PI;
            const sweep = diff >= 0 ? 1 : 0;
            const sx = vx + rad * Math.cos(a1);
            const sy = vy + rad * Math.sin(a1);
            const ex = vx + rad * Math.cos(a2);
            const ey = vy + rad * Math.sin(a2);
            const midA = a1 + diff / 2;
            const lx = vx + (rad + 14) * Math.cos(midA);
            const ly = vy + (rad + 14) * Math.sin(midA) + 4;
            return (
              <g key={`arc-${i}`}>
                <path
                  d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${rad} ${rad} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`}
                  fill="none"
                  stroke={arc.color || '#d97706'}
                  strokeWidth={1.6}
                />
                {arc.label && (
                  <text x={lx} y={ly} textAnchor="middle" fontSize="11" fontWeight="700" fill={arc.color || '#b45309'}>
                    {arc.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Segments & vectors */}
          {g.segments?.map((seg, i) => {
            const x1 = toPxX(seg.x1 ?? seg.from?.[0] ?? 0);
            const y1 = toPxY(seg.y1 ?? seg.from?.[1] ?? 0);
            const x2 = toPxX(seg.x2 ?? seg.to?.[0] ?? 0);
            const y2 = toPxY(seg.y2 ?? seg.to?.[1] ?? 0);
            const col = seg.color || (seg.arrow ? '#2563eb' : '#0f172a');
            return (
              <g key={`gseg-${i}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={col}
                  strokeWidth={seg.arrow ? 2.2 : 1.8}
                  strokeDasharray={seg.dashed ? '5,4' : undefined}
                  markerEnd={seg.arrow ? `url(#geo-arr-${uid})` : undefined}
                />
                {seg.label && (
                  <text
                    x={(x1 + x2) / 2 + (seg.labelDx ?? 4)}
                    y={(y1 + y2) / 2 + (seg.labelDy ?? -5)}
                    fontSize="11.5"
                    fontWeight="700"
                    fill={col}
                  >
                    {seg.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Points */}
          {g.points?.map((pt, i) => {
            const px = toPxX(pt.x);
            const py = toPxY(pt.y);
            return (
              <g key={`gpt-${i}`}>
                {!pt.hideDot && (
                  <circle cx={px} cy={py} r={3.2} fill={pt.color || '#0f172a'} stroke="#ffffff" strokeWidth={1} />
                )}
                {pt.label && (
                  <text
                    x={px + (pt.dx ?? 6)}
                    y={py + (pt.dy ?? -6)}
                    fontSize="12"
                    fontWeight="800"
                    fill="#0f172a"
                  >
                    {pt.label}
                  </text>
                )}
              </g>
            );
          })}

          {g.texts?.map((t, i) => (
            <text
              key={`gt-${i}`}
              x={toPxX(t.x)}
              y={toPxY(t.y)}
              fontSize={t.size ?? 12}
              fontWeight="700"
              fill={t.color || '#334155'}
              textAnchor="middle"
            >
              {t.text}
            </text>
          ))}
        </svg>
      </div>
      {spec.caption && <span className="text-[11px] text-slate-500 italic mt-1">{spec.caption}</span>}
    </div>
  );
};

// 6. BIỂU ĐỒ THỐNG KÊ (CỘT & HỘP BOXPLOT)
const StatChartView: React.FC<{ spec: StatChartSpec; caption?: string; width?: number }> = ({
  spec,
  caption,
  width = 360,
}) => {
  if (spec.chartType === 'bar' && spec.bars?.length) {
    const height = 210;
    const padL = 42;
    const padR = 16;
    const padT = 22;
    const padB = 34;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const maxVal = Math.max(1, ...spec.bars.map((b) => b.value)) * 1.15;
    const slotW = plotW / spec.bars.length;
    const barW = Math.min(34, slotW * 0.62);

    return (
      <div className="my-3 flex flex-col items-center">
        <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs inline-block max-w-full overflow-x-auto">
          <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block select-none">
            <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#334155" strokeWidth={1.5} />
            <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#334155" strokeWidth={1.5} />
            {spec.bars.map((b, i) => {
              const bh = (b.value / maxVal) * plotH;
              const bx = padL + i * slotW + (slotW - barW) / 2;
              const by = padT + plotH - bh;
              return (
                <g key={`bar-${i}`}>
                  <rect x={bx} y={by} width={barW} height={bh} rx={3} fill={b.color || '#2563eb'} opacity={0.88} />
                  <text x={bx + barW / 2} y={by - 5} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
                    {b.value}
                  </text>
                  <text x={bx + barW / 2} y={padT + plotH + 16} textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
                    {b.label}
                  </text>
                </g>
              );
            })}
            {spec.yLabel && (
              <text x={12} y={14} fontSize="11" fontWeight="700" fill="#475569">
                {spec.yLabel}
              </text>
            )}
          </svg>
        </div>
        {caption && <span className="text-[11px] text-slate-500 italic mt-1">{caption}</span>}
      </div>
    );
  }

  // Boxplot
  const boxes = spec.boxes || [];
  const height = 74 + boxes.length * 46;
  const padL = 56;
  const padR = 24;
  const allNums = boxes.flatMap((b) => [b.min, b.max, ...(b.outliers || [])]);
  const minV = allNums.length ? Math.min(...allNums) : 0;
  const maxV = allNums.length ? Math.max(...allNums) : 10;
  const padVal = Math.max(1, (maxV - minV) * 0.12);
  const lo = Math.floor(minV - padVal);
  const hi = Math.ceil(maxV + padVal);
  const toX = (v: number) => padL + ((v - lo) / Math.max(1, hi - lo)) * (width - padL - padR);
  const axisY = height - 28;

  return (
    <div className="my-3 flex flex-col items-center">
      <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs inline-block max-w-full overflow-x-auto">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block select-none">
          <line x1={padL} y1={axisY} x2={width - padR} y2={axisY} stroke="#334155" strokeWidth={1.4} />
          {boxes.map((bx, i) => {
            const cy = 30 + i * 44;
            const col = bx.color || '#2563eb';
            const xMinPx = toX(bx.min);
            const xQ1 = toX(bx.q1);
            const xMed = toX(bx.median);
            const xQ3 = toX(bx.q3);
            const xMaxPx = toX(bx.max);
            const vals = [bx.min, bx.q1, bx.median, bx.q3, bx.max];
            return (
              <g key={`box-${i}`}>
                {bx.label && (
                  <text x={padL - 8} y={cy + 4} textAnchor="end" fontSize="11" fontWeight="700" fill="#334155">
                    {bx.label}
                  </text>
                )}
                <line x1={xMinPx} y1={cy} x2={xQ1} y2={cy} stroke={col} strokeWidth={1.8} />
                <line x1={xQ3} y1={cy} x2={xMaxPx} y2={cy} stroke={col} strokeWidth={1.8} />
                <line x1={xMinPx} y1={cy - 8} x2={xMinPx} y2={cy + 8} stroke={col} strokeWidth={1.8} />
                <line x1={xMaxPx} y1={cy - 8} x2={xMaxPx} y2={cy + 8} stroke={col} strokeWidth={1.8} />
                <rect x={xQ1} y={cy - 11} width={Math.max(2, xQ3 - xQ1)} height={22} fill="rgba(37,99,235,0.14)" stroke={col} strokeWidth={2} />
                <line x1={xMed} y1={cy - 11} x2={xMed} y2={cy + 11} stroke="#dc2626" strokeWidth={2.2} />
                {vals.map((v, k) => (
                  <g key={`bv-${k}`}>
                    <line x1={toX(v)} y1={axisY - 3} x2={toX(v)} y2={axisY + 3} stroke="#64748b" strokeWidth={1} />
                    <text x={toX(v)} y={axisY + 15} textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">
                      {v}
                    </text>
                  </g>
                ))}
                {bx.outliers?.map((ov, k) => (
                  <circle key={`out-${k}`} cx={toX(ov)} cy={cy} r={3.5} fill="#dc2626" />
                ))}
              </g>
            );
          })}
        </svg>
      </div>
      {caption && <span className="text-[11px] text-slate-500 italic mt-1">{caption}</span>}
    </div>
  );
};

export const MathGraph: React.FC<{ spec: GraphSpec }> = ({ spec }) => {
  const uid = useId().replace(/:/g, '');

  if (spec.kind === 'variation_table' && spec.variation) {
    return <VariationTableView spec={spec.variation} caption={spec.caption} />;
  }
  if (spec.kind === 'sign_table' && spec.signTable) {
    return <SignTableView spec={spec.signTable} caption={spec.caption} />;
  }
  if (spec.kind === 'number_line' && spec.numberLine) {
    return <NumberLineView spec={spec.numberLine} caption={spec.caption} width={spec.width} />;
  }
  if (spec.kind === 'venn' && spec.venn) {
    return <VennView spec={spec.venn} caption={spec.caption} />;
  }
  if (spec.kind === 'geometry' && spec.geometry) {
    return <GeometryView spec={spec} />;
  }
  if (spec.kind === 'stat_chart' && spec.statChart) {
    return <StatChartView spec={spec.statChart} caption={spec.caption} width={spec.width} />;
  }

  const width = spec.width || 340;
  const height = spec.height || 260;
  const pad = 26;

  const rawXMin = spec.xMin ?? -4;
  const rawXMax = spec.xMax ?? 5;
  const rawYMin = spec.yMin ?? -3;
  const rawYMax = spec.yMax ?? 5;

  const plotW = width - 2 * pad;
  const plotH = height - 2 * pad;
  const spanX = Math.max(1, rawXMax - rawXMin);
  const spanY = Math.max(1, rawYMax - rawYMin);
  const scale = Math.min(plotW / spanX, plotH / spanY);

  const cxDomain = (rawXMin + rawXMax) / 2;
  const cyDomain = (rawYMin + rawYMax) / 2;
  const halfDomainX = plotW / (2 * scale);
  const halfDomainY = plotH / (2 * scale);

  const xMin = cxDomain - halfDomainX;
  const xMax = cxDomain + halfDomainX;
  const yMin = cyDomain - halfDomainY;
  const yMax = cyDomain + halfDomainY;

  const toPxX = (x: number) => pad + (x - xMin) * scale;
  const toPxY = (y: number) => pad + (yMax - y) * scale;

  const showAxes = spec.axes !== false;
  const showGrid = spec.grid !== false;
  const tickStep = spec.tickStep ?? (Math.max(spanX, spanY) > 12 ? 2 : 1);

  const originX = toPxX(0);
  const originY = toPxY(0);

  const xTicks: number[] = [];
  const startX = Math.ceil(xMin / tickStep) * tickStep;
  for (let x = startX; x <= xMax + 1e-9; x += tickStep) {
    const rounded = Math.round(x * 100) / 100;
    if (rounded > xMin + 0.15 && rounded < xMax - 0.15) xTicks.push(rounded);
  }

  const yTicks: number[] = [];
  const startY = Math.ceil(yMin / tickStep) * tickStep;
  for (let y = startY; y <= yMax + 1e-9; y += tickStep) {
    const rounded = Math.round(y * 100) / 100;
    if (rounded > yMin + 0.15 && rounded < yMax - 0.15) yTicks.push(rounded);
  }

  const renderCurve = (curve: GraphCurve, idx: number) => {
    const stroke = curve.color || '#4338ca';
    const dash = curve.dashed ? '5,4' : undefined;

    if (curve.kind === 'linear') {
      let a = curve.a ?? 0;
      let b = curve.b ?? 0;
      let c = curve.c ?? 0;
      if (curve.m !== undefined) {
        a = curve.m;
        b = -1;
        c = curve.b ?? 0;
      }

      const pts: [number, number][] = [];
      if (Math.abs(b) > 1e-9) {
        const yAtXMin = (-a * xMin - c) / b;
        const yAtXMax = (-a * xMax - c) / b;
        pts.push([xMin, yAtXMin], [xMax, yAtXMax]);
      } else if (Math.abs(a) > 1e-9) {
        const xVal = -c / a;
        pts.push([xVal, yMin], [xVal, yMax]);
      }
      if (pts.length < 2) return null;

      return (
        <g key={`curve-${idx}`}>
          <line
            x1={toPxX(pts[0][0])}
            y1={toPxY(pts[0][1])}
            x2={toPxX(pts[1][0])}
            y2={toPxY(pts[1][1])}
            stroke={stroke}
            strokeWidth={2}
            strokeDasharray={dash}
          />
          {curve.label && curve.labelPos && (
            <text
              x={toPxX(curve.labelPos[0])}
              y={toPxY(curve.labelPos[1])}
              fontSize="11"
              fontWeight="700"
              fill={stroke}
            >
              {curve.label}
            </text>
          )}
        </g>
      );
    }

    if (curve.kind === 'quadratic') {
      const a = curve.a ?? 1;
      const b = curve.b ?? 0;
      const c = curve.c ?? 0;
      const steps = 160;
      let dPath = '';
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const x = xMin + ((xMax - xMin) * i) / steps;
        const y = a * x * x + b * x + c;
        if (y >= yMin - 2 && y <= yMax + 2) {
          const px = toPxX(x).toFixed(2);
          const py = toPxY(y).toFixed(2);
          dPath += started ? ` L ${px} ${py}` : `M ${px} ${py}`;
          started = true;
        } else {
          started = false;
        }
      }
      return (
        <path
          key={`curve-${idx}`}
          d={dPath}
          fill="none"
          stroke={stroke}
          strokeWidth={2.2}
          strokeDasharray={dash}
        />
      );
    }

    if (curve.kind === 'cubic') {
      const a = curve.a ?? 1;
      const b = curve.b ?? 0;
      const c = curve.c ?? 0;
      const d = curve.d ?? 0;
      const steps = 160;
      let dPath = '';
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const x = xMin + ((xMax - xMin) * i) / steps;
        const y = a * x * x * x + b * x * x + c * x + d;
        if (y >= yMin - 2 && y <= yMax + 2) {
          const px = toPxX(x).toFixed(2);
          const py = toPxY(y).toFixed(2);
          dPath += started ? ` L ${px} ${py}` : `M ${px} ${py}`;
          started = true;
        } else {
          started = false;
        }
      }
      return (
        <path
          key={`curve-${idx}`}
          d={dPath}
          fill="none"
          stroke={stroke}
          strokeWidth={2.2}
          strokeDasharray={dash}
        />
      );
    }

    if (curve.kind === 'rational') {
      // Support both explicit (a,b,c,d,p,q) and (num[], den[]) arrays
      const numArr = curve.num;
      const denArr = curve.den;
      const isQuadOverLin =
        (numArr && numArr.length === 3) ||
        (curve.p !== undefined && Math.abs(curve.p) > 1e-9);
      const a = numArr ? numArr[0] ?? 1 : curve.a ?? 1;
      const b = numArr ? numArr[1] ?? 0 : curve.b ?? 0;
      const c = numArr && numArr.length === 3 ? numArr[2] ?? 0 : denArr ? denArr[0] ?? 1 : curve.c ?? 1;
      const d = denArr && (!numArr || numArr.length !== 3) ? denArr[1] ?? 0 : curve.d ?? 0;
      const p = numArr && numArr.length === 3 && denArr ? denArr[0] ?? 1 : curve.p ?? 0;
      const q = numArr && numArr.length === 3 && denArr ? denArr[1] ?? 0 : curve.q ?? 0;
      const steps = 260;
      let dPath = '';
      let started = false;
      let prevDenom = 0;
      let prevY = 0;
      for (let i = 0; i <= steps; i++) {
        const x = xMin + ((xMax - xMin) * i) / steps;
        const denom = isQuadOverLin ? p * x + q : c * x + d;
        if (Math.abs(denom) < 0.04) {
          started = false;
          prevDenom = denom;
          continue;
        }
        const num = isQuadOverLin ? a * x * x + b * x + c : a * x + b;
        const y = num / denom;
        const crossedAsym = started && prevDenom * denom < 0;
        const hugeJump = started && Math.abs(y - prevY) > (yMax - yMin) * 1.4;
        if (!crossedAsym && !hugeJump && y >= yMin - 3 && y <= yMax + 3) {
          const px = toPxX(x).toFixed(2);
          const py = toPxY(y).toFixed(2);
          dPath += started ? ` L ${px} ${py}` : `M ${px} ${py}`;
          started = true;
        } else {
          started = false;
        }
        prevDenom = denom;
        prevY = y;
      }
      return (
        <path
          key={`curve-${idx}`}
          d={dPath}
          fill="none"
          stroke={stroke}
          strokeWidth={2.2}
          strokeDasharray={dash}
        />
      );
    }

    if (curve.kind === 'exp_log') {
      const fn = curve.fn || 'exp';
      const a = curve.a ?? 1;
      const b = curve.b ?? (fn === 'exp' ? Math.E : 1);
      const c = curve.c ?? (fn === 'ln' ? 0 : 1);
      const d = curve.d ?? 0;
      const steps = 180;
      let dPath = '';
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const x = xMin + ((xMax - xMin) * i) / steps;
        let y = NaN;
        if (fn === 'exp') {
          y = a * Math.pow(Math.max(0.01, b), c * x) + d;
        } else if (fn === 'ln') {
          const arg = b * x + c;
          if (arg > 0.02) y = a * Math.log(arg) + d;
        } else if (fn === 'sin') {
          y = a * Math.sin(b * x + c) + d;
        } else if (fn === 'cos') {
          y = a * Math.cos(b * x + c) + d;
        }
        if (Number.isFinite(y) && y >= yMin - 2 && y <= yMax + 2) {
          const px = toPxX(x).toFixed(2);
          const py = toPxY(y).toFixed(2);
          dPath += started ? ` L ${px} ${py}` : `M ${px} ${py}`;
          started = true;
        } else {
          started = false;
        }
      }
      return (
        <path
          key={`curve-${idx}`}
          d={dPath}
          fill="none"
          stroke={stroke}
          strokeWidth={2.2}
          strokeDasharray={dash}
        />
      );
    }

    if (curve.kind === 'circle') {
      const cx = curve.cx ?? 0;
      const cy = curve.cy ?? 0;
      const r = curve.r ?? 1;
      return (
        <circle
          key={`curve-${idx}`}
          cx={toPxX(cx)}
          cy={toPxY(cy)}
          r={r * scale}
          fill="none"
          stroke={stroke}
          strokeWidth={2.2}
          strokeDasharray={dash}
        />
      );
    }

    if (curve.kind === 'ellipse') {
      const a = curve.a ?? 4;
      const b = curve.b ?? 3;
      const cx = curve.cx ?? 0;
      const cy = curve.cy ?? 0;
      return (
        <ellipse
          key={`curve-${idx}`}
          cx={toPxX(cx)}
          cy={toPxY(cy)}
          rx={a * scale}
          ry={b * scale}
          fill="none"
          stroke={stroke}
          strokeWidth={2.2}
          strokeDasharray={dash}
        />
      );
    }

    if (curve.kind === 'hyperbola') {
      const a = curve.a ?? 3;
      const b = curve.b ?? 2;
      const buildBranch = (sign: number) => {
        let dPath = '';
        const steps = 80;
        for (let i = 0; i <= steps; i++) {
          const t = -2.2 + (4.4 * i) / steps;
          const x = sign * a * Math.cosh(t);
          const y = b * Math.sinh(t);
          const px = toPxX(x).toFixed(2);
          const py = toPxY(y).toFixed(2);
          dPath += i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
        }
        return dPath;
      };
      return (
        <g key={`curve-${idx}`}>
          <path d={buildBranch(1)} fill="none" stroke={stroke} strokeWidth={2.2} />
          <path d={buildBranch(-1)} fill="none" stroke={stroke} strokeWidth={2.2} />
        </g>
      );
    }

    if (curve.kind === 'parabola_y2') {
      const p = curve.p ?? 2;
      let dPath = '';
      const steps = 120;
      const yLim = Math.max(Math.abs(yMin), Math.abs(yMax)) + 1;
      for (let i = 0; i <= steps; i++) {
        const y = -yLim + (2 * yLim * i) / steps;
        const x = (y * y) / (2 * p);
        const px = toPxX(x).toFixed(2);
        const py = toPxY(y).toFixed(2);
        dPath += i === 0 ? `M ${px} ${py}` : ` L ${px} ${py}`;
      }
      return <path key={`curve-${idx}`} d={dPath} fill="none" stroke={stroke} strokeWidth={2.2} />;
    }

    if (curve.kind === 'polyline' && curve.pts && curve.pts.length >= 2) {
      const ptsStr = curve.pts.map(([x, y]) => `${toPxX(x).toFixed(1)},${toPxY(y).toFixed(1)}`).join(' ');
      return (
        <polyline
          key={`curve-${idx}`}
          points={ptsStr}
          fill="none"
          stroke={stroke}
          strokeWidth={2.2}
          strokeDasharray={dash}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      );
    }

    return null;
  };

  const renderHalfPlane = (hp: GraphHalfPlane, idx: number) => {
    const corners: [number, number][] = [
      [xMin, yMin],
      [xMax, yMin],
      [xMax, yMax],
      [xMin, yMax],
    ];
    const satisfies = (x: number, y: number) => {
      const val = hp.a * x + hp.b * y + hp.c;
      return hp.op === '<=' || hp.op === '<' ? val <= 1e-9 : val >= -1e-9;
    };

    const clipped: [number, number][] = [];
    for (let i = 0; i < corners.length; i++) {
      const cur = corners[i];
      const next = corners[(i + 1) % corners.length];
      const curIn = satisfies(cur[0], cur[1]);
      const nextIn = satisfies(next[0], next[1]);

      const intersect = (): [number, number] | null => {
        const f1 = hp.a * cur[0] + hp.b * cur[1] + hp.c;
        const f2 = hp.a * next[0] + hp.b * next[1] + hp.c;
        const denom = f1 - f2;
        if (Math.abs(denom) < 1e-12) return null;
        const t = f1 / denom;
        return [cur[0] + t * (next[0] - cur[0]), cur[1] + t * (next[1] - cur[1])];
      };

      if (curIn) clipped.push(cur);
      if (curIn !== nextIn) {
        const inter = intersect();
        if (inter) clipped.push(inter);
      }
    }

    if (clipped.length < 3) return null;
    const ptsStr = clipped.map(([x, y]) => `${toPxX(x).toFixed(1)},${toPxY(y).toFixed(1)}`).join(' ');
    return (
      <polygon
        key={`hp-${idx}`}
        points={ptsStr}
        fill={hp.fill || `url(#hatch-${uid})`}
        stroke="none"
      />
    );
  };

  return (
    <div className="my-3 flex flex-col items-center">
      <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs inline-block max-w-full overflow-x-auto">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="block select-none"
          role="img"
          aria-label={spec.caption || 'Đồ thị toán học'}
        >
          <defs>
            <clipPath id={`clip-${uid}`}>
              <rect x={pad} y={pad} width={plotW} height={plotH} />
            </clipPath>
            <marker
              id={`arrow-axis-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#334155" />
            </marker>
            <marker
              id={`arrow-seg-${uid}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#4338ca" />
            </marker>
            <pattern
              id={`hatch-${uid}`}
              width="8"
              height="8"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <rect width="8" height="8" fill="rgba(79, 70, 229, 0.1)" />
              <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(79, 70, 229, 0.35)" strokeWidth="1.5" />
            </pattern>
          </defs>

          <rect x={pad} y={pad} width={plotW} height={plotH} fill="#f8fafc" rx="4" />

          {showGrid && (
            <g clipPath={`url(#clip-${uid})`} stroke="#e2e8f0" strokeWidth="1">
              {xTicks.map((x) => (
                <line key={`gx-${x}`} x1={toPxX(x)} y1={pad} x2={toPxX(x)} y2={pad + plotH} />
              ))}
              {yTicks.map((y) => (
                <line key={`gy-${y}`} x1={pad} y1={toPxY(y)} x2={pad + plotW} y2={toPxY(y)} />
              ))}
            </g>
          )}

          <g clipPath={`url(#clip-${uid})`}>
            {spec.halfPlanes?.map((hp, i) => renderHalfPlane(hp, i))}
            {spec.polygons?.map((poly, i) => (
              <polygon
                key={`poly-${i}`}
                points={poly.pts.map(([x, y]) => `${toPxX(x).toFixed(1)},${toPxY(y).toFixed(1)}`).join(' ')}
                fill={poly.fill || `url(#hatch-${uid})`}
                stroke={poly.stroke || '#4338ca'}
                strokeWidth="1.5"
              />
            ))}
          </g>

          {showAxes && (
            <g>
              {yMin <= 0 && yMax >= 0 && (
                <>
                  <line
                    x1={pad}
                    y1={originY}
                    x2={pad + plotW + 6}
                    y2={originY}
                    stroke="#334155"
                    strokeWidth="1.5"
                    markerEnd={`url(#arrow-axis-${uid})`}
                  />
                  <text x={pad + plotW + 8} y={originY + 4} fontSize="12" fontStyle="italic" fontWeight="700" fill="#0f172a">
                    x
                  </text>
                </>
              )}

              {xMin <= 0 && xMax >= 0 && (
                <>
                  <line
                    x1={originX}
                    y1={pad + plotH}
                    x2={originX}
                    y2={pad - 6}
                    stroke="#334155"
                    strokeWidth="1.5"
                    markerEnd={`url(#arrow-axis-${uid})`}
                  />
                  <text x={originX + 6} y={pad - 6} fontSize="12" fontStyle="italic" fontWeight="700" fill="#0f172a">
                    y
                  </text>
                </>
              )}

              {xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0 && (
                <text x={originX - 13} y={originY + 13} fontSize="11" fontStyle="italic" fontWeight="700" fill="#334155">
                  O
                </text>
              )}

              {yMin <= 0 && yMax >= 0 && xTicks.map((x) => {
                if (Math.abs(x) < 1e-6) return null;
                const px = toPxX(x);
                return (
                  <g key={`tx-${x}`}>
                    <line x1={px} y1={originY - 3} x2={px} y2={originY + 3} stroke="#475569" strokeWidth="1" />
                    <text x={px} y={originY + 14} textAnchor="middle" fontSize="10" fill="#475569">
                      {x}
                    </text>
                  </g>
                );
              })}
              {xMin <= 0 && xMax >= 0 && yTicks.map((y) => {
                if (Math.abs(y) < 1e-6) return null;
                const py = toPxY(y);
                return (
                  <g key={`ty-${y}`}>
                    <line x1={originX - 3} y1={py} x2={originX + 3} y2={py} stroke="#475569" strokeWidth="1" />
                    <text x={originX - 7} y={py + 3.5} textAnchor="end" fontSize="10" fill="#475569">
                      {y}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          <g clipPath={`url(#clip-${uid})`}>
            {spec.curves?.map((curve, idx) => renderCurve(curve, idx))}
          </g>

          <g clipPath={`url(#clip-${uid})`}>
            {spec.segments?.map((seg, i) => {
              const x1 = toPxX(seg.x1 ?? seg.from?.[0] ?? 0);
              const y1 = toPxY(seg.y1 ?? seg.from?.[1] ?? 0);
              const x2 = toPxX(seg.x2 ?? seg.to?.[0] ?? 0);
              const y2 = toPxY(seg.y2 ?? seg.to?.[1] ?? 0);
              return (
                <g key={`seg-${i}`}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={seg.color || '#4338ca'}
                    strokeWidth={2}
                    strokeDasharray={seg.dashed ? '4,3' : undefined}
                    markerEnd={seg.arrow ? `url(#arrow-seg-${uid})` : undefined}
                  />
                  {seg.label && (
                    <text
                      x={(x1 + x2) / 2 + (seg.labelDx ?? 5)}
                      y={(y1 + y2) / 2 + (seg.labelDy ?? -5)}
                      fontSize="11"
                      fontWeight="700"
                      fill={seg.color || '#1e293b'}
                    >
                      {seg.label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          <g>
            {spec.points?.map((pt, i) => {
              const px = toPxX(pt.x);
              const py = toPxY(pt.y);
              const col = pt.color || '#dc2626';
              return (
                <g key={`pt-${i}`}>
                  {pt.proj && showAxes && (
                    <g stroke="#64748b" strokeWidth="1" strokeDasharray="3,3">
                      {Math.abs(pt.x) > 1e-6 && (
                        <line x1={px} y1={py} x2={px} y2={originY} />
                      )}
                      {Math.abs(pt.y) > 1e-6 && (
                        <line x1={px} y1={py} x2={originX} y2={py} />
                      )}
                    </g>
                  )}
                  {!pt.hideDot && (
                    <circle
                      cx={px}
                      cy={py}
                      r="3.8"
                      fill={pt.open ? '#ffffff' : col}
                      stroke={pt.open ? col : '#ffffff'}
                      strokeWidth={pt.open ? '1.8' : '1.2'}
                    />
                  )}
                  {pt.label && (
                    <text
                      x={px + (pt.dx ?? 6)}
                      y={py + (pt.dy ?? -6)}
                      fontSize="11"
                      fontWeight="700"
                      fill="#0f172a"
                    >
                      {pt.label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>
      {spec.caption && (
        <span className="text-[11px] text-slate-500 italic mt-1">{spec.caption}</span>
      )}
    </div>
  );
};

export default MathGraph;
