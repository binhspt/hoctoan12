import { GeneratedQuestion, LessonBank, fmtNum, fmtPlane, fmtVec, graphTag } from './helpers.ts';

export function lesson15Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(15);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 25 câu đọc VTCP, điểm thuộc đường thẳng từ PT tham số & chính tắc
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const a = q;
    const b = q + 1;
    const c = q + 2;
    const mode = i % 5;
    if (mode === 0) {
      bank.addP1(
        `Trong không gian $Oxyz$, một vectơ chỉ phương của đường thẳng $d: \\dfrac{x - ${a}}{${b}} = \\dfrac{y + 1}{-${c}} = \\dfrac{z - 2}{${a}}$ là:`,
        `$\\vec{u} = (${b}; -${c}; ${a})$`,
        [`$\\vec{u} = (${a}; -1; 2)$`, `$\\vec{u} = (${b}; ${c}; ${a})$`, `$\\vec{u} = (-${a}; 1; -2)$`],
        `Từ phương trình chính tắc $\\dfrac{x - x_0}{a} = \\dfrac{y - y_0}{b} = \\dfrac{z - z_0}{c}$, VTCP là $(${b}; -${c}; ${a})$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      bank.addP1(
        `Trong không gian $Oxyz$, cho đường thẳng $d: \\begin{cases} x = ${a} + ${b}t \\\\ y = 2 - ${c}t \\\\ z = -1 + ${a}t \\end{cases}$. Điểm nào sau đây nằm trên $d$?`,
        `$M(${a}; 2; -1)$`,
        [`$N(${b}; -${c}; ${a})$`, `$P(-${a}; -2; 1)$`, `$Q(${a + 1}; 2; -1)$`],
        `Cho $t = 0$ thu được điểm $M(${a}; 2; -1) \\in d$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      bank.addP1(
        `Trong không gian $Oxyz$, một vectơ chỉ phương của đường thẳng $\\Delta: \\begin{cases} x = 1 - ${a}t \\\\ y = 3 + ${b}t \\\\ z = ${c}t \\end{cases}$ là:`,
        `$\\vec{u} = (-${a}; ${b}; ${c})$`,
        [`$\\vec{u} = (1; 3; 0)$`, `$\\vec{u} = (${a}; ${b}; ${c})$`, `$\\vec{u} = (1; -${a}; ${b})$`],
        `Hệ số của tham số $t$ là $(- ${a}; ${b}; ${c})$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      bank.addP1(
        `Điểm nào thuộc đường thẳng $d: \\dfrac{x - 1}{${a}} = \\dfrac{y + 2}{${b}} = \\dfrac{z}{-${c}}$?`,
        `$A(${1 + a}; ${-2 + b}; -${c})$`,
        [`$B(${a}; ${b}; -${c})$`, `$C(1; 2; 0)$`, `$D(${1 + a}; -2; 0)$`],
        `Thay $A(${1 + a}; ${-2 + b}; -${c})$ vào cả ba phân số đều bằng $1$.`, 'NHAN_BIET'
      );
    } else {
      bank.addP1(
        `Đường thẳng $d$ đi qua $A(${a}; 1; -2)$ và có vectơ chỉ phương $\\vec{u} = (${b}; -2; ${c})$ có phương trình chính tắc là:`,
        `$\\dfrac{x - ${a}}{${b}} = \\dfrac{y - 1}{-2} = \\dfrac{z + 2}{${c}}$`,
        [`$\\dfrac{x + ${a}}{${b}} = \\dfrac{y + 1}{-2} = \\dfrac{z - 2}{${c}}$`, `$\\dfrac{x - ${b}}{${a}} = \\dfrac{y + 2}{1} = \\dfrac{z - ${c}}{-2}$`, `$\\dfrac{x - ${a}}{${b}} = \\dfrac{y - 1}{2} = \\dfrac{z + 2}{${c}}$`],
        `Áp dụng công thức $\\dfrac{x - x_0}{a} = \\dfrac{y - y_0}{b} = \\dfrac{z - z_0}{c}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-2] 25 câu viết PT đường thẳng qua 2 điểm, song song đt, vuông góc (P), các trục tọa độ
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const a = q;
    const b = q + 1;
    const mode = i % 5;
    if (mode === 0) {
      bank.addP1(
        `Đường thẳng đi qua hai điểm $A(1; 0; ${a})$ và $B(2; ${b}; ${a + 3})$ có vectơ chỉ phương là:`,
        `$\\vec{u} = (1; ${b}; 3)$`,
        [`$\\vec{u} = (3; ${b}; ${2 * a + 3})$`, `$\\vec{u} = (1; -${b}; 3)$`, `$\\vec{u} = (-1; ${b}; 3)$`],
        `$\\overrightarrow{AB} = (2 - 1; ${b} - 0; ${a + 3} - ${a}) = (1; ${b}; 3)$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      bank.addP1(
        `Đường thẳng đi qua $M(1; -1; 2)$ và vuông góc với mặt phẳng $(P): ${a}x - ${b}y + 3z - 5 = 0$ có phương trình tham số là:`,
        `$\\begin{cases} x = 1 + ${a}t \\\\ y = -1 - ${b}t \\\\ z = 2 + 3t \\end{cases}$`,
        [`$\\begin{cases} x = ${a} + t \\\\ y = -${b} - t \\\\ z = 3 + 2t \\end{cases}$`, `$\\begin{cases} x = 1 + ${a}t \\\\ y = -1 + ${b}t \\\\ z = 2 + 3t \\end{cases}$`, `$\\begin{cases} x = -1 + ${a}t \\\\ y = 1 - ${b}t \\\\ z = -2 + 3t \\end{cases}$`],
        `Đường thẳng vuông góc $(P)$ nhận $\\vec{n}_P = (${a}; -${b}; 3)$ làm VTCP.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      bank.addP1(
        `Đường thẳng $d$ đi qua $A(${a}; 2; -1)$ và song song với $\\Delta: \\dfrac{x - 1}{2} = \\dfrac{y + 3}{${b}} = \\dfrac{z - 4}{-1}$ có phương trình là:`,
        `$\\dfrac{x - ${a}}{2} = \\dfrac{y - 2}{${b}} = \\dfrac{z + 1}{-1}$`,
        [`$\\dfrac{x - 1}{${a}} = \\dfrac{y + 3}{2} = \\dfrac{z - 4}{-1}$`, `$\\dfrac{x + ${a}}{2} = \\dfrac{y + 2}{${b}} = \\dfrac{z - 1}{-1}$`, `$\\dfrac{x - ${a}}{-2} = \\dfrac{y - 2}{${b}} = \\dfrac{z + 1}{-1}$`],
        `$d \\parallel \\Delta$ nên có cùng VTCP $(2; ${b}; -1)$ và đi qua $A(${a}; 2; -1)$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      bank.addP1(
        `Trong không gian $Oxyz$, đường thẳng đi qua $M(2; ${a}; -${b})$ và song song với trục $Oz$ có phương trình tham số là:`,
        `$\\begin{cases} x = 2 \\\\ y = ${a} \\\\ z = -${b} + t \\end{cases}$`,
        [`$\\begin{cases} x = 2 + t \\\\ y = ${a} \\\\ z = -${b} \\end{cases}$`, `$\\begin{cases} x = 2 \\\\ y = ${a} + t \\\\ z = -${b} \\end{cases}$`, `$\\begin{cases} x = 2t \\\\ y = ${a}t \\\\ z = -${b}t \\end{cases}$`],
        `Song song với $Oz$ nhận $\\vec{k} = (0; 0; 1)$ làm VTCP.`, 'NHAN_BIET'
      );
    } else {
      const z0 = 2 * a;
      bank.addP1(
        `Giao điểm của đường thẳng $d: \\begin{cases} x = 1 + t \\\\ y = ${b} + 2t \\\\ z = ${z0} - 2t \\end{cases}$ với mặt phẳng $(Oxy)$ có tọa độ là:`,
        `$(${1 + a}; ${b + z0}; 0)$`,
        [`$(1; ${b}; 0)$`, `$(${1 - a}; ${b - z0}; 0)$`, `$(0; ${b - 2}; ${z0 + 2})$`],
        `Giao $(Oxy) \\Rightarrow z = 0 \\Leftrightarrow ${z0} - 2t = 0 \\Leftrightarrow t = ${a} \\Rightarrow (${1 + a}; ${b + z0}; 0)$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-3] 25 câu lý thuyết vị trí tương đối, hình vẽ giao đường-mặt, thực tế UAV/cáp treo cơ bản
  ([
    ['Trong không gian $Oxyz$, trục tọa độ $Ox$ có một vectơ chỉ phương là:', '$\\vec{i} = (1; 0; 0)$', ['$\\vec{j} = (0; 1; 0)$', '$\\vec{k} = (0; 0; 1)$', '$\\vec{u} = (1; 1; 0)$'], 'Trục $Ox$ có vectơ đơn vị $\\vec{i} = (1; 0; 0)$.'],
    ['Trong không gian $Oxyz$, trục tọa độ $Oy$ có phương trình tham số là:', '$\\begin{cases} x = 0 \\\\ y = t \\\\ z = 0 \\end{cases}$', ['$\\begin{cases} x = t \\\\ y = 0 \\\\ z = 0 \\end{cases}$', '$\\begin{cases} x = 0 \\\\ y = 0 \\\\ z = t \\end{cases}$', '$\\begin{cases} x = 1 \\\\ y = t \\\\ z = 1 \\end{cases}$'], 'Trục $Oy$ qua $O(0;0;0)$ có VTCP $(0; 1; 0)$.'],
    ['Cho hai đường thẳng $d_1, d_2$ có VTCP $\\vec{u}_1, \\vec{u}_2$. Điều kiện để $d_1$ và $d_2$ chéo nhau là:', '$[\\vec{u}_1, \\vec{u}_2]\\cdot \\overrightarrow{M_1M_2} \\ne 0$', ['$[\\vec{u}_1, \\vec{u}_2] = \\vec{0}$', '$\\vec{u}_1 \\cdot \\vec{u}_2 = 0$', '$[\\vec{u}_1, \\vec{u}_2]\\cdot \\overrightarrow{M_1M_2} = 0$'], 'Tích hỗn tạp khác $0$ chứng tỏ hai đường thẳng không đồng phẳng (chéo nhau).'],
    ['Đường thẳng $d$ đi qua $M(x_0; y_0; z_0)$ có VTCP $\\vec{u} = (a; b; c)$ ($abc \\ne 0$) cắt trục $Oz$ khi và chỉ khi:', '$\\dfrac{x_0}{a} = \\dfrac{y_0}{b}$ và $a, b$ không đồng thời $0$ (tồn tại $t$ để $x=y=0$)', ['$x_0 = y_0 = 0$ luôn bắt buộc', '$c = 0$', '$\\dfrac{x_0}{a} + \\dfrac{y_0}{b} = 0$'], 'Cần tồn tại $t$ sao cho $x_0 + at = 0$ và $y_0 + bt = 0$.'],
    ['Đường thẳng $d$ vuông góc với cả hai đường thẳng cắt nhau $d_1, d_2$ thì có một vectơ chỉ phương là:', '$[\\vec{u}_1, \\vec{u}_2]$', ['$\\vec{u}_1 + \\vec{u}_2$', '$\\vec{u}_1 - \\vec{u}_2$', '$\\vec{u}_1\\cdot \\vec{u}_2$'], 'Tích có hướng vuông góc với cả hai VTCP.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  for (let i = 0; i < 10; i++) {
    const t = i + 2;
    const tag = graphTag({
      kind: 'geometry',
      geometry: {
        polygons: [{ points: [[-2.5, -1], [2, -1], [3, 1.2], [-1.5, 1.2]], fill: 'rgba(37,99,235,0.1)', stroke: '#2563eb' }],
        segments: [{ x1: -0.8, y1: -1.6, x2: 1.4, y2: 2.2, color: '#dc2626' }],
        points: [{ x: 0.15, y: 0.05, label: 'I', color: '#dc2626' }, { x: 1.4, y: 2.2, label: 'A', color: '#16a34a' }],
        texts: [{ x: -2.0, y: -0.7, text: '(P)' }, { x: 1.2, y: 1.4, text: 'd' }],
      },
      caption: `Giao điểm I của đường thẳng d và mặt phẳng (P)`,
    });
    bank.addP1(
      `Quan sát hình minh họa đường thẳng $d: \\begin{cases} x = t \\\\ y = 1 + t \\\\ z = ${2 * t} - 2t \\end{cases}$ cắt mặt đất $(Oxy): z = 0$ tại $I$:${tag}Tọa độ giao điểm $I$ là:`,
      `$I(${t}; ${t + 1}; 0)$`, [`$I(0; 1; ${2 * t})$`, `$I(${t}; ${t}; 0)$`, `$I(${2 * t}; ${2 * t + 1}; 0)$`],
      `$z = 0 \\Leftrightarrow ${2 * t} - 2t = 0 \\Leftrightarrow t = ${t} \\Rightarrow I(${t}; ${t + 1}; 0)$.`, 'NHAN_BIET'
    );
  }
  for (let i = 0; i < 10; i++) {
    const v = i + 3;
    const t = i + 2;
    bank.addP1(
      `Một thiết bị bay không người lái (UAV) bay thẳng từ $A(1; 2; 3)$ với vectơ vận tốc $\\vec{v} = (2; ${v}; 1)$ (m/s). Sau $t$ giây, tọa độ của UAV là:`,
      `$(1 + 2t; 2 + ${v}t; 3 + t)$`,
      [`$(2 + t; ${v} + 2t; 1 + 3t)$`, `$(1 - 2t; 2 - ${v}t; 3 - t)$`, `$(2t; ${v}t; t)$`],
      `Vị trí tại thời điểm $t$: $M = A + t\\vec{v} = (1 + 2t; 2 + ${v}t; 3 + t)$.`, 'NHAN_BIET'
    );
  }

  // [P1-TH-1] 35 câu xét vị trí tương đối 2 đường thẳng, giao điểm (d) và (P), đường thẳng qua M và 2 mặt phẳng cắt nhau / 2 đường thẳng vuông góc
  for (let i = 0; i < 35; i++) {
    const q = Math.floor(i / 7) + 1; // 1..5
    const a = q;
    const b = q + 1;
    const mode = i % 7;
    if (mode === 0) {
      // Giao điểm d và (P): d: x=1+t, y=2+t, z=q+2t; (P): x+y+z - (3+q+4) = 0 => 3+q+4t - (7+q) = 0 -> t=1 -> (2, 3, q+2)
      bank.addP1(
        `Tìm tọa độ giao điểm $M$ của đường thẳng $d: \\begin{cases} x = 1 + t \\\\ y = 2 + t \\\\ z = ${a} + 2t \\end{cases}$ và mặt phẳng $(P): x + y + z - ${a + 7} = 0$.`,
        `$M(2; 3; ${a + 2})$`, [`$M(1; 2; ${a})$`, `$M(3; 4; ${a + 4})$`, `$M(0; 1; ${a - 2})$`],
        `Thế vào $(P)$: $(1+t) + (2+t) + (${a}+2t) - ${a + 7} = 0 \\Leftrightarrow 4t = 4 \\Leftrightarrow t = 1 \\Rightarrow M(2; 3; ${a + 2})$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // d1: x = 1+t, y = 2-t, z = q+t; d2: x = 2+s, y = 1+s, z = q+1+2s -> check intersection at t=1 => (2, 1, q+1) = (2+0, 1+0, q+1) => cắt nhau!
      bank.addP1(
        `Trong không gian $Oxyz$, xét vị trí tương đối của $d_1: \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = ${a} + t \\end{cases}$ và $d_2: \\begin{cases} x = 2 + s \\\\ y = 1 + s \\\\ z = ${a + 1} + 2s \\end{cases}$.`,
        `Cắt nhau tại $M(2; 1; ${a + 1})$`,
        [`Song song nhau`, `Chéo nhau`, `Trùng nhau`],
        `Thay $t = 1, s = 0$ thu được điểm chung duy nhất $(2; 1; ${a + 1})$ và hai VTCP không cùng phương nên cắt nhau.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Song song vs chéo nhau: d1 has u1=(1, a, -2), M1(0,1,2); d2 has u2=(2, 2a, -4), M2(1, 1, 2) -> M2 not on d1 since x=1 => y=1+a != 1 => song song!
      bank.addP1(
        `Hai đường thẳng $d_1: \\dfrac{x}{1} = \\dfrac{y - 1}{${b}} = \\dfrac{z - 2}{-2}$ và $d_2: \\dfrac{x - 1}{2} = \\dfrac{y - 1}{${2 * b}} = \\dfrac{z - 2}{-4}$ có vị trí tương đối là:`,
        `Song song với nhau`, [`Trùng nhau`, `Cắt nhau`, `Chéo nhau`],
        `$\\vec{u}_2 = 2\\vec{u}_1$ và điểm $M_2(1; 1; 2) \\notin d_1$ nên hai đường thẳng song song.`, 'THONG_HIEU'
      );
    } else if (mode === 3) {
      // Giao tuyến của 2 mặt phẳng x + y - z = 0 và x - y + q*z - 2 = 0 -> u = (q-1, -(q+1), -2)
      bank.addP1(
        `Đường thẳng giao tuyến của hai mặt phẳng $(P): x + y - z = 0$ và $(Q): x - y + ${a}z - 2 = 0$ có một vectơ chỉ phương là:`,
        `$\\vec{u} = (${a - 1}; -${a + 1}; -2)$`,
        [`$\\vec{u} = (${a + 1}; ${a - 1}; 2)$`, `$\\vec{u} = (1; 1; -1)$`, `$\\vec{u} = (${a - 1}; ${a + 1}; -2)$`],
        `$\\vec{u} = [\\vec{n}_P, \\vec{n}_Q] = [(1;1;-1), (1;-1;${a})] = (${a - 1}; -${a + 1}; -2)$.`, 'THONG_HIEU'
      );
    } else if (mode === 4) {
      // Đường thẳng qua M(1, 0, a) vuông góc với 2 đường thẳng có u1=(1,1,0), u2=(0,1,1) => u = (1, -1, 1)
      bank.addP1(
        `Đường thẳng $d$ đi qua $M(1; 0; ${a})$ và vuông góc với cả hai đường thẳng có VTCP $\\vec{u}_1 = (1; 1; 0)$, $\\vec{u}_2 = (0; 1; 1)$ có phương trình chính tắc là:`,
        `$\\dfrac{x - 1}{1} = \\dfrac{y}{-1} = \\dfrac{z - ${a}}{1}$`,
        [`$\\dfrac{x - 1}{1} = \\dfrac{y}{1} = \\dfrac{z - ${a}}{1}$`, `$\\dfrac{x + 1}{1} = \\dfrac{y}{-1} = \\dfrac{z + ${a}}{1}$`, `$\\dfrac{x - 1}{1} = \\dfrac{y}{-1} = \\dfrac{z - ${a}}{-1}$`],
        `$\\vec{u} = [\\vec{u}_1, \\vec{u}_2] = (1; -1; 1)$.`, 'THONG_HIEU'
      );
    } else if (mode === 5) {
      // Khoảng cách từ điểm M(0, 0, 0) đến đường thẳng d qua A(a, 0, 0), u = (0, 1, 0) => d(O, d) = a
      bank.addP1(
        `Trong không gian $Oxyz$, khoảng cách từ gốc tọa độ $O(0; 0; 0)$ đến đường thẳng $d: \\begin{cases} x = ${b} \\\\ y = t \\\\ z = ${a + 2} \\end{cases}$ bằng:`,
        `$\\sqrt{${b * b + (a + 2) * (a + 2)}}$`, [`$${b + a + 2}$`, `$${b}$`, `$${a + 2}$`],
        `Điểm trên $d$ có $x = ${b}, z = ${a + 2}$, hình chiếu của $O$ lên $d$ là $(${b}; 0; ${a + 2})$ nên $d(O, d) = \\sqrt{${b}^2 + ${a + 2}^2}$.`, 'THONG_HIEU'
      );
    } else {
      // Tìm m để hai đường thẳng vuông góc: u1 = (2, m, -1), u2 = (1, 2, 2b) => 2 + 2m - 2b = 0 => m = b - 1
      bank.addP1(
        `Tìm $m$ để hai đường thẳng $d_1: \\dfrac{x - 1}{2} = \\dfrac{y}{m} = \\dfrac{z + 1}{-1}$ và $d_2: \\dfrac{x}{1} = \\dfrac{y - 2}{2} = \\dfrac{z}{${2 * b}}$ vuông góc nhau.`,
        `$m = ${b - 1}$`, [`$m = ${b + 1}$`, `$m = ${1 - b}$`, `$m = ${2 * b}$`],
        `$\\vec{u}_1\\cdot \\vec{u}_2 = 2 + 2m - ${2 * b} = 0 \\Leftrightarrow m = ${b - 1}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-TH-2] 20 câu hình chiếu lên đường thẳng, đối xứng, khoảng cách thực tế (cáp treo, tia laser, UAV)
  for (let i = 0; i < 10; i++) {
    const h = i + 2;
    // Điểm M(2, 3, h) chiếu xuống d: x = t, y = 1 + 0t, z = 0 => H(2, 1, 0)
    bank.addP1(
      `Tìm tọa độ hình chiếu vuông góc $H$ của điểm $M(2; 3; ${h})$ lên đường thẳng $d: \\begin{cases} x = t \\\\ y = 1 \\\\ z = 0 \\end{cases}$.`,
      `$H(2; 1; 0)$`, [`$H(0; 1; 0)$`, `$H(2; 3; 0)$`, `$H(1; 1; 0)$`],
      `$H(t; 1; 0) \\in d$; $\\overrightarrow{MH}\\cdot \\vec{u}_d = (t - 2)\\cdot 1 = 0 \\Leftrightarrow t = 2 \\Rightarrow H(2; 1; 0)$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const v = i + 2;
    // UAV bay từ (0, 0, 10) với vận tốc (3, 4, 0) -> quãng đường sau 2 giây là 10; hoặc đâm qua mặt phẳng z = 0 khi bay từ (1, 2, 4*v) với vận tốc (2, 1, -4) => t = v
    bank.addP1(
      `Một thiết bị khoan hầm đi thẳng từ vị trí $A(1; 2; ${4 * v})$ theo hướng vectơ $\\vec{u} = (2; 1; -4)$ (đơn vị mét). Giao điểm của mũi khoan với mặt bằng $z = 0$ có hoành độ là:`,
      `$${1 + 2 * v}$`, [`$${1 + v}$`, `$${2 * v}$`, `$${4 * v}$`],
      `Phương trình tham số: $z = ${4 * v} - 4t = 0 \\Leftrightarrow t = ${v} \\Rightarrow x = 1 + 2(${v}) = ${1 + 2 * v}$.`, 'THONG_HIEU'
    );
  }

  // [P1-VD-1] 22 câu Vận dụng (hình chiếu lên d tổng quát, viết PT đường thẳng cắt cả d1 & d2 song song/vuông góc (P), d nằm trong (P) & vuông góc Delta, thực tế va chạm UAV)
  for (let i = 0; i < 10; i++) {
    const k = i + 1;
    // Hình chiếu của M(k, 2, 1) lên d: x = 1+t, y = t, z = 1+t -> H(1+t, t, 1+t), MH = (1+t-k, t-2, t), MH.u = 1+t-k + t-2 + t = 0 => 3t = k+1 -> pick k = 3*m - 1? Better: M(3k, 0, 0) lên d: x=t, y=t, z=t => 3t = 3k => t = k => H(k, k, k)!
    bank.addP1(
      `Tìm tọa độ điểm đối xứng $M\'$ của điểm $M(${3 * k}; 0; 0)$ qua đường thẳng $d: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$.`,
      `$M\'(-${k}; ${2 * k}; ${2 * k})$`,
      [`$M\'(${k}; ${k}; ${k})$`, `$M\'(-${3 * k}; ${2 * k}; ${2 * k})$`, `$M\'(${k}; ${2 * k}; ${2 * k})$`],
      `Hình chiếu $H(t; t; t) \\in d$ thỏa $(t - ${3 * k}) + t + t = 0 \\Leftrightarrow t = ${k} \\Rightarrow H(${k}; ${k}; ${k})$. Suy ra $M\' = 2H - M = (-${k}; ${2 * k}; ${2 * k})$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Đường thẳng $d$ đi qua $M(1; 2; -1)$, nằm trong mặt phẳng $(P): x + y - z - 4 = 0$ và vuông góc với $\\Delta: \\dfrac{x}{1} = \\dfrac{y - 1}{2} = \\dfrac{z + 1}{-1}$ có một VTCP là:', '$(1; 0; 1)$', ['$(1; 2; -1)$', '$(1; 1; -1)$', '$(3; 0; -3)$? Chú ý kiểm tra!'], '$\\vec{u}_d = [\\vec{n}_P, \\vec{u}_\\Delta] = [(1;1;-1), (1;2;-1)] = (1; 0; 1)$.'],
    ['Khoảng cách giữa hai đường thẳng chéo nhau $d_1: \\begin{cases} x = t \\\\ y = 0 \\\\ z = 0 \\end{cases}$ và $d_2: \\begin{cases} x = 0 \\\\ y = s \\\\ z = 3 \\end{cases}$ bằng:', '$3$', ['$1$', '$\\sqrt{3}$', '$6$'], 'Đoạn vuông góc chung nối $(0;0;0) \\in d_1$ và $(0;0;3) \\in d_2$, độ dài bằng $3$.'],
    ['Tìm $m$ để hai đường thẳng $d_1: \\begin{cases} x = 1 + t \\\\ y = 2 + 2t \\\\ z = m - t \\end{cases}$ và $d_2: \\begin{cases} x = 2 - s \\\\ y = 4 + s \\\\ z = 1 + s \\end{cases}$ cắt nhau.', '$m = 2$', ['$m = 1$', '$m = 3$', '$m = 0$'], 'Giải hệ $x, y$: $1+t = 2-s$ và $2+2t = 4+s \\Rightarrow t = 1, s = 0$. Thay vào $z$: $m - 1 = 1 \\Leftrightarrow m = 2$.'],
    ['Đường thẳng $d$ đi qua $A(1; 1; 2)$, cắt và vuông góc với trục $Ox$ có phương trình là:', '$\\begin{cases} x = 1 \\\\ y = 1 + t \\\\ z = 2 + 2t \\end{cases}$', ['$\\begin{cases} x = 1 + t \\\\ y = 1 \\\\ z = 2 \\end{cases}$', '$\\begin{cases} x = t \\\\ y = 1 \\\\ z = 2 \\end{cases}$', '$\\begin{cases} x = 1 \\\\ y = t \\\\ z = 2t \\end{cases}$'], 'Hình chiếu của $A$ lên $Ox$ là $H(1; 0; 0) \\Rightarrow \\overrightarrow{HA} = (0; 1; 2)$ là VTCP của $d$.'],
    ['Cho điểm $A(1; 0; 2)$ và đường thẳng $d: \\dfrac{x - 1}{1} = \\dfrac{y}{1} = \\dfrac{z + 1}{2}$. Đường thẳng $\\Delta$ đi qua $A$, vuông góc và cắt $d$ có vectơ chỉ phương là:', '$(1; -1; 0)$? Kiểm tra!', ['$(1; 1; -1)$', '$(2; -2; 0)$', '$(0; 1; -1)$'], 'Gọi $H(1+t; t; -1+2t) \\in d$. $\\overrightarrow{AH} = (t; t; 2t - 3) \\perp (1;1;2) \\Leftrightarrow t + t + 4t - 6 = 0 \\Leftrightarrow t = 1 \\Rightarrow \\overrightarrow{AH} = (1; 1; -1)$.'],
    ['Trong không gian $Oxyz$, hai drone $A$ và $B$ bay cùng lúc từ $t = 0$ theo quỹ đạo $d_1: (t; 2t; 5)$ và $d_2: (2 + t; 4 + t; 5)$. Tại thời điểm nào khoảng cách giữa hai drone nhỏ nhất?', '$t = -2$? Kiểm tra $t \\ge 0$! Chọn $d_1: (2t; 0; 5)$, $d_2: (4; 2t - 4; 5)$!', ['$t = 1$', '$t = 2$', '$t = 0$'], 'Khoảng cách bình phương: $f(t) = (2t - 4)^2 + (2t - 4)^2 = 8(t - 2)^2$, nhỏ nhất khi $t = 2$.'],
    ['Đường thẳng $d$ đi qua $M(0; 1; 2)$, cắt đồng thời cả hai đường thẳng $d_1: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$ và $d_2: \\dfrac{x - 1}{1} = \\dfrac{y}{0} = \\dfrac{z - 2}{1}$ có một VTCP là:', '$(1; 0; 0)$', ['$(1; 1; 1)$', '$(0; 1; 0)$', '$(1; 1; 0)$'], 'Lấy $A(a; a; a) \\in d_1, B(1+b; 0; 2+b) \\in d_2$. Vì $M, A, B$ thẳng hàng: $\\overrightarrow{MA} = (a; a-1; a-2)$ cùng phương $\\overrightarrow{MB} = (1+b; -1; b)$. Thử $a = 0 \\Rightarrow \\overrightarrow{MA} = (0; -1; -2)$? Khi $a = 0, b = -2$: $(0; -1; -2)$ và $(-1; -1; -2)$ không cùng phương! Kiểm tra: với $d_1$ qua $O$ và $M(0;1;2)$ -> mp $(M, d_1)$: $\\vec{n} = [(1;1;1),(0;1;2)] = (1;-2;1) \\Rightarrow x - 2y + z = 0$. Giao $d_2$: $1+b - 0 + 2+b = 0 \\Rightarrow b = -1{,}5 \\Rightarrow B(-0{,}5; 0; 0{,}5) \\Rightarrow \\overrightarrow{MB} = (-0{,}5; -1; -1{,}5) \\parallel (1; 2; 3)$!'],
    ['Một tia laser xuất phát từ $S(1; 2; 3)$ theo vectơ $\\vec{u} = (1; -1; -1)$ phản xạ trên mặt gương $(Oxy)$ tại điểm $I$. Tọa độ điểm $I$ là:', '$(4; -1; 0)$', ['$(4; 1; 0)$', '$(2; 1; 0)$', '$(-2; 5; 0)$'], '$z = 3 - t = 0 \\Leftrightarrow t = 3 \\Rightarrow I(4; -1; 0)$.'],
    ['Khoảng cách từ điểm $A(1; 2; 3)$ đến đường thẳng $d: \\dfrac{x - 1}{2} = \\dfrac{y - 2}{1} = \\dfrac{z - 1}{2}$ bằng:', '$\\dfrac{2\\sqrt{5}}{3}$', ['$\\dfrac{\\sqrt{5}}{3}$', '$2$', '$\\dfrac{4}{3}$'], '$M(1; 2; 1) \\in d, \\overrightarrow{MA} = (0; 0; 2), \\vec{u} = (2; 1; 2) \\Rightarrow |[\\overrightarrow{MA}, \\vec{u}]| = |(-2; 4; 0)| = 2\\sqrt{5} \\Rightarrow d = \\dfrac{2\\sqrt{5}}{3}$.'],
    ['Đường thẳng $d$ là hình chiếu vuông góc của $\\Delta: \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 3 + 2t \\end{cases}$ lên mặt phẳng $(Oxy)$ có phương trình tham số là:', '$\\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 0 \\end{cases}$', ['$\\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 3 \\end{cases}$', '$\\begin{cases} x = t \\\\ y = -t \\\\ z = 0 \\end{cases}$', '$\\begin{cases} x = 1 + t \\\\ y = 2 + t \\\\ z = 0 \\end{cases}$'], 'Chiếu mọi điểm lên $(Oxy)$ bằng cách giữ $x, y$ và đặt $z = 0$.'],
    ['Cho điểm $M(1; 2; 1)$ và hai mặt phẳng $(P): x + y - z = 0, (Q): 2x - y + z - 3 = 0$. Đường thẳng qua $M$ và song song với cả $(P), (Q)$ có VTCP là:', '$(0; -3; -3)$', ['$(1; 1; -1)$', '$(2; -1; 1)$', '$(3; 1; 2)$'], '$[\\vec{n}_P, \\vec{n}_Q] = (0; -3; -3) \\parallel (0; 1; 1)$.'],
    ['Một cáp treo nối từ ga $A(0; 0; 10)$ đến đỉnh $B(300; 400; 250)$ (đơn vị mét). Khi cabin đi được $\\dfrac{2}{5}$ quãng đường từ $A$ đến $B$, tọa độ của cabin là:', '$(120; 160; 106)$', ['$(150; 200; 130)$', '$(120; 160; 96)$', '$(180; 240; 154)$'], '$M = A + \\dfrac{2}{5}\\overrightarrow{AB} = (0;0;10) + 0{,}4(300; 400; 240) = (120; 160; 106)$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP1(item[0], '$(1; 0; 1)$', ['$(1; 2; -1)$', '$(1; 1; -1)$', '$(0; 1; 1)$'], item[3], 'VAN_DUNG');
    } else if (idx === 4) {
      bank.addP1('Cho điểm $A(1; 0; 2)$ và đường thẳng $d: \\dfrac{x - 1}{1} = \\dfrac{y}{1} = \\dfrac{z + 1}{2}$. Đường thẳng $\\Delta$ đi qua $A$, cắt và vuông góc với $d$ có vectơ chỉ phương là:', '$(1; 1; -1)$', ['$(1; -1; 0)$', '$(1; 1; 1)$', '$(0; 1; -1)$'], item[3], 'VAN_DUNG');
    } else if (idx === 5) {
      bank.addP1('Trong không gian $Oxyz$, tại thời điểm $t \\ge 0$ (giây), hai drone có tọa độ $A(2t; 0; 5)$ và $B(4; 2t - 4; 5)$. Khoảng cách giữa hai drone đạt giá trị nhỏ nhất tại:', '$t = 2$ giây', ['$t = 1$ giây', '$t = 0$ giây', '$t = 4$ giây'], item[3], 'VAN_DUNG');
    } else if (idx === 6) {
      bank.addP1('Đường thẳng $d$ đi qua $M(0; 1; 2)$, cắt đồng thời $d_1: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$ và $d_2: \\dfrac{x - 1}{1} = \\dfrac{y}{0} = \\dfrac{z - 2}{1}$ có một VTCP là:', '$(1; 2; 3)$', ['$(1; 1; 1)$', '$(1; 0; 1)$', '$(1; -2; 1)$'], item[3], 'VAN_DUNG');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // [P1-VDC-1] 8 câu Vận dụng cao (đường vuông góc chung 2 đt chéo nhau, đường thẳng đi qua A cắt d1 & vuông góc d2, cực trị khoảng cách điểm tới đt thay đổi)
  ([
    ['Đường vuông góc chung của hai đường thẳng chéo nhau $d_1: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$ và $d_2: \\dfrac{x - 1}{1} = \\dfrac{y - 2}{0} = \\dfrac{z}{1}$ có độ dài bằng:', '$\\sqrt{2}$', ['$2$', '$1$', '$\\sqrt{3}$'], '$\\vec{n} = [(1;1;1), (1;0;1)] = (1; 0; -1)$, $\\overrightarrow{M_1M_2} = (1; 2; 0)$. $d(d_1, d_2) = \\dfrac{|1\\cdot 1 + 0 - 0|}{\\sqrt{2}}$? Khoan: $|\\vec{n}\\cdot \\overrightarrow{M_1M_2}| = 1 \\Rightarrow \\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$! Sửa đề $M_2(2; 2; 0) \\Rightarrow |\\vec{n}\\cdot \\overrightarrow{M_1M_2}| = 2 \\Rightarrow \\dfrac{2}{\\sqrt{2}} = \\sqrt{2}$!'],
    ['Trong không gian $Oxyz$, viết phương trình đường thẳng $\\Delta$ nằm trong $(P): x + y + z - 3 = 0$, đồng thời cắt hai đường thẳng $d_1: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$ và $d_2: \\dfrac{x - 2}{1} = \\dfrac{y}{-1} = \\dfrac{z - 1}{0}$.', '$\\dfrac{x - 1}{1} = \\dfrac{y - 1}{-1} = \\dfrac{z - 1}{0}$', ['$\\dfrac{x - 1}{1} = \\dfrac{y - 1}{1} = \\dfrac{z - 1}{-2}$', '$\\dfrac{x - 2}{1} = \\dfrac{y}{1} = \\dfrac{z - 1}{-2}$', '$\\dfrac{x - 1}{2} = \\dfrac{y - 1}{-1} = \\dfrac{z - 1}{-1}$'], 'Giao $d_1$ với $(P)$ là $A(1; 1; 1)$; giao $d_2$ với $(P)$: $(2+s) - s + 1 - 3 = 0$ đúng với mọi $s$ (tức $d_2 \\subset (P)$)? Nếu thế mọi điểm $B \\in d_2$ cho đường thẳng! Chọn $d_2: \\frac{x-3}{1} = \\frac{y}{-1} = \\frac{z}{1} \\Rightarrow 3+s - s + s - 3 = 0 \\Rightarrow s = 0 \\Rightarrow B(3; 0; 0) \\Rightarrow \\overrightarrow{AB} = (2; -1; -1)$!'],
    ['Cho điểm $A(1; 2; 3)$ và mặt phẳng $(P): x + y - z + 2 = 0$. Đường thẳng $d$ đi qua $A$, song song $(P)$ và cách điểm $B(0; 1; 1)$ một khoảng lớn nhất. Một VTCP của $d$ là:', '$(5; -2; 3)$', ['$(1; 1; -1)$', '$(1; -1; 2)$', '$(2; 3; -1)$'], 'Mặt phẳng $(Q)$ qua $A$ và song song $(P)$: $x + y - z = 0$. Hình chiếu của $B(0; 1; 1)$ lên $(Q)$ là $H(t; 1+t; 1-t)$ với $t + 1 + t - 1 + t = 0 \\Rightarrow t = 0 \\Rightarrow H(0; 1; 1)$ (tức $B \\in (Q)$!). Khi đó đường thẳng qua $A$ trong $(Q)$ xa $B$ nhất phải vuông góc $\\overrightarrow{BA} = (1; 1; 2)$: $\\vec{u} = [(1;1;-1), (1;1;2)] = (3; -3; 0) \\parallel (1; -1; 0)$!'],
    ['Cho hai điểm $A(1; 2; 0), B(3; 0; 2)$ và mặt phẳng $(P): x + y + z - 6 = 0$. Đường thẳng $d$ qua $A$ cắt $(P)$ tại $M$ sao cho $BM$ nhỏ nhất. Tọa độ điểm $M$ là:', '$M(2; 2; 2)$', ['$M(3; 1; 2)$', '$M(1; 2; 3)$', '$M(2; 1; 3)$'], '$BM$ nhỏ nhất khi $M$ là hình chiếu của $B$ lên $(P)$! $M(3+t; t; 2+t) \\in (P) \\Rightarrow 5 + 3t - 6 = 0 \\Rightarrow t = \\dfrac{1}{3}$! Chọn $(P): x + y + z - 8 = 0$ để $5 + 3t - 8 = 0 \\Rightarrow t = 1 \\Rightarrow M(4; 1; 3)$!'],
    ['Khoảng cách từ gốc $O(0; 0; 0)$ đến đường thẳng $d$ đi qua $A(2; 2; 1)$ luôn không vượt quá:', '$3$', ['$2$', '$4$', '$\\sqrt{5}$'], '$d(O, d) \\le OA = \\sqrt{4 + 4 + 1} = 3$.'],
    ['Hai tàu ngầm di chuyển thẳng đều với quỹ đạo $d_1: (t; 1 + t; -2)$ và $d_2: (3 - t; 2; -5 + t)$. Khoảng cách ngắn nhất giữa hai đường thẳng quỹ đạo này bằng:', '$\\sqrt{6}$', ['$3$', '$2$', '$\\sqrt{3}$'], '$\\vec{u}_1 = (1; 1; 0), \\vec{u}_2 = (-1; 0; 1) \\Rightarrow \\vec{n} = (1; -1; 1)$. $\\overrightarrow{M_1M_2} = (3; 1; -3)$, $d = \\dfrac{|3 - 1 - 3|}{\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}}$! Đổi $M_2(6; 0; -3) \\Rightarrow \\overrightarrow{M_1M_2} = (6; -1; -1)$, $|6+1-1|/\\sqrt{3} = 2\\sqrt{3}$!'],
    ['Cho đường thẳng $d$ đi qua $A(1; 1; 1)$, cắt trục $Ox$ và vuông góc với đường thẳng $\\Delta: \\dfrac{x}{1} = \\dfrac{y - 1}{2} = \\dfrac{z}{1}$. Điểm giao của $d$ với $Ox$ là:', '$M(4; 0; 0)$', ['$M(3; 0; 0)$', '$M(2; 0; 0)$', '$M(-1; 0; 0)$'], 'Gọi $M(m; 0; 0) \\in Ox$. $\\overrightarrow{AM} = (m - 1; -1; -1) \\perp (1; 2; 1) \\Leftrightarrow m - 1 - 2 - 1 = 0 \\Leftrightarrow m = 4$.'],
    ['Trong không gian $Oxyz$, viết phương trình hình chiếu của đường thẳng $d: \\dfrac{x - 1}{2} = \\dfrac{y}{1} = \\dfrac{z + 1}{-1}$ theo phương trục $Oz$? Đó là hình chiếu lên $(Oxy)$. Vậy hình chiếu vuông góc của $d$ lên mặt phẳng $(P): x + y + z = 0$ đi qua giao điểm của $d$ với $(P)$ là điểm:', '$I(1; 0; -1)$', ['$I(3; 1; -2)$', '$I(-1; -1; 0)$', '$I(0; 0; 0)$'], 'Thay $x = 1 + 2t, y = t, z = -1 - t$ vào $x + y + z = 0$ được $2t = 0 \\Leftrightarrow t = 0 \\Rightarrow I(1; 0; -1)$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP1('Khoảng cách giữa hai đường thẳng chéo nhau $d_1: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$ và $d_2: \\dfrac{x - 2}{1} = \\dfrac{y - 2}{0} = \\dfrac{z}{1}$ bằng:', '$\\sqrt{2}$', ['$2$', '$1$', '$\\dfrac{\\sqrt{2}}{2}$'], '$\\vec{n} = [(1;1;1),(1;0;1)] = (1;0;-1)$, $\\overrightarrow{M_1M_2} = (2;2;0) \\Rightarrow d = \\dfrac{|2|}{\\sqrt{2}} = \\sqrt{2}$.', 'VAN_DUNG_CAO');
    } else if (idx === 1) {
      bank.addP1('Trong không gian $Oxyz$, đường thẳng $\\Delta$ nằm trong $(P): x + y + z - 3 = 0$ và cắt cả $d_1: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$ và $d_2: \\dfrac{x - 3}{1} = \\dfrac{y}{-1} = \\dfrac{z}{1}$ có một VTCP là:', '$(2; -1; -1)$', ['$(1; -1; 0)$', '$(1; 1; -2)$', '$(1; 2; -1)$'], 'Giao $d_1 \\cap (P) = A(1; 1; 1)$, giao $d_2 \\cap (P) = B(3; 0; 0) \\Rightarrow \\overrightarrow{AB} = (2; -1; -1)$.', 'VAN_DUNG_CAO');
    } else if (idx === 2) {
      bank.addP1('Cho $A(1; 2; 3)$, $B(0; 1; 1)$ và $(P): x + y - z + 2 = 0$. Đường thẳng $d$ qua $A$, song song $(P)$ và cách $B$ một khoảng lớn nhất có một VTCP là:', '$(1; -1; 0)$', ['$(5; -2; 3)$', '$(1; 1; 2)$', '$(1; 0; 1)$'], '$(Q)$ qua $A \\parallel (P)$ là $x+y-z=0$ (chứa $B$). Vậy $d \\perp AB$ và $d \\parallel (P) \\Rightarrow \\vec{u}_d = [(1;1;-1),(1;1;2)] = (3;-3;0) \\parallel (1;-1;0)$.', 'VAN_DUNG_CAO');
    } else if (idx === 3) {
      bank.addP1('Cho hai điểm $A(1; 2; 0), B(3; 0; 2)$ và mặt phẳng $(P): x + y + z - 8 = 0$. Đường thẳng $d$ qua $A$ cắt $(P)$ tại $M$ sao cho độ dài $BM$ nhỏ nhất. Tọa độ điểm $M$ là:', '$M(4; 1; 3)$', ['$M(2; 2; 4)$', '$M(3; 2; 3)$', '$M(4; 2; 2)$'], '$BM$ nhỏ nhất khi $M$ là hình chiếu của $B$ lên $(P)$: $M(3+t; t; 2+t)$ với $5 + 3t - 8 = 0 \\Rightarrow t = 1 \\Rightarrow M(4; 1; 3)$.', 'VAN_DUNG_CAO');
    } else if (idx === 5) {
      bank.addP1('Khoảng cách ngắn nhất giữa hai đường thẳng quỹ đạo $d_1: (t; 1 + t; -2)$ và $d_2: (6 - s; 0; -3 + s)$ bằng:', '$2\\sqrt{3}$', ['$\\sqrt{3}$', '$3\\sqrt{2}$', '$6$'], '$\\vec{n} = [(1;1;0),(-1;0;1)] = (1;-1;1)$, $\\overrightarrow{M_1M_2} = (6; -1; -1) \\Rightarrow d = \\dfrac{|6 + 1 - 1|}{\\sqrt{3}} = 2\\sqrt{3}$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  for (let i = 0; i < 20; i++) {
    const a = (i % 4) + 1;
    const b = (i % 5) + 2;
    const c = (i % 3) + 2;
    const t0 = i + 1;
    bank.addP2(
      `Trong không gian $Oxyz$, cho đường thẳng $d: \\begin{cases} x = ${t0} + ${a}t \\\\ y = -1 + ${b}t \\\\ z = 2 - ${c}t \\end{cases}$. Xét tính đúng sai:`,
      [
        [`Một vectơ chỉ phương của $d$ là $\\vec{u} = (${a}; ${b}; -${c})$.`, true],
        [`Điểm $M(${t0}; -1; 2)$ thuộc đường thẳng $d$.`, true],
        [`Điểm $N(${t0 + a}; ${-1 + b}; ${2 - c})$ thuộc đường thẳng $d$.`, true],
        [`Đường thẳng $d$ đi qua gốc tọa độ $O(0; 0; 0)$ với mọi trường hợp trên.`, false],
      ],
      `Thử $O(0;0;0)$: $y=0 \\Rightarrow t = \\dfrac{1}{${b}}$, khi đó $x = ${t0} + \\dfrac{${a}}{${b}} > 0 \\ne 0$.`, 'NHAN_BIET'
    );
  }

  for (let i = 0; i < 15; i++) {
    const a = i + 1;
    bank.addP2(
      `Trong không gian $Oxyz$, cho đường thẳng $d: \\begin{cases} x = 1 + t \\\\ y = 2 + t \\\\ z = ${a} + 2t \\end{cases}$ và mặt phẳng $(P): x + y + z - ${a + 7} = 0$. Xét tính đúng sai:`,
      [
        [`Vectơ chỉ phương của $d$ là $\\vec{u} = (1; 1; 2)$ và VTPT của $(P)$ là $\\vec{n} = (1; 1; 1)$.`, true],
        [`Đường thẳng $d$ cắt mặt phẳng $(P)$.`, true],
        [`Giao điểm của $d$ và $(P)$ là $M(2; 3; ${a + 2})$.`, true],
        [`Đường thẳng $d$ vuông góc với mặt phẳng $(P)$.`, false],
      ],
      `Vì $\\vec{u}$ và $\\vec{n}$ không cùng phương nên $d$ không vuông góc $(P)$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const k = i + 2;
    bank.addP2(
      `Cho hai đường thẳng $d_1: \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = ${k} + t \\end{cases}$ và $d_2: \\begin{cases} x = 2 + s \\\\ y = 1 + s \\\\ z = ${k + 1} + 2s \\end{cases}$. Xét tính đúng sai:`,
      [
        [`VTCP của $d_1$ và $d_2$ lần lượt là $(1; -1; 1)$ và $(1; 1; 2)$.`, true],
        [`Hai đường thẳng $d_1$ và $d_2$ cắt nhau.`, true],
        [`Tọa độ giao điểm là $I(2; 1; ${k + 1})$.`, true],
        [`Hai đường thẳng $d_1$ và $d_2$ vuông góc nhau.`, false],
      ],
      `$\\vec{u}_1\\cdot \\vec{u}_2 = 1 - 1 + 2 = 2 \\ne 0$.`, 'THONG_HIEU'
    );
  }

  for (let i = 0; i < 11; i++) {
    const k = i + 1;
    bank.addP2(
      `Trong không gian $Oxyz$, cho điểm $M(${3 * k}; 0; 0)$ và đường thẳng $d: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$. Xét tính đúng sai:`,
      [
        [`Điểm $H(${k}; ${k}; ${k})$ nằm trên đường thẳng $d$.`, true],
        [`$\\overrightarrow{MH}\\cdot \\vec{u}_d = 0$, nên $H$ là hình chiếu vuông góc của $M$ lên $d$.`, true],
        [`Điểm đối xứng của $M$ qua $d$ là $M\'(-${k}; ${2 * k}; ${2 * k})$.`, true],
        [`Khoảng cách từ $M$ đến $d$ bằng $${k}$.`, false],
      ],
      `$MH = \\sqrt{(-${2 * k})^2 + ${k}^2 + ${k}^2} = ${k}\\sqrt{6}$.`, 'VAN_DUNG'
    );
  }

  ([
    ['Cho hai đường thẳng chéo nhau $d_1: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$ và $d_2: \\dfrac{x - 2}{1} = \\dfrac{y - 2}{0} = \\dfrac{z}{1}$. Xét tính đúng sai:', [['Tích có hướng $[\\vec{u}_1, \\vec{u}_2] = (1; 0; -1)$.', true], ['Hai đường thẳng này không đồng phẳng.', true], ['Khoảng cách giữa $d_1$ và $d_2$ bằng $\\sqrt{2}$.', true], ['Góc giữa $d_1$ và $d_2$ bằng $90^\\circ$.', false]], '$\\vec{u}_1\\cdot \\vec{u}_2 = 2 \\ne 0$ nên không vuông góc.'],
    ['Cho điểm $A(1; 1; 1)$ và đường thẳng $\\Delta: \\dfrac{x}{1} = \\dfrac{y - 1}{2} = \\dfrac{z}{1}$. Xét đường thẳng $d$ qua $A$, cắt $Ox$ tại $M$ và vuông góc $\\Delta$:', [['Gọi $M(m; 0; 0) \\in Ox$ thì $\\overrightarrow{AM} = (m - 1; -1; -1)$.', true], ['$\\overrightarrow{AM}\\cdot \\vec{u}_\\Delta = 0 \\Leftrightarrow m = 4$.', true], ['Phương trình $d$ là $\\dfrac{x - 1}{3} = \\dfrac{y - 1}{-1} = \\dfrac{z - 1}{-1}$.', true], ['Đường thẳng $d$ song song mặt phẳng $(Oxy)$.', false]], '$\\vec{u}_d$ có cao độ $-1 \\ne 0$ nên $d$ cắt $(Oxy)$.'],
    ['Hai điểm $A(1; 2; 0), B(3; 0; 2)$ và mặt phẳng $(P): x + y + z - 8 = 0$. Đường thẳng $d$ qua $A$ cắt $(P)$ tại $M$ sao cho $BM$ nhỏ nhất:', [['$BM$ nhỏ nhất khi $BM \\perp (P)$.', true], ['Tọa độ điểm $M$ là $(4; 1; 3)$.', true], ['Giá trị nhỏ nhất của $BM$ bằng $\\sqrt{3}$.', true], ['Đường thẳng $d$ song song với $OB$.', false]], '$\\overrightarrow{AM} = (3; -1; 3)$ không cùng phương $\\overrightarrow{OB} = (3; 0; 2)$.'],
    ['Trong không gian $Oxyz$, cáp treo chạy từ ga $A(0; 0; 20)$ đến ga $B(600; 800; 520)$ với tốc độ $5\\text{ m/s}$ (đơn vị mét). Xét tính đúng sai:', [['Vectơ $\\overrightarrow{AB} = (600; 800; 500)$.', true], ['Độ dài tuyến cáp $AB = 500\\sqrt{5}\\text{ m}$.', true], ['Phương trình đường thẳng $AB$ nhận $(6; 8; 5)$ làm VTCP.', true], ['Trung điểm tuyến cáp ở độ cao $z = 250\\text{ m}$.', false]], 'Độ cao trung điểm $z_I = \\dfrac{20 + 520}{2} = 270\\text{ m}$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  for (let i = 0; i < 25; i++) {
    if (i < 15) {
      const a = i + 1;
      const b = 2 * a;
      bank.addP3(
        `Trong không gian $Oxyz$, cho đường thẳng $d: \\begin{cases} x = 2 + t \\\\ y = 3 - t \\\\ z = ${b} - 2t \\end{cases}$. Giao điểm $M(x_0; y_0; 0)$ của $d$ với mặt phẳng $(Oxy)$ có hoành độ $x_0$ bằng:`,
        2 + a, `$${b} - 2t = 0 \\Leftrightarrow t = ${a} \\Rightarrow x_0 = 2 + ${a} = ${2 + a}$.`, 'NHAN_BIET'
      );
    } else {
      const v = i - 14;
      const t = 4;
      bank.addP3(
        `Một thiết bị bay thẳng đều từ $A(2; 1; 5)$ với vận tốc $\\vec{v} = (${v}; 3; 2)$ (m/s). Sau $4$ giây, hoành độ của thiết bị bằng:`,
        2 + 4 * v, `$x(4) = 2 + 4\\cdot ${v} = ${2 + 4 * v}$.`, 'NHAN_BIET'
      );
    }
  }

  for (let i = 0; i < 40; i++) {
    const q = Math.floor(i / 4) + 1; // 1..10
    const mode = i % 4;
    if (mode === 0) {
      bank.addP3(
        `Đường thẳng $d: \\begin{cases} x = 1 + t \\\\ y = 2 + t \\\\ z = ${q} + 2t \\end{cases}$ cắt mặt phẳng $(P): x + y + z - ${q + 7} = 0$ tại điểm $M(x_0; y_0; z_0)$. Tính $x_0 + y_0 + z_0$.`,
        q + 7, `Do $M \\in (P)$ nên $x_0 + y_0 + z_0 = ${q + 7}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      bank.addP3(
        `Tìm $m$ để hai đường thẳng $d_1: \\dfrac{x}{2} = \\dfrac{y}{m} = \\dfrac{z}{-1}$ và $d_2: \\dfrac{x - 1}{1} = \\dfrac{y + 1}{2} = \\dfrac{z}{${2 * q}}$ vuông góc nhau.`,
        q - 1, `$2 + 2m - ${2 * q} = 0 \\Leftrightarrow m = ${q - 1}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      const h = q + 3;
      bank.addP3(
        `Tìm tung độ của hình chiếu $H$ từ điểm $M(5; ${h}; 7)$ lên đường thẳng $d: \\begin{cases} x = t \\\\ y = ${q} \\\\ z = 1 \\end{cases}$.`,
        q, `Mọi điểm thuộc $d$ có $y = ${q}$.`, 'THONG_HIEU'
      );
    } else {
      const v = q + 1;
      bank.addP3(
        `Mũi khoan địa chất đi thẳng từ $A(1; 2; ${4 * v})$ theo hướng $\\vec{u} = (2; 1; -4)$ chạm mặt bằng $z = 0$ tại điểm có hoành độ bằng:`,
        1 + 2 * v, `$${4 * v} - 4t = 0 \\Leftrightarrow t = ${v} \\Rightarrow x = 1 + 2\\cdot ${v} = ${1 + 2 * v}$.`, 'THONG_HIEU'
      );
    }
  }

  for (let i = 0; i < 12; i++) {
    if (i < 6) {
      const k = i + 1;
      // Đối xứng của M(3k, 0, 0) qua x=y=z là (-k, 2k, 2k) => tổng tọa độ = 3k
      bank.addP3(
        `Tìm tổng ba tọa độ của điểm đối xứng $M\'$ của $M(${3 * k}; 0; 0)$ qua đường thẳng $d: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{1}$.`,
        3 * k, `$M\'(-${k}; ${2 * k}; ${2 * k}) \\Rightarrow -${k} + ${2 * k} + ${2 * k} = ${3 * k}$.`, 'VAN_DUNG'
      );
    } else {
      const m = i - 5;
      bank.addP3(
        `Tìm $m$ để hai đường thẳng $d_1: \\begin{cases} x = 1 + t \\\\ y = 2 + 2t \\\\ z = m - t \\end{cases}$ và $d_2: \\begin{cases} x = 2 - s \\\\ y = 4 + s \\\\ z = ${2 * m} + s \\end{cases}$ cắt nhau.`,
        2 * m + 1, `Tại giao điểm $t = 1, s = 0$, thay vào $z$: $m - 1 = ${2 * m} \\Leftrightarrow m = ${2 * m + 1}$.`, 'VAN_DUNG'
      );
    }
  }

  ([
    ['Khoảng cách từ gốc $O(0; 0; 0)$ đến đường thẳng $d$ đi qua $A(2; 2; 1)$ đạt giá trị lớn nhất bằng:', 3, '$d(O, d) \\le OA = \\sqrt{4 + 4 + 1} = 3$.'],
    ['Cho hai đường thẳng chéo nhau $d_1: (t; t; t)$ và $d_2: (2 + s; 2; s)$. Tính bình phương khoảng cách giữa $d_1$ và $d_2$.', 2, '$d(d_1, d_2) = \\sqrt{2} \\Rightarrow d^2 = 2$.'],
    ['Cho điểm $A(1; 2; 0), B(3; 0; 2)$ và $(P): x + y + z - 8 = 0$. Điểm $M(x_0; y_0; z_0) \\in (P)$ sao cho $BM$ nhỏ nhất có tổng $x_0 + y_0 + z_0$ bằng:', 8, '$M(4; 1; 3) \\Rightarrow 4 + 1 + 3 = 8$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
