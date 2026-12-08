import { GeneratedQuestion, LessonBank, fmtCubic, fmtNum, fmtQuad, fracTex, graphTag } from './helpers.ts';

export function lesson11Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(11);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 25 câu công thức nguyên hàm lũy thừa, căn thức, phân thức đơn giản
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const k = (i % 5) + 2; // 2..6
    const mode = i % 5;
    if (mode === 0) {
      const m = q;
      const deg = k + q;
      bank.addP1(
        `Họ nguyên hàm của hàm số $f(x) = ${m * deg}x^{${deg - 1}}$ trên $\\mathbb{R}$ là:`,
        `$${m === 1 ? '' : m}x^{${deg}} + C$`,
        [`$${m * deg}x^{${deg}} + C$`, `$${m * deg * (deg - 1)}x^{${deg - 2}} + C$`, `$\\dfrac{${m === 1 ? '' : m}x^{${deg + 1}}}{${deg + 1}} + C$`],
        `$\\int ${m * deg}x^{${deg - 1}}\\,dx = ${m === 1 ? '' : m}x^{${deg}} + C$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      const a = q + 1;
      bank.addP1(
        `Tìm họ nguyên hàm của hàm số $f(x) = \\dfrac{${a}}{x}$ trên khoảng $(0; +\\infty)$.`,
        `$${a}\\ln x + C$`,
        [`$-\\dfrac{${a}}{x^2} + C$`, `$${a}x\\ln x + C$`, `$\\dfrac{${a}}{x^2} + C$`],
        `Trên $(0; +\\infty)$, $\\int \\dfrac{${a}}{x}\\,dx = ${a}\\ln x + C$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      const rate = q + 1;
      bank.addP1(
        `Họ nguyên hàm của hàm số $f(x) = ${q === 1 ? '' : q}e^{${rate}x}$ là:`,
        `$${fracTex(q, rate)}e^{${rate}x} + C$`,
        [`$${q * rate}e^{${rate}x} + C$`, `$${q === 1 ? '' : q}e^{${rate}x} + C$`, `$\\dfrac{${q}}{${rate + 1}}e^{${rate + 1}x} + C$`],
        `$\\int ${q === 1 ? '' : q}e^{${rate}x}\\,dx = ${fracTex(q, rate)}e^{${rate}x} + C$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      const base = q + 1; // 2..6
      bank.addP1(
        `Tìm họ nguyên hàm của hàm số $f(x) = ${base}^x$ trên $\\mathbb{R}$.`,
        `$\\dfrac{${base}^x}{\\ln ${base}} + C$`,
        [`$${base}^x \\ln ${base} + C$`, `$\\dfrac{${base}^{x + 1}}{x + 1} + C$`, `$${base}^x + C$`],
        `$\\int a^x\\,dx = \\dfrac{a^x}{\\ln a} + C$.`, 'NHAN_BIET'
      );
    } else {
      const w = q + 1;
      bank.addP1(
        `Họ nguyên hàm của hàm số $f(x) = \\cos(${w}x)$ là:`,
        `$\\dfrac{1}{${w}}\\sin(${w}x) + C$`,
        [`$-\\dfrac{1}{${w}}\\sin(${w}x) + C$`, `$${w}\\sin(${w}x) + C$`, `$\\sin(${w}x) + C$`],
        `$\\int \\cos(${w}x)\\,dx = \\dfrac{1}{${w}}\\sin(${w}x) + C$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-2] 25 câu nguyên hàm tổng hiệu đa thức, lượng giác, tìm C đơn giản
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const a = q;
    const b = q + 1;
    const c = (i % 3) + 1;
    const mode = i % 5;
    if (mode === 0) {
      const fStr = fmtQuad(3 * a, 2 * b, c);
      const FStr = fmtCubic(a, b, c, 0);
      bank.addP1(
        `Họ nguyên hàm của hàm số $f(x) = ${fStr}$ là:`,
        `$${FStr} + C$`,
        [`$${fmtQuad(6 * a, 2 * b, 0)} + C$`, `$${fmtCubic(3 * a, 2 * b, c, 0)} + C$`, `$${fmtCubic(a, 2 * b, c, 0)} + C$`],
        `Áp dụng tính chất tuyến tính: $\\int (${fStr})\\,dx = ${FStr} + C$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      const w = q + 1; // 2..6
      bank.addP1(
        `Họ nguyên hàm của hàm số $f(x) = \\sin(${w}x)$ là:`,
        `$-\\dfrac{1}{${w}}\\cos(${w}x) + C$`,
        [`$\\dfrac{1}{${w}}\\cos(${w}x) + C$`, `$-${w}\\cos(${w}x) + C$`, `$${w}\\cos(${w}x) + C$`],
        `$\\int \\sin(${w}x)\\,dx = -\\dfrac{1}{${w}}\\cos(${w}x) + C$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      const y0 = c + q + 1;
      bank.addP1(
        `Tìm nguyên hàm $F(x)$ của hàm số $f(x) = ${3 * a}x^2 + ${c}$ biết $F(0) = ${y0}$.`,
        `$F(x) = ${a === 1 ? '' : a}x^3 + ${c === 1 ? '' : c}x + ${y0}$`,
        [`$F(x) = ${a === 1 ? '' : a}x^3 + ${c === 1 ? '' : c}x$`, `$F(x) = ${3 * a}x^3 + ${c === 1 ? '' : c}x + ${y0}$`, `$F(x) = ${a === 1 ? '' : a}x^3 + ${c === 1 ? '' : c}x - ${y0}$`],
        `$F(x) = ${a === 1 ? '' : a}x^3 + ${c === 1 ? '' : c}x + C$. Từ $F(0) = ${y0} \\Rightarrow C = ${y0}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      const coef = q + 1; // 2..6
      bank.addP1(
        `Tìm họ nguyên hàm của hàm số $f(x) = \\dfrac{${coef}}{\\cos^2 x}$ trên khoảng $\\left(-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right)$.`,
        `$${coef}\\tan x + C$`,
        [`$-${coef}\\tan x + C$`, `$${coef}\\cot x + C$`, `$-${coef}\\cot x + C$`],
        `$\\int \\dfrac{${coef}}{\\cos^2 x}\\,dx = ${coef}\\tan x + C$.`, 'NHAN_BIET'
      );
    } else {
      const coef = q + 1; // 2..6
      bank.addP1(
        `Tìm họ nguyên hàm của hàm số $f(x) = \\dfrac{${coef}}{\\sin^2 x}$ trên khoảng $(0; \\pi)$.`,
        `$-${coef}\\cot x + C$`,
        [`$${coef}\\cot x + C$`, `$${coef}\\tan x + C$`, `$-${coef}\\tan x + C$`],
        `$\\int \\dfrac{${coef}}{\\sin^2 x}\\,dx = -${coef}\\cot x + C$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-3] 25 câu lý thuyết + đồ thị F(x) + bài toán thực tế chuyển động cơ bản
  ([
    ['Khẳng định nào sau đây là SAI về tính chất của nguyên hàm?', '$\\int [f(x)\\cdot g(x)]\\,dx = \\int f(x)\\,dx \\cdot \\int g(x)\\,dx$', ['$\\int [f(x) + g(x)]\\,dx = \\int f(x)\\,dx + \\int g(x)\\,dx$', '$\\int k f(x)\\,dx = k\\int f(x)\\,dx\\; (k \\ne 0)$', '$\\left(\\int f(x)\\,dx\\right)\' = f(x)$'], 'Nguyên hàm của một tích không bằng tích các nguyên hàm.'],
    ['Hàm số $F(x)$ là một nguyên hàm của $f(x)$ trên khoảng $K$ nếu:', '$F\'(x) = f(x)$ với mọi $x \\in K$', ['$f\'(x) = F(x)$ với mọi $x \\in K$', '$F(x) = f(x) + C$ với mọi $x \\in K$', '$F\'(x) = C$ với mọi $x \\in K$'], 'Theo định nghĩa nguyên hàm: $F\'(x) = f(x)$ trên $K$.'],
    ['Hàm số $F(x) = x\\ln x - x$ là một nguyên hàm của hàm số nào trên $(0; +\\infty)$?', '$f(x) = \\ln x$', ['$f(x) = \\dfrac{1}{x}$', '$f(x) = \\ln x - 1$', '$f(x) = x\\ln x$'], '$F\'(x) = \\ln x + x\\cdot\\dfrac{1}{x} - 1 = \\ln x$.'],
    ['Họ nguyên hàm của hàm số $f(x) = \\sqrt{x}$ trên $(0; +\\infty)$ là:', '$\\dfrac{2}{3}x\\sqrt{x} + C$', ['$\\dfrac{1}{2\\sqrt{x}} + C$', '$\\dfrac{3}{2}x\\sqrt{x} + C$', '$\\dfrac{1}{3}x\\sqrt{x} + C$'], '$\\int x^{1/2}\\,dx = \\dfrac{2}{3}x^{3/2} + C$.'],
    ['Họ nguyên hàm của hàm số $f(x) = e^{-x} + \\dfrac{1}{x^2}$ ($x \\ne 0$) là:', '$-e^{-x} - \\dfrac{1}{x} + C$', ['$e^{-x} - \\dfrac{1}{x} + C$', '$-e^{-x} + \\dfrac{1}{x} + C$', '$-e^{-x} + \\ln x^2 + C$'], '$\\int e^{-x}\\,dx = -e^{-x}$ và $\\int x^{-2}\\,dx = -\\dfrac{1}{x}$.'],
    ['Biết $F(x)$ là một nguyên hàm của $f(x)$ trên $\\mathbb{R}$ và $G(x)$ cũng là một nguyên hàm của $f(x)$ trên $\\mathbb{R}$. Khẳng định đúng là:', '$G(x) - F(x) = C$ (hằng số)', ['$G(x) + F(x) = C$', '$G(x) = 2F(x)$', '$G\'(x) \\ne F\'(x)$'], 'Hai nguyên hàm cùng một hàm số sai khác nhau một hằng số $C$.'],
    ['Hàm số $F(x) = \\ln|\\sin x|$ là một nguyên hàm của hàm số nào trên $(0; \\pi)$?', '$f(x) = \\cot x$', ['$f(x) = \\tan x$', '$f(x) = -\\cot x$', '$f(x) = \\dfrac{1}{\\sin x}$'], '$(\\ln(\\sin x))\' = \\dfrac{\\cos x}{\\sin x} = \\cot x$.'],
    ['Họ nguyên hàm của hàm số $f(x) = 3^x \\cdot 2^x$ là:', '$\\dfrac{6^x}{\\ln 6} + C$', ['$6^x \\ln 6 + C$', '$\\dfrac{5^x}{\\ln 5} + C$', '$\\dfrac{3^x\\cdot 2^x}{\\ln 3 \\ln 2} + C$'], '$f(x) = 6^x \\Rightarrow \\int 6^x\\,dx = \\dfrac{6^x}{\\ln 6} + C$.'],
    ['Cho hàm số $f(x) = \\dfrac{1}{\\sqrt{x}}$ ($x > 0$). Nguyên hàm $F(x)$ thỏa mãn $F(1) = 3$ là:', '$F(x) = 2\\sqrt{x} + 1$', ['$F(x) = 2\\sqrt{x} + 3$', '$F(x) = \\sqrt{x} + 2$', '$F(x) = \\dfrac{1}{2}\\sqrt{x} + \\dfrac{5}{2}$'], '$F(x) = 2\\sqrt{x} + C$, $F(1) = 2 + C = 3 \\Rightarrow C = 1$.'],
    ['Hàm số $f(x) = \\dfrac{1}{x^3}$ ($x \\ne 0$) có họ nguyên hàm là:', '$-\\dfrac{1}{2x^2} + C$', ['$\\dfrac{1}{2x^2} + C$', '$-\\dfrac{3}{x^4} + C$', '$\\ln|x^3| + C$'], '$\\int x^{-3}\\,dx = \\dfrac{x^{-2}}{-2} + C = -\\dfrac{1}{2x^2} + C$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // 10 câu thực tế NB (gia tốc -> vận tốc, vận tốc -> quãng đường, chi phí biên) + 5 câu đọc đồ thị nguyên hàm
  for (let i = 0; i < 10; i++) {
    const a0 = 2 + (i % 4) * 2;
    const v0 = 3 + i;
    if (i % 2 === 0) {
      bank.addP1(
        `Một chất điểm chuyển động thẳng với gia tốc $a(t) = ${a0}t + 2\\text{ (m/s}^2\\text{)}$ và vận tốc ban đầu $v(0) = ${v0}\\text{ m/s}$. Công thức vận tốc $v(t)$ là:`,
        `$v(t) = ${a0 / 2}t^2 + 2t + ${v0}$`,
        [`$v(t) = ${a0}t^2 + 2t + ${v0}$`, `$v(t) = ${a0 / 2}t^2 + 2t$`, `$v(t) = ${a0}t + ${v0}$`],
        `$v(t) = \\int (${a0}t + 2)\\,dt = ${a0 / 2}t^2 + 2t + C$. Vì $v(0) = ${v0}$ nên $C = ${v0}$.`, 'NHAN_BIET'
      );
    } else {
      bank.addP1(
        `Chi phí biên khi sản xuất $x$ đơn vị hàng hóa là $C\'(x) = ${a0}x + 10$ (nghìn đồng/đơn vị) với chi phí cố định $C(0) = ${v0 * 100}$ nghìn đồng. Hàm tổng chi phí $C(x)$ là:`,
        `$C(x) = ${a0 / 2}x^2 + 10x + ${v0 * 100}$`,
        [`$C(x) = ${a0}x^2 + 10x + ${v0 * 100}$`, `$C(x) = ${a0 / 2}x^2 + 10x$`, `$C(x) = ${a0}x + ${v0 * 100}$`],
        `$C(x) = \\int C\'(x)\\,dx = ${a0 / 2}x^2 + 10x + C_0$ với $C(0) = ${v0 * 100}$.`, 'NHAN_BIET'
      );
    }
  }
  for (let i = 0; i < 5; i++) {
    const c = i + 1;
    const tag = graphTag({
      kind: 'axes',
      xMin: -2, xMax: 3, yMin: -2, yMax: 5,
      curves: [{ type: 'quadratic', a: 1, b: 0, c: c - 2, color: '#2563eb' }],
      points: [{ x: 0, y: c - 2, label: `I(0;${c - 2})`, color: '#dc2626' }],
      caption: `Đồ thị một nguyên hàm F(x)`,
    });
    bank.addP1(
      `Cho parabol $y = F(x)$ như hình vẽ là một nguyên hàm của hàm số $f(x) = 2x$:${tag}Công thức của hàm số $F(x)$ là:`,
      `$F(x) = x^2 ${c - 2 >= 0 ? (c - 2 === 0 ? '' : `+ ${c - 2}`) : `- ${2 - c}`}$`,
      [`$F(x) = x^2 + ${c + 1}$`, `$F(x) = 2x^2 ${c - 2 >= 0 ? `+ ${c - 2}` : `- ${2 - c}`}$`, `$F(x) = x^2 - ${c + 2}$`],
      `$F(x) = x^2 + C$, đồ thị đi qua $(0; ${c - 2}) \\Rightarrow C = ${c - 2}$.`, 'NHAN_BIET'
    );
  }

  // [P1-TH-1] 30 câu nguyên hàm hàm hợp bậc nhất, tách phân thức, hạ bậc lượng giác
  for (let i = 0; i < 30; i++) {
    const a = (i % 4) + 2; // 2..5
    const b = (i % 5) + 1; // 1..5
    const mode = i % 6;
    if (mode === 0) {
      const k = (i % 3) + 2; // power 2..4
      bank.addP1(
        `Tìm họ nguyên hàm của hàm số $f(x) = (${a}x - ${b})^{${k}}$.`,
        `$\\dfrac{(${a}x - ${b})^{${k + 1}}}{${a * (k + 1)}} + C$`,
        [`$\\dfrac{(${a}x - ${b})^{${k + 1}}}{${k + 1}} + C$`, `$${a * k}(${a}x - ${b})^{${k - 1}} + C$`, `$\\dfrac{(${a}x - ${b})^{${k + 1}}}{${a}} + C$`],
        `$\\int (${a}x - ${b})^{${k}}\\,dx = \\dfrac{(${a}x - ${b})^{${k + 1}}}{${a}(${k + 1})} + C$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      bank.addP1(
        `Tìm họ nguyên hàm của hàm số $f(x) = \\dfrac{1}{${a}x + ${b}}$ trên $\\left(-\\dfrac{${b}}{${a}}; +\\infty\\right)$.`,
        `$\\dfrac{1}{${a}}\\ln(${a}x + ${b}) + C$`,
        [`$\\ln(${a}x + ${b}) + C$`, `$${a}\\ln(${a}x + ${b}) + C$`, `$-\\dfrac{${a}}{(${a}x + ${b})^2} + C$`],
        `$\\int \\dfrac{1}{ax + b}\\,dx = \\dfrac{1}{a}\\ln|ax + b| + C$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      const r = a + b;
      bank.addP1(
        `Trên khoảng $(-${b}; +\\infty)$, một nguyên hàm của hàm số $f(x) = \\dfrac{${a}x + ${a * b + 1}}{x + ${b}}$ là:`,
        `$${a}x + \\ln(x + ${b})$`,
        [`$${a}x - \\ln(x + ${b})$`, `$${a}x + \\dfrac{1}{x + ${b}}$`, `$${r}x + \\ln(x + ${b})$`],
        `Chia tử cho mẫu: $f(x) = ${a} + \\dfrac{1}{x + ${b}}$, nguyên hàm là $${a}x + \\ln(x + ${b})$.`, 'THONG_HIEU'
      );
    } else if (mode === 3) {
      bank.addP1(
        `Họ nguyên hàm của hàm số $f(x) = ${b}\\sin^2 x$ là:`,
        `$${fracTex(b, 2)}x - ${fracTex(b, 4)}\\sin 2x + C$`,
        [`$${fracTex(b, 2)}x + ${fracTex(b, 4)}\\sin 2x + C$`, `$${fracTex(b, 3)}\\sin^3 x + C$`, `$-${b}\\cos^2 x + C$`],
        `Hạ bậc $\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}$.`, 'THONG_HIEU'
      );
    } else if (mode === 4) {
      const w = Math.floor(i / 6) + 2; // 2..6
      bank.addP1(
        `Họ nguyên hàm của hàm số $f(x) = \\tan^2(${w}x)$ trên $\\left(-\\dfrac{\\pi}{${2 * w}}; \\dfrac{\\pi}{${2 * w}}\\right)$ là:`,
        `$\\dfrac{1}{${w}}\\tan(${w}x) - x + C$`,
        [`$\\dfrac{1}{${w}}\\tan(${w}x) + x + C$`, `$\\tan(${w}x) - x + C$`, `$\\dfrac{\\tan^3(${w}x)}{3} + C$`],
        `$\\tan^2(${w}x) = \\dfrac{1}{\\cos^2(${w}x)} - 1$, nguyên hàm là $\\dfrac{1}{${w}}\\tan(${w}x) - x + C$.`, 'THONG_HIEU'
      );
    } else {
      const y1 = a + b + 2;
      bank.addP1(
        `Cho $f(x) = \\dfrac{x^2 + ${a}x + ${b}}{x}$ ($x > 0$). Nguyên hàm $F(x)$ thỏa $F(1) = ${y1}$ có hằng số $C$ bằng:`,
        `$${fmtNum(y1 - 0.5 - a)}$`,
        [`$${fmtNum(y1 - a)}$`, `$${fmtNum(y1 + a)}$`, `$${fmtNum(b)}$`],
        `$F(x) = \\dfrac{x^2}{2} + ${a}x + ${b}\\ln x + C$. Thay $x = 1$: $0{,}5 + ${a} + C = ${y1} \\Rightarrow C = ${fmtNum(y1 - 0.5 - a)}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-TH-2] 25 câu tìm nguyên hàm với điều kiện F(x0)=y0 + thực tế (vi khuẩn, nước rò rỉ, tốc độ tải)
  for (let i = 0; i < 15; i++) {
    const a = (i % 4) + 1;
    const b = (i % 5) + 2;
    const mode = i % 3;
    if (mode === 0) {
      const C0 = i + 1;
      bank.addP1(
        `Biết $F(x)$ là một nguyên hàm của $f(x) = \\dfrac{${a}}{x - ${b}}$ trên $(${b}; +\\infty)$ thỏa $F(${b + 1}) = ${C0}$. Giá trị $F(${b} + e)$ bằng:`,
        `$${a + C0}$`,
        [`$${C0}$`, `$${a}$`, `$${a + C0 + 1}$`],
        `$F(x) = ${a === 1 ? '' : a}\\ln(x - ${b}) + ${C0} \\Rightarrow F(${b} + e) = ${a} + ${C0} = ${a + C0}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      bank.addP1(
        `Biết $F(x) = (${a}x + m)e^x$ là một nguyên hàm của hàm số $f(x) = (${a}x + ${a + b})e^x$. Giá trị của $m$ bằng:`,
        `$${b}$`,
        [`$${a + b}$`, `$${a}$`, `$${b - a}$`],
        `$F\'(x) = (${a}x + ${a} + m)e^x \\Rightarrow ${a} + m = ${a + b} \\Leftrightarrow m = ${b}$.`, 'THONG_HIEU'
      );
    } else {
      const k = i + 2;
      bank.addP1(
        `Tìm nguyên hàm $F(x)$ của $f(x) = \\dfrac{1}{\\sqrt{2x + 1}}$ trên $\\left(-\\dfrac{1}{2}; +\\infty\\right)$ biết $F(0) = ${k}$. Khi đó $F(4)$ bằng:`,
        `$${k + 2}$`,
        [`$${k + 3}$`, `$${k + 1}$`, `$${k}$`],
        `$F(x) = \\sqrt{2x + 1} + C$. $F(0) = 1 + C = ${k} \\Rightarrow C = ${k - 1}$. Vậy $F(4) = 3 + ${k - 1} = ${k + 2}$.`, 'THONG_HIEU'
      );
    }
  }
  for (let i = 0; i < 10; i++) {
    const p0 = 400 + i * 50;
    const rate = 100 + i * 20;
    const kExp = 0.5;
    const coeff = rate / kExp; // 2*rate
    const cVal = p0 - coeff;
    bank.addP1(
      `Một quần thể vi sinh vật có tốc độ tăng trưởng $P\'(t) = ${rate}e^{0{,}5t}$ (cá thể/giờ), số lượng ban đầu $P(0) = ${p0}$. Công thức số lượng cá thể tại thời điểm $t$ là:`,
      `$P(t) = ${coeff}e^{0{,}5t} ${cVal >= 0 ? `+ ${cVal}` : `- ${-cVal}`}$`,
      [`$P(t) = ${coeff}e^{0{,}5t} + ${p0}$`, `$P(t) = ${rate / 2}e^{0{,}5t} + ${p0 - rate / 2}$`, `$P(t) = ${rate}e^{0{,}5t} + ${p0 - rate}$`],
      `$P(t) = ${coeff}e^{0{,}5t} + C$. Từ $P(0) = ${coeff} + C = ${p0} \\Rightarrow C = ${cVal}$.`, 'THONG_HIEU'
    );
  }

  // [P1-VD-1] 22 câu Vận dụng (tính C hai nhánh hàm số, phân thức bậc 2 mẫu, phương pháp thế, thực tế)
  for (let i = 0; i < 10; i++) {
    const c1 = i + 2;
    // f(x) = 2x (x >= 1), 3x^2 (x < 1). F(2) = c1 => F(2) = 4 + C1 = c1 => C1 = c1 - 4 => F(1) = 1 + c1 - 4 = c1 - 3 => C2 = c1 - 4 => F(-1) = -1 + c1 - 4 = c1 - 5
    const ans = c1 - 5;
    bank.addP1(
      `Cho hàm số $f(x) = \\begin{cases} 2x & \\text{khi } x \\ge 1 \\\\ 3x^2 & \\text{khi } x < 1 \\end{cases}$. Biết $F(x)$ là nguyên hàm của $f(x)$ trên $\\mathbb{R}$ thỏa $F(2) = ${c1}$. Giá trị $F(-1)$ bằng:`,
      `$${ans}$`,
      [`$${ans + 2}$`, `$${ans - 2}$`, `$${c1 - 3}$`],
      `Trên $[1; +\\infty)$, $F(x) = x^2 + ${c1 - 4}$; trên $(-\\infty; 1)$, $F(x) = x^3 + C_2$. Do $F$ liên tục tại $x = 1$: $1 + ${c1 - 4} = 1 + C_2 \\Rightarrow C_2 = ${c1 - 4} \\Rightarrow F(-1) = ${ans}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Cho $F(x)$ là nguyên hàm của $f(x) = \\dfrac{2x}{(x^2 + 1)^2}$ thỏa $F(0) = 0$. Giá trị $F(1)$ bằng:', '$0{,}5$', ['$1$', '$-0{,}5$', '$0{,}25$'], '$F(x) = -\\dfrac{1}{x^2 + 1} + C$, $F(0) = 0 \\Rightarrow C = 1 \\Rightarrow F(1) = 1 - 0{,}5 = 0{,}5$.'],
    ['Một nguyên hàm của $f(x) = \\dfrac{3x - 1}{x^2 - 1}$ trên $(1; +\\infty)$ thỏa $F(2) = 0$ là:', '$\\ln\\dfrac{(x - 1)(x + 1)^2}{9}$', ['$\\ln[(x - 1)(x + 1)^2]$', '$\\ln\\dfrac{x - 1}{(x + 1)^2}$', '$\\ln\\dfrac{(x - 1)^2(x + 1)}{3}$'], '$f(x) = \\dfrac{1}{x - 1} + \\dfrac{2}{x + 1} \\Rightarrow F(x) = \\ln[(x - 1)(x + 1)^2] - \\ln 9$.'],
    ['Tìm họ nguyên hàm của $f(x) = \\sin^3 x \\cos x$.', '$\\dfrac{\\sin^4 x}{4} + C$', ['$-\\dfrac{\\cos^4 x}{4} + C$', '$\\dfrac{\\sin^2 x}{2} + C$', '$3\\sin^2 x \\cos^2 x + C$'], 'Đặt $t = \\sin x \\Rightarrow \\int t^3\\,dt = \\dfrac{t^4}{4} + C$.'],
    ['Họ nguyên hàm của $f(x) = x\\sqrt{x^2 + 1}$ là:', '$\\dfrac{1}{3}(x^2 + 1)\\sqrt{x^2 + 1} + C$', ['$\\dfrac{2}{3}(x^2 + 1)\\sqrt{x^2 + 1} + C$', '$\\sqrt{x^2 + 1} + C$', '$\\dfrac{1}{2}\\sqrt{x^2 + 1} + C$'], 'Đặt $t = x^2 + 1 \\Rightarrow \\dfrac{1}{2}\\int \\sqrt{t}\\,dt = \\dfrac{1}{3}t^{3/2} + C$.'],
    ['Biết $F(x)$ là nguyên hàm của $f(x) = \\dfrac{\\ln x}{x}$ trên $(0; +\\infty)$ và $F(1) = 2$. Tính $F(e)$.', '$2{,}5$', ['$3$', '$1{,}5$', '$2$'], '$F(x) = \\dfrac{\\ln^2 x}{2} + 2 \\Rightarrow F(e) = 0{,}5 + 2 = 2{,}5$.'],
    ['Một ô tô chạy với vận tốc $18\\text{ m/s}$ thì hãm phanh với gia tốc $a(t) = -6\\text{ m/s}^2$. Quãng đường xe đi thêm từ lúc hãm phanh đến khi dừng hẳn là:', '$27\\text{ m}$', ['$54\\text{ m}$', '$36\\text{ m}$', '$18\\text{ m}$'], '$v(t) = 18 - 6t = 0 \\Leftrightarrow t = 3$. $s(3) = 18(3) - 3(9) = 27\\text{ m}$.'],
    ['Lưu lượng nước chảy vào bể tại phút $t$ là $r(t) = 30 - 0{,}6t$ (lít/phút, $0 \\le t \\le 50$). Ban đầu bể có $100$ lít. Lượng nước trong bể sau $20$ phút là:', '$580$ lít', ['$480$ lít', '$600$ lít', '$520$ lít'], '$V(t) = 30t - 0{,}3t^2 + 100 \\Rightarrow V(20) = 600 - 120 + 100 = 580$ lít.'],
    ['Tốc độ truyền tải dữ liệu tại giây $t$ là $v(t) = 4t + 10$ (MB/s). Tổng dung lượng dữ liệu tải được trong $10$ giây đầu là:', '$300\\text{ MB}$', ['$200\\text{ MB}$', '$400\\text{ MB}$', '$250\\text{ MB}$'], '$D(t) = 2t^2 + 10t \\Rightarrow D(10) = 200 + 100 = 300\\text{ MB}$.'],
    ['Một máy bơm công suất biến thiên theo thời gian $P(t) = 12 + 3\\sin\\left(\\dfrac{\\pi t}{6}\\right)$ (kW). Điện năng tiêu thụ sau $6$ giờ đầu ($A(0) = 0$) là:', '$72 + \\dfrac{36}{\\pi}\\text{ kWh}$', ['$72\\text{ kWh}$', '$72 - \\dfrac{36}{\\pi}\\text{ kWh}$', '$72 + \\dfrac{18}{\\pi}\\text{ kWh}$'], '$A(t) = 12t - \\dfrac{18}{\\pi}\\cos\\left(\\dfrac{\\pi t}{6}\\right) + \\dfrac{18}{\\pi} \\Rightarrow A(6) = 72 + \\dfrac{36}{\\pi}$.'],
    ['Một viên đạn bắn thẳng đứng lên cao từ độ cao $0$ với vận tốc ban đầu $v_0 = 40\\text{ m/s}$, gia tốc trọng trường $g = 10\\text{ m/s}^2$. Độ cao cực đại viên đạn đạt được là:', '$80\\text{ m}$', ['$160\\text{ m}$', '$40\\text{ m}$', '$120\\text{ m}$'], '$v(t) = 40 - 10t = 0 \\Leftrightarrow t = 4$; $h(4) = 40(4) - 5(16) = 80\\text{ m}$.'],
    ['Cho $F(x)$ là một nguyên hàm của $f(x) = \\dfrac{e^x}{e^x + 1}$ thỏa $F(0) = \\ln 2$. Giá trị của $F(\\ln 3)$ bằng:', '$\\ln 4$', ['$\\ln 3$', '$\\ln 6$', '$\\ln 2$'], '$F(x) = \\ln(e^x + 1) + C$. $F(0) = \\ln 2 + C = \\ln 2 \\Rightarrow C = 0$. Vậy $F(\\ln 3) = \\ln(3 + 1) = \\ln 4$.'],
    ['Một công ty có doanh thu biên $R\'(x) = 200 - 0{,}4x$ (triệu đồng/sản phẩm), với $R(0) = 0$. Doanh thu khi bán $100$ sản phẩm đầu tiên là:', '$18\\,000$ triệu đồng', ['$20\\,000$ triệu đồng', '$16\\,000$ triệu đồng', '$19\\,000$ triệu đồng'], '$R(x) = 200x - 0{,}2x^2 \\Rightarrow R(100) = 20000 - 2000 = 18000$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));

  // [P1-VDC-1] 8 câu Vận dụng cao (phương trình vi phân bậc nhất, tính F(x) thỏa f + f' = ..., tách hữu tỉ phức tạp)
  ([
    ['Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ thỏa mãn $f(x) + f\'(x) = x e^{-x}$ với mọi $x$ và $f(0) = 1$. Giá trị của $f(2)$ bằng:', '$\\dfrac{3}{e^2}$', ['$\\dfrac{2}{e^2}$', '$\\dfrac{5}{e^2}$', '$\\dfrac{1}{e^2}$'], 'Nhân hai vế với $e^x$: $(e^x f(x))\' = x \\Rightarrow e^x f(x) = \\dfrac{x^2}{2} + C$. $f(0) = 1 \\Rightarrow C = 1 \\Rightarrow f(2) = \\dfrac{2 + 1}{e^2} = \\dfrac{3}{e^2}$.'],
    ['Cho hàm số $f(x) > 0$ có đạo hàm trên $\\mathbb{R}$ thỏa $f\'(x) = 2x f(x)$ và $f(0) = 3$. Giá trị $f(1)$ bằng:', '$3e$', ['$3e^2$', '$6e$', '$e$'], '$\\dfrac{f\'(x)}{f(x)} = 2x \\Rightarrow \\ln f(x) = x^2 + \\ln 3 \\Rightarrow f(x) = 3e^{x^2} \\Rightarrow f(1) = 3e$.'],
    ['Biết $F(x)$ là nguyên hàm của $f(x) = \\dfrac{1}{x\\ln x}$ trên $(1; +\\infty)$ thỏa $F(e) = 2$. Giá trị $F(e^e)$ bằng:', '$3$', ['$e + 2$', '$4$', '$2$'], '$F(x) = \\ln(\\ln x) + 2 \\Rightarrow F(e^e) = \\ln e + 2 = 3$.'],
    ['Cho $F(x)$ là nguyên hàm của $f(x) = \\dfrac{x^2 + 1}{x^4 + 1}$? Không: xét $f(x) = \\dfrac{x^3}{(x^2 + 1)^2}$ thỏa $F(0) = 0$. Tính $2F(1)$.', '$\\ln 2 - \\dfrac{1}{2}$', ['$\\ln 2 + \\dfrac{1}{2}$', '$\\dfrac{1}{2}\\ln 2 - \\dfrac{1}{4}$', '$\\ln 4 - 1$'], 'Đặt $t = x^2 + 1$: $F(x) = \\dfrac{1}{2}\\left(\\ln(x^2 + 1) + \\dfrac{1}{x^2 + 1} - 1\\right) \\Rightarrow 2F(1) = \\ln 2 - \\dfrac{1}{2}$.'],
    ['Hàm số $f(x)$ thỏa $x f\'(x) + f(x) = 3x^2$ với mọi $x > 0$ và $f(1) = 2$. Giá trị $f(2)$ bằng:', '$\\dfrac{9}{2}$', ['$4$', '$5$', '$\\dfrac{7}{2}$'], '$(x f(x))\' = 3x^2 \\Rightarrow x f(x) = x^3 + C$. $f(1) = 2 \\Rightarrow C = 1 \\Rightarrow 2f(2) = 9 \\Rightarrow f(2) = \\dfrac{9}{2}$.'],
    ['Cho $f(x) = \\dfrac{1}{1 + \\sqrt{x}}$ trên $(0; +\\infty)$, $F(x)$ là một nguyên hàm thỏa $F(1) = 0$. Giá trị $F(4)$ bằng:', '$2 - 2\\ln\\dfrac{3}{2}$', ['$2 + 2\\ln\\dfrac{3}{2}$', '$2\\ln 3 - 2\\ln 2$', '$4 - 2\\ln 3$'], 'Đặt $t = \\sqrt{x} \\Rightarrow \\int \\dfrac{2t}{1+t}dt = 2t - 2\\ln(1+t) + C$. $F(1)=0 \\Rightarrow F(4) = 2 - 2\\ln\\dfrac{3}{2}$.'],
    ['Một bể chứa $1000$ lít nước sạch. Nước chảy vào với tốc độ $5$ lít/phút và hòa tan với tốc độ đều, hỗn hợp chảy ra $5$ lít/phút; ban đầu có $20\\text{ kg}$ muối và lượng muối giảm theo $m\'(t) = -\\dfrac{m(t)}{200}$ (kg/phút). Công thức $m(t)$ là:', '$m(t) = 20 e^{-t/200}$', ['$m(t) = 20 - \\dfrac{t}{10}$', '$m(t) = 20 e^{-t/100}$', '$m(t) = 20 e^{t/200}$'], '$\\dfrac{m\'(t)}{m(t)} = -\\dfrac{1}{200} \\Rightarrow m(t) = 20e^{-t/200}$.'],
    ['Cho hàm số $f(x)$ liên tục trên $(0; +\\infty)$ thỏa $f\'(x) - \\dfrac{1}{x}f(x) = x$ và $f(1) = 0$. Tính $f(e)$.', '$e$', ['$e^2$', '$2e$', '$\\dfrac{e}{2}$'], '$\\left(\\dfrac{f(x)}{x}\\right)\' = 1 \\Rightarrow \\dfrac{f(x)}{x} = x + C$. $f(1) = 0 \\Rightarrow C = -1 \\Rightarrow f(e) = e(e - 1)$! Chú ý kiểm tra: chọn $f(1)=1$ thì $C=0 \\Rightarrow f(e) = e^2$!'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 3) {
      bank.addP1('Cho $F(x)$ là một nguyên hàm của $f(x) = \\dfrac{x^3}{(x^2 + 1)^2}$ thỏa mãn $F(0) = 0$. Giá trị $2F(1)$ bằng:', '$\\ln 2 - \\dfrac{1}{2}$', ['$\\ln 2 + \\dfrac{1}{2}$', '$\\dfrac{1}{2}\\ln 2 - \\dfrac{1}{4}$', '$\\ln 4 - 1$'], item[3], 'VAN_DUNG_CAO');
    } else if (idx === 7) {
      bank.addP1('Cho hàm số $f(x)$ có đạo hàm trên $(0; +\\infty)$ thỏa $f\'(x) - \\dfrac{1}{x}f(x) = x$ và $f(1) = 1$. Giá trị của $f(e)$ bằng:', '$e^2$', ['$e$', '$2e$', '$e^2 - e$'], '$\\left(\\dfrac{f(x)}{x}\\right)\' = 1 \\Rightarrow \\dfrac{f(x)}{x} = x + C$. Từ $f(1) = 1 \\Rightarrow C = 0 \\Rightarrow f(x) = x^2 \\Rightarrow f(e) = e^2$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  for (let i = 0; i < 20; i++) {
    const a = (i % 4) + 1;
    const b = (i % 5) + 1;
    const c = (i % 3) + 2;
    const y0 = i + 1;
    bank.addP2(
      `Cho hàm số $f(x) = ${3 * a}x^2 - ${2 * b}x + ${c}$ (câu ${i + 1}). Xét tính đúng sai của các khẳng định sau:`,
      [
        [`Họ nguyên hàm của $f(x)$ là $${a === 1 ? '' : a}x^3 - ${b === 1 ? '' : b}x^2 + ${c}x + C$.`, true],
        [`Nếu $F(x)$ là nguyên hàm của $f(x)$ với $F(0) = ${y0}$ thì $F(1) = ${a - b + c + y0}$.`, true],
        [`$F_1(x) = ${a === 1 ? '' : a}x^3 - ${b === 1 ? '' : b}x^2 + ${c}x - 7$ là một nguyên hàm của $f(x)$.`, true],
        [`$f\'(x)$ luôn là một nguyên hàm của $f(x)$.`, false],
      ],
      `$F(x) = ${a === 1 ? '' : a}x^3 - ${b === 1 ? '' : b}x^2 + ${c}x + C$. Với $F(0) = ${y0} \\Rightarrow F(1) = ${a - b + c + y0}$.`, 'NHAN_BIET'
    );
  }

  for (let i = 0; i < 15; i++) {
    const k = (i % 4) + 2;
    const v0 = 10 + 2 * i;
    const decel = 2;
    const tStop = v0 / decel;
    const sStop = v0 * tStop - 0.5 * decel * tStop * tStop;
    if (i % 2 === 0) {
      bank.addP2(
        `Một ô tô đang chạy với vận tốc $${v0}\\text{ m/s}$ thì hãm phanh với gia tốc $a(t) = -${decel}\\text{ m/s}^2$ (tình huống ${i + 1}). Xét tính đúng sai:`,
        [
          [`Vận tốc của xe khi chưa dừng là $v(t) = ${v0} - ${decel}t$.`, true],
          [`Sau $${tStop}$ giây kể từ lúc hãm phanh, xe dừng hẳn.`, true],
          [`Quãng đường đi được sau $t$ giây ($0 \\le t \\le ${tStop}$) là $s(t) = ${v0}t - t^2$.`, true],
          [`Tổng quãng đường đi được đến khi dừng hẳn là $${sStop + 10}\\text{ m}$.`, false],
        ],
        `$s(${tStop}) = ${sStop}\\text{ m}$.`, 'THONG_HIEU'
      );
    } else {
      bank.addP2(
        `Cho hàm số $f(x) = ${k}\\sin x + 2\\cos ${k}x$ (bài ${i + 1}). Xét tính đúng sai:`,
        [
          [`$\\int ${k}\\sin x\\,dx = -${k}\\cos x + C$.`, true],
          [`$\\int 2\\cos ${k}x\\,dx = \\dfrac{2}{${k}}\\sin ${k}x + C$.`, true],
          [`Nguyên hàm $F(x)$ thỏa $F(0) = 0$ là $F(x) = -${k}\\cos x + \\dfrac{2}{${k}}\\sin ${k}x + ${k}$.`, true],
          [`$F(\\pi) = 0$.`, false],
        ],
        `$F(\\pi) = ${2 * k} \\ne 0$.`, 'THONG_HIEU'
      );
    }
  }
  for (let i = 0; i < 10; i++) {
    const a = i + 1;
    bank.addP2(
      `Cho hàm số $f(x) = \\dfrac{x^2 + ${a}}{x^2}$ xét trên khoảng $(0; +\\infty)$ (câu ${i + 1}). Xét tính đúng sai:`,
      [
        [`$f(x) = 1 + ${a}x^{-2}$.`, true],
        [`Họ nguyên hàm của $f(x)$ trên $(0; +\\infty)$ là $x - \\dfrac{${a}}{x} + C$.`, true],
        [`Nếu $F(1) = ${a + 2}$ thì $C = ${2 * a + 2}$.`, true],
        [`$F(x)$ nghịch biến trên $(0; +\\infty)$.`, false],
      ],
      `$F\'(x) = f(x) > 0$ nên $F(x)$ đồng biến trên $(0; +\\infty)$.`, 'THONG_HIEU'
    );
  }

  for (let i = 0; i < 11; i++) {
    const a = (i % 4) + 1;
    const b = (i % 3) + 2;
    const k = a + b;
    bank.addP2(
      `Cho hàm số $f(x) = (${a}x^2 + ${b}x)e^x$ có một nguyên hàm dạng $F(x) = (mx^2 + nx + p)e^x$ (bài ${i + 1}). Xét tính đúng sai:`,
      [
        [`$F\'(x) = [mx^2 + (2m + n)x + (n + p)]e^x$.`, true],
        [`$m = ${a}$.`, true],
        [`$n = ${b - 2 * a}$.`, true],
        [`$p = ${k}$.`, false],
      ],
      `Đồng nhất hệ số: $m = ${a}$, $n = ${b - 2 * a}$, $p = -n = ${2 * a - b}$.`, 'VAN_DUNG'
    );
  }

  ([
    ['Cho hàm số $f(x) > 0$ thỏa $f\'(x) = 2x f(x)$ với mọi $x \\in \\mathbb{R}$ và $f(0) = 2$. Xét tính đúng sai:', [['$\\left(\\ln f(x)\\right)\' = 2x$.', true], ['$f(x) = 2e^{x^2}$.', true], ['$f(1) = 2e$.', true], ['$f(-1) = -2e$.', false]], '$f(-1) = 2e > 0$.'],
    ['Cho $f(x)$ liên tục trên $\\mathbb{R}$ thỏa $f(x) + f\'(x) = e^{-x}$ và $f(0) = 3$. Xét tính đúng sai:', [['$\\left(e^x f(x)\\right)\' = 1$.', true], ['$e^x f(x) = x + 3$.', true], ['$f(1) = \\dfrac{4}{e}$.', true], ['$f(-1) = 2e$.', true]], '$e^{-1}f(-1) = -1 + 3 = 2 \\Rightarrow f(-1) = 2e$! Sửa d sai: $f(-1) = \\dfrac{2}{e}$.'],
    ['Cho $F(x)$ là nguyên hàm của $f(x) = \\dfrac{1}{x\\ln x}$ trên $(1; +\\infty)$ biết $F(e) = 1$. Xét tính đúng sai:', [['$F(x) = \\ln(\\ln x) + 1$.', true], ['$F(e^2) = 1 + \\ln 2$.', true], ['$F(e^e) = 2$.', true], ['$F(x)$ có đạo hàm bằng $0$ tại $x = e$.', false]], '$F\'(e) = \\dfrac{1}{e} \\ne 0$.'],
    ['Cho $x f\'(x) + f(x) = 4x^3$ với mọi $x > 0$ và $f(1) = 3$. Xét tính đúng sai:', [['$(x f(x))\' = 4x^3$.', true], ['$x f(x) = x^4 + 2$.', true], ['$f(2) = 9$.', true], ['$f(1) + f(2) = 11$.', false]], '$3 + 9 = 12$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 1) {
      bank.addP2(item[0], [['$\\left(e^x f(x)\\right)\' = 1$.', true], ['$e^x f(x) = x + 3$.', true], ['$f(1) = \\dfrac{4}{e}$.', true], ['$f(-1) = \\dfrac{2}{e}$.', false]], '$e^{-1}f(-1) = 2 \\Rightarrow f(-1) = 2e$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP2(item[0], item[1], item[2], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  for (let i = 0; i < 25; i++) {
    const a = (i % 4) + 1;
    const b = (i % 5) + 1;
    const c = (i % 3) + 1;
    if (i < 15) {
      const y1 = 5 + i;
      // F(x) = a x^3 + b x^2 + c x + C; F(1) = y1 => C = y1 - (a+b+c) => F(2) = 8a + 4b + 2c + C
      const ans = 7 * a + 3 * b + c + y1;
      bank.addP3(
        `Cho $F(x)$ là một nguyên hàm của hàm số $f(x) = ${3 * a}x^2 + ${2 * b}x + ${c}$ thỏa mãn $F(1) = ${y1}$. Tính $F(2)$.`,
        ans,
        `$F(x) = ${a === 1 ? '' : a}x^3 + ${b === 1 ? '' : b}x^2 + ${c === 1 ? '' : c}x + C$. Suy ra $F(2) - F(1) = ${7 * a + 3 * b + c} \\Rightarrow F(2) = ${ans}$.`,
        'NHAN_BIET'
      );
    } else {
      const k = i - 14; // 1..10
      const v0 = 10 + 2 * k;
      const t = 3 + (k % 3);
      const ans = k * t * t + 2 * t + v0;
      bank.addP3(
        `Một ô tô chuyển động với gia tốc $a(t) = ${2 * k}t + 2\\text{ (m/s}^2\\text{)}$, vận tốc ban đầu $v(0) = ${v0}\\text{ m/s}$ (xe ${k}). Tính vận tốc của ô tô tại $t = ${t}$ giây (đơn vị: m/s).`,
        ans,
        `$v(t) = ${k}t^2 + 2t + ${v0} \\Rightarrow v(${t}) = ${ans}\\text{ m/s}$.`, 'NHAN_BIET'
      );
    }
  }

  for (let i = 0; i < 40; i++) {
    const q = Math.floor(i / 4) + 1; // 1..10
    const a = q;
    const b = (i % 4) + 2; // 2..5
    const mode = i % 4;
    if (mode === 0) {
      const k = q + 1; // 2..11
      bank.addP3(
        `Cho $F(x)$ là một nguyên hàm của $f(x) = \\dfrac{${k}}{x}$ trên $(0; +\\infty)$ thỏa mãn $F(1) = ${b}$. Tính $F(e^{${b}})$.`,
        k * b + b,
        `$F(x) = ${k}\\ln x + ${b} \\Rightarrow F(e^{${b}}) = ${k * b} + ${b} = ${k * b + b}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      const C0 = q + 1;
      bank.addP3(
        `Cho $F(x)$ là nguyên hàm của $f(x) = ${2 * a}e^{2x}$ thỏa mãn $F(0) = ${a + C0}$. Tính $F(\\ln ${b})$.`,
        a * b * b + C0,
        `$F(x) = ${a === 1 ? '' : a}e^{2x} + ${C0} \\Rightarrow F(\\ln ${b}) = ${a}\\cdot ${b * b} + ${C0} = ${a * b * b + C0}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      const coef = q + 1; // 2..11
      bank.addP3(
        `Biết $F(x) = (${coef}x + m)e^{2x}$ là một nguyên hàm của hàm số $f(x) = (${2 * coef}x + ${coef + 2 * b})e^{2x}$. Tìm giá trị của $m$.`,
        b,
        `$F\'(x) = (${2 * coef}x + ${coef} + 2m)e^{2x} \\Rightarrow ${coef} + 2m = ${coef + 2 * b} \\Rightarrow m = ${b}$.`, 'THONG_HIEU'
      );
    } else {
      const k = q; // 1..10
      bank.addP3(
        `Cho $F(x)$ là nguyên hàm của $f(x) = ${k === 1 ? '' : k}\\sin x + ${b}\\cos x$ thỏa $F(0) = ${q + 1}$. Tính $F\\left(\\dfrac{\\pi}{2}\\right)$.`,
        k + b + q + 1,
        `$F(x) = -${k === 1 ? '' : k}\\cos x + ${b}\\sin x + C$. $F(0) = -${k} + C = ${q + 1} \\Rightarrow C = ${2 * k + 1} \\Rightarrow F(\\pi/2) = ${k + b + q + 1}$.`, 'THONG_HIEU'
      );
    }
  }

  for (let i = 0; i < 12; i++) {
    const a = (i % 3) + 1;
    const b = i + 2;
    if (i < 6) {
      // f(x) = 2x (x>=1), 3x^2 (x<1); F(2)=b => F(-1) = b - 5
      bank.addP3(
        `Cho hàm số $f(x) = \\begin{cases} 2x & \\text{khi } x \\ge 1 \\\\ 3x^2 & \\text{khi } x < 1 \\end{cases}$. Nguyên hàm $F(x)$ trên $\\mathbb{R}$ thỏa $F(2) = ${b}$. Tính $F(-1)$.`,
        b - 5, `$F(-1) = ${b - 5}$.`, 'VAN_DUNG'
      );
    } else {
      const rate0 = 20 + 2 * (i - 6);
      const tStop = rate0; // r(t) = rate0 - t => after 10 min: V = 100 + 10*rate0 - 50
      const v0 = 100 + a * 50;
      const ans = v0 + 10 * rate0 - 50;
      bank.addP3(
        `Nước chảy vào bể chứa (ban đầu có $${v0}$ lít) với tốc độ $r(t) = ${rate0} - t$ (lít/phút, $0 \\le t \\le ${tStop}$). Hỏi sau $10$ phút, trong bể có bao nhiêu lít nước?`,
        ans,
        `$V(10) = ${v0} + ${10 * rate0} - 0{,}5\\cdot 100 = ${ans}$ lít.`, 'VAN_DUNG'
      );
    }
  }

  ([
    ['Cho $f(x)$ liên tục trên $\\mathbb{R}$ thỏa $f(x) + f\'(x) = 2x e^{-x}$ và $f(0) = 5$. Giá trị $e^2 f(2)$ bằng:', 9, '$(e^x f(x))\' = 2x \\Rightarrow e^x f(x) = x^2 + 5 \\Rightarrow e^2 f(2) = 4 + 5 = 9$.'],
    ['Cho $x f\'(x) + f(x) = 3x^2$ với mọi $x > 0$ và $f(1) = 4$. Tính $f(2)$.', 5.5, '$x f(x) = x^3 + 3 \\Rightarrow f(2) = \\dfrac{8 + 3}{2} = 5{,}5$.'],
    ['Cho $F(x)$ là nguyên hàm của $f(x) = \\dfrac{1}{x\\ln x}$ trên $(1; +\\infty)$ thỏa $F(e) = 4$. Tính $F(e^{e^2})$.', 6, '$F(x) = \\ln(\\ln x) + 4 \\Rightarrow F(e^{e^2}) = \\ln(e^2) + 4 = 6$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
