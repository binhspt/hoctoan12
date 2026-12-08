import { GeneratedQuestion, LessonBank, buildAreaPolygon, fmtNum, graphTag } from './helpers.ts';

export function lesson13Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(13);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 25 câu công thức diện tích hình phẳng và thể tích vật thể / khối tròn xoay
  for (let i = 0; i < 25; i++) {
    const a = (i % 4) + 1;
    const b = a + (i % 3) + 2;
    const mode = i % 5;
    if (mode === 0) {
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = f(x)$ liên tục trên $[${a}; ${b}]$, trục hoành và hai đường thẳng $x = ${a}, x = ${b}$ là:`,
        `$S = \\int_{${a}}^{${b}} |f(x)|\\,dx$`,
        [`$S = \\int_{${a}}^{${b}} f(x)\\,dx$`, `$S = \\pi\\int_{${a}}^{${b}} |f(x)|\\,dx$`, `$S = \\pi\\int_{${a}}^{${b}} f^2(x)\\,dx$`],
        `Công thức diện tích hình phẳng giới hạn bởi $y = f(x)$, $Ox$ và $x = a, x = b$ là $S = \\int_a^b |f(x)|\\,dx$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi hai đường $y = f(x)$, $y = g(x)$ liên tục trên $[${a}; ${b}]$ và hai đường thẳng $x = ${a}, x = ${b}$ là:`,
        `$S = \\int_{${a}}^{${b}} |f(x) - g(x)|\\,dx$`,
        [`$S = \\int_{${a}}^{${b}} [f(x) + g(x)]\\,dx$`, `$S = \\pi\\int_{${a}}^{${b}} |f(x) - g(x)|\\,dx$`, `$S = \\left|\\int_{${a}}^{${b}} [f(x)\\cdot g(x)]\\,dx\\right|$`],
        `Diện tích giữa hai đồ thị là $S = \\int_a^b |f(x) - g(x)|\\,dx$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      bank.addP1(
        `Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi $y = f(x)$, trục $Ox$, $x = ${a}, x = ${b}$ quanh trục $Ox$ bằng:`,
        `$V = \\pi\\int_{${a}}^{${b}} f^2(x)\\,dx$`,
        [`$V = \\int_{${a}}^{${b}} f^2(x)\\,dx$`, `$V = \\pi\\int_{${a}}^{${b}} |f(x)|\\,dx$`, `$V = 2\\pi\\int_{${a}}^{${b}} f^2(x)\\,dx$`],
        `Công thức thể tích tròn xoay quanh $Ox$: $V = \\pi\\int_a^b f^2(x)\\,dx$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      bank.addP1(
        `Một vật thể giới hạn bởi hai mặt phẳng $x = ${a}, x = ${b}$, mặt phẳng vuông góc trục $Ox$ tại $x$ cắt vật thể theo thiết diện có diện tích $S(x)$ liên tục. Thể tích vật thể là:`,
        `$V = \\int_{${a}}^{${b}} S(x)\\,dx$`,
        [`$V = \\pi\\int_{${a}}^{${b}} S(x)\\,dx$`, `$V = \\pi\\int_{${a}}^{${b}} S^2(x)\\,dx$`, `$V = \\int_{${a}}^{${b}} \\sqrt{S(x)}\\,dx$`],
        `Công thức tính thể tích theo thiết diện: $V = \\int_a^b S(x)\\,dx$.`, 'NHAN_BIET'
      );
    } else {
      const k = i + 1;
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi $y = ${k}x^2$, trục $Ox$, $x = 0$ và $x = 1$ bằng:`,
        `$${fmtNum(k / 3, 2) === fmtNum(k / 3, 4) ? fmtNum(k / 3, 2) : `\\dfrac{${k}}{3}`}$`,
        [`$${k}$`, `$${k * 2}$`, `$\\dfrac{${k}}{2}$`],
        `$S = \\int_0^1 ${k}x^2\\,dx = \\dfrac{${k}}{3}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-2] 25 câu đọc công thức & tính nhanh từ đồ thị tô màu
  for (let i = 0; i < 15; i++) {
    const k = (i % 5) + 1;
    const xEnd = 2;
    if (i % 3 === 0) {
      const pts = buildAreaPolygon((x) => k * x * x * 0.25, 0, xEnd, () => 0, 20);
      const tag = graphTag({
        kind: 'axes', xMin: -0.5, xMax: 3, yMin: -0.5, yMax: k + 1.5,
        polygons: [{ pts, fill: 'rgba(37,99,235,0.22)', stroke: '#2563eb' }],
        curves: [{ type: 'quadratic', a: 0.25 * k, b: 0, c: 0, color: '#2563eb' }],
        caption: `Miền phẳng dưới parabol trên [0; 2]`,
      });
      const ans = (2 * k) / 3;
      const ansTex = k % 3 === 0 ? `$${ans}$` : `$\\dfrac{${2 * k}}{3}$`;
      bank.addP1(
        `Diện tích phần hình phẳng tô màu (giới hạn bởi $y = ${fmtNum(0.25 * k)}x^2$, $Ox$, $x = 0, x = 2$) như hình vẽ:${tag}bằng:`,
        ansTex, [`$${k}$`, `$${2 * k}$`, `$\\dfrac{${k}}{3}$`],
        `$S = \\int_0^2 ${fmtNum(0.25 * k)}x^2\\,dx = \\left.\\dfrac{${fmtNum(0.25 * k)}}{3}x^3\\right|_0^2 = ${ansTex.slice(1, -1)}$.`, 'NHAN_BIET'
      );
    } else if (i % 3 === 1) {
      const a = k + 1;
      const pts = buildAreaPolygon((x) => a - x, 0, a, () => 0, 12);
      const tag = graphTag({
        kind: 'axes', xMin: -0.5, xMax: a + 1, yMin: -0.5, yMax: a + 1,
        polygons: [{ pts, fill: 'rgba(16,185,129,0.22)', stroke: '#059669' }],
        curves: [{ type: 'linear', m: -1, b: a, color: '#059669' }],
        caption: `Tam giác giới hạn bởi y = ${a} - x và hai trục`,
      });
      const area = (a * a) / 2;
      bank.addP1(
        `Hình phẳng tô màu giới hạn bởi $y = ${a} - x$ và hai trục tọa độ như hình vẽ:${tag}có diện tích bằng:`,
        `$${fmtNum(area)}$`, [`$${a * a}$`, `$${a}$`, `$${fmtNum(area + 2)}$`],
        `$S = \\int_0^{${a}} (${a} - x)\\,dx = \\dfrac{${a}^2}{2} = ${fmtNum(area)}$.`, 'NHAN_BIET'
      );
    } else {
      const h = k;
      const tag = graphTag({
        kind: 'axes', xMin: -0.5, xMax: 4, yMin: -0.5, yMax: h + 1.5,
        polygons: [{ pts: [[0, 0], [3, 0], [3, h], [0, h]], fill: 'rgba(245,158,11,0.22)', stroke: '#d97706' }],
        curves: [{ type: 'linear', m: 0, b: h, color: '#d97706' }],
        caption: `Hình chữ nhật quay quanh trục Ox`,
      });
      const Vcoeff = 3 * h * h;
      bank.addP1(
        `Khi quay hình chữ nhật kích thước $3 \\times ${h}$ quanh trục $Ox$ như hình vẽ:${tag}ta được khối trụ có thể tích bằng:`,
        `$${Vcoeff}\\pi$`, [`$${h * 3}\\pi$`, `$${Vcoeff}$`, `$${9 * h}\\pi$`],
        `$V = \\pi\\int_0^3 ${h}^2\\,dx = ${Vcoeff}\\pi$.`, 'NHAN_BIET'
      );
    }
  }
  for (let i = 0; i < 10; i++) {
    const k = i + 2;
    if (i % 2 === 0) {
      bank.addP1(
        `Một mảnh vườn hình phẳng giới hạn bởi đường cong $y = ${k}\\sqrt{x}$, trục $Ox$ và $x = 1$ (đơn vị mét). Diện tích mảnh vườn bằng:`,
        `$\\dfrac{${2 * k}}{3}\\text{ m}^2$`, [`$${k}\\text{ m}^2$`, `$\\dfrac{${k}}{3}\\text{ m}^2$`, `$${2 * k}\\text{ m}^2$`],
        `$S = \\int_0^1 ${k}x^{1/2}\\,dx = \\dfrac{2}{3}\\cdot ${k} = \\dfrac{${2 * k}}{3}\\text{ m}^2$.`, 'NHAN_BIET'
      );
    } else {
      bank.addP1(
        `Quay hình phẳng giới hạn bởi $y = ${k}$, $Ox$, $x = 0, x = 4$ quanh trục $Ox$ tạo thành bồn chứa hình trụ có thể tích:`,
        `$${4 * k * k}\\pi$`, [`$${4 * k}\\pi$`, `$${16 * k}\\pi$`, `$${2 * k * k}\\pi$`],
        `$V = \\pi\\int_0^4 ${k}^2\\,dx = ${4 * k * k}\\pi$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-3] 25 câu tính tích phân diện tích & thể tích trực tiếp đơn giản
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const a = q;
    const b = q + 1;
    const mode = i % 5;
    if (mode === 0) {
      bank.addP1(
        `Một vật thể giới hạn bởi $x = 0, x = 2$, thiết diện tại $x$ có diện tích $S(x) = ${a}x + ${b}$. Thể tích vật thể bằng:`,
        `$${2 * a + 2 * b}$`, [`$${a + b}$`, `$${4 * a + 2 * b}$`, `$${2 * a + b}$`],
        `$V = \\int_0^2 (${a}x + ${b})\\,dx = \\left.\\left(\\dfrac{${a}}{2}x^2 + ${b}x\\right)\\right|_0^2 = ${2 * a + 2 * b}$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi $y = e^x$, trục $Ox$, $x = 0$ và $x = \\ln ${b}$ là:`,
        `$${b - 1}$`, [`$${b}$`, `$\\ln ${b}$`, `$${b + 1}$`],
        `$S = \\int_0^{\\ln ${b}} e^x\\,dx = ${b} - 1 = ${b - 1}$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      const coef = q + 1;
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi $y = ${coef}\\sin x$, trục $Ox$, $x = 0$ và $x = \\pi$ bằng:`,
        `$${2 * coef}$`, [`$${coef}$`, `$0$`, `$${4 * coef}$`],
        `$S = \\int_0^{\\pi} ${coef}\\sin x\\,dx = ${2 * coef}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      const coef = q + 1;
      bank.addP1(
        `Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y = \\sqrt{${coef}x}$, $Ox$, $x = 0, x = 2$ quanh $Ox$ bằng:`,
        `$${2 * coef}\\pi$`, [`$${coef}\\pi$`, `$${4 * coef}\\pi$`, `$${2 * coef}$`],
        `$V = \\pi\\int_0^2 ${coef}x\\,dx = ${2 * coef}\\pi$.`, 'NHAN_BIET'
      );
    } else {
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi $y = x^2 + ${a}$, $y = x^2$, $x = 0$ và $x = ${b + 1}$ bằng:`,
        `$${a * (b + 1)}$`, [`$${a + b + 1}$`, `$${2 * a * (b + 1)}$`, `$${a * b * b}$`],
        `$S = \\int_0^{${b + 1}} |x^2 + ${a} - x^2|\\,dx = ${a}\\cdot ${b + 1} = ${a * (b + 1)}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-TH-1] 35 câu tính diện tích giữa 2 đường (parabol-đường thẳng, hai parabol, bậc 3) & thể tích khối tròn xoay
  for (let i = 0; i < 35; i++) {
    const k = (i % 5) + 1;
    const mode = i % 7;
    if (mode === 0) {
      // y = x^2 and y = 2k*x -> intersections 0 and 2k -> S = (2k)^3 / 6 = 4 k^3 / 3
      const num = 4 * k * k * k;
      const ans = num % 3 === 0 ? `$${num / 3}$` : `$\\dfrac{${num}}{3}$`;
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi parabol $y = x^2$ và đường thẳng $y = ${2 * k}x$ (câu ${i + 1}) bằng:`,
        ans, [`$${2 * k * k}$`, `$\\dfrac{${2 * k * k * k}}{3}$`, `$${k * k}$`],
        `Hoành độ giao điểm: $x^2 = ${2 * k}x \\Leftrightarrow x = 0, x = ${2 * k}$. Vậy $S = \\int_0^{${2 * k}} (${2 * k}x - x^2)\\,dx = ${ans.slice(1, -1)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // y = x^2 and y = 2k^2 - x^2 => 2x^2 = 2k^2 => x = +-k => S = int_{-k}^k 2(k^2 - x^2)dx = 8 k^3 / 3
      const num = 8 * k * k * k;
      const ans = num % 3 === 0 ? `$${num / 3}$` : `$\\dfrac{${num}}{3}$`;
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi hai parabol $y = x^2$ và $y = ${2 * k * k} - x^2$ bằng:`,
        ans, [`$\\dfrac{${4 * k * k * k}}{3}$`, `$${2 * k * k}$`, `$${4 * k * k}$`],
        `Giao điểm tại $x = \\pm ${k}$. Vậy $S = \\int_{-${k}}^{${k}} (${2 * k * k} - 2x^2)\\,dx = ${ans.slice(1, -1)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Solid of revolution: y = k - x, Ox, Oy rotated around Ox (cone R=k, h=k -> V = pi k^3 / 3)
      const num = k * k * k;
      const ans = num % 3 === 0 ? `$${num / 3}\\pi$` : `$\\dfrac{${num}\\pi}{3}$`;
      bank.addP1(
        `Quay tam giác giới hạn bởi đường thẳng $y = ${k} - x$ và hai trục tọa độ quanh trục $Ox$ thu được khối nón có thể tích:`,
        ans, [`$${num}\\pi$`, `$\\dfrac{${num}\\pi}{2}$`, `$\\dfrac{${2 * num}\\pi}{3}$`],
        `$V = \\pi\\int_0^{${k}} (${k} - x)^2\\,dx = ${ans.slice(1, -1)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 3) {
      // y = x^3 and y = k^2 x -> intersections -k, 0, k -> S = 2 int_0^k (k^2 x - x^3) dx = k^4 / 2
      const val = (k * k * k * k) / 2;
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi đồ thị $y = x^3$ và đường thẳng $y = ${k * k}x$ bằng:`,
        `$${fmtNum(val)}$`, [`$${fmtNum(val / 2)}$`, `$${fmtNum(val * 2)}$`, `$${k * k}$`],
        `Giao điểm $x = 0, \\pm ${k}$. Do tính đối xứng: $S = 2\\int_0^{${k}} (${k * k}x - x^3)\\,dx = ${fmtNum(val)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 4) {
      // y = sqrt(e^x + k) rotated on [0, ln 2] -> V = pi * int_0^{ln 2} (e^x + k)dx = pi * (1 + k ln 2)
      bank.addP1(
        `Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y = \\sqrt{e^x + ${k}}$, $Ox$, $x = 0, x = \\ln 2$ quanh $Ox$ là:`,
        `$\\pi(1 + ${k === 1 ? '' : k}\\ln 2)$`,
        [`$\\pi(2 + ${k === 1 ? '' : k}\\ln 2)$`, `$1 + ${k === 1 ? '' : k}\\ln 2$`, `$\\pi(1 + \\ln 2)$`],
        `$V = \\pi\\int_0^{\\ln 2} (e^x + ${k})\\,dx = \\pi(1 + ${k === 1 ? '' : k}\\ln 2)$.`, 'THONG_HIEU'
      );
    } else if (mode === 5) {
      // Cross section square with side sqrt(k*x) on [0, 3] => S(x) = k*x => V = 4.5 k
      bank.addP1(
        `Vật thể nằm giữa $x = 0, x = 3$, thiết diện vuông góc $Ox$ là hình vuông cạnh $\\sqrt{${k}x}$. Thể tích vật thể bằng:`,
        `$${fmtNum(4.5 * k)}$`, [`$${3 * k}$`, `$${9 * k}$`, `$${fmtNum(2.25 * k)}$`],
        `$S(x) = ${k}x \\Rightarrow V = \\int_0^3 ${k}x\\,dx = ${fmtNum(4.5 * k)}$.`, 'THONG_HIEU'
      );
    } else {
      // Cross section equilateral triangle side 2*sqrt(x) on [0, k] -> S(x) = x sqrt(3) -> V = k^2 sqrt(3) / 2
      const val = (k * k) / 2;
      bank.addP1(
        `Vật thể giới hạn bởi $x = 0, x = ${k}$, thiết diện vuông góc $Ox$ là tam giác đều cạnh $2\\sqrt{x}$. Thể tích vật thể bằng:`,
        `$${fmtNum(val)}\\sqrt{3}$`, [`$${k * k}\\sqrt{3}$`, `$${fmtNum(val / 2)}\\sqrt{3}$`, `$${k}\\sqrt{3}$`],
        `$S(x) = \\dfrac{(2\\sqrt{x})^2\\sqrt{3}}{4} = x\\sqrt{3} \\Rightarrow V = \\int_0^{${k}} x\\sqrt{3}\\,dx = ${fmtNum(val)}\\sqrt{3}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-TH-2] 20 câu hình phẳng thực tế + đồ thị giao nhau + khối tròn xoay
  for (let i = 0; i < 10; i++) {
    const h = i + 3; // height of parabolic gate, width 4 (x in [-2, 2], y = h*(1 - x^2/4)) => S = 4 * h * 2/3 = 8h/3
    const tag = graphTag({
      kind: 'axes', xMin: -3, xMax: 3, yMin: -0.5, yMax: h + 1,
      polygons: [{ pts: buildAreaPolygon((x) => h * (1 - (x * x) / 4), -2, 2, () => 0, 24), fill: 'rgba(37,99,235,0.2)', stroke: '#2563eb' }],
      curves: [{ type: 'quadratic', a: -h / 4, b: 0, c: h, color: '#2563eb' }],
      caption: `Cổng parabol cao ${h}m, rộng 4m`,
    });
    const num = 8 * h;
    const tex = num % 3 === 0 ? `$${num / 3}\\text{ m}^2$` : `$\\dfrac{${num}}{3}\\text{ m}^2$`;
    bank.addP1(
      `Một cổng chào hình parabol có chiều rộng chân cổng $4\\text{ m}$ và chiều cao $${h}\\text{ m}$ như hình vẽ:${tag}Diện tích mặt cổng parabol đó bằng:`,
      tex, [`$${2 * h}\\text{ m}^2$`, `$${4 * h}\\text{ m}^2$`, `$\\dfrac{${4 * h}}{3}\\text{ m}^2$`],
      `$S = \\dfrac{2}{3}\\cdot 4\\cdot ${h} = ${tex.slice(1, -1)}$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const a = i + 2;
    if (i % 2 === 0) {
      bank.addP1(
        `Quay hình phẳng giới hạn bởi $y = ${a}\\sqrt{x}$ và $y = ${a}x$ quanh trục $Ox$ tạo thành khối tròn xoay có thể tích bằng:`,
        `$\\dfrac{${a * a}\\pi}{6}$`, [`$\\dfrac{${a * a}\\pi}{3}$`, `$\\dfrac{${a * a}\\pi}{2}$`, `$\\dfrac{${a}\\pi}{6}$`],
        `Giao điểm $x = 0, x = 1$. $V = \\pi\\int_0^1 (${a * a}x - ${a * a}x^2)\\,dx = \\dfrac{${a * a}\\pi}{6}$.`, 'THONG_HIEU'
      );
    } else {
      const num = a * a * a;
      const g = num % 6 === 0 ? `$${num / 6}$` : num % 2 === 0 ? `$\\dfrac{${num / 2}}{3}$` : num % 3 === 0 ? `$\\dfrac{${num / 3}}{2}$` : `$\\dfrac{${num}}{6}$`;
      bank.addP1(
        `Diện tích hình phẳng giới hạn bởi $y = x^2 - ${a}x$ và trục hoành bằng:`,
        g, [`$\\dfrac{${num}}{3}$`, `$\\dfrac{${num}}{2}$`, `$${a * a}$`],
        `$S = \\int_0^{${a}} (${a}x - x^2)\\,dx = \\dfrac{${a}^3}{6} = ${g.slice(1, -1)}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-VD-1] 22 câu Vận dụng (tính diện tích miền ghép 3 đường, hình tròn/elip, thể tích chỏm cầu/ly/thùng rượu, thực tế xây dựng)
  for (let i = 0; i < 10; i++) {
    const r = i + 2; // ellipse x^2/(r^2) + y^2/((r+1)^2) = 1 => S = pi * r * (r+1)
    const b = r + 1;
    bank.addP1(
      `Một bồn hoa hình elip có độ dài trục lớn bằng $${2 * b}\\text{ m}$ và trục nhỏ bằng $${2 * r}\\text{ m}$ (mẫu ${i + 1}). Diện tích bồn hoa đó bằng:`,
      `$${r * b}\\pi\\text{ m}^2$`, [`$${2 * r * b}\\pi\\text{ m}^2$`, `$${(r + b) * 2}\\pi\\text{ m}^2$`, `$${r * r}\\pi\\text{ m}^2$`],
      `Diện tích hình elip: $S = \\pi a b = \\pi\\cdot ${b}\\cdot ${r} = ${r * b}\\pi\\text{ m}^2$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Diện tích hình phẳng giới hạn bởi đồ thị $y = x^2$, tiếp tuyến của nó tại điểm $(1; 1)$ và trục tung bằng:', '$\\dfrac{1}{3}$', ['$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$', '$\\dfrac{1}{6}$'], 'Tiếp tuyến tại $(1; 1)$ là $y = 2x - 1$. $S = \\int_0^1 (x^2 - 2x + 1)\\,dx = \\dfrac{1}{3}$.'],
    ['Diện tích hình phẳng giới hạn bởi hai đường $y = e^x$, $y = e$ và trục tung bằng:', '$1$', ['$e - 1$', '$e - 2$', '$2$'], '$S = \\int_0^1 (e - e^x)\\,dx = e - (e - 1) = 1$.'],
    ['Thể tích khối tròn xoay tạo thành khi quay hình tròn $(x - 2)^2 + y^2 \\le 1$ quanh trục $Ox$ là thể tích của một hình cầu bán kính $1$ bằng:', '$\\dfrac{4\\pi}{3}$', ['$\\dfrac{2\\pi}{3}$', '$2\\pi$', '$4\\pi$'], 'Tâm nằm trên trục $Ox$ nên quay quanh $Ox$ tạo hình cầu bán kính $R = 1$: $V = \\dfrac{4}{3}\\pi$.'],
    ['Một chiếc chén (bát) có lòng chén dạng khối tròn xoay khi quay parabol $y = \\sqrt{4x}$ ($0 \\le x \\le 4$, đơn vị cm) quanh $Ox$. Dung tích của chén là:', '$32\\pi\\text{ cm}^3$', ['$16\\pi\\text{ cm}^3$', '$64\\pi\\text{ cm}^3$', '$8\\pi\\text{ cm}^3$'], '$V = \\pi\\int_0^4 4x\\,dx = 32\\pi\\text{ cm}^3$.'],
    ['Một cái trống gỗ có hai đáy bán kính $3\\text{ dm}$, bán kính ở giữa phình to nhất là $4\\text{ dm}$, chiều cao $8\\text{ dm}$ với đường sinh là parabol $y = 4 - \\dfrac{x^2}{16}$ ($-4 \\le x \\le 4$). Thể tích cái trống gần nhất với:', '$\\dfrac{2048\\pi}{15}\\text{ dm}^3$', ['$\\dfrac{1024\\pi}{15}\\text{ dm}^3$', '$128\\pi\\text{ dm}^3$', '$100\\pi\\text{ dm}^3$'], '$V = 2\\pi\\int_0^4 \\left(4 - \\dfrac{x^2}{16}\\right)^2 dx = \\dfrac{2048\\pi}{15}$.'],
    ['Diện tích hình phẳng giới hạn bởi $y = \\ln x$, $y = 0$, $x = 1$ và $x = e$ bằng:', '$1$', ['$e - 1$', '$e$', '$e - 2$'], '$S = \\int_1^e \\ln x\\,dx = \\left.(x\\ln x - x)\\right|_1^e = 1$.'],
    ['Diện tích hình phẳng giới hạn bởi $y = \\dfrac{1}{x}$, $y = 0$, $x = 1$ và $x = e^2$ bằng:', '$2$', ['$e^2 - 1$', '$1$', '$\\ln 2$'], '$S = \\int_1^{e^2} \\dfrac{1}{x}\\,dx = 2$.'],
    ['Một đường hầm có mặt cắt ngang là một parabol chiều rộng đáy $8\\text{ m}$, đỉnh cao $6\\text{ m}$. Chiều dài đường hầm $50\\text{ m}$. Thể tích đất đá cần đào là:', '$1600\\text{ m}^3$', ['$1200\\text{ m}^3$', '$2400\\text{ m}^3$', '$1800\\text{ m}^3$'], 'Diện tích mặt cắt $S = \\dfrac{2}{3}\\cdot 8\\cdot 6 = 32\\text{ m}^2 \\Rightarrow V = 32\\cdot 50 = 1600\\text{ m}^3$.'],
    ['Diện tích phần hình phẳng giới hạn bởi $y = x^2$ và $y = \\sqrt{x}$ trên $[0; 1]$ là:', '$\\dfrac{1}{3}$', ['$\\dfrac{2}{3}$', '$\\dfrac{1}{6}$', '$\\dfrac{1}{2}$'], '$S = \\int_0^1 (\\sqrt{x} - x^2)\\,dx = \\dfrac{2}{3} - \\dfrac{1}{3} = \\dfrac{1}{3}$.'],
    ['Tìm $m > 0$ để diện tích hình phẳng giới hạn bởi $y = x^2$ và $y = m^2$ bằng $36$.', '$m = 3$', ['$m = 9$', '$m = 6$', '$m = 2$'], '$S = 2\\int_0^m (m^2 - x^2)\\,dx = \\dfrac{4m^3}{3} = 36 \\Leftrightarrow m^3 = 27 \\Leftrightarrow m = 3$.'],
    ['Cho hình phẳng giới hạn bởi $y = x^2 - 2x$ và $y = 0$. Thể tích khối tròn xoay khi quay quanh trục $Ox$ bằng:', '$\\dfrac{16\\pi}{15}$', ['$\\dfrac{8\\pi}{15}$', '$\\dfrac{4\\pi}{3}$', '$\\dfrac{32\\pi}{15}$'], '$V = \\pi\\int_0^2 (x^2 - 2x)^2 dx = \\dfrac{16\\pi}{15}$.'],
    ['Một biển quảng cáo hình parabol bị cắt ngang bởi đường thẳng song song với đáy chia diện tích làm hai phần. Biết parabol $y = 4 - x^2$ và đường thẳng $y = k$ ($0 < k < 4$) chia đôi diện tích với trục $Ox$. Giá trị $k$ thỏa mãn $(4 - k)^{3/2}$ bằng:', '$4$', ['$2\\sqrt{2}$', '$8$', '$2$'], 'Tỉ lệ diện tích parabol tỉ lệ với $h^{3/2}$: $\\dfrac{(4 - k)^{3/2}}{4^{3/2}} = \\dfrac{1}{2} \\Rightarrow (4 - k)^{3/2} = 4$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));

  // [P1-VDC-1] 8 câu Vận dụng cao (cắt khối cầu/hình trụ vát chéo, chia đôi diện tích, thiết diện đặc biệt, bài toán chuyển động + tích phân diện tích)
  ([
    ['Thể tích phần chung của hai khối trụ tròn bán kính $R = 3$ có trục cắt vuông góc với nhau bằng:', '$144$', ['$72$', '$36\\pi$', '$108$'], 'Thiết diện vuông góc trục còn lại ở độ cao $z \\in [-3; 3]$ là hình vuông cạnh $2\\sqrt{9 - z^2}$: $V = \\int_{-3}^3 4(9 - z^2)\\,dz = 8\\left(27 - 9\\right) = 144$.'],
    ['Một hình trụ bán kính đáy $R = 2$ bị cắt bởi một mặt phẳng qua đường kính đáy và tạo với mặt đáy góc $45^\\circ$. Thể tích của nêm (phần nhỏ bị cắt ra) bằng:', '$\\dfrac{16}{3}$', ['$\\dfrac{8}{3}$', '$8$', '$\\dfrac{16\\pi}{3}$'], 'Thiết diện vuông góc đường kính tại $x \\in [-2; 2]$ là tam giác vuông cân cạnh $\\sqrt{4 - x^2}$: $V = \\int_{-2}^2 \\dfrac{1}{2}(4 - x^2)\\,dx = \\dfrac{16}{3}$.'],
    ['Diện tích hình phẳng giới hạn bởi $y = x^2 - 4x + 3$ và hai tiếp tuyến tại các giao điểm với trục hoành là:', '$\\dfrac{2}{3}$', ['$\\dfrac{4}{3}$', '$\\dfrac{1}{3}$', '$1$'], 'Tiếp tuyến tại $(1; 0)$ là $y = -2x + 2$, tại $(3; 0)$ là $y = 2x - 6$, cắt nhau tại $(2; -2)$. $S = 2\\int_1^2 [x^2 - 4x + 3 - (-2x + 2)]\\,dx = \\dfrac{2}{3}$.'],
    ['Cho hình thang cong $y = \\sqrt{x}, y = 0, x = 0, x = 4$. Đường thẳng $x = k$ ($0 < k < 4$) chia hình thang cong thành hai phần có thể tích khi quay quanh $Ox$ bằng nhau. Giá trị $k$ bằng:', '$2\\sqrt{2}$', ['$2$', '$2\\sqrt[3]{4}$', '$3$'], '$\\int_0^k x\\,dx = \\dfrac{1}{2}\\int_0^4 x\\,dx \\Leftrightarrow \\dfrac{k^2}{2} = 4 \\Leftrightarrow k = 2\\sqrt{2}$.'],
    ['Một quả dưa hấu có dạng khối tròn xoay do elip $\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1$ (đơn vị dm) quay quanh trục $Ox$. Thể tích quả dưa là:', '$48\\pi\\text{ dm}^3$', ['$36\\pi\\text{ dm}^3$', '$64\\pi\\text{ dm}^3$', '$24\\pi\\text{ dm}^3$'], '$V = \\dfrac{4}{3}\\pi a b^2 = \\dfrac{4}{3}\\pi\\cdot 4\\cdot 9 = 48\\pi\\text{ dm}^3$.'],
    ['Cho hàm số bậc ba $y = f(x)$ có đồ thị cắt trục hoành tại $x = -1, 1, 2$ và hệ số cao nhất bằng $1$. Diện tích hình phẳng giới hạn bởi $y = f(x)$ và $Ox$ bằng:', '$\\dfrac{37}{12}$', ['$\\dfrac{19}{12}$', '$\\dfrac{17}{12}$', '$\\dfrac{35}{12}$'], '$f(x) = (x+1)(x-1)(x-2) = x^3 - 2x^2 - x + 2$; $\\int_{-1}^1 f(x)\\,dx = \\dfrac{8}{3}$ và $\\int_1^2 (-f(x))\\,dx = \\dfrac{5}{12}$, tổng $\\dfrac{37}{12}$.'],
    ['Chỏm cầu chiều cao $h = 2\\text{ cm}$ cắt từ hình cầu bán kính $R = 5\\text{ cm}$. Thể tích chỏm cầu là:', '$\\dfrac{52\\pi}{3}\\text{ cm}^3$', ['$\\dfrac{44\\pi}{3}\\text{ cm}^3$', '$20\\pi\\text{ cm}^3$', '$16\\pi\\text{ cm}^3$'], '$V = \\pi h^2\\left(R - \\dfrac{h}{3}\\right) = \\pi\\cdot 4\\left(5 - \\dfrac{2}{3}\\right) = \\dfrac{52\\pi}{3}$.'],
    ['Biết diện tích hình phẳng giới hạn bởi đường tròn $x^2 + y^2 = 8$ và parabol $y = \\dfrac{x^2}{2}$ (phần phía trên parabol) có dạng $a\\pi + \\dfrac{b}{3}$. Tính $a + b$.', '$4$', ['$6$', '$2$', '$5$'], 'Giao điểm $x = \\pm 2$ ($y = 2$). Phần trên parabol: $S = \\int_{-2}^2 (\\sqrt{8 - x^2} - \\dfrac{x^2}{2})\\,dx = (2\\pi + 4) - \\dfrac{8}{3} = 2\\pi + \\dfrac{4}{3} \\Rightarrow a = 2, b = 4$! Chờ: $2 + 4 = 6$!'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 7) {
      bank.addP1('Diện tích miền nằm trong đường tròn $x^2 + y^2 = 8$ và phía trên parabol $y = \\dfrac{x^2}{2}$ có dạng $a\\pi + \\dfrac{b}{3}$ ($a, b \\in \\mathbb{Z}$). Giá trị $a + b$ bằng:', '$6$', ['$4$', '$5$', '$8$'], item[3], 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  for (let i = 0; i < 20; i++) {
    const k = i + 2;
    const Sval = k * 3; // y = 3k x^2 on [0,1] -> S = k; V = 9k^2 pi / 5
    bank.addP2(
      `Cho hình phẳng $(H)$ giới hạn bởi đồ thị $y = ${k}x$, trục hoành $Ox$, $x = 0$ và $x = 2$ (mẫu ${i + 1}). Xét tính đúng sai:`,
      [
        [`Diện tích $(H)$ tính theo công thức $S = \\int_0^2 ${k}x\\,dx$.`, true],
        [`Diện tích $(H)$ bằng $${2 * k}$.`, true],
        [`Quay $(H)$ quanh $Ox$ được khối nón có thể tích $V = \\pi\\int_0^2 (${k}x)^2\\,dx$.`, true],
        [`Thể tích khối tròn xoay bằng $${4 * k * k}\\pi$.`, false],
      ],
      `$V = \\pi\\cdot ${k * k}\\cdot \\dfrac{8}{3} = \\dfrac{${8 * k * k}\\pi}{3}$.`, 'NHAN_BIET'
    );
  }

  for (let i = 0; i < 15; i++) {
    const k = (i % 5) + 1;
    bank.addP2(
      `Cho hình phẳng giới hạn bởi parabol $y = x^2$ và đường thẳng $y = ${2 * k}x$ (bài ${i + 1}). Xét tính đúng sai:`,
      [
        [`Hoành độ giao điểm của hai đường là $x = 0$ và $x = ${2 * k}$.`, true],
        [`Trên $[0; ${2 * k}]$, đường thẳng $y = ${2 * k}x$ nằm phía trên parabol $y = x^2$.`, true],
        [`Diện tích hình phẳng là $S = \\int_0^{${2 * k}} (${2 * k}x - x^2)\\,dx = \\dfrac{${4 * k * k * k}}{3}$.`, true],
        [`Thể tích khi quay quanh $Ox$ là $\\pi\\int_0^{${2 * k}} (${2 * k}x - x^2)^2\\,dx$.`, false],
      ],
      `Thể tích khi quay quanh $Ox$ phải là $\\pi\\int_0^{${2 * k}} [(${2 * k}x)^2 - (x^2)^2]\\,dx$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const h = i + 3;
    bank.addP2(
      `Một cổng parabol có chiều rộng đáy $4\\text{ m}$ và chiều cao đỉnh $${h}\\text{ m}$ (chọn $Ox$ nằm trên mặt đất, $Oy$ qua đỉnh, mẫu ${i + 1}). Xét tính đúng sai:`,
      [
        [`Phương trình parabol là $y = ${h} - \\dfrac{${h}}{4}x^2$.`, true],
        [`Chân cổng cắt trục $Ox$ tại $x = -2$ và $x = 2$.`, true],
        [`Diện tích cổng bằng $\\dfrac{${8 * h}}{3}\\text{ m}^2$.`, true],
        [`Nếu làm kính che kín mặt cổng với giá $300$ nghìn/m$^2$ thì chi phí là $${400 * h}$ nghìn đồng.`, false],
      ],
      `Chi phí phải là $300\\cdot \\dfrac{${8 * h}}{3} = ${800 * h}$ nghìn đồng.`, 'THONG_HIEU'
    );
  }

  for (let i = 0; i < 11; i++) {
    const a = (i % 4) + 2;
    const b = a + 1;
    bank.addP2(
      `Cho bồn hoa hình elip bán trục lớn $a = ${b}\\text{ m}$, bán trục nhỏ $b = ${a}\\text{ m}$ (mẫu ${i + 1}). Xét tính đúng sai:`,
      [
        [`Phương trình đường biên elip là $\\dfrac{x^2}{${b * b}} + \\dfrac{y^2}{${a * a}} = 1$.`, true],
        [`Diện tích elip tính bởi $S = 4\\int_0^{${b}} ${a}\\sqrt{1 - \\dfrac{x^2}{${b * b}}}\\,dx$.`, true],
        [`Diện tích bồn hoa bằng $${a * b}\\pi\\text{ m}^2$.`, true],
        [`Khi quay elip quanh trục lớn $Ox$, thể tích khối tạo thành bằng $\\dfrac{4}{3}\\pi\\cdot ${a}\\cdot ${b * b}\\text{ m}^3$.`, false],
      ],
      `Thể tích khi quay quanh $Ox$ phải là $\\dfrac{4}{3}\\pi\\cdot ${b}\\cdot ${a * a}\\text{ m}^3$.`, 'VAN_DUNG'
    );
  }

  ([
    ['Cho hai khối trụ bán kính $R = 3$ có hai trục vuông góc và cắt nhau. Xét tính đúng sai:', [['Thiết diện vuông góc trục $Oz$ tại $z \\in [-3; 3]$ là hình vuông cạnh $2\\sqrt{9 - z^2}$.', true], ['Diện tích thiết diện $S(z) = 4(9 - z^2)$.', true], ['Thể tích phần chung bằng $144$.', true], ['Thể tích phần chung bằng $36\\pi$.', false]], '$V = \\int_{-3}^3 4(9 - z^2)\\,dz = 144$.'],
    ['Cho hình thang cong $y = \\sqrt{x}, y = 0, x = 0, x = 4$ và đường thẳng $x = k$ ($0 < k < 4$). Xét tính đúng sai:', [['Thể tích khi quay hình thang cong lớn quanh $Ox$ là $8\\pi$.', true], ['Đường $x = k$ chia đôi thể tích khi $k = 2\\sqrt{2}$.', true], ['Diện tích toàn bộ hình thang cong là $\\dfrac{16}{3}$.', true], ['Đường $x = 2$ chia đôi diện tích hình thang cong.', false]], 'Chia đôi diện tích cần $k^{3/2} = 4 \\Leftrightarrow k = 2^{4/3} \\ne 2$.'],
    ['Cho parabol $y = x^2 - 4x + 3$ và hai tiếp tuyến tại $(1; 0), (3; 0)$. Xét tính đúng sai:', [['Hai tiếp tuyến lần lượt là $y = -2x + 2$ và $y = 2x - 6$.', true], ['Hai tiếp tuyến cắt nhau tại điểm $(2; -2)$.', true], ['Diện tích miền giới hạn bởi parabol và hai tiếp tuyến bằng $\\dfrac{2}{3}$.', true], ['Tam giác tạo bởi hai tiếp tuyến và trục $Ox$ có diện tích bằng $4$.', false]], 'Diện tích tam giác là $\\dfrac{1}{2}\\cdot 2\\cdot 2 = 2$.'],
    ['Cắt mặt cầu bán kính $R = 5$ bằng một mặt phẳng cách tâm $3$ để thu được chỏm cầu chiều cao $h = 2$. Xét tính đúng sai:', [['Bán kính đáy chỏm cầu là $r = 4$.', true], ['Thể tích chỏm cầu tính bằng $\\pi\\int_3^5 (25 - x^2)\\,dx$.', true], ['Thể tích chỏm cầu bằng $\\dfrac{52\\pi}{3}$.', true], ['Thể tích chỏm cầu bằng $\\dfrac{40\\pi}{3}$.', false]], '$V = \\pi\\left[25x - \\dfrac{x^3}{3}\\right]_3^5 = \\dfrac{52\\pi}{3}$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  for (let i = 0; i < 25; i++) {
    const k = (i % 5) + 1;
    if (i < 15) {
      const a = 3 * k;
      bank.addP3(
        `Tính diện tích hình phẳng giới hạn bởi đồ thị $y = ${a}x^2$, trục $Ox$, $x = 0$ và $x = 2$ (câu ${i + 1}).`,
        8 * k, `$S = \\int_0^2 ${a}x^2\\,dx = ${8 * k}$.`, 'NHAN_BIET'
      );
    } else {
      const m = i - 14;
      bank.addP3(
        `Cho vật thể nằm giữa $x = 0$ và $x = 2$, thiết diện vuông góc $Ox$ có diện tích $S(x) = ${2 * m}x + 3$. Tính thể tích vật thể.`,
        4 * m + 6, `$V = \\int_0^2 (${2 * m}x + 3)\\,dx = ${4 * m + 6}$.`, 'NHAN_BIET'
      );
    }
  }

  for (let i = 0; i < 40; i++) {
    const k = (i % 4) + 1;
    const mode = i % 4;
    if (mode === 0) {
      // S between y = x^2 and y = 6k*x => (6k)^3 / 6 = 36 k^3
      bank.addP3(
        `Tính diện tích hình phẳng giới hạn bởi $y = x^2$ và $y = ${6 * k}x$ (bài ${i + 1}).`,
        36 * k * k * k, `$S = \\dfrac{(${6 * k})^3}{6} = ${36 * k * k * k}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // Parabolic gate width 6m, height h => S = 2/3 * 6 * h = 4h
      const h = (i % 6) + 3;
      bank.addP3(
        `Một cổng parabol có chiều rộng đáy $6\\text{ m}$ và chiều cao $${h}\\text{ m}$ (mẫu ${i + 1}). Tính diện tích mặt cổng (đơn vị m$^2$).`,
        4 * h, `$S = \\dfrac{2}{3}\\cdot 6\\cdot ${h} = ${4 * h}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Revolution of y = sqrt(a*x) on [0, b] -> V = k*pi => ask V/pi
      const a = (i % 5) + 1;
      const b = 2 + (i % 3) * 2;
      bank.addP3(
        `Quay hình phẳng giới hạn bởi $y = \\sqrt{${a}x}$, $Ox$, $x = 0$ và $x = ${b}$ quanh trục $Ox$ được khối tròn xoay có thể tích $V = k\\pi$ (câu ${i + 1}). Tìm giá trị của $k$.`,
        (a * b * b) / 2, `$V = \\pi\\int_0^{${b}} ${a}x\\,dx = ${fmtNum((a * b * b) / 2)}\\pi \\Rightarrow k = ${fmtNum((a * b * b) / 2)}$.`, 'THONG_HIEU'
      );
    } else {
      // Square cross section side sqrt(a*x) on [0, 4] -> V = 8a
      const a = i + 1;
      bank.addP3(
        `Vật thể giới hạn bởi $x = 0, x = 4$ có thiết diện vuông góc $Ox$ là hình vuông cạnh $\\sqrt{${a}x}$. Tính thể tích vật thể.`,
        8 * a, `$V = \\int_0^4 ${a}x\\,dx = 8\\cdot ${a} = ${8 * a}$.`, 'THONG_HIEU'
      );
    }
  }

  for (let i = 0; i < 12; i++) {
    const k = i + 1;
    if (i < 6) {
      // Tunnel width 6m, height k+2, length 40m => S = 4(k+2), V = 160(k+2)
      const h = k + 2;
      bank.addP3(
        `Một đường hầm dài $40\\text{ m}$ có mặt cắt parabol rộng $6\\text{ m}$, cao $${h}\\text{ m}$. Tính thể tích đất cần đào (đơn vị m$^3$).`,
        160 * h, `$S = 4\\cdot ${h} = ${4 * h}\\text{ m}^2 \\Rightarrow V = 40\\cdot ${4 * h} = ${160 * h}\\text{ m}^3$.`, 'VAN_DUNG'
      );
    } else {
      const m = i - 5;
      // Ellipse semi-axes a=m+2, b=m+1 => S = ab*pi => ask S/pi
      const a = m + 2, b = m + 1;
      bank.addP3(
        `Một bồn hoa elip có trục lớn $${2 * a}\\text{ m}$, trục nhỏ $${2 * b}\\text{ m}$ có diện tích $S = k\\pi\\text{ (m}^2\\text{)}$. Tìm $k$.`,
        a * b, `$k = a b = ${a}\\cdot ${b} = ${a * b}$.`, 'VAN_DUNG'
      );
    }
  }

  ([
    ['Thể tích phần chung của hai khối trụ bán kính $R = 3$ có hai trục cắt vuông góc bằng:', 144, '$V = \\int_{-3}^3 4(9 - z^2)\\,dz = 144$.'],
    ['Cho nêm cắt từ hình trụ bán kính $R = 3$ bởi mặt phẳng qua đường kính đáy và hợp với đáy góc $45^\\circ$. Tính thể tích nêm.', 18, '$V = \\int_{-3}^3 \\dfrac{1}{2}(9 - x^2)\\,dx = 18$.'],
    ['Một quả dưa hấu có dạng tròn xoay khi quay elip $\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1$ quanh $Ox$, có thể tích $V = k\\pi$. Tìm $k$.', 48, '$k = \\dfrac{4}{3}\\cdot 4\\cdot 9 = 48$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
