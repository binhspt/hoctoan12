export interface GeneratedQuestion {
  lessonOrder: number;
  part: 1 | 2 | 3;
  questionType: 'SINGLE_CHOICE' | 'TRUE_FALSE' | 'SHORT_ANSWER';
  content: string;
  optionA?: string;
  optionB?: string;
  optionC?: string;
  optionD?: string;
  correctAnswer?: 'A' | 'B' | 'C' | 'D';
  subOptionsJson?: string;
  shortAnswer?: string;
  explanation: string;
  difficulty: 'NHAN_BIET' | 'THONG_HIEU' | 'VAN_DUNG' | 'VAN_DUNG_CAO';
}

export type Diff = GeneratedQuestion['difficulty'];

const LETTERS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFrac(num: number, den: number): [number, number] {
  if (den === 0) throw new Error('Division by zero in simplifyFrac');
  let n = Math.round(num);
  let d = Math.round(den);
  if (d < 0) {
    n = -n;
    d = -d;
  }
  if (n === 0) return [0, 1];
  const g = gcd(n, d);
  return [n / g, d / g];
}

export function fracTex(num: number, den: number): string {
  const [n, d] = simplifyFrac(num, den);
  if (d === 1) return `${n}`;
  if (n < 0) return `-\\dfrac{${-n}}{${d}}`;
  return `\\dfrac{${n}}{${d}}`;
}

export function signedFracTex(num: number, den: number, first = false): string {
  const [n, d] = simplifyFrac(num, den);
  if (n === 0) return first ? '0' : '';
  const absStr = d === 1 ? `${Math.abs(n)}` : `\\dfrac{${Math.abs(n)}}{${d}}`;
  if (n < 0) return first ? `-${absStr}` : ` - ${absStr}`;
  return first ? absStr : ` + ${absStr}`;
}

export function fmtNum(n: number, decimals = 2): string {
  const rounded = Math.round(n * Math.pow(10, decimals)) / Math.pow(10, decimals);
  if (Object.is(rounded, -0)) return '0';
  return Number.isInteger(rounded) ? `${rounded}` : `${rounded}`;
}

export function fmtTerm(coeff: number, varPart: string, isFirst = false): string {
  if (coeff === 0) return '';
  const sign = coeff < 0 ? '-' : '+';
  const abs = Math.abs(coeff);
  const coeffStr = varPart && abs === 1 ? '' : fmtNum(abs);
  const body = `${coeffStr}${varPart}`;
  if (isFirst) return coeff < 0 ? `-${body}` : body;
  return ` ${sign} ${body}`;
}

/** Formats a polynomial from highest degree down: terms = [[coeff, 'x^3'], [coeff, 'x^2'], ...] */
export function fmtPoly(terms: Array<[number, string]>): string {
  let out = '';
  for (const [c, v] of terms) {
    if (c === 0) continue;
    out += fmtTerm(c, v, out.length === 0);
  }
  return out || '0';
}

/** Formats ax + by + cz + d = 0 nicely */
export function fmtPlane(a: number, b: number, c: number, d: number): string {
  return `${fmtPoly([[a, 'x'], [b, 'y'], [c, 'z'], [d, '']])} = 0`;
}

/** Formats linear ax + b */
export function fmtLin(a: number, b: number): string {
  return fmtPoly([[a, 'x'], [b, '']]);
}

/** Formats quadratic ax^2 + bx + c */
export function fmtQuad(a: number, b: number, c: number): string {
  return fmtPoly([[a, 'x^2'], [b, 'x'], [c, '']]);
}

