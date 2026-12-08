import { GeneratedQuestion, LessonBank, buildAreaPolygon, fmtNum, graphTag } from './helpers.ts';

export function lesson12Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(12);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 25 câu tính chất tuyến tính, cộng đoạn, Newton-Leibniz
  for (let i = 0; i < 25; i++) {
    const I1 = (i % 6) + 2;
    const I2 = ((i + 2) % 5) - 2;
    const mode = i % 5;
    if (mode === 0) {
      const k1 = (i % 3) + 2;
      const ans = k1 * I1 - I2;
      bank.addP1(
        `Cho $\\int_0^3 f(x)\\,dx = ${I1}$ và $\\int_0^3 g(x)\\,dx = ${I2}$ (câu ${i + 1}). Giá trị $\\int_0^3 [${k1}f(x) - g(x)]\\,dx$ bằng:`,
        `$${ans}$`, [`$${ans + 2}$`, `$${I1 - I2}$`, `$${k1 * I1 + I2}$`],
        `$${k1}\\cdot (${I1}) - (${I2}) = ${ans}$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      const I3 = I1 + I2;
      bank.addP1(
        `Cho $\\int_1^4 f(x)\\,dx = ${I1}$ và $\\int_4^7 f(x)\\,dx = ${I2}$ (bài ${i + 1}). Giá trị $\\int_1^7 f(x)\\,dx$ bằng:`,
        `$${I3}$`, [`$${I1 - I2}$`, `$${I2 - I1}$`, `$${I3 + 2}$`],
        `$\\int_1^7 f(x)\\,dx = \\int_1^4 f(x)\\,dx + \\int_4^7 f(x)\\,dx = ${I3}$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      const Fa = -2 + (i % 4), Fb = Fa + I1;
      bank.addP1(
        `Cho $F(x)$ là một nguyên hàm của $f(x)$ trên $[1; 5]$ biết $F(1) = ${Fa}$ và $F(5) = ${Fb}$ (mẫu ${i + 1}). Tính $\\int_1^5 f(x)\\,dx$.`,
        `$${I1}$`, [`$${-I1}$`, `$${Fa + Fb}$`, `$${I1 + 2}$`],
        `$\\int_1^5 f(x)\\,dx = F(5) - F(1) = ${Fb} - (${Fa}) = ${I1}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      const k = (i % 4) + 1;
      const total = I1 + k * 9;
      bank.addP1(
        `Cho $\\int_0^3 [f(x) + ${2 * k}x]\\,dx = ${total}$. Giá trị của $\\int_0^3 f(x)\\,dx$ bằng:`,
        `$${I1}$`, [`$${total - 3 * k}$`, `$${total + 9 * k}$`, `$${I1 + 3}$`],
        `$\\int_0^3 ${2 * k}x\\,dx = ${9 * k} \\Rightarrow \\int_0^3 f(x)\\,dx = ${total} - ${9 * k} = ${I1}$.`, 'NHAN_BIET'
      );
    } else {
      const a = (i % 3) + 1;
      const b = a + 2;
      const ans = 2 * (b - a);
      bank.addP1(
        `Nếu $\\int_${a}^${b} f(x)\\,dx = ${I1}$ thì $\\int_${b}^${a} f(x)\\,dx$ và $\\int_${a}^${b} 2\\,dx$ lần lượt bằng:`,
        `$${-I1}$ và $${ans}$`, [`$${I1}$ và $${ans}$`, `$${-I1}$ và $2$`, `$${I1}$ và $0$`],
        `Đổi cận đổi dấu tích phân: $-${I1}$; tích phân hằng số $2$ trên $[${a}; ${b}]$ bằng $${ans}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-2] 25 câu tích phân cơ bản đa thức, mũ, log, lượng giác
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const a = q;
    const b = q + 1; // 2..6
    const mode = i % 5;
    if (mode === 0) {
      const ans = a * b * b * b;
      bank.addP1(
        `Tính tích phân $I = \\int_0^{${b}} ${3 * a}x^2\\,dx$.`,
        `$${ans}$`, [`$${ans + 3}$`, `$${a * b * b}$`, `$${3 * a * b}$`],
        `$I = \\left.${a === 1 ? '' : a}x^3\\right|_0^{${b}} = ${ans}$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      bank.addP1(
        `Tính tích phân $I = \\int_1^{e^{${b}}} \\dfrac{${a}}{x}\\,dx$.`,
        `$${a * b}$`, [`$${a}$`, `$${b}$`, `$${a * b}e$`],
        `$I = \\left.${a === 1 ? '' : a}\\ln x\\right|_1^{e^{${b}}} = ${a * b}$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      bank.addP1(
        `Tính tích phân $I = \\int_0^1 e^{${b}x}\\,dx$.`,
        `$\\dfrac{e^{${b}} - 1}{${b}}$`, [`$e^{${b}} - 1$`, `$${b}(e^{${b}} - 1)$`, `$\\dfrac{e^{${b}}}{${b}}$`],
        `$I = \\left.\\dfrac{1}{${b}}e^{${b}x}\\right|_0^1 = \\dfrac{e^{${b}} - 1}{${b}}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      bank.addP1(
        `Tính tích phân $I = \\int_0^{\\pi/2} ${a + 1}\\sin x\\,dx$.`,
        `$${a + 1}$`, [`$0$`, `$-${a + 1}$`, `$${2 * (a + 1)}$`],
        `$I = \\left.-${a + 1}\\cos x\\right|_0^{\\pi/2} = ${a + 1}$.`, 'NHAN_BIET'
      );
    } else {
      bank.addP1(
        `Tính tích phân $I = \\int_0^{\\pi/4} \\dfrac{${a + 1}}{\\cos^2 x}\\,dx$.`,
        `$${a + 1}$`, [`$${2 * (a + 1)}$`, `$0$`, `$\\dfrac{${a + 1}\\sqrt{2}}{2}$`],
        `$I = \\left.${a + 1}\\tan x\\right|_0^{\\pi/4} = ${a + 1}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-3] 25 câu đọc tích phân từ hình vẽ/đồ thị & toán thực tế cơ bản
  for (let i = 0; i < 10; i++) {
    const h = i + 2;
    const tag = graphTag({
      kind: 'axes',
      xMin: -1, xMax: 5, yMin: -1, yMax: h + 3,
      polygons: [{ pts: [[0, 0], [4, 0], [4, h + 2], [0, 2]], fill: 'rgba(37,99,235,0.2)', stroke: '#2563eb' }],
      curves: [{ type: 'linear', m: h / 4, b: 2, color: '#2563eb' }],
      caption: `Hình thang cong dưới y = f(x) trên [0; 4]`,
    });
    const area = 2 * (2 + h + 2); // 0.5*(2 + h+2)*4 = 2*(h+4)
    bank.addP1(
      `Cho đường thẳng $y = f(x) \\ge 0$ trên $[0; 4]$ với phần hình thang tô màu như hình vẽ có hai đáy bằng $2$ và $${h + 2}$:${tag}Giá trị tích phân $\\int_0^4 f(x)\\,dx$ bằng:`,
      `$${area}$`, [`$${area + 4}$`, `$${area / 2}$`, `$${4 * h}$`],
      `Vì $f(x) \\ge 0$ trên $[0; 4]$, $\\int_0^4 f(x)\\,dx$ bằng diện tích hình thang: $\\dfrac{(2 + ${h + 2})\\cdot 4}{2} = ${area}$.`, 'NHAN_BIET'
    );
  }
  for (let i = 0; i < 15; i++) {
    const v0 = 8 + i;
    const a0 = 2 + (i % 3) * 2;
    const tEnd = 4;
    const dist = v0 * tEnd + 0.5 * a0 * tEnd * tEnd;
    bank.addP1(
      `Một xe ô tô chạy thẳng với vận tốc $v(t) = ${v0} + ${a0}t\\text{ (m/s)}$ (mẫu ${i + 1}). Quãng đường ô tô đi được trong $4$ giây đầu tiên ($t \\in [0; 4]$) là:`,
      `$${dist}\\text{ m}$`, [`$${dist + 8}\\text{ m}$`, `$${v0 * tEnd}\\text{ m}$`, `$${dist - 6}\\text{ m}$`],
      `$S = \\int_0^4 (${v0} + ${a0}t)\\,dt = \\left.(${v0}t + ${a0 / 2}t^2)\\right|_0^4 = ${dist}\\text{ m}$.`, 'NHAN_BIET'
    );
  }

  // [P1-TH-1] 35 câu kỹ thuật tích phân: hàm hợp bậc nhất, tách phân thức, trị tuyệt đối, chẵn/lẻ, hàm 2 nhánh, đổi biến
  for (let i = 0; i < 35; i++) {
    const q = Math.floor(i / 7) + 1; // 1..5
    const a = q;
    const b = q + 1; // 2..6
    const mode = i % 7;
    if (mode === 0) {
      const ans = a;
      bank.addP1(
        `Tính tích phân $I = \\int_0^2 ${a === 1 ? '' : a}|x - 1|\\,dx$.`,
        `$${ans}$`, [`$0$`, `$${2 * ans}$`, `$${fmtNum(ans / 2)}$`],
        `$I = ${a}\\left(\\int_0^1 (1 - x)\\,dx + \\int_1^2 (x - 1)\\,dx\\right) = ${ans}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      const k = q + 1; // 2..6
      const Ival = k * 4 + 2;
      bank.addP1(
        `Cho $\\int_0^{${2 * k}} f(x)\\,dx = ${Ival * k}$. Giá trị của tích phân $I = \\int_0^2 f(${k}x)\\,dx$ bằng:`,
        `$${Ival}$`, [`$${Ival * k}$`, `$${Ival * k * k}$`, `$${Ival + k}$`],
        `Đặt $t = ${k}x \\Rightarrow I = \\dfrac{1}{${k}}\\int_0^{${2 * k}} f(t)\\,dt = ${Ival}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      bank.addP1(
        `Tính tích phân $I = \\int_1^2 \\dfrac{${b}x + ${a}}{x}\\,dx$.`,
        `$${b} + ${a === 1 ? '' : a}\\ln 2$`, [`$${b} - ${a === 1 ? '' : a}\\ln 2$`, `$${b + a} + \\ln 2$`, `$${2 * b} + \\ln 2$`],
        `$I = \\int_1^2 \\left(${b} + \\dfrac{${a}}{x}\\right)dx = ${b} + ${a === 1 ? '' : a}\\ln 2$.`, 'THONG_HIEU'
      );
    } else if (mode === 3) {
      const k = q;
      const ans = 4 + k;
      bank.addP1(
        `Cho hàm số $f(x) = \\begin{cases} 2x + ${k} & \\text{khi } x \\ge 1 \\\\ 3x^2 & \\text{khi } x < 1 \\end{cases}$. Giá trị tích phân $\\int_0^2 f(x)\\,dx$ bằng:`,
        `$${ans}$`, [`$${ans + 2}$`, `$${ans - 1}$`, `$${ans + 3}$`],
        `$\\int_0^1 3x^2\\,dx + \\int_1^2 (2x + ${k})\\,dx = 1 + ${3 + k} = ${ans}$.`, 'THONG_HIEU'
      );
    } else if (mode === 4) {
      bank.addP1(
        `Biết $\\int_0^1 \\dfrac{${b}x}{x^2 + 1}\\,dx = m\\ln 2$. Giá trị của $m$ bằng:`,
        `$${fmtNum(b / 2)}$`, [`$${b}$`, `$${2 * b}$`, `$-${fmtNum(b / 2)}$`],
        `$\\left.${fmtNum(b / 2)}\\ln(x^2 + 1)\\right|_0^1 = ${fmtNum(b / 2)}\\ln 2$.`, 'THONG_HIEU'
      );
    } else if (mode === 5) {
      const c = q + 1;
      const tex = c % 3 === 0 ? `$${(26 * c) / 3}$` : `$\\dfrac{${26 * c}}{3}$`;
      bank.addP1(
        `Tính tích phân $I = \\int_0^4 ${c}\\sqrt{2x + 1}\\,dx$.`,
        tex, [`$${13 * c}$`, `$${9 * c}$`, `$\\dfrac{${13 * c}}{3}$`],
        `$I = \\left.${c}\\dfrac{(2x + 1)^{3/2}}{3}\\right|_0^4 = ${tex.slice(1, -1)}$.`, 'THONG_HIEU'
      );
    } else {
      const m = b + a;
      bank.addP1(
        `Biết $\\int_0^{\\pi/2} (${a}\\sin x + k\\cos x)\\,dx = ${m + 1}$. Giá trị của $k$ bằng:`,
        `$${b + 1}$`, [`$${b}$`, `$${b + 2}$`, `$${m}$`],
        `$${a}(1) + k(1) = ${m + 1} \\Rightarrow k = ${b + 1}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-TH-2] 20 câu đọc đồ thị vận tốc/hàm số có miền âm & dương + toán thực tế thông hiểu
  for (let i = 0; i < 10; i++) {
    const a = i + 2;
    const tag = graphTag({
      kind: 'axes',
      xMin: -1, xMax: 5, yMin: -a - 1, yMax: a + 1,
      polygons: [
        { pts: [[0, 0], [2, 0], [2, a]], fill: 'rgba(22,163,74,0.2)', stroke: '#16a34a' },
        { pts: [[2, 0], [4, 0], [4, -a]], fill: 'rgba(220,38,38,0.2)', stroke: '#dc2626' },
      ],
      curves: [{ type: 'polyline', pts: [[0, 0], [2, a], [2, 0], [2, -a]], color: '#2563eb' }],
      caption: `Đồ thị v(t) theo thời gian (đơn vị m/s)`,
    });
    // Actually use continuous piecewise line (0,0)->(2,a)->(4,0) for total distance = 2a, and compare with signed area!
    const tag2 = graphTag({
      kind: 'axes',
      xMin: -1, xMax: 5, yMin: -a - 1, yMax: a + 1,
      polygons: [
        { pts: [[0, 0], [2, a], [2, 0]], fill: 'rgba(37,99,235,0.2)', stroke: '#2563eb' },
        { pts: [[2, 0], [4, -a], [4, 0]], fill: 'rgba(220,38,38,0.2)', stroke: '#dc2626' },
      ],
      curves: [{ type: 'polyline', pts: [[0, 0], [2, a], [2, -a], [4, 0]], color: '#1d4ed8' }],
      caption: `Hai tam giác vuông đối xứng (chiều cao ${a})`,
    });
    bank.addP1(
      `Cho đồ thị hàm số $y = f(x)$ gồm hai tam giác vuông cạnh góc vuông $2$ và $${a}$ như hình vẽ (miền trên $Ox$ có diện tích bằng miền dưới $Ox$):${tag2}Giá trị của $\\int_0^4 |f(x)|\\,dx$ và $\\int_0^4 f(x)\\,dx$ lần lượt bằng:`,
      `$${2 * a}$ và $0$`, [`$0$ và $${2 * a}$`, `$${a}$ và $0$`, `$${2 * a}$ và $${2 * a}$`],
      `Tổng diện tích hai miền là $\\dfrac{1}{2}\\cdot 2\\cdot ${a} + \\dfrac{1}{2}\\cdot 2\\cdot ${a} = ${2 * a}$; còn $\\int_0^4 f(x)\\,dx = ${a} - ${a} = 0$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const rate = 60 + i * 10;
    const ans = rate * 4;
    bank.addP1(
      `Một bồn nước nhận nước với lưu lượng $q(t) = ${rate} + 20(t - 2)\\text{ (lít/phút)}$ (lô ${i + 1}). Tổng lượng nước bơm được trong $4$ phút đầu tiên ($t \\in [0; 4]$) là:`,
      `$${ans}$ lít`, [`$${ans - 40}$ lít`, `$${ans + 40}$ lít`, `$${rate * 2}$ lít`],
      `$\\int_0^4 [${rate} + 20(t - 2)]\\,dt = ${rate}\\cdot 4 + 0 = ${ans}$ lít.`, 'THONG_HIEU'
    );
  }

  // [P1-VD-1] 22 câu Vận dụng (tích phân từng phần, hàm ẩn tích phân, công thức chẵn/lẻ f(x)+f(a-x), quãng đường đổi chiều)
  for (let i = 0; i < 10; i++) {
    const k = i + 1;
    // int_0^4 (t^2 - 4t + 3) dt = 4/3 + 4/3 + 4/3 = 4 -> multiply by k => 4k
    bank.addP1(
      `Một chất điểm chuyển động thẳng với vận tốc $v(t) = ${k}(t^2 - 4t + 3)\\text{ (m/s)}$ (thí nghiệm ${k}). Tổng quãng đường chất điểm đi được từ $t = 0$ đến $t = 4$ giây là:`,
      `$${4 * k}\\text{ m}$`, [`$${fmtNum((4 * k) / 3)}\\text{ m}$`, `$${2 * k}\\text{ m}$`, `$${6 * k}\\text{ m}$`],
      `$S = \\int_0^4 |v(t)|\\,dt = ${k}\\left(\\int_0^1 (t^2-4t+3)\\,dt - \\int_1^3 (t^2-4t+3)\\,dt + \\int_3^4 (t^2-4t+3)\\,dt\\right) = ${4 * k}\\text{ m}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Tính tích phân $I = \\int_1^e x\\ln x\\,dx$.', '$\\dfrac{e^2 + 1}{4}$', ['$\\dfrac{e^2 - 1}{4}$', '$\\dfrac{e^2 + 1}{2}$', '$\\dfrac{e^2}{4}$'], 'Từng phần $u = \\ln x, dv = x\\,dx \\Rightarrow I = \\dfrac{e^2 + 1}{4}$.'],
    ['Tính tích phân $I = \\int_0^1 (x + 1)e^x\\,dx$.', '$e$', ['$e - 1$', '$e + 1$', '$2e - 1$'], 'Nguyên hàm là $x e^x \\Rightarrow I = 1\\cdot e - 0 = e$.'],
    ['Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ thỏa $f(x) + f(2 - x) = 4x^2 - 8x + 6$. Tính $\\int_0^2 f(x)\\,dx$.', '$\\dfrac{10}{3}$', ['$\\dfrac{20}{3}$', '$\\dfrac{8}{3}$', '$4$'], '$2\\int_0^2 f(x)\\,dx = \\int_0^2 (4x^2 - 8x + 6)\\,dx = \\dfrac{20}{3} \\Rightarrow I = \\dfrac{10}{3}$.'],
    ['Biết $\\int_1^2 \\dfrac{dx}{x(x + 1)} = \\ln\\dfrac{a}{b}$ với $\\dfrac{a}{b}$ tối giản. Tính $a + b$.', '$7$', ['$5$', '$6$', '$8$'], '$\\left.\\ln\\dfrac{x}{x + 1}\\right|_1^2 = \\ln\\dfrac{4}{3} \\Rightarrow a + b = 7$.'],
    ['Cho $\\int_0^{\\pi/2} \\sin^2 x\\,dx = \\dfrac{\\pi}{a}$. Giá trị của $a$ là:', '$4$', ['$2$', '$8$', '$6$'], '$\\int_0^{\\pi/2} \\dfrac{1 - \\cos 2x}{2}\\,dx = \\dfrac{\\pi}{4} \\Rightarrow a = 4$.'],
    ['Cho $\\int_0^1 f(x)\\,dx = 2$ và $\\int_0^3 f(x)\\,dx = 8$. Tính $I = \\int_{-1}^1 f(|2x - 1|)\\,dx$.', '$5$', ['$6$', '$4$', '$8$'], 'Tách tại $x = 0{,}5$: $\\int_{-1}^{0{,}5} f(1 - 2x)\\,dx + \\int_{0{,}5}^1 f(2x - 1)\\,dx = \\dfrac{1}{2}\\int_0^3 f(t)\\,dt + \\dfrac{1}{2}\\int_0^1 f(t)\\,dt = 4 + 1 = 5$.'],
    ['Một nhà máy có công suất tiêu thụ $P(t) = 100 + 20\\sin\\left(\\dfrac{\\pi t}{12}\\right)$ kW ($0 \\le t \\le 24$). Tổng điện năng tiêu thụ trong $12$ giờ đầu là:', '$1200 + \\dfrac{480}{\\pi}\\text{ kWh}$', ['$1200\\text{ kWh}$', '$2400\\text{ kWh}$', '$1200 - \\dfrac{480}{\\pi}\\text{ kWh}$'], '$\\int_0^{12} \\left(100 + 20\\sin\\dfrac{\\pi t}{12}\\right)dt = 1200 + \\dfrac{480}{\\pi}\\text{ kWh}$.'],
    ['Cho $f(x)$ là hàm liên tục trên $[-2; 2]$ và chẵn, biết $\\int_0^2 f(x)\\,dx = 5$. Giá trị $\\int_{-2}^2 \\dfrac{f(x)}{1 + 2^x}\\,dx$ bằng:', '$5$', ['$10$', '$2{,}5$', '$0$'], 'Đặt $t = -x$: $2I = \\int_{-2}^2 f(x)\\,dx = 10 \\Rightarrow I = 5$.'],
    ['Tốc độ tăng chi phí bảo trì máy sau $t$ năm là $M\'(t) = 3t^2 + 4t + 10$ (triệu/năm). Tổng chi phí bảo trì trong $3$ năm đầu ($t \\in [0; 3]$) là:', '$75$ triệu', ['$65$ triệu', '$85$ triệu', '$55$ triệu'], '$\\int_0^3 (3t^2 + 4t + 10)\\,dt = 27 + 18 + 30 = 75$ triệu.'],
    ['Biết $\\int_0^1 \\dfrac{x\\,dx}{(x + 1)^2} = \\ln 2 - \\dfrac{1}{a}$. Giá trị của $a$ bằng:', '$2$', ['$4$', '$1$', '$3$'], '$\\int_0^1 \\left(\\dfrac{1}{x + 1} - \\dfrac{1}{(x + 1)^2}\\right)dx = \\ln 2 - \\dfrac{1}{2} \\Rightarrow a = 2$.'],
    ['Cho $\\int_0^4 x f\'(x)\\,dx = 10$ và $f(4) = 5$. Giá trị của $\\int_0^4 f(x)\\,dx$ bằng:', '$10$', ['$20$', '$15$', '$5$'], 'Từng phần: $\\left.x f(x)\\right|_0^4 - \\int_0^4 f(x)\\,dx = 10 \\Rightarrow 20 - \\int_0^4 f(x)\\,dx = 10 \\Rightarrow I = 10$.'],
    ['Cho hàm $f(x)$ liên tục trên $\\mathbb{R}$ thỏa $\\int_0^{\\pi/2} f(\\sin x)\\cos x\\,dx = 7$. Tính $\\int_0^1 f(t)\\,dt$.', '$7$', ['$14$', '$3{,}5$', '$0$'], 'Đặt $t = \\sin x \\Rightarrow \\int_0^1 f(t)\\,dt = 7$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Cho $f(x)$ có đạo hàm liên tục trên $[0; 1]$ thỏa $f(1) = 0$, $\\int_0^1 [f\'(x)]^2\\,dx = 7$ và $\\int_0^1 x^2 f(x)\\,dx = \\dfrac{1}{3}$. Tính $\\int_0^1 f(x)\\,dx$.', '$\\dfrac{7}{4}$', ['$\\dfrac{7}{3}$', '$1$', '$\\dfrac{5}{4}$'], 'Từng phần $\\int_0^1 x^2 f(x)\\,dx = -\\dfrac{1}{3}\\int_0^1 x^3 f\'(x)\\,dx = \\dfrac{1}{3} \\Rightarrow \\int_0^1 (f\'(x) + 7x^3)^2 dx = 0 \\Rightarrow f\'(x) = -7x^3 \\Rightarrow f(x) = \\dfrac{7}{4}(1 - x^4) \\Rightarrow \\int_0^1 f(x)\\,dx = \\dfrac{7}{4}(1 - \\dfrac{1}{5}) = \\dfrac{7}{5}$!'],
    ['Cho $f(x)$ liên tục trên $[0; 1]$ thỏa $f(x) + 2f(1 - x) = 3x$. Tính $\\int_0^1 f(x)\\,dx$.', '$\\dfrac{1}{2}$', ['$1$', '$\\dfrac{3}{2}$', '$\\dfrac{1}{3}$'], 'Lấy tích phân hai vế trên $[0; 1]$: $3\\int_0^1 f(x)\\,dx = \\dfrac{3}{2} \\Rightarrow I = \\dfrac{1}{2}$.'],
    ['Tính tích phân $I = \\int_0^{\\pi/4} \\dfrac{\\sin x + \\cos x}{3 + \\sin 2x}\\,dx$.', '$\\dfrac{1}{4}\\ln 3$', ['$\\dfrac{1}{2}\\ln 3$', '$\\dfrac{1}{4}\\ln 2$', '$\\ln 3$'], 'Đặt $t = \\sin x - \\cos x \\in [-1; 0]$, $\\sin 2x = 1 - t^2$: $I = \\int_{-1}^0 \\dfrac{dt}{4 - t^2} = \\dfrac{1}{4}\\ln 3$.'],
    ['Cho $f(x)$ thỏa $f(x) = x^2 + \\int_0^1 x f(t)\\,dt$ với mọi $x$. Tính $\\int_0^1 f(x)\\,dx$.', '$\\dfrac{2}{3}$', ['$\\dfrac{1}{3}$', '$1$', '$\\dfrac{4}{3}$'], 'Đặt $a = \\int_0^1 f(t)\\,dt \\Rightarrow f(x) = x^2 + a x \\Rightarrow a = \\dfrac{1}{3} + \\dfrac{a}{2} \\Rightarrow a = \\dfrac{2}{3}$.'],
    ['Cho $f(x)$ liên tục trên $\\mathbb{R}$ có $f(0) = 1$ và $f(x) + 2x f(x^2) = 3x^2 + 1$. Tính $\\int_0^1 f(x)\\,dx$.', '$1$', ['$2$', '$\\dfrac{3}{2}$', '$\\dfrac{1}{2}$'], 'Lấy tích phân trên $[0; 1]$: $\\int_0^1 f(x)\\,dx + \\int_0^1 f(u)\\,du = 2 \\Rightarrow 2I = 2 \\Rightarrow I = 1$.'],
    ['Biết $\\int_1^2 \\dfrac{\\ln x}{x^2}\\,dx = \\dfrac{1}{a} - \\dfrac{\\ln 2}{b}$ ($a, b \\in \\mathbb{Z}^+$). Tổng $a + b$ bằng:', '$4$', ['$3$', '$6$', '$5$'], 'Từng phần $u = \\ln x, dv = x^{-2}dx \\Rightarrow \\left.-\\dfrac{\\ln x + 1}{x}\\right|_1^2 = \\dfrac{1}{2} - \\dfrac{\\ln 2}{2} \\Rightarrow a = 2, b = 2 \\Rightarrow a + b = 4$.'],
    ['Cho $f(x)$ có đạo hàm liên tục trên $[0; 2]$ thỏa $\\int_0^2 x f\'(x)\\,dx = 6$ và $f(2) = 5$. Giá trị $\\int_0^2 f(x)\\,dx$ bằng:', '$4$', ['$10$', '$6$', '$2$'], '$2f(2) - \\int_0^2 f(x)\\,dx = 6 \\Rightarrow 10 - I = 6 \\Rightarrow I = 4$.'],
    ['Hàm $f(x)$ liên tục trên $\\mathbb{R}$ thỏa $\\int_0^x f(t)\\,dt = e^{2x} - 1$. Giá trị của $f(\\ln 2)$ bằng:', '$8$', ['$4$', '$2$', '$16$'], 'Đạo hàm hai vế: $f(x) = 2e^{2x} \\Rightarrow f(\\ln 2) = 2\\cdot 4 = 8$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP1('Cho $f(x)$ có đạo hàm liên tục trên $[0; 1]$ thỏa $f(1) = 0$, $\\int_0^1 [f\'(x)]^2\\,dx = 7$ và $\\int_0^1 x^2 f(x)\\,dx = \\dfrac{1}{3}$. Giá trị của $\\int_0^1 f(x)\\,dx$ bằng:', '$\\dfrac{7}{5}$', ['$\\dfrac{7}{4}$', '$\\dfrac{7}{3}$', '$1$'], 'Dùng BĐT Cauchy-Schwarz từ $\\int_0^1 x^3 f\'(x)\\,dx = -1$ tìm được $f\'(x) = -7x^3$, suy ra $f(x) = \\dfrac{7}{4}(1 - x^4)$ và $\\int_0^1 f(x)\\,dx = \\dfrac{7}{5}$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  for (let i = 0; i < 20; i++) {
    const I1 = i + 2;
    const I2 = (i % 5) - 2;
    bank.addP2(
      `Cho hai hàm số $f(x), g(x)$ liên tục trên $\\mathbb{R}$ thỏa $\\int_0^2 f(x)\\,dx = ${I1}$ và $\\int_0^2 g(x)\\,dx = ${I2}$ (bài ${i + 1}). Xét tính đúng sai:`,
      [
        [`$\\int_0^2 [f(x) + g(x)]\\,dx = ${I1 + I2}$.`, true],
        [`$\\int_2^0 f(x)\\,dx = ${-I1}$.`, true],
        [`$\\int_0^2 [3f(x) - 2g(x)]\\,dx = ${3 * I1 - 2 * I2}$.`, true],
        [`$\\int_0^2 f(x)g(x)\\,dx = ${I1 * I2}$.`, false],
      ],
      `Tích phân của tích không bằng tích các tích phân.`, 'NHAN_BIET'
    );
  }

  for (let i = 0; i < 15; i++) {
    const a = (i % 4) + 1;
    const b = i + 2;
    if (i % 2 === 0) {
      bank.addP2(
        `Cho tích phân $I = \\int_1^2 \\dfrac{${2 * a}x^2 - ${b}}{x}\\,dx$. Xét tính đúng sai:`,
        [
          [`$\\dfrac{${2 * a}x^2 - ${b}}{x} = ${2 * a}x - \\dfrac{${b}}{x}$ trên $[1; 2]$.`, true],
          [`Một nguyên hàm của hàm dưới dấu tích phân là $${a === 1 ? '' : a}x^2 - ${b}\\ln x$.`, true],
          [`Giá trị của $I = ${3 * a} - ${b}\\ln 2$.`, true],
          [`$I = ${4 * a} - ${b}\\ln 2$.`, false],
        ],
        `$I = ${a}(4 - 1) - ${b}\\ln 2 = ${3 * a} - ${b}\\ln 2$.`, 'THONG_HIEU'
      );
    } else {
      bank.addP2(
        `Một chất điểm chuyển động thẳng với vận tốc $v(t) = ${a}(3t^2 - 6t)\\text{ (m/s)}$, $t \\ge 0$ (mẫu ${i + 1}). Xét tính đúng sai:`,
        [
          [`Độ dịch chuyển từ $t = 0$ đến $t = 3$ bằng $\\int_0^3 v(t)\\,dt = 0\\text{ m}$.`, true],
          [`Trên $(0; 2)$, chất điểm đi theo chiều âm vì $v(t) < 0$.`, true],
          [`Tổng quãng đường đi được trong $3$ giây đầu là $${8 * a}\\text{ m}$.`, true],
          [`Tại $t = 2$, chất điểm quay về vị trí xuất phát.`, false],
        ],
        `$\\int_0^2 v(t)\\,dt = -${4 * a}\\text{ m}$, nên tại $t = 2$ chất điểm cách vị trí đầu $${4 * a}\\text{ m}$.`, 'THONG_HIEU'
      );
    }
  }
  for (let i = 0; i < 10; i++) {
    const c = i + 1;
    bank.addP2(
      `Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ có đạo hàm liên tục trên $[0; 3]$ thỏa $f(0) = ${c}, f(3) = ${c + 6}$. Xét tính đúng sai:`,
      [
        [`$\\int_0^3 f\'(x)\\,dx = 6$.`, true],
        [`$\\int_0^3 [f\'(x) + 2]\\,dx = 12$.`, true],
        [`Nếu $f(x)$ đồng biến trên $[0; 3]$ thì $\\int_0^3 |f\'(x)|\\,dx = 6$.`, true],
        [`Giá trị $\\int_0^3 f(x)\\,dx$ luôn xác định duy nhất bằng $12$.`, false],
      ],
      `Không đủ thông tin xác định $\\int_0^3 f(x)\\,dx$.`, 'THONG_HIEU'
    );
  }

  for (let i = 0; i < 11; i++) {
    const k = i + 1;
    bank.addP2(
      `Cho tích phân $I = \\int_0^1 (x + ${k})e^x\\,dx$. Xét tính đúng sai:`,
      [
        [`Đặt $u = x + ${k}, dv = e^x\\,dx$ thì $I = \\left.(x + ${k})e^x\\right|_0^1 - \\int_0^1 e^x\\,dx$.`, true],
        [`Giá trị $I = ${k}e - ${k - 1}$.`, true],
        [`$\\int_0^1 (x + ${k + 1})e^x\\,dx = ${k + 1}e - ${k}$.`, true],
        [`$I = ${k + 1}e$.`, false],
      ],
      `$I = (${k + 1}e - ${k}) - (e - 1) = ${k}e - ${k - 1}$.`, 'VAN_DUNG'
    );
  }

  ([
    ['Cho $f(x)$ liên tục trên $[0; 1]$ thỏa $f(x) + 2f(1 - x) = 3x$. Xét tính đúng sai:', [['$\\int_0^1 f(1 - x)\\,dx = \\int_0^1 f(x)\\,dx$.', true], ['$3\\int_0^1 f(x)\\,dx = \\dfrac{3}{2}$.', true], ['$\\int_0^1 f(x)\\,dx = \\dfrac{1}{2}$.', true], ['$f(0) + f(1) = 2$.', false]], '$f(0) + 2f(1) = 0$ và $f(1) + 2f(0) = 3 \\Rightarrow f(0) + f(1) = 1$.'],
    ['Cho $f(x) = x^2 + \\int_0^1 x f(t)\\,dt$. Xét tính đúng sai:', [['$\\int_0^1 f(t)\\,dt = \\dfrac{2}{3}$.', true], ['$f(x) = x^2 + \\dfrac{2}{3}x$.', true], ['$f(1) = \\dfrac{5}{3}$.', true], ['$f(0) = \\dfrac{2}{3}$.', false]], '$f(0) = 0$.'],
    ['Cho hàm $f(x)$ liên tục trên $\\mathbb{R}$ thỏa $\\int_0^x f(t)\\,dt = e^{2x} - 1$. Xét tính đúng sai:', [['$f(x) = 2e^{2x}$.', true], ['$f(0) = 2$.', true], ['$\\int_0^{\\ln 2} f(x)\\,dx = 3$.', true], ['$f(\\ln 2) = 4$.', false]], '$f(\\ln 2) = 2\\cdot 4 = 8$.'],
    ['Cho $f(x)$ liên tục trên $\\mathbb{R}$ thỏa $f(x) + 2x f(x^2) = 3x^2 + 1$. Xét tính đúng sai:', [['$\\int_0^1 2x f(x^2)\\,dx = \\int_0^1 f(t)\\,dt$.', true], ['$\\int_0^1 f(x)\\,dx = 1$.', true], ['Nếu $f(0) = 1$ thì $f(1) = \\dfrac{4}{3}$.', true], ['$\\int_0^1 (3x^2 + 1)\\,dx = 3$.', false]], '$\\int_0^1 (3x^2 + 1)\\,dx = 2$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  for (let i = 0; i < 25; i++) {
    const a = (i % 4) + 1;
    const b = (i % 5) + 2;
    if (i < 15) {
      const f1 = 4 + i;
      bank.addP3(
        `Cho $\\int_1^4 f(x)\\,dx = ${f1}$. Tính tích phân $I = \\int_1^4 [${a}f(x) - ${b}]\\,dx$.`,
        a * f1 - 3 * b, `$I = ${a}(${f1}) - ${b}(4 - 1) = ${a * f1 - 3 * b}$.`, 'NHAN_BIET'
      );
    } else {
      const k = i - 14;
      const tEnd = 4;
      const ans = k * tEnd * tEnd + 2 * tEnd;
      bank.addP3(
        `Một vật chuyển động thẳng với vận tốc $v(t) = ${2 * k}t + 2\\text{ (m/s)}$ (xe ${k}). Quãng đường vật đi được trong $4$ giây đầu tiên (từ $t = 0$ đến $t = 4$, đơn vị m) là:`,
        ans, `$S = \\left.(${k}t^2 + 2t)\\right|_0^4 = ${ans}$.`, 'NHAN_BIET'
      );
    }
  }

  for (let i = 0; i < 40; i++) {
    const q = Math.floor(i / 4) + 1; // 1..10
    const a = q;
    const b = (i % 4) + 2;
    const mode = i % 4;
    if (mode === 0) {
      bank.addP3(
        `Tính tích phân $I = \\int_0^2 ${a === 1 ? '' : a}|2x - 2|\\,dx$.`,
        2 * a, `$I = ${2 * a}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      const k = q + 1; // 2..11
      const ans = a + b * 2;
      bank.addP3(
        `Cho $\\int_0^{${3 * k}} f(x)\\,dx = ${ans * k}$. Tính $I = \\int_0^3 f(${k}x)\\,dx$.`,
        ans, `$I = \\dfrac{${ans * k}}{${k}} = ${ans}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      bank.addP3(
        `Tính tích phân $I = \\int_1^e \\dfrac{${a} + ${b}\\ln x}{x}\\,dx$ (viết kết quả dạng số thập phân).`,
        Number((a + b / 2).toFixed(4)), `Đặt $t = \\ln x$: $\\int_0^1 (${a} + ${b}t)\\,dt = ${a + b / 2}$.`, 'THONG_HIEU'
      );
    } else {
      const p = q + 1;
      bank.addP3(
        `Cho hàm $f(x) = \\begin{cases} 2x + ${p} & \\text{khi } x \\ge 1 \\\\ 3x^2 & \\text{khi } x < 1 \\end{cases}$. Tính $\\int_0^2 f(x)\\,dx$.`,
        4 + p, `$1 + (3 + ${p}) = ${4 + p}$.`, 'THONG_HIEU'
      );
    }
  }

  for (let i = 0; i < 12; i++) {
    const k = i + 1;
    if (i < 6) {
      bank.addP3(
        `Chất điểm chuyển động thẳng với vận tốc $v(t) = ${k}(t^2 - 4t + 3)\\text{ (m/s)}$. Tính tổng quãng đường đi được trong $4$ giây đầu (lần thử ${k}, đơn vị m).`,
        4 * k, `$S = 4\\cdot ${k} = ${4 * k}$.`, 'VAN_DUNG'
      );
    } else {
      const m = i - 5;
      bank.addP3(
        `Cho $\\int_0^4 x f\'(x)\\,dx = ${4 * m + 2}$ và $f(4) = ${m + 5}$. Tính $\\int_0^4 f(x)\\,dx$.`,
        4 * (m + 5) - (4 * m + 2), `$4f(4) - \\int_0^4 x f\'(x)\\,dx = ${4 * (m + 5) - (4 * m + 2)}$.`, 'VAN_DUNG'
      );
    }
  }

  ([
    ['Cho $f(x)$ liên tục trên $[0; 1]$ thỏa $f(x) + 3f(1 - x) = 4x$. Tính $\\int_0^1 f(x)\\,dx$.', 0.5, '$4I = 2 \\Rightarrow I = 0{,}5$.'],
    ['Cho $f(x)$ liên tục trên $\\mathbb{R}$ thỏa $f(x) + 2x f(x^2) = 6x^2 + 2$. Tính $\\int_0^1 f(x)\\,dx$.', 2, '$2I = \\int_0^1 (6x^2 + 2)\\,dx = 4 \\Rightarrow I = 2$.'],
    ['Cho hàm $f(x)$ liên tục trên $\\mathbb{R}$ thỏa $\\int_0^x f(t)\\,dt = e^{2x} - 1$. Tính $f(\\ln 3)$.', 18, '$f(x) = 2e^{2x} \\Rightarrow f(\\ln 3) = 2\\cdot 9 = 18$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
