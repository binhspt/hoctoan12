import {
  GeneratedQuestion,
  LessonBank,
  fmtCubic,
  fmtPoly,
  fmtQuad,
  fmtNum,
  fracTex,
  graphTag,
} from './helpers.ts';

export function lesson02Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(2);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 20 câu đọc BBT tìm M, m trên [a; b]
  const bbtP1: Array<[number, number, number, number, number, number, number, number, '+' | '-']> = [
    [-2, 0, 2, 4, 1, 5, -3, 2, '+'], [-1, 1, 3, 5, 4, -2, 6, 1, '-'],
    [0, 2, 4, 6, -1, 7, 2, 5, '+'], [-3, -1, 1, 3, 6, -4, 3, 0, '-'],
    [1, 3, 5, 7, 0, 8, -2, 4, '+'], [-2, 1, 3, 4, 5, -1, 2, -3, '-'],
    [0, 1, 3, 5, -2, 4, 1, 6, '+'], [-1, 0, 2, 4, 3, 7, -5, 1, '+'],
    [1, 2, 4, 6, -4, 2, -1, 5, '-'], [-3, 0, 2, 5, 1, 9, -2, 3, '+'],
  ];
  bbtP1.forEach(([x0, x1, x2, x3, y0, y1, y2, y3, s0], idx) => {
    const s = s0 === '+' ? ['+', '-', '+'] : ['-', '+', '-'];
    const arr = s0 === '+' ? ['up', 'down', 'up'] : ['down', 'up', 'down'];
    const mx = Math.max(y0, y1, y2, y3), mn = Math.min(y0, y1, y2, y3);
    const lv = (v: number) => (v === mx ? 'high' : v === mn ? 'low' : 'mid');
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: [`$${x0}$`, `$${x1}$`, `$${x2}$`, `$${x3}$`],
        signLabel: "$f'(x)$", signCells: s.map((c) => `$${c}$`), signDividers: ['0', '0'],
        yLabel: '$f(x)$',
        yNodes: [{ val: `$${y0}$`, level: lv(y0) }, { val: `$${y1}$`, level: lv(y1) }, { val: `$${y2}$`, level: lv(y2) }, { val: `$${y3}$`, level: lv(y3) }],
        arrows: arr,
      },
      caption: `Bảng biến thiên trên [${x0}; ${x3}] (mẫu ${idx + 1})`,
    });
    const pool = Array.from(new Set([y0, y1, y2, y3, x1, x2, mx + 2, mn - 2]));
    bank.addP1(
      `Cho hàm số $y = f(x)$ liên tục trên $[${x0}; ${x3}]$ có bảng biến thiên:${tag}Giá trị lớn nhất của hàm số trên $[${x0}; ${x3}]$ là:`,
      `$${mx}$`, pool.filter((v) => v !== mx).slice(0, 3).map((v) => `$${v}$`),
      `Từ bảng biến thiên, $\\max_{[${x0}; ${x3}]} f(x) = ${mx}$.`, 'NHAN_BIET'
    );
    bank.addP1(
      `Cho hàm số $y = f(x)$ liên tục trên $[${x0}; ${x3}]$ có bảng biến thiên như sau:${tag}Giá trị nhỏ nhất của hàm số trên $[${x0}; ${x3}]$ bằng:`,
      `$${mn}$`, pool.filter((v) => v !== mn).slice(0, 3).map((v) => `$${v}$`),
      `Từ bảng biến thiên, $\\min_{[${x0}; ${x3}]} f(x) = ${mn}$.`, 'NHAN_BIET'
    );
  });

  // [P1-NB-2] 10 câu đọc đồ thị trên đoạn
  const gP1 = [
    { a: 1, b: -3, c: 0, d: 2, L: -1, R: 3, pts: [[-1, -2], [0, 2], [2, -2], [3, 2]], M: 2, m: -2, askM: true },
    { a: -1, b: 3, c: 0, d: 1, L: -1, R: 3, pts: [[-1, 5], [0, 1], [2, 5], [3, 1]], M: 5, m: 1, askM: false },
    { a: 1, b: 0, c: -3, d: 1, L: -2, R: 2, pts: [[-2, -1], [-1, 3], [1, -1], [2, 3]], M: 3, m: -1, askM: true },
    { a: -1, b: 0, c: 3, d: 2, L: -2, R: 2, pts: [[-2, 4], [-1, 0], [1, 4], [2, 0]], M: 4, m: 0, askM: false },
    { a: 1, b: -6, c: 9, d: -1, L: 0, R: 4, pts: [[0, -1], [1, 3], [3, -1], [4, 3]], M: 3, m: -1, askM: true },
    { a: 1, b: -3, c: 0, d: 4, L: 0, R: 3, pts: [[0, 4], [2, 0], [3, 4]], M: 4, m: 0, askM: false },
    { a: -1, b: 3, c: 0, d: 0, L: 0, R: 3, pts: [[0, 0], [2, 4], [3, 0]], M: 4, m: 0, askM: true },
    { a: 1, b: 0, c: -3, d: 3, L: -1, R: 2, pts: [[-1, 5], [1, 1], [2, 5]], M: 5, m: 1, askM: false },
    { a: -1, b: 0, c: 3, d: 3, L: -1, R: 2, pts: [[-1, 1], [1, 5], [2, 1]], M: 5, m: 1, askM: true },
    { a: 1, b: -3, c: 0, d: 5, L: -1, R: 2, pts: [[-1, 1], [0, 5], [2, 1]], M: 5, m: 1, askM: false },
  ];
  gP1.forEach((g, idx) => {
    const tag = graphTag({
      kind: 'axes', xMin: g.L - 1, xMax: g.R + 1, yMin: g.m - 2, yMax: g.M + 2,
      curves: [{ kind: 'cubic', a: g.a, b: g.b, c: g.c, d: g.d, xRange: [g.L, g.R], color: '#2563eb', strokeWidth: 2.5 }],
      points: g.pts.map(([x, y]) => ({ x, y, label: `(${x};${y})`, dy: y === g.M ? -10 : 14 })),
      caption: `Đồ thị y = f(x) trên [${g.L}; ${g.R}] (Hình ${idx + 1})`,
    });
    const ans = g.askM ? g.M : g.m;
    const alt = g.askM ? g.m : g.M;
    bank.addP1(
      `Cho đồ thị hàm số $y = f(x)$ trên đoạn $[${g.L}; ${g.R}]$ như hình vẽ:${tag}Giá trị ${g.askM ? 'lớn nhất' : 'nhỏ nhất'} của hàm số trên $[${g.L}; ${g.R}]$ bằng:`,
      `$${ans}$`, [`$${alt}$`, `$${ans + 2}$`, `$${g.R}$`],
      `Quan sát đồ thị trên $[${g.L}; ${g.R}]$, tung độ ${g.askM ? 'cao nhất' : 'thấp nhất'} là $${ans}$.`, 'NHAN_BIET'
    );
  });

  // [P1-NB-3] 15 câu đa thức trên [a; b]
  const polys: Array<{ deg: 2 | 3 | 4; coef: number[]; L: number; R: number; askMax: boolean }> = [
    { deg: 2, coef: [1, -4, 5], L: 0, R: 3, askMax: false }, { deg: 2, coef: [-1, 6, -2], L: 1, R: 5, askMax: true },
    { deg: 2, coef: [2, -4, 1], L: -1, R: 2, askMax: true }, { deg: 3, coef: [1, -3, 0, 2], L: -1, R: 3, askMax: true },
    { deg: 3, coef: [1, 0, -3, 1], L: 0, R: 2, askMax: false }, { deg: 3, coef: [-1, 3, 0, 4], L: 0, R: 3, askMax: true },
    { deg: 3, coef: [1, -6, 9, -1], L: 0, R: 4, askMax: false }, { deg: 3, coef: [1, 3, 0, -2], L: -3, R: 1, askMax: true },
    { deg: 3, coef: [-1, 0, 12, 1], L: -1, R: 3, askMax: false }, { deg: 3, coef: [1, 0, -12, 5], L: -1, R: 3, askMax: true },
    { deg: 4, coef: [1, -2, 3], L: -1, R: 2, askMax: true }, { deg: 4, coef: [-1, 4, 1], L: -1, R: 2, askMax: false },
    { deg: 4, coef: [1, -8, 10], L: -1, R: 3, askMax: false }, { deg: 4, coef: [-1, 8, -5], L: 0, R: 3, askMax: true },
    { deg: 4, coef: [2, -4, 5], L: -2, R: 1, askMax: true },
  ];
  polys.forEach((p) => {
    let vals: number[] = [], expr = '';
    if (p.deg === 2) {
      const [a, b, c] = p.coef, fn = (x: number) => a * x * x + b * x + c;
      expr = fmtQuad(a, b, c); vals = [fn(p.L), fn(p.R)];
      const xv = -b / (2 * a); if (xv > p.L && xv < p.R) vals.push(fn(xv));
    } else if (p.deg === 3) {
      const [a, b, c, d] = p.coef, fn = (x: number) => a * x ** 3 + b * x ** 2 + c * x + d;
      expr = fmtCubic(a, b, c, d); vals = [fn(p.L), fn(p.R)];
      const disc = (2 * b) ** 2 - 12 * a * c;
      if (disc >= 0) for (const xr of [(-2 * b - Math.sqrt(disc)) / (6 * a), (-2 * b + Math.sqrt(disc)) / (6 * a)]) if (xr > p.L && xr < p.R) vals.push(fn(xr));
    } else {
      const [a, b, c] = p.coef, fn = (x: number) => a * x ** 4 + b * x ** 2 + c;
      expr = fmtPoly([[a, 'x^4'], [b, 'x^2'], [c, '']]); vals = [fn(p.L), fn(p.R)];
      if (0 > p.L && 0 < p.R) vals.push(fn(0));
      if (-b / (2 * a) > 0) { const r = Math.sqrt(-b / (2 * a)); if (r > p.L && r < p.R) vals.push(fn(r)); if (-r > p.L && -r < p.R) vals.push(fn(-r)); }
    }
    const ans = p.askMax ? Math.max(...vals) : Math.min(...vals);
    const dist = Array.from(new Set([...vals, ans + 2, ans - 3, ans + 5])).filter((v) => v !== ans);
    bank.addP1(
      `Tìm ${p.askMax ? 'giá trị lớn nhất' : 'giá trị nhỏ nhất'} của hàm số $y = ${expr}$ trên đoạn $[${p.L}; ${p.R}]$.`,
      `$${fmtNum(ans)}$`, dist.slice(0, 3).map((v) => `$${fmtNum(v)}$`),
      `Tính giá trị tại các điểm tới hạn thuộc $(${p.L}; ${p.R})$ và hai đầu mút, suy ra kết quả $${fmtNum(ans)}$.`, 'NHAN_BIET'
    );
  });

  // [P1-NB-4] 15 câu phân thức 1/1 trên [a; b]
  [
    [1, 1, 1, -1, 2, 4], [2, -1, 1, 1, 0, 3], [1, -3, 1, 2, -1, 2], [-1, 2, 1, 1, 0, 4], [3, 1, 1, -2, 3, 5],
    [2, 3, 1, 1, 1, 4], [-2, 1, 1, 2, -1, 3], [1, 4, 1, -1, 2, 5], [4, -1, 1, 1, 0, 2], [-1, 5, 1, 2, 0, 3],
    [2, -3, 1, -1, 2, 5], [3, 2, 1, 1, 0, 2], [-3, 1, 1, 1, 1, 4], [1, -2, 1, 3, -2, 1], [5, -1, 1, 2, 0, 3],
  ].forEach(([a, b, c, d, L, R], idx) => {
    const vL = (a * L + b) / (c * L + d), vR = (a * R + b) / (c * R + d);
    const askMax = idx % 2 === 0;
    const isL = askMax ? vL > vR : vL < vR;
    const best = isL ? fracTex(a * L + b, c * L + d) : fracTex(a * R + b, c * R + d);
    const alt = isL ? fracTex(a * R + b, c * R + d) : fracTex(a * L + b, c * L + d);
    bank.addP1(
      `Tìm ${askMax ? 'giá trị lớn nhất' : 'giá trị nhỏ nhất'} của hàm số $y = \\dfrac{${fmtPoly([[a, 'x'], [b, '']])}}{${fmtPoly([[c, 'x'], [d, '']])}}$ trên $[${L}; ${R}]$.`,
      `$${best}$`, [`$${alt}$`, `$${fracTex(a, c)}$`, `$${fracTex(a * L + b + 1, c * L + d)}$`],
      `Hàm đơn điệu trên $[${L}; ${R}]$, so sánh $y(${L})$ và $y(${R})$ suy ra $${best}$.`, 'NHAN_BIET'
    );
  });

  // [P1-NB-5] 15 câu thực tế NB
  ([
    ['Nhiệt độ phòng thí nghiệm $T(t) = -t^2 + 8t + 18$ ($^\\circ\\text{C}$, $0 \\le t \\le 10$). Nhiệt độ cao nhất là:', '$34^\\circ\\text{C}$', ['$18^\\circ\\text{C}$', '$30^\\circ\\text{C}$', '$28^\\circ\\text{C}$'], '$T(4) = 34^\\circ\\text{C}$.'],
    ['Độ cao quả bóng $h(t) = -5t^2 + 20t + 1$ ($0 \\le t \\le 4$ s). Độ cao lớn nhất:', '$21$ m', ['$20$ m', '$1$ m', '$25$ m'], '$h(2) = 21$ m.'],
    ['Chi phí $C(x) = x^2 - 12x + 50$ (triệu đồng, $x \\in [1; 10]$). Chi phí nhỏ nhất:', '$14$ triệu đồng', ['$50$ triệu đồng', '$39$ triệu đồng', '$30$ triệu đồng'], '$C(6) = 14$ triệu đồng.'],
    ['Lợi nhuận $L(x) = -2x^2 + 24x - 10$ ($x \\in [1; 10]$). Lợi nhuận lớn nhất:', '$62$ triệu đồng', ['$12$ triệu đồng', '$30$ triệu đồng', '$52$ triệu đồng'], '$L(6) = 62$.'],
    ['Mực nước $h(t) = 3 + 0{,}5\\sin\\left(\\dfrac{\\pi t}{4}\\right)$ (m, $0 \\le t \\le 8$). Mực nước cao nhất:', '$3{,}5$ m', ['$3$ m', '$2{,}5$ m', '$4$ m'], '$3 + 0{,}5 = 3{,}5$ m.'],
    ['Điện áp $u(t) = 220\\sqrt{2}\\cos(100\\pi t)$ (V). Giá trị cực đại của $u(t)$ bằng:', '$220\\sqrt{2}$ V', ['$220$ V', '$440$ V', '$110\\sqrt{2}$ V'], '$\\max u(t) = 220\\sqrt{2}$ V.'],
    ['Số cá $N(t) = 200 + 50t$ ($0 \\le t \\le 6$ tháng). Số cá nhiều nhất là:', '$500$ con', ['$200$ con', '$300$ con', '$450$ con'], '$N(6) = 500$ con.'],
    ['Tốc độ dòng chảy $v(t) = t^2 - 6t + 15$ ($0 \\le t \\le 5$ s). Tốc độ nhỏ nhất:', '$6$ cm/s', ['$15$ cm/s', '$10$ cm/s', '$9$ cm/s'], '$v(3) = 6$ cm/s.'],
    ['Xăng tiêu thụ trên $100$ km: $g(v) = \\dfrac{v^2}{400} - \\dfrac{v}{5} + 10$ ($20 \\le v \\le 80$). Mức thấp nhất:', '$6$ lít', ['$7$ lít', '$8$ lít', '$5$ lít'], '$g(40) = 6$ lít.'],
    ['Năng suất lúa $Y(x) = -0{,}5x^2 + 6x + 40$ ($2 \\le x \\le 10$). Năng suất cao nhất:', '$58$ tạ/ha', ['$50$ tạ/ha', '$56$ tạ/ha', '$60$ tạ/ha'], '$Y(6) = 58$ tạ/ha.'],
    ['Áp suất bình kín $P(t) = 100e^{0{,}1t}$ ($0 \\le t \\le 10$ phút). Áp suất nhỏ nhất:', '$100$ kPa', ['$100e$ kPa', '$10$ kPa', '$100e^{-1}$ kPa'], '$P(0) = 100$ kPa.'],
    ['Doanh thu $R(p) = -p^2 + 40p$ ($10 \\le p \\le 30$). Doanh thu lớn nhất:', '$400$ triệu đồng', ['$300$ triệu đồng', '$375$ triệu đồng', '$350$ triệu đồng'], '$R(20) = 400$ triệu đồng.'],
    ['Công suất đèn $P(t) = 1200 - 20t$ ($0 \\le t \\le 30$ phút). Công suất nhỏ nhất:', '$600$ W', ['$1200$ W', '$900$ W', '$0$ W'], '$P(30) = 600$ W.'],
    ['Hàng tồn kho $G(t) = \\dfrac{500}{t}$ ($1 \\le t \\le 5$ tuần). Giá trị lớn nhất:', '$500$ triệu đồng', ['$100$ triệu đồng', '$250$ triệu đồng', '$400$ triệu đồng'], '$G(1) = 500$ triệu đồng.'],
    ['Mức âm lượng $L(x) = 40 + 10\\ln x$ ($1 \\le x \\le e^3$). Giá trị lớn nhất:', '$70$ dB', ['$40$ dB', '$50$ dB', '$80$ dB'], '$L(e^3) = 70$ dB.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-TH-1] 20 câu hàm căn, mũ, log, lượng giác
  ([
    ['GTLN của $y = x - e^x$ trên $[-1; 1]$ là:', '$-1$', ['$1 - e$', '$-1 - e^{-1}$', '$0$'], '$y\' = 1 - e^x = 0 \\Leftrightarrow x = 0 \\Rightarrow \\max = y(0) = -1$.'],
    ['GTNN của $y = x e^x$ trên $[-2; 0]$ là:', '$-\\dfrac{1}{e}$', ['$0$', '$-\\dfrac{2}{e^2}$', '$e$'], '$y\' = (x+1)e^x = 0 \\Leftrightarrow x = -1 \\Rightarrow \\min = -\\dfrac{1}{e}$.'],
    ['GTLN của $y = (x - 1)e^x$ trên $[0; 2]$ bằng:', '$e^2$', ['$-1$', '$0$', '$2e^2$'], 'Đồng biến trên $[0; 2] \\Rightarrow y(2) = e^2$.'],
    ['GTNN của $y = x - 2\\ln x$ trên $[1; e]$ là:', '$2 - 2\\ln 2$', ['$1$', '$e - 2$', '$0$'], '$y\' = 0 \\Leftrightarrow x = 2 \\Rightarrow y(2) = 2 - 2\\ln 2$.'],
    ['GTLN của $y = \\dfrac{\\ln x}{x}$ trên $[1; e^2]$ là:', '$\\dfrac{1}{e}$', ['$0$', '$\\dfrac{2}{e^2}$', '$1$'], '$y\' = 0 \\Leftrightarrow x = e \\Rightarrow y(e) = \\dfrac{1}{e}$.'],
    ['GTNN của $y = x + \\dfrac{4}{x}$ trên $[1; 3]$ là:', '$4$', ['$5$', '$\\dfrac{13}{3}$', '$3$'], '$y(2) = 4$.'],
    ['GTLN của $y = x + \\dfrac{9}{x}$ trên $[1; 4]$ bằng:', '$10$', ['$6$', '$\\dfrac{25}{4}$', '$9$'], '$y(1) = 10 > y(4) = 6{,}25 > y(3) = 6$.'],
    ['GTLN của $y = \\sqrt{8 - x^2}$ trên $[-2; 2]$ là:', '$2\\sqrt{2}$', ['$2$', '$4$', '$\\sqrt{2}$'], 'Tại $x = 0$, $y(0) = 2\\sqrt{2}$.'],
    ['GTLN của $y = x + \\sqrt{4 - x^2}$ bằng:', '$2\\sqrt{2}$', ['$2$', '$4$', '$-2$'], 'Tại $x = \\sqrt{2}$, $y = 2\\sqrt{2}$.'],
    ['GTNN của $y = x + \\sqrt{9 - x^2}$ trên $[-3; 3]$ là:', '$-3$', ['$3$', '$3\\sqrt{2}$', '$-3\\sqrt{2}$'], '$y(-3) = -3$.'],
    ['GTLN của $y = \\sin x + \\cos x$ trên $\\mathbb{R}$ là:', '$\\sqrt{2}$', ['$2$', '$1$', '$\\dfrac{\\sqrt{2}}{2}$'], '$\\sqrt{1^2 + 1^2} = \\sqrt{2}$.'],
    ['GTNN của $y = 2\\sin x - 1$ trên $\\left[0; \\dfrac{\\pi}{2}\\right]$ là:', '$-1$', ['$1$', '$-3$', '$0$'], '$y(0) = -1$.'],
    ['GTLN của $y = \\cos 2x + 2\\cos x$ trên $[0; \\pi]$ bằng:', '$3$', ['$1$', '$-\\dfrac{3}{2}$', '$-1$'], '$2t^2 + 2t - 1$ đạt max tại $t = 1$ bằng $3$.'],
    ['GTLN của $y = \\ln(x^2 + 2x + 5)$ trên $[-2; 1]$ là:', '$\\ln 8$', ['$\\ln 5$', '$\\ln 4$', '$2$'], 'Tại $x = 1$, $y(1) = \\ln 8$.'],
    ['GTNN của $y = e^{x^2 - 4x + 5}$ trên $[0; 3]$ bằng:', '$e$', ['$e^5$', '$e^2$', '$1$'], 'Tại $x = 2$, $y(2) = e^1 = e$.'],
    ['GTNN của $y = \\dfrac{x^2 + 1}{x}$ trên $(0; +\\infty)$ bằng:', '$2$', ['$1$', '$0$', '$4$'], '$x + \\dfrac{1}{x} \\ge 2$.'],
    ['GTLN của $y = x^2 e^{-x}$ trên $[0; 3]$ là:', '$\\dfrac{4}{e^2}$', ['$0$', '$\\dfrac{9}{e^3}$', '$e$'], 'Tại $x = 2$, $y(2) = \\dfrac{4}{e^2}$.'],
    ['GTNN của $y = 2x + \\dfrac{8}{x^2}$ trên $(0; +\\infty)$ bằng:', '$6$', ['$4$', '$8$', '$3\\sqrt[3]{4}$'], 'Tại $x = 2$, $y(2) = 6$.'],
    ['GTLN của $y = \\dfrac{2x}{x^2 + 1}$ trên $\\mathbb{R}$ bằng:', '$1$', ['$2$', '$\\dfrac{1}{2}$', '$0$'], 'Tại $x = 1$, $y(1) = 1$.'],
    ['GTNN của $y = |x^2 - 4x + 3|$ trên $[0; 4]$ là:', '$0$', ['$1$', '$3$', '$-1$'], 'Tại $x = 1$, $y(1) = 0$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'THONG_HIEU'));

  // [P1-TH-2] 15 câu đồ thị f'(x) & phân thức 2/1
  [
    { a: 1, b: -2, c: -3, q: 'Cho đồ thị đạo hàm $y = f\'(x)$ như hình vẽ. Trên $[-2; 3]$, $f(x)$ đạt GTLN tại điểm nào?', ans: '$x = -1$', wr: ['$x = 3$', '$x = -2$', '$x = 1$'], exp: '$f\'(x) > 0$ trên $(-2; -1)$ và $< 0$ trên $(-1; 3)$.' },
    { a: -1, b: 0, c: 4, q: 'Cho đồ thị đạo hàm $y = f\'(x)$. Trên $[-3; 3]$, điểm cực tiểu của $f(x)$ là:', ans: '$x = -2$', wr: ['$x = 2$', '$x = 0$', '$x = 3$'], exp: '$f\'(x)$ đổi dấu $(- \\to +)$ tại $x = -2$.' },
    { a: 1, b: -4, c: 3, q: 'Quan sát đồ thị $y = f\'(x)$. Trên $[0; 3]$, $f(x)$ đạt GTLN tại đâu?', ans: '$x = 1$', wr: ['$x = 3$', '$x = 0$', '$x = 2$'], exp: '$f\'(x) > 0$ trên $(0; 1)$ và $< 0$ trên $(1; 3)$.' },
  ].forEach((g, idx) => {
    const tag = graphTag({ kind: 'axes', xMin: -3, xMax: 4, yMin: -5, yMax: 5, curves: [{ kind: 'quadratic', a: g.a, b: g.b, c: g.c, color: '#059669', strokeWidth: 2.5 }], caption: `Đồ thị đạo hàm y = f'(x) (Hình ${idx + 1})` });
    bank.addP1(`${tag}${g.q}`, g.ans, g.wr, g.exp, 'THONG_HIEU');
  });

  [
    [-1, 1, 2, 0, 4], [1, 2, 1, 2, 5], [2, 0, 2, 3, 6], [-2, 1, 3, 0, 3], [0, -1, 2, 1, 4], [1, -2, 3, 2, 6],
    [-1, -2, 1, 0, 3], [3, 1, 2, 4, 7], [-3, 2, 1, -2, 0], [2, -1, 3, 3, 7], [0, 3, 1, 1, 3], [-1, 4, 2, 0, 3],
  ].forEach(([p, m, r, L, R], idx) => {
    const b = m - 2 * p, c = p * p - m * p + r * r;
    const fn = (x: number) => (x * x + b * x + c) / (x - p);
    const pts = [L, R]; if (p + r > L && p + r < R) pts.push(p + r); if (p - r > L && p - r < R) pts.push(p - r);
    const vals = pts.map(fn), askMax = idx % 2 === 0;
    const ans = askMax ? Math.max(...vals) : Math.min(...vals);
    const wr = Array.from(new Set([...vals.map((v) => fmtNum(v)), fmtNum(ans + 1), fmtNum(ans - 2), fmtNum(ans + 3)])).filter((s) => s !== fmtNum(ans));
    bank.addP1(
      `Tìm ${askMax ? 'giá trị lớn nhất' : 'giá trị nhỏ nhất'} của $y = \\dfrac{${fmtQuad(1, b, c)}}{${fmtPoly([[1, 'x'], [-p, '']])}}$ trên $[${L}; ${R}]$.`,
      `$${fmtNum(ans)}$`, wr.slice(0, 3).map((s) => `$${s}$`),
      `Tính cực trị thuộc $(${L}; ${R})$ và hai đầu mút để tìm kết quả $${fmtNum(ans)}$.`, 'THONG_HIEU'
    );
  });

  // [P1-TH-3] 20 câu thực tế TH
  ([
    ['Nồng độ thuốc $C(t) = \\dfrac{10t}{t^2 + 4}$ ($t \\in [0; 6]$ giờ). Nồng độ lớn nhất là:', '$2{,}5$ mg/L', ['$2$ mg/L', '$5$ mg/L', '$1{,}5$ mg/L'], '$C(2) = 2{,}5$ mg/L.'],
    ['Nhiệt độ $T(t) = 20 + 6t e^{-0{,}5t}$ ($0 \\le t \\le 8$). Nhiệt độ cao nhất là:', '$20 + \\dfrac{12}{e}$ $^\\circ\\text{C}$', ['$20 + \\dfrac{6}{e}$ $^\\circ\\text{C}$', '$20$ $^\\circ\\text{C}$', '$20 + 12e$ $^\\circ\\text{C}$'], '$T(2) = 20 + \\dfrac{12}{e}$.'],
    ['Vật chuyển động trên $[0; 5]$ s với $s(t) = t^3 - 6t^2 + 12t$. Vận tốc nhỏ nhất bằng:', '$0$ m/s', ['$12$ m/s', '$27$ m/s', '$3$ m/s'], '$v(t) = 3(t - 2)^2 \\ge 0$, min tại $t = 2$.'],
    ['Hộp kín đáy vuông thể tích $64\\,\\text{cm}^3$. Diện tích toàn phần nhỏ nhất bằng:', '$96\\,\\text{cm}^2$', ['$64\\,\\text{cm}^2$', '$48\\,\\text{cm}^2$', '$128\\,\\text{cm}^2$'], 'Hình lập phương cạnh $4$ cm cho $S = 96\\,\\text{cm}^2$.'],
    ['Rào mảnh vườn chữ nhật chu vi $40$ m. Diện tích lớn nhất bằng:', '$100\\,\\text{m}^2$', ['$80\\,\\text{m}^2$', '$120\\,\\text{m}^2$', '$200\\,\\text{m}^2$'], '$10 \\cdot 10 = 100\\,\\text{m}^2$.'],
    ['Hai số dương $x, y$ thỏa $x + 2y = 12$. GTLN của $P = xy$ là:', '$18$', ['$12$', '$36$', '$24$'], 'Đạt tại $y = 3, x = 6 \\Rightarrow P = 18$.'],
    ['Tấm tôn $80\\text{ cm} \\times 50\\text{ cm}$ cắt $4$ góc hình vuông cạnh $10$ cm gập thành hộp. Thể tích hộp là:', '$18\\,000\\,\\text{cm}^3$', ['$12\\,000\\,\\text{cm}^3$', '$16\\,000\\,\\text{cm}^3$', '$20\\,000\\,\\text{cm}^3$'], '$10 \\cdot 60 \\cdot 30 = 18\\,000\\,\\text{cm}^3$.'],
    ['Chi phí $C(x) = 0{,}1x^2 + 4x + 160$ ($x \\in [10; 100]$). Chi phí trung bình nhỏ nhất:', '$12$ nghìn đồng', ['$10$ nghìn đồng', '$16$ nghìn đồng', '$8$ nghìn đồng'], '$\\bar{C}(40) = 12$.'],
    ['Lợi nhuận $L(x) = -x^3 + 9x^2 + 21x - 15$ ($1 \\le x \\le 8$). Lợi nhuận lớn nhất là:', '$230$ triệu đồng', ['$14$ triệu đồng', '$217$ triệu đồng', '$260$ triệu đồng'], '$L(7) = 230$ triệu đồng.'],
    ['Chi phí trên $1$ km của tàu là $f(v) = \\dfrac{90}{v} + 0{,}1v$ ($v \\in [10; 40]$). Chi phí thấp nhất:', '$6$ nghìn đồng', ['$5$ nghìn đồng', '$9$ nghìn đồng', '$8$ nghìn đồng'], '$f(30) = 6$ nghìn đồng.'],
    ['Độ sâu $d(x) = 0{,}1x^2 - x + 5$ ($0 \\le x \\le 10$). Độ sâu lớn nhất bằng:', '$5$ m', ['$2{,}5$ m', '$4$ m', '$3$ m'], '$d(0) = d(10) = 5$ m.'],
    ['Công suất $P(t) = 4t - 0{,}5t^2$ ($0 \\le t \\le 6$). Công suất lớn nhất là:', '$8$ kW', ['$6$ kW', '$10$ kW', '$4$ kW'], '$P(4) = 8$ kW.'],
    ['Số lỗi $E(x) = x + \\dfrac{16}{x}$ ($x \\in [1; 8]$). Số lỗi ít nhất bằng:', '$8$', ['$4$', '$10$', '$16$'], '$E(4) = 8$.'],
    ['Doanh số $D(t) = -t^2 + 12t + 20$ ($1 \\le t \\le 10$). Doanh số cao nhất là:', '$56$ triệu đồng', ['$55$ triệu đồng', '$40$ triệu đồng', '$60$ triệu đồng'], '$D(6) = 56$ triệu đồng.'],
    ['Hiệu điện thế $u(t) = 12\\sin(2t) + 5\\cos(2t)$ (V). GTLN của $u(t)$ là:', '$13$ V', ['$17$ V', '$12$ V', '$7$ V'], '$\\sqrt{12^2 + 5^2} = 13$ V.'],
    ['Dây dài $24$ cm uốn thành hình chữ nhật. Diện tích lớn nhất bằng:', '$36\\,\\text{cm}^2$', ['$24\\,\\text{cm}^2$', '$48\\,\\text{cm}^2$', '$144\\,\\text{cm}^2$'], 'Cạnh $6$ cm cho $S = 36\\,\\text{cm}^2$.'],
    ['Bể hộp đáy dài $2x$ rộng $x$ thể tích $36\\,\\text{m}^3$. Khi $x = 3$ m, chiều cao bằng:', '$2$ m', ['$3$ m', '$4$ m', '$1{,}5$ m'], '$h = \\dfrac{36}{2 \\cdot 9} = 2$ m.'],
    ['Cường độ sáng $I(x) = \\dfrac{120}{x^2}$ ($2 \\le x \\le 8$ m). Cường độ nhỏ nhất là:', '$1{,}875$ lux', ['$30$ lux', '$15$ lux', '$3{,}75$ lux'], '$I(8) = \\dfrac{120}{64} = 1{,}875$ lux.'],
    ['Quãng đường phanh $s(t) = 20t - 2t^2$ ($0 \\le t \\le 5$ s). Quãng đường lớn nhất:', '$50$ m', ['$40$ m', '$100$ m', '$25$ m'], '$s(5) = 50$ m.'],
    ['Tỉ lệ tăng dân số $r(t) = 2{,}5 - 0{,}1t$ ($0 \\le t \\le 15$). Tỉ lệ thấp nhất:', '$1\\%$', ['$2{,}5\\%$', '$0{,}5\\%$', '$1{,}5\\%$'], '$r(15) = 1\\%$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'THONG_HIEU'));

  // [P1-VD-1] 22 câu Vận dụng (15 đại số + 7 thực tế)
  ([
    ['Tìm $m$ để GTLN của $y = \\dfrac{x + m}{x + 1}$ trên $[1; 3]$ bằng $2$.', '$m = 3$', ['$m = 1$', '$m = 5$', '$m = -1$'], 'Với $m > 1$, $\\max = y(1) = \\dfrac{1 + m}{2} = 2 \\Leftrightarrow m = 3$.'],
    ['Tìm $m$ để $\\min_{[0; 2]}(x^3 - 3x^2 + m) = -2$.', '$m = 2$', ['$m = -2$', '$m = 0$', '$m = 4$'], '$-4 + m = -2 \\Leftrightarrow m = 2$.'],
    ['Tìm $m$ để $\\max_{[1; 3]}(x^2 - 4x + m) = 5$.', '$m = 8$', ['$m = 9$', '$m = 5$', '$m = 2$'], '$m - 3 = 5 \\Leftrightarrow m = 8$.'],
    ['Tìm số thực dương $m$ để $\\max_{[-1; 2]} |x^2 - 2x + m| = 5$.', '$m = 2$', ['$m = 5$', '$m = 3$', '$m = 4$'], '$m + 3 = 5 \\Leftrightarrow m = 2$.'],
    ['Tìm $m$ để $\\min_{[-2; 1]}(x^4 - 2x^2 + m) = 3$.', '$m = 4$', ['$m = 3$', '$m = -5$', '$m = 5$'], '$-1 + m = 3 \\Leftrightarrow m = 4$.'],
    ['Cho $y = \\dfrac{x - m^2}{x + 1}$ có $\\min_{[0; 1]} y = -4$. Giá trị của $m^2$ là:', '$4$', ['$2$', '$8$', '$16$'], '$y(0) = -m^2 = -4 \\Leftrightarrow m^2 = 4$.'],
    ['GTNN của $y = x + \\dfrac{9}{x - 1}$ trên $(1; +\\infty)$ bằng:', '$7$', ['$6$', '$8$', '$10$'], '$(x - 1) + \\dfrac{9}{x - 1} + 1 \\ge 7$.'],
    ['GTNN của $y = \\dfrac{x^2 + 2x + 5}{x + 1}$ trên $(-1; +\\infty)$ bằng:', '$4$', ['$2$', '$5$', '$6$'], '$(x + 1) + \\dfrac{4}{x + 1} \\ge 4$.'],
    ['GTLN của $P = \\sin^2 x + \\cos x + 1$ trên $\\mathbb{R}$ là:', '$\\dfrac{9}{4}$', ['$2$', '$3$', '$\\dfrac{5}{4}$'], '$-(\\cos x - \\frac{1}{2})^2 + \\frac{9}{4} \\le \\dfrac{9}{4}$.'],
    ['GTLN của $y = x\\sqrt{18 - x^2}$ trên $[-3\\sqrt{2}; 3\\sqrt{2}]$ bằng:', '$9$', ['$18$', '$9\\sqrt{2}$', '$6$'], '$\\le \\dfrac{x^2 + 18 - x^2}{2} = 9$.'],
    ['GTNN của $P = e^x + 4e^{-x}$ trên $\\mathbb{R}$ bằng:', '$4$', ['$5$', '$2$', '$2\\sqrt{2}$'], '$\\ge 2\\sqrt{4} = 4$.'],
    ['Cho $x, y > 0$ có $x + y = 4$. GTNN của $S = \\dfrac{1}{x} + \\dfrac{4}{y}$ là:', '$\\dfrac{9}{4}$', ['$2$', '$\\dfrac{5}{2}$', '$3$'], '$\\dfrac{(1 + 2)^2}{x + y} = \\dfrac{9}{4}$.'],
    ['Cho $y = \\dfrac{mx + 1}{x + 2}$ thỏa $\\max_{[0; 2]} y + \\min_{[0; 2]} y = 3$. Giá trị của $m$ là:', '$\\dfrac{9}{2}$', ['$3$', '$4$', '$2$'], '$\\dfrac{1}{2} + \\dfrac{2m + 1}{4} = 3 \\Leftrightarrow m = \\dfrac{9}{2}$.'],
    ['GTNN của $y = \\sqrt{x - 1} + \\sqrt{5 - x}$ trên $[1; 5]$ là:', '$2$', ['$2\\sqrt{2}$', '$\\sqrt{2}$', '$4$'], '$y^2 = 4 + 2\\sqrt{(x-1)(5-x)} \\ge 4 \\Rightarrow y \\ge 2$.'],
    ['GTLN của $y = 2\\sqrt{x - 1} + \\sqrt{10 - 2x}$ trên $[1; 5]$ bằng:', '$2\\sqrt{6}$', ['$6$', '$2\\sqrt{5}$', '$4$'], '$y^2 \\le (4 + 2)(4) = 24 \\Rightarrow \\max y = 2\\sqrt{6}$.'],
    ['Tấm nhôm $30\\text{ cm} \\times 20\\text{ cm}$ cắt $4$ góc hình vuông cạnh $x$ (cm) gập thành hộp không nắp. Tìm $x$ để thể tích max.', '$\\dfrac{25 - 5\\sqrt{7}}{3}$ cm', ['$5$ cm', '$4$ cm', '$3$ cm'], '$V\'(x) = 12x^2 - 200x + 600 = 0 \\Leftrightarrow x = \\dfrac{25 - 5\\sqrt{7}}{3}$.'],
    ['Hình chữ nhật nội tiếp nửa đường tròn bán kính $R = 4$ cm có diện tích lớn nhất bằng:', '$16\\,\\text{cm}^2$', ['$8\\,\\text{cm}^2$', '$16\\sqrt{2}\\,\\text{cm}^2$', '$32\\,\\text{cm}^2$'], '$2x\\sqrt{16 - x^2} \\le 16$.'],
    ['Rào $3$ cạnh khu vườn dọc bờ sông bằng $100$ m lưới. Diện tích lớn nhất bằng:', '$1250\\,\\text{m}^2$', ['$625\\,\\text{m}^2$', '$1000\\,\\text{m}^2$', '$2500\\,\\text{m}^2$'], '$x(100 - 2x)$ max tại $x = 25$ bằng $1250$.'],
    ['Bể kính không nắp đáy vuông cạnh $x$ (m) thể tích $32\\,\\text{m}^3$, giá kính $200$ nghìn/$\\text{m}^2$. Chi phí nhỏ nhất là:', '$9600$ nghìn đồng', ['$6400$ nghìn đồng', '$4800$ nghìn đồng', '$8000$ nghìn đồng'], '$S_{\\min}(4) = 48\\,\\text{m}^2 \\Rightarrow 9600$ nghìn đồng.'],
    ['Từ $A$ trên bờ đến đảo $B$ cách bờ $3$ km ($AH = 4$ km), chèo thẳng $AB$ vận tốc $4$ km/h mất:', '$1{,}25$ giờ', ['$1$ giờ', '$1{,}5$ giờ', '$1{,}4$ giờ'], '$AB = 5$ km $\\Rightarrow t = 5 : 4 = 1{,}25$ giờ.'],
    ['Hộp trụ kín thể tích $54\\pi\\,\\text{cm}^3$. Để diện tích toàn phần min thì bán kính đáy $R$ bằng:', '$3$ cm', ['$2$ cm', '$6$ cm', '$9$ cm'], '$S\'(R) = 4\\pi R - \\dfrac{108\\pi}{R^2} = 0 \\Leftrightarrow R = 3$.'],
    ['Doanh thu $R(x) = 80x - x^2$, chi phí $C(x) = x^2 + 20x + 100$ ($x \\in [5; 25]$). Lợi nhuận lớn nhất là:', '$350$ triệu đồng', ['$300$ triệu đồng', '$400$ triệu đồng', '$250$ triệu đồng'], '$L(15) = 350$ triệu đồng.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Tổng các giá trị thực của $m$ để $\\max_{[0; 2]} |x^3 - 3x + m| = 4$ bằng:', '$0$', ['$4$', '$2$', '$-4$'], '$2 + |m| = 4 \\Leftrightarrow m = \\pm 2$, tổng bằng $0$.'],
    ['Có bao nhiêu số nguyên $m \\in [-10; 10]$ để $\\max_{[1; 3]} |x^2 - 4x + m| \\le 5$?', '$10$', ['$8$', '$9$', '$11$'], '$-1 \\le m \\le 8$, có $10$ giá trị nguyên.'],
    ['Cho $y = f(x)$ nghịch biến trên $[-1; 0]$. Hàm số $g(x) = f(x^2 - 2x)$ đạt GTLN trên $[0; 2]$ tại:', '$x = 1$', ['$x = 0$', '$x = 2$', '$x = -1$'], '$x^2 - 2x \\in [-1; 0]$ min tại $x = 1$, nên $f$ max tại $x = 1$.'],
    ['Có bao nhiêu số nguyên $m \\in [-10; 10]$ để $\\min_{[0; 3]} |x^3 - 3x^2 + m| = 0$?', '$5$', ['$4$', '$6$', '$3$'], '$0 \\le m \\le 4$, có $5$ giá trị nguyên.'],
    ['Tìm GTLN của $P = x + 2y$ biết $x^2 + y^2 = 5$.', '$5$', ['$\\sqrt{5}$', '$10$', '$2\\sqrt{5}$'], '$|x + 2y| \\le \\sqrt{5 \\cdot 5} = 5$.'],
    ['GTNN của $P = \\sqrt{(x - 1)^2 + 4} + \\sqrt{(x - 5)^2 + 1}$ là:', '$5$', ['$4$', '$\\sqrt{17}$', '$6$'], '$\\sqrt{(5 - 1)^2 + (2 + 1)^2} = 5$.'],
    ['Cho $x^2 + y^2 - 4x - 2y + 4 = 0$. GTLN của $x^2 + y^2$ bằng:', '$6 + 2\\sqrt{5}$', ['$5 + 2\\sqrt{5}$', '$9$', '$4 + 2\\sqrt{5}$'], '$(\\sqrt{5} + 1)^2 = 6 + 2\\sqrt{5}$.'],
    ['Có bao nhiêu giá trị thực của $m$ để $\\min_{[0; 3]} |x^2 - 4x + m| = 2$?', '$2$', ['$1$', '$3$', '$0$'], '$m = 6$ hoặc $m = -2$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================

  // [P2-NB] 10 BBT + 10 đại số
  [
    [-1, 0, 2, 3, 2, 5, -1, 4, '+'], [0, 1, 3, 4, 6, 1, 7, 2, '-'],
    [-2, -1, 1, 2, -3, 4, 0, 5, '+'], [1, 2, 4, 5, 8, 2, 9, 3, '-'],
    [-3, 0, 2, 4, 1, 6, -2, 3, '+'], [0, 2, 3, 5, 7, -1, 4, 0, '-'],
    [-1, 1, 2, 3, 0, 5, 2, 6, '+'], [1, 3, 5, 6, 4, -3, 5, 1, '-'],
    [-2, 0, 1, 3, -1, 3, 0, 4, '+'], [0, 1, 2, 4, 5, 1, 6, 2, '-'],
  ].forEach(([x0, x1, x2, x3, y0, y1, y2, y3, s0], idx) => {
    const s = s0 === '+' ? ['+', '-', '+'] : ['-', '+', '-'];
    const arr = s0 === '+' ? ['up', 'down', 'up'] : ['down', 'up', 'down'];
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: [`$${x0}$`, `$${x1}$`, `$${x2}$`, `$${x3}$`],
        signLabel: "$f'(x)$", signCells: s.map((c) => `$${c}$`), signDividers: ['0', '0'],
        yLabel: '$f(x)$',
        yNodes: [{ val: `$${y0}$`, level: 'mid' }, { val: `$${y1}$`, level: s0 === '+' ? 'high' : 'low' }, { val: `$${y2}$`, level: s0 === '+' ? 'low' : 'high' }, { val: `$${y3}$`, level: 'mid' }],
        arrows: arr,
      },
      caption: `Bảng biến thiên trên [${x0}; ${x3}] (Đ/S ${idx + 1})`,
    });
    const M = Math.max(Number(y0), Number(y1), Number(y2), Number(y3));
    const m = Math.min(Number(y0), Number(y1), Number(y2), Number(y3));
    bank.addP2(
      `Cho $y = f(x)$ liên tục trên $[${x0}; ${x3}]$ có bảng biến thiên:${tag}Xét tính đúng sai:`,
      [[`GTLN trên $[${x0}; ${x3}]$ là $${M}$.`, true], [`GTNN trên $[${x0}; ${x3}]$ là $${m}$.`, true], [`GTNN bằng $${M}$.`, false], [`Tổng $\\max + \\min = ${M + m}$.`, true]],
      `$M = ${M}, m = ${m} \\Rightarrow M + m = ${M + m}$.`, 'NHAN_BIET'
    );
  });

  ([
    ['Cho $y = x^3 - 3x + 2$ trên $[0; 2]$. Xét tính đúng sai:', [['$y\' = 3x^2 - 3$.', true], ['$y\' = 0$ tại $x = 1 \\in [0; 2]$.', true], ['GTNN bằng $2$.', false], ['GTLN bằng $4$.', true]], '$y(0)=2, y(1)=0, y(2)=4$.'],
    ['Cho $y = -x^3 + 3x^2 + 1$ trên $[0; 3]$. Xét tính đúng sai:', [['$y\' = -3x^2 + 6x$.', true], ['Đồng biến trên $(0; 2)$.', true], ['GTLN bằng $5$.', true], ['GTNN bằng $0$.', false]], '$y(0)=y(3)=1$.'],
    ['Cho $y = x^4 - 2x^2 + 4$ trên $[-2; 2]$. Xét tính đúng sai:', [['$y\' = 4x^3 - 4x$.', true], ['GTNN bằng $3$.', true], ['GTLN bằng $12$.', true], ['$y(0) = 3$.', false]], '$y(0) = 4$.'],
    ['Cho $y = \\dfrac{x + 2}{x - 1}$ trên $[2; 4]$. Xét tính đúng sai:', [['Nghịch biến trên $[2; 4]$.', true], ['$y(2) = 4$.', true], ['GTNN bằng $2$.', true], ['GTLN bằng $3$.', false]], '$y(2) = 4$.'],
    ['Cho $y = \\dfrac{2x - 1}{x + 1}$ trên $[0; 2]$. Xét tính đúng sai:', [['Đồng biến trên $[0; 2]$.', true], ['GTNN bằng $-1$.', true], ['GTLN bằng $1$.', true], ['Tổng GTLN và GTNN bằng $2$.', false]], '$-1 + 1 = 0$.'],
    ['Cho $y = x^2 - 4x + 7$ trên $[1; 5]$. Xét tính đúng sai:', [['$y\' = 2x - 4$.', true], ['GTNN bằng $3$.', true], ['GTLN bằng $12$.', true], ['Hiệu GTLN và GTNN bằng $10$.', false]], '$12 - 3 = 9$.'],
    ['Cho $y = -x^2 + 6x - 5$ trên $[0; 4]$. Xét tính đúng sai:', [['Đỉnh parabol có $x = 3$.', true], ['GTLN bằng $4$.', true], ['GTNN bằng $-5$.', true], ['GTNN đạt tại $x = 4$.', false]], 'GTNN đạt tại $x = 0$.'],
    ['Cho $y = x^3 - 6x^2 + 9x$ trên $[0; 4]$. Xét tính đúng sai:', [['$y\' = 3x^2 - 12x + 9$.', true], ['GTLN bằng $4$.', true], ['GTNN bằng $0$.', true], ['Đạt GTNN duy nhất tại $x = 0$.', false]], '$y(0) = y(3) = 0$.'],
    ['Cho $y = \\dfrac{3x + 1}{x + 2}$ trên $[-1; 1]$. Xét tính đúng sai:', [['$y\' = \\dfrac{5}{(x+2)^2} > 0$.', true], ['Đồng biến trên $[-1; 1]$.', true], ['GTNN bằng $-2$.', true], ['GTLN bằng $2$.', false]], '$y(1) = \\dfrac{4}{3}$.'],
    ['Cho $y = -2x^4 + 4x^2 + 1$ trên $[-1; 2]$. Xét tính đúng sai:', [['$y\' = -8x(x^2 - 1)$.', true], ['$y(0) = 1, y(1) = 3$.', true], ['GTLN bằng $3$.', true], ['GTNN bằng $1$.', false]], '$y(2) = -15$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'NHAN_BIET'));

  // [P2-TH] 25 câu (17 đại số + 8 thực tế)
  ([
    ['Cho $y = x e^x$ trên $[-2; 1]$. Xét tính đúng sai:', [['$y\' = (x + 1)e^x$.', true], ['GTNN đạt tại $x = -1$.', true], ['GTLN bằng $e$.', true], ['GTNN bằng $-\\dfrac{2}{e^2}$.', false]], '$y(-1) = -\\dfrac{1}{e}$.'],
    ['Cho $y = x - \\ln x$ trên $[\\frac{1}{2}; 2]$. Xét tính đúng sai:', [['$y\' = 1 - \\dfrac{1}{x}$.', true], ['GTNN bằng $1$.', true], ['$y(2) = 2 - \\ln 2$.', true], ['GTLN đạt tại $x = \\dfrac{1}{2}$.', false]], '$y(2) > y(\\frac{1}{2})$.'],
    ['Cho $y = \\sqrt{25 - x^2}$ trên $[-3; 4]$. Xét tính đúng sai:', [['$y\' = \\dfrac{-x}{\\sqrt{25-x^2}}$.', true], ['GTLN bằng $5$.', true], ['GTNN bằng $3$.', true], ['Tổng GTLN và GTNN bằng $9$.', false]], '$5 + 3 = 8$.'],
    ['Cho $y = x + \\dfrac{4}{x}$ trên $[1; 4]$. Xét tính đúng sai:', [['$y\' = 1 - \\dfrac{4}{x^2}$.', true], ['GTNN bằng $4$.', true], ['GTLN bằng $5$.', true], ['Đồng biến trên $[1; 4]$.', false]], 'Nghịch biến trên $(1; 2)$.'],
    ['Cho $y = \\dfrac{x^2 + 3}{x + 1}$ trên $[0; 3]$. Xét tính đúng sai:', [['$y\' = \\dfrac{x^2+2x-3}{(x+1)^2}$.', true], ['$y(1) = 2$.', true], ['GTLN bằng $3$.', true], ['GTNN bằng $1$.', false]], 'GTNN bằng $2$.'],
    ['Cho $y = \\sin 2x + 3$ trên $\\mathbb{R}$. Xét tính đúng sai:', [['$-1 \\le \\sin 2x \\le 1$.', true], ['GTLN bằng $4$.', true], ['GTNN bằng $2$.', true], ['Tập giá trị là $[0; 4]$.', false]], 'Tập giá trị là $[2; 4]$.'],
    ['Cho $y = \\ln(x^2 + 4)$ trên $[-2; 3]$. Xét tính đúng sai:', [['$y\' = \\dfrac{2x}{x^2 + 4}$.', true], ['GTNN bằng $\\ln 4$.', true], ['GTLN bằng $\\ln 13$.', true], ['Đạt GTLN tại $x = -2$.', false]], 'Đạt GTLN tại $x = 3$.'],
    ['Cho $y = e^{x^2 - 2x}$ trên $[0; 3]$. Xét tính đúng sai:', [['GTNN đạt tại $x = 1$.', true], ['GTNN bằng $\\dfrac{1}{e}$.', true], ['GTLN bằng $e^3$.', true], ['$y(0) = e$.', false]], '$y(0) = 1$.'],
    ['Cho $y = x^2 - 2\\ln x$ trên $[1; e]$. Xét tính đúng sai:', [['$y\' \\ge 0$ trên $[1; e]$.', true], ['Đồng biến trên $[1; e]$.', true], ['GTNN bằng $1$.', true], ['GTLN bằng $e^2$.', false]], '$y(e) = e^2 - 2$.'],
    ['Cho $y = x + \\sqrt{8 - x^2}$ trên $[-2\\sqrt{2}; 2\\sqrt{2}]$. Xét tính đúng sai:', [['$y\' = 1 - \\dfrac{x}{\\sqrt{8-x^2}}$.', true], ['GTLN bằng $4$.', true], ['GTNN bằng $-2\\sqrt{2}$.', true], ['Đạt GTNN tại $x = -2$.', false]], 'Đạt GTNN tại $x = -2\\sqrt{2}$.'],
    ['Cho $y = \\dfrac{2x}{x^2 + 1}$ trên $[0; 2]$. Xét tính đúng sai:', [['$y\' = \\dfrac{2(1 - x^2)}{(x^2+1)^2}$.', true], ['GTLN bằng $1$.', true], ['GTNN bằng $0$.', true], ['$y(2) = \\dfrac{3}{5}$.', false]], '$y(2) = \\dfrac{4}{5}$.'],
    ['Cho $y = (x - 2)^2 e^x$ trên $[0; 3]$. Xét tính đúng sai:', [['$y\' = x(x - 2)e^x$.', true], ['$y(0) = 4$.', true], ['GTNN bằng $0$.', true], ['GTLN bằng $e^2$.', false]], '$y(3) = e^3 > 4$.'],
    ['Cho $y = \\cos^2 x - 2\\cos x + 3$ trên $\\mathbb{R}$. Xét tính đúng sai:', [['Đặt $t = \\cos x \\in [-1; 1]$.', true], ['GTNN bằng $2$.', true], ['GTLN bằng $6$.', true], ['GTNN bằng $1$.', false]], '$(t - 1)^2 + 2 \\ge 2$.'],
    ['Cho $y = |x^2 - 6x + 5|$ trên $[0; 4]$. Xét tính đúng sai:', [['$x^2 - 6x + 5 = 0$ tại $x = 1$.', true], ['GTNN bằng $0$.', true], ['GTLN bằng $5$.', true], ['$y(3) = 3$.', false]], '$y(3) = 4$.'],
    ['Cho $y = \\dfrac{x^2 - x + 1}{x}$ trên $[\\frac{1}{2}; 2]$. Xét tính đúng sai:', [['$y = x - 1 + \\dfrac{1}{x}$.', true], ['GTNN bằng $1$.', true], ['GTLN bằng $\\dfrac{3}{2}$.', true], ['Tổng $\\max + \\min = 3$.', false]], '$1 + \\frac{3}{2} = \\frac{5}{2}$.'],
    ['Cho $y = 3\\sin x + 4\\cos x$ trên $\\mathbb{R}$. Xét tính đúng sai:', [['GTLN là $5$.', true], ['GTNN là $-5$.', true], ['Tổng $\\max + \\min = 0$.', true], ['Có thể đạt giá trị $6$.', false]], '$-5 \\le y \\le 5$.'],
    ['Cho $y = x^3 - 3x^2 - 9x + 5$ trên $[-2; 4]$. Xét tính đúng sai:', [['$y\' = 3(x + 1)(x - 3)$.', true], ['GTLN bằng $10$.', true], ['GTNN bằng $-22$.', true], ['$y(4) = 0$.', false]], '$y(4) = -15$.'],
    // 8 thực tế
    ['Độ cao bóng $h(t) = -5t^2 + 30t + 2$ ($0 \\le t \\le 6$ s). Xét tính đúng sai:', [['$h\'(t) = -10t + 30$.', true], ['Cao nhất lúc $t = 3$ s.', true], ['Độ cao lớn nhất $47$ m.', true], ['$h(6) = 10$ m.', false]], '$h(6) = 2$ m.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{8t}{t^2 + 4}$ ($0 \\le t \\le 4$ h). Xét tính đúng sai:', [['$C\'(t) = \\dfrac{8(4 - t^2)}{(t^2 + 4)^2}$.', true], ['Cao nhất $2$ mg/L.', true], ['Đạt tại $t = 2$ h.', true], ['$C(4) = 0$.', false]], '$C(4) = 1{,}6$ mg/L.'],
    ['Chi phí trung bình $\\bar{C}(x) = x + 10 + \\dfrac{36}{x}$ ($x \\in [2; 12]$). Xét tính đúng sai:', [['$\\bar{C}\'(x) = 1 - \\dfrac{36}{x^2}$.', true], ['Min tại $x = 6$.', true], ['Min bằng $22$.', true], ['$\\bar{C}(2) = 25$.', false]], '$\\bar{C}(2) = 30$.'],
    ['Lợi nhuận $L(x) = -x^2 + 50x - 400$ ($10 \\le x \\le 40$). Xét tính đúng sai:', [['$L\'(x) = -2x + 50$.', true], ['Max tại $x = 25$.', true], ['Lãi max là $225$ triệu.', true], ['$L(10) = 50$.', false]], '$L(10) = 0$.'],
    ['Vận tốc tàu $v(t) = 18 - 3t$ ($0 \\le t \\le 6$ s). Xét tính đúng sai:', [['Giảm dần trên $[0; 6]$.', true], ['GTLN bằng $18$ m/s.', true], ['GTNN bằng $0$ m/s.', true], ['$v(4) = 8$ m/s.', false]], '$v(4) = 6$ m/s.'],
    ['Công suất $P(R) = \\dfrac{100R}{(R + 5)^2}$ ($1 \\le R \\le 20$). Xét tính đúng sai:', [['$P\'(R) = \\dfrac{100(5 - R)}{(R+5)^3}$.', true], ['Max tại $R = 5\\,\\Omega$.', true], ['Công suất max là $5$ W.', true], ['$P(1) = 10$ W.', false]], '$P(1) = \\dfrac{100}{36}$ W.'],
    ['Nhiệt độ $T(t) = 25 + 4\\sin\\left(\\dfrac{\\pi t}{12}\\right)$ ($0 \\le t \\le 24$). Xét tính đúng sai:', [['Cao nhất $29^\\circ\\text{C}$.', true], ['Thấp nhất $21^\\circ\\text{C}$.', true], ['Chênh lệch $8^\\circ\\text{C}$.', true], ['$T(0) = 29^\\circ\\text{C}$.', false]], '$T(0) = 25^\\circ\\text{C}$.'],
    ['Khoảng cách $2$ tàu $d(t) = \\sqrt{(20 - 10t)^2 + (15t)^2}$ ($0 \\le t \\le 4$ h). Xét tính đúng sai:', [['$d^2(t) = 325t^2 - 400t + 400$.', true], ['$d(0) = 20$ km.', true], ['Gần nhất lúc $t = \\dfrac{8}{13}$ h.', true], ['Khoảng cách ngắn nhất là $10$ km.', false]], '$d_{\\min} \\approx 16{,}64$ km.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'THONG_HIEU'));

  // [P2-VD] 11 câu (6 đại số + 5 thực tế)
  ([
    ['Cho $y = \\dfrac{x + m}{x + 1}$ trên $[1; 3]$. Xét tính đúng sai:', [['$y\' = \\dfrac{1 - m}{(x + 1)^2}$.', true], ['Nếu $m > 1$, $\\max = \\dfrac{m + 1}{2}$.', true], ['Nếu $m < 1$, $\\min = \\dfrac{m + 1}{2}$.', true], ['Để $\\max = 2$ cần $m = 5$.', false]], 'Chỉ có $m = 3$ thỏa.'],
    ['Cho $y = x^3 - 3x^2 + m$ trên $[0; 3]$. Xét tính đúng sai:', [['$\\min_{[0;3]}(x^3 - 3x^2) = -4$.', true], ['GTLN bằng $m$.', true], ['Hiệu $\\max - \\min = 4$.', true], ['Để $\\min = 1$ cần $m = 3$.', false]], '$m = 5$.'],
    ['Cho $y = |x^2 - 4x + m|$ trên $[0; 3]$. Xét tính đúng sai:', [['$x^2 - 4x + m \\in [m - 4; m]$.', true], ['Với $m = 5$, $\\min = 1$.', true], ['Với $m = 2$, $\\min = 0$.', true], ['Với $m = -1$, $\\max = 1$.', false]], 'Với $m = -1$, $\\max = 5$.'],
    ['Cho $y = \\dfrac{x^2 + 4}{x}$ trên $[1; 3]$. Xét tính đúng sai:', [['$y = x + \\dfrac{4}{x}$.', true], ['GTNN bằng $4$.', true], ['GTLN bằng $5$.', true], ['$2\\max + \\min = 15$.', false]], '$2(5) + 4 = 14$.'],
    ['Cho $y = \\sin^2 x + 4\\sin x + m$. Xét tính đúng sai:', [['Đặt $t = \\sin x \\in [-1; 1]$.', true], ['GTLN bằng $5 + m$.', true], ['GTNN bằng $-3 + m$.', true], ['Để $\\max = 7$ cần $m = 3$.', false]], '$m = 2$.'],
    ['Cho $x, y > 0$ thỏa $x + 2y = 8$. Xét $P = x y^2$:', [['$P = (8 - 2y)y^2$ ($0 < y < 4$).', true], ['$P\'(y) = 16y - 6y^2$.', true], ['Đạt cực đại tại $y = \\dfrac{8}{3}$.', true], ['GTLN của $P$ bằng $16$.', false]], '$\\max P = \\dfrac{512}{27}$.'],
    ['Đất chữ nhật diện tích $128\\,\\text{m}^2$ có cạnh $x, y > 0$. Xét tính đúng sai:', [['Chu vi $P(x) = 2(x + \\dfrac{128}{x})$.', true], ['Min khi $x = 8\\sqrt{2}$ m.', true], ['Chu vi min là $32\\sqrt{2}$ m.', true], ['Khi đó diện tích tăng gấp đôi.', false]], 'Diện tích cố định $128\\,\\text{m}^2$.'],
    ['Hình trụ nội tiếp mặt cầu $R = 3$ cm, chiều cao $2h$, bán kính đáy $r$. Xét tính đúng sai:', [['$r^2 = 9 - h^2$.', true], ['$V(h) = 2\\pi h(9 - h^2)$.', true], ['Max tại $h = \\sqrt{3}$ cm.', true], ['$V_{\\max} = 16\\sqrt{3}\\pi$.', false]], '$V_{\\max} = 12\\sqrt{3}\\pi$.'],
    ['Hộp trụ thể tích $128\\pi\\,\\text{cm}^3$, bán kính đáy $R$. Xét tính đúng sai:', [['$h = \\dfrac{128}{R^2}$.', true], ['$S(R) = 2\\pi R^2 + \\dfrac{256\\pi}{R}$.', true], ['Min khi $R = 4$ cm.', true], ['Khi đó $h = 4$ cm.', false]], 'Khi đó $h = 8$ cm.'],
    ['Cửa sổ gồm hình chữ nhật $2x \\times y$ ghép nửa hình tròn bán kính $x$, chu vi $10$ m:', [['$2x + 2y + \\pi x = 10$.', true], ['Diện tích max khi $x = \\dfrac{10}{\\pi + 4}$.', true], ['Khi đó $y = x$.', true], ['Khi đó $x = 2$ m.', false]], '$x = \\dfrac{10}{\\pi + 4} \\approx 1{,}4$ m.'],
    ['Vé $100$ nghìn hút $200$ khách; giảm $5$ nghìn tăng $20$ khách. Gọi $x$ lần giảm:', [['$R(x) = (100 - 5x)(200 + 20x)$.', true], ['$R(x) = -100x^2 + 1000x + 20\\,000$.', true], ['Doanh thu max tại $x = 5$.', true], ['Giá vé tối ưu là $50$ nghìn.', false]], 'Giá tối ưu là $75$ nghìn đồng.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG'));

  // [P2-VDC] 4 câu Vận dụng cao
  ([
    ['Cho $y = |x^3 - 3x^2 + m|$ trên $[0; 3]$. Xét tính đúng sai:', [['$x^3 - 3x^2 \\in [-4; 0]$ trên $[0; 3]$.', true], ['$\\max y = \\max(|m|, |m - 4|)$.', true], ['Khi $m = 2$, $\\max y = 2$.', true], ['Có $4$ số thực $m$ để $\\max y = 5$.', false]], 'Chỉ có $m = 5$ và $m = -1$.'],
    ['Cho $y = \\dfrac{x^2 + mx + 1}{x + 1}$ trên $[0; 2]$. Xét tính đúng sai:', [['Khi $m = 0$, $y\' = \\dfrac{x^2 + 2x - 1}{(x+1)^2}$.', true], ['Khi $m = 0$, $\\max = \\dfrac{5}{3}$.', true], ['Khi $m = -2$, $y(0) = 1, y(2) = \\dfrac{1}{3}$.', true], ['Với mọi $m$, GTLN luôn bằng $2$.', false]], 'GTLN phụ thuộc $m$.'],
    ['Cho $x, y > 0$ có $x^2 + y^2 = 10$, xét $P = x + 3y$:', [['$P^2 \\le 10(x^2 + y^2)$.', true], ['GTLN của $P$ là $10$.', true], ['Đạt GTLN khi $y = 3x$.', true], ['Với $x, y > 0$, GTNN là $-10$.', false]], '$P > 0$ không thể đạt $-10$.'],
    ['Cho $f(x) = \\sqrt{x - 2} + \\sqrt{6 - x}$ trên $[2; 6]$. Xét tính đúng sai:', [['GTLN đạt tại $x = 4$.', true], ['GTLN bằng $2\\sqrt{2}$.', true], ['GTNN bằng $2$.', true], ['Tổng $\\max + \\min = 4$.', false]], '$2\\sqrt{2} + 2 \\ne 4$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================

  // [P3-NB] 25 câu (10 BBT + 15 đa thức/phân thức)
  for (let i = 0; i < 10; i++) {
    const x0 = -1 + (i % 2), x1 = x0 + 1, x2 = x1 + 2, x3 = x2 + 1;
    const y0 = 2 + i, y1 = 6 + i, y2 = -3 + (i % 4), y3 = 4 + (i % 3);
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: [`$${x0}$`, `$${x1}$`, `$${x2}$`, `$${x3}$`],
        signLabel: "$f'(x)$", signCells: ['$+$', '$-$', '$+$'], signDividers: ['0', '0'],
        yLabel: '$f(x)$',
        yNodes: [{ val: `$${y0}$`, level: 'mid' }, { val: `$${y1}$`, level: 'high' }, { val: `$${y2}$`, level: 'low' }, { val: `$${y3}$`, level: 'mid' }],
        arrows: ['up', 'down', 'up'],
      },
      caption: `Bảng biến thiên trên [${x0}; ${x3}] (câu ${i + 1})`,
    });
    const M = Math.max(y0, y1, y2, y3), m = Math.min(y0, y1, y2, y3);
    bank.addP3(`Cho $y = f(x)$ liên tục trên $[${x0}; ${x3}]$ có BBT:${tag}Tính tổng $\\max_{[${x0}; ${x3}]} f + \\min_{[${x0}; ${x3}]} f$.`, M + m, `$${M} + (${m}) = ${M + m}$.`, 'NHAN_BIET');
  }
  ([
    ['Tìm GTLN của $y = x^3 - 3x + 4$ trên $[0; 2]$.', 6, '$y(2) = 6$.'],
    ['Tìm GTNN của $y = x^3 - 3x^2 + 5$ trên $[0; 3]$.', 1, '$y(2) = 1$.'],
    ['Tìm GTLN của $y = -x^3 + 3x + 1$ trên $[-1; 2]$.', 3, '$y(1) = 3$.'],
    ['Tính $M - m$ của $y = x^4 - 2x^2 + 3$ trên $[0; 2]$.', 9, '$11 - 2 = 9$.'],
    ['Tìm GTNN của $y = x^2 - 6x + 12$ trên $[1; 4]$.', 3, '$y(3) = 3$.'],
    ['Tìm GTLN của $y = -x^2 + 8x - 7$ trên $[2; 6]$.', 9, '$y(4) = 9$.'],
    ['Tìm GTLN của $y = \\dfrac{2x + 1}{x + 1}$ trên $[0; 3]$.', 1.75, '$y(3) = 1{,}75$.'],
    ['Tìm GTNN của $y = \\dfrac{4x - 2}{x - 1}$ trên $[2; 5]$.', 4.5, '$y(5) = 4{,}5$.'],
    ['Tính tổng $\\max + \\min$ của $y = \\dfrac{x + 3}{x + 1}$ trên $[0; 3]$.', 4.5, '$3 + 1{,}5 = 4{,}5$.'],
    ['Tìm GTNN của $y = x^4 - 8x^2 + 20$ trên $[-1; 3]$.', 4, '$y(2) = 4$.'],
    ['Tìm GTLN của $y = -x^4 + 4x^2 + 5$ trên $[-1; 2]$.', 8, '$y(\\pm 1) = 8$.'],
    ['Tìm GTNN của $y = 2x^3 - 6x + 5$ trên $[0; 2]$.', 1, '$y(1) = 1$.'],
    ['Tìm GTLN của $y = x^3 - 6x^2 + 9x + 1$ trên $[0; 4]$.', 5, '$y(1) = y(4) = 5$.'],
    ['Tìm GTNN của $y = -x^2 + 4x + 5$ trên $[0; 5]$.', 0, '$y(5) = 0$.'],
    ['Tính tích $\\max \\cdot \\min$ của $y = 2x + 3$ trên $[-1; 2]$.', 7, '$1 \\cdot 7 = 7$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'NHAN_BIET'));

  // [P3-TH] 40 câu (25 đại số + 15 thực tế)
  ([
    ['Tìm GTNN của $y = x + \\dfrac{9}{x}$ trên $[1; 5]$.', 6, '$y(3) = 6$.'],
    ['Tìm GTLN của $y = x + \\dfrac{9}{x}$ trên $[1; 4]$.', 10, '$y(1) = 10$.'],
    ['Tìm GTNN của $y = x^2 + \\dfrac{16}{x}$ trên $[1; 4]$.', 12, '$y(2) = 12$.'],
    ['Tìm GTLN của $y = \\sqrt{100 - x^2}$ trên $[-6; 8]$.', 10, '$y(0) = 10$.'],
    ['Tìm GTLN của $y = x + \\sqrt{8 - x^2}$.', 4, '$y(2) = 4$.'],
    ['Tìm GTNN của $y = x + \\sqrt{16 - x^2}$ trên $[-4; 4]$.', -4, '$y(-4) = -4$.'],
    ['Tìm GTNN của $y = 2\\sin x + 5$ trên $\\mathbb{R}$.', 3, '$-2 + 5 = 3$.'],
    ['Tìm GTLN của $y = 3\\cos 2x - 4\\sin 2x + 2$.', 7, '$5 + 2 = 7$.'],
    ['Tìm GTNN của $y = \\dfrac{x^2 + 2x + 5}{x + 1}$ trên $[0; 3]$.', 4, '$y(1) = 4$.'],
    ['Tìm GTLN của $y = \\dfrac{x^2 - 3x + 6}{x - 1}$ trên $[2; 5]$.', 4, '$y(2) = y(5) = 4$.'],
    ['Tìm GTNN của $y = \\dfrac{x^2 + 4}{x}$ trên $[1; 3]$.', 4, '$y(2) = 4$.'],
    ['Tìm GTNN của $y = \\ln(x^2 + e^2)$ trên $[-2; 2]$.', 2, '$y(0) = 2$.'],
    ['Tìm GTNN của $y = e^{x^2 - 6x + 9}$ trên $[0; 5]$.', 1, '$y(3) = 1$.'],
    ['Tìm GTLN của $y = 4e^{x^2 - 4x}$ trên $[0; 3]$.', 4, '$y(0) = 4$.'],
    ['Tìm GTNN của $y = |x^2 - 2x - 3|$ trên $[0; 4]$.', 0, '$y(3) = 0$.'],
    ['Tìm GTLN của $y = |x^2 - 2x - 3|$ trên $[0; 4]$.', 5, '$y(4) = 5$.'],
    ['Tìm GTNN của $y = x + \\dfrac{32}{x^2}$ trên $(0; +\\infty)$.', 6, '$y(4) = 6$.'],
    ['Tìm GTLN của $y = \\dfrac{4x}{x^2 + 1}$ trên $[0; 3]$.', 2, '$y(1) = 2$.'],
    ['Tìm GTNN của $y = x^2 - 4x + 5$ trên $[-1; 4]$.', 1, '$y(2) = 1$.'],
    ['Tìm GTNN của $y = (x - 3)^2 + \\dfrac{16}{(x - 3)^2}$ với $x > 3$.', 8, '$\\ge 2\\sqrt{16} = 8$.'],
    ['Tìm GTNN của $y = 3x + \\dfrac{27}{x}$ trên $[1; 5]$.', 18, '$y(3) = 18$.'],
    ['Tìm GTLN của $y = 6x - x^2$ trên $[1; 4]$.', 9, '$y(3) = 9$.'],
    ['Tìm GTNN của $y = x^3 - 12x + 20$ trên $[0; 4]$.', 4, '$y(2) = 4$.'],
    ['Tìm GTLN của $y = \\dfrac{10x}{x^2 + 25}$ trên $[1; 10]$.', 1, '$y(5) = 1$.'],
    ['Tìm GTNN của $y = e^x + e^{-x}$ trên $[-2; 2]$.', 2, '$y(0) = 2$.'],
    // 15 thực tế
    ['Độ cao tên lửa $h(t) = -5t^2 + 50t + 3$ ($0 \\le t \\le 10$ s). Độ cao lớn nhất (m):', 128, '$h(5) = 128$.'],
    ['Chi phí trung bình $\\bar{C}(x) = 2x + 10 + \\dfrac{50}{x}$ ($1 \\le x \\le 10$). Giá trị nhỏ nhất:', 30, '$\\bar{C}(5) = 30$.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{20t}{t^2 + 16}$ ($0 \\le t \\le 10$). Nồng độ lớn nhất (mg/L):', 2.5, '$C(4) = 2{,}5$.'],
    ['Tốc độ $V(x) = -x^2 + 16x + 20$ ($2 \\le x \\le 12$). Tốc độ lớn nhất:', 84, '$V(8) = 84$.'],
    ['Công suất $P(R) = \\dfrac{200R}{(R + 10)^2}$ ($R > 0$). Công suất cực đại (W):', 5, '$P(10) = 5$.'],
    ['Diện tích mảnh vườn chữ nhật chu vi $60$ m lớn nhất ($\\text{m}^2$):', 225, '$15^2 = 225$.'],
    ['Hai số dương $x + y = 20$. Tích $xy$ lớn nhất bằng:', 100, '$10 \\cdot 10 = 100$.'],
    ['Lợi nhuận $L(x) = -3x^2 + 42x - 47$ ($1 \\le x \\le 12$). Lãi lớn nhất (triệu):', 100, '$L(7) = 100$.'],
    ['Nhiệt độ $T(t) = 22 + 3\\cos\\left(\\dfrac{\\pi t}{6}\\right)$ ($0 \\le t \\le 12$). Thấp nhất ($^\\circ\\text{C}$):', 19, '$22 - 3 = 19$.'],
    ['Dòng điện $i(t) = 6\\sin(100\\pi t) + 8\\cos(100\\pi t)$ (A). GTLN bằng:', 10, '$\\sqrt{6^2 + 8^2} = 10$.'],
    ['Độ sâu $d(x) = 0{,}2x^2 - 1{,}6x + 4$ ($0 \\le x \\le 8$). Độ sâu nhỏ nhất (m):', 0.8, '$d(4) = 0{,}8$.'],
    ['Giá trị kho $G(t) = \\dfrac{1200}{t + 2}$ ($0 \\le t \\le 10$ tháng). Thấp nhất (triệu):', 100, '$G(10) = 100$.'],
    ['Chi phí trên $1$ km: $\\dfrac{1600}{v} + v$ ($20 \\le v \\le 80$). Nhỏ nhất bằng:', 80, 'Tại $v = 40$ bằng $80$.'],
    ['Quãng đường phanh $s(t) = 12t - 1{,}5t^2$ ($0 \\le t \\le 4$ s). Lớn nhất (m):', 24, '$s(4) = 24$.'],
    ['Năng suất $N(x) = -x^2 + 14x + 51$ ($2 \\le x \\le 10$). Cao nhất:', 100, '$N(7) = 100$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'THONG_HIEU'));

  // [P3-VD] 12 câu (7 đại số + 5 thực tế)
  ([
    ['Tìm $m$ để $\\max_{[1; 3]} \\dfrac{x + m}{x + 1} = 3$.', 5, '$y(1) = \\dfrac{1 + m}{2} = 3 \\Leftrightarrow m = 5$.'],
    ['Tìm $m$ để $\\min_{[0; 3]}(x^3 - 3x^2 + m) = 5$.', 9, '$-4 + m = 5 \\Leftrightarrow m = 9$.'],
    ['Tìm số dương $m$ để $\\max_{[-1; 2]} |x^2 - 2x + m| = 7$.', 4, '$m + 3 = 7 \\Leftrightarrow m = 4$.'],
    ['Tìm GTNN của $P = 2x + \\dfrac{18}{x - 2}$ trên $(2; +\\infty)$.', 16, '$2(x - 2) + \\dfrac{18}{x - 2} + 4 \\ge 16$.'],
    ['Tìm GTLN của $y = 3\\sqrt{x - 1} + 4\\sqrt{5 - x}$ trên $[1; 5]$.', 10, '$\\sqrt{25 \\cdot 4} = 10$.'],
    ['Tìm GTNN của $P = \\dfrac{x^2 + 9}{x}$ trên $(0; +\\infty)$.', 6, '$x + \\dfrac{9}{x} \\ge 6$.'],
    ['Cho $x^2 + y^2 = 13$. Tìm GTLN của $P = 2x + 3y$.', 13, '$\\sqrt{13 \\cdot 13} = 13$.'],
    ['Hình chữ nhật nội tiếp nửa đường tròn bán kính $R = 5$ cm có diện tích max ($\\text{cm}^2$):', 25, '$2x\\sqrt{25 - x^2} \\le 25$.'],
    ['Rào $3$ mặt vườn dọc tường bằng $80$ m lưới. Diện tích lớn nhất ($\\text{m}^2$):', 800, '$x(80 - 2x) \\le 800$.'],
    ['Hộp kín đáy vuông thể tích $216\\,\\text{dm}^3$. Diện tích toàn phần min ($\\text{dm}^2$):', 216, '$6 \\cdot 6^2 = 216$.'],
    ['Thu hoạch $500$ kg vải giá $40$ nghìn/kg; mỗi ngày chờ tăng $50$ kg nhưng giá giảm $2$ nghìn/kg. Doanh thu tối đa (triệu đồng):', 22.5, '$R(5) = 22{,}5$ triệu.'],
    ['Bồn trụ không nắp thể tích $27\\pi\\,\\text{m}^3$. Bán kính đáy $R$ (m) để tốn ít tôn nhất:', 3, '$2\\pi R - \\dfrac{54\\pi}{R^2} = 0 \\Leftrightarrow R = 3$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG'));

  // [P3-VDC] 3 câu
  ([
    ['Tìm tổng các giá trị thực của $m$ để $\\max_{[0; 2]} |x^3 - 3x + m| = 6$.', 0, '$m = \\pm 4 \\Rightarrow 0$.'],
    ['Có bao nhiêu số nguyên $m \\in [-10; 10]$ để $\\max_{[1; 3]} |x^2 - 4x + m| \\le 6$?', 12, '$-2 \\le m \\le 9$ ($12$ số).'],
    ['Tìm GTNN của $P = \\sqrt{(x - 2)^2 + 9} + \\sqrt{(x - 10)^2 + 9}$.', 10, '$\\sqrt{8^2 + 6^2} = 10$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