/** Formats cubic ax^3 + bx^2 + cx + d */
export function fmtCubic(a: number, b: number, c: number, d: number): string {
  return fmtPoly([[a, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']]);
}

/** Formats (a; b; c) vector or point */
export function fmtVec(a: number | string, b: number | string, c: number | string): string {
  return `(${a};\\, ${b};\\, ${c})`;
}

/** Builds a clean distinct-option MCQ; guarantees 4 unique options. */
export function mcq(
  lessonOrder: number,
  slotIdx: number,
  content: string,
  correct: string,
  wrongs: string[],
  explanation: string,
  difficulty: Diff = 'THONG_HIEU'
): GeneratedQuestion {
  const uniqueWrongs: string[] = [];
  const used = new Set<string>([correct.trim()]);
  for (const w of wrongs) {
    const trimmed = w.trim();
    if (!used.has(trimmed)) {
      used.add(trimmed);
      uniqueWrongs.push(w);
    }
    if (uniqueWrongs.length === 3) break;
  }

  let fallbackNum = 1;
  while (uniqueWrongs.length < 3) {
    const candidate = `$${fallbackNum * 7 + (slotIdx % 5)}$`;
    if (!used.has(candidate)) {
      used.add(candidate);
      uniqueWrongs.push(candidate);
    }
    fallbackNum++;
  }

  const pos = slotIdx % 4;
  const opts = uniqueWrongs.slice(0, 3);
  opts.splice(pos, 0, correct);
  return {
    lessonOrder,
    part: 1,
    questionType: 'SINGLE_CHOICE',
    content,
    optionA: opts[0],
    optionB: opts[1],
    optionC: opts[2],
    optionD: opts[3],
    correctAnswer: LETTERS[pos],
    explanation,
    difficulty,
  };
}

export function tf(
  lessonOrder: number,
  content: string,
  items: [
    [string, boolean],
    [string, boolean],
    [string, boolean],
    [string, boolean]
  ],
  explanation: string,
  difficulty: Diff = 'THONG_HIEU'
): GeneratedQuestion {
  const labels: Array<'a' | 'b' | 'c' | 'd'> = ['a', 'b', 'c', 'd'];
  const subs = items.map(([text, isCorrect], idx) => ({
    label: labels[idx],
    content: text,
    isCorrect,
  }));
  return {
    lessonOrder,
    part: 2,
    questionType: 'TRUE_FALSE',
    content,
    subOptionsJson: JSON.stringify(subs),
    explanation,
    difficulty,
  };
}

export function sa(
  lessonOrder: number,
  content: string,
  shortAnswer: string | number,
  explanation: string,
  difficulty: Diff = 'VAN_DUNG'
): GeneratedQuestion {
  return {
    lessonOrder,
    part: 3,
    questionType: 'SHORT_ANSWER',
    content,
    shortAnswer: typeof shortAnswer === 'number' ? fmtNum(shortAnswer, 4) : shortAnswer.trim(),
    explanation,
    difficulty,
  };
}

export function graphTag(spec: Record<string, unknown>): string {
  return `[graph:${JSON.stringify(spec)}]`;
}

/** Helper to sample a polygon enclosing area between y=f(x) and y=0 (or y=g(x)) on [a, b] */
export function buildAreaPolygon(
  f: (x: number) => number,
  a: number,
  b: number,
  g: (x: number) => number = () => 0,
  steps = 28
): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const x = a + ((b - a) * i) / steps;
    pts.push([Number(x.toFixed(3)), Number(f(x).toFixed(3))]);
  }
  for (let i = steps; i >= 0; i--) {
    const x = a + ((b - a) * i) / steps;
    pts.push([Number(x.toFixed(3)), Number(g(x).toFixed(3))]);
  }
  return pts;
}

export function normalizeContentKey(content: string): string {
  return content.replace(/\s+/g, ' ').trim().toLowerCase();
}

/**
 * Builder ensuring uniqueness across a lesson and clean sequential slot indexing.
 */
export class LessonBank {
  readonly lessonOrder: number;
  private slot = 0;
  private seen = new Set<string>();
  readonly p1: GeneratedQuestion[] = [];
  readonly p2: GeneratedQuestion[] = [];
  readonly p3: GeneratedQuestion[] = [];

  constructor(lessonOrder: number) {
    this.lessonOrder = lessonOrder;
  }

  private register(content: string): boolean {
    const key = normalizeContentKey(content);
    if (this.seen.has(key)) return false;
    this.seen.add(key);
    return true;
  }

  addP1(
    content: string,
    correct: string,
    wrongs: string[],
    explanation: string,
    difficulty: Diff
  ): boolean {
    if (!this.register(content)) return false;
    this.p1.push(mcq(this.lessonOrder, this.slot++, content, correct, wrongs, explanation, difficulty));
    return true;
  }

  addP2(
    content: string,
    items: [[string, boolean], [string, boolean], [string, boolean], [string, boolean]],
    explanation: string,
    difficulty: Diff
  ): boolean {
    if (!this.register(content)) return false;
    this.p2.push(tf(this.lessonOrder, content, items, explanation, difficulty));
    return true;
  }

  addP3(
    content: string,
    shortAnswer: string | number,
    explanation: string,
    difficulty: Diff
  ): boolean {
    if (!this.register(content)) return false;
    this.p3.push(sa(this.lessonOrder, content, shortAnswer, explanation, difficulty));
    return true;
  }

  build(): GeneratedQuestion[] {
    return [...this.p1, ...this.p2, ...this.p3];
  }
}
