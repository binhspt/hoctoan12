import {
  GeneratedQuestion,
  LessonBank,
  fmtPoly,
  fmtQuad,
  fmtNum,
  fracTex,
  graphTag,
} from './helpers.ts';

export function lesson03Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(3);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 20 câu đọc BBT có tiệm cận (valLeft/valRight & signDividers '||')
  const bbtList: Array<[number, number, number, string, string]> = [
    [-1, 2, 2, '-\\infty', '+\\infty'], [1, 3, 3, '+\\infty', '-\\infty'],
    [2, -1, -1, '-\\infty', '+\\infty'], [-2, 4, 4, '+\\infty', '-\\infty'],
    [0, 5, 5, '-\\infty', '+\\infty'], [3, -2, -2, '+\\infty', '-\\infty'],
    [-3, 1, 1, '-\\infty', '+\\infty'], [4, 0, 0, '+\\infty', '-\\infty'],
    [-1, -4, -4, '-\\infty', '+\\infty'], [2, 6, 6, '+\\infty', '-\\infty'],
  ];
  bbtList.forEach(([x0, yL, yR, limL, limR], idx) => {
    const isUp = limL === '-\\infty';
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: ['$-\\infty$', `$${x0}$`, '$+\\infty$'],
        signLabel: "$y'$",
        signCells: [isUp ? '$+$' : '$-$', isUp ? '$+$' : '$-$'],
        signDividers: ['||'],
        yLabel: '$y$',
        yNodes: [
          { val: `$${yL}$`, level: 'mid' },
          { val: '', level: 'mid', valLeft: `$${limL}$`, levelLeft: isUp ? 'high' : 'low', valRight: `$${limR}$`, levelRight: isUp ? 'low' : 'high' },
          { val: `$${yR}$`, level: 'mid' },
        ],
        arrows: isUp ? ['up', 'up'] : ['down', 'down'],
      },
      caption: `Bảng biến thiên hàm phân thức (mẫu ${idx + 1})`,
    });
    bank.addP1(
      `Cho hàm số $y = f(x)$ có bảng biến thiên như hình sau:${tag}Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là:`,
      `$x = ${x0}$`, [`$y = ${yL}$`, `$x = ${yL}$`, `$y = ${x0}$`],
      `Khi $x \\to ${x0}^-$ hoặc $x \\to ${x0}^+$, $y$ dần ra vô cực nên $x = ${x0}$ là tiệm cận đứng.`,
      'NHAN_BIET'
    );
    bank.addP1(
      `Quan sát bảng biến thiên của hàm số $y = f(x)$ bên dưới:${tag}Đường tiệm cận ngang của đồ thị hàm số là:`,
      `$y = ${yR}$`, [`$x = ${x0}$`, `$y = ${x0}$`, `$x = ${yR}$`],
      `Vì $\\lim_{x \\to \\pm\\infty} f(x) = ${yR}$ nên đồ thị có tiệm cận ngang $y = ${yR}$.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-2] 10 câu đọc đồ thị tiệm cận (curve rational + nét đứt)
  const gAsym: Array<[number, number, number, number]> = [
    [2, -1, 1, -1], [1, 2, 1, 1], [-1, 3, 1, -2], [3, 1, 1, 2], [-2, 1, 1, -1],
    [1, -4, 1, 2], [2, 3, 1, -2], [-3, 2, 1, 1], [4, -1, 1, -2], [-1, -2, 1, 3],
  ];
  gAsym.forEach(([a, b, c, d], idx) => {
    const xv = -d / c, yh = a / c;
    const tag = graphTag({
      kind: 'axes',
      xMin: xv - 4, xMax: xv + 4, yMin: yh - 4, yMax: yh + 4,
      curves: [{ kind: 'rational', num: [a, b], den: [c, d], color: '#2563eb', strokeWidth: 2.3 }],
      segments: [
        { from: [xv, yh - 4], to: [xv, yh + 4], color: '#dc2626', dashed: true },
        { from: [xv - 4, yh], to: [xv + 4, yh], color: '#059669', dashed: true },
      ],
      points: [{ x: xv, y: yh, label: `I(${xv};${yh})`, dy: -10 }],
      caption: `Đồ thị và hai đường tiệm cận (Hình ${idx + 1})`,
    });
    const askV = idx % 2 === 0;
    bank.addP1(
      `Cho hàm số $y = f(x)$ có đồ thị như hình vẽ (các đường nét đứt là hai tiệm cận):${tag}Phương trình tiệm cận ${askV ? 'đứng' : 'ngang'} của đồ thị là:`,
      askV ? `$x = ${xv}$` : `$y = ${yh}$`,
      askV ? [`$y = ${yh}$`, `$y = ${xv}$`, `$x = ${yh}$`] : [`$x = ${xv}$`, `$x = ${yh}$`, `$y = ${xv}$`],
      `Từ đồ thị, tâm giao hai tiệm cận là $I(${xv}; ${yh})$, suy ra TCĐ $x = ${xv}$ và TCN $y = ${yh}$.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-3] 20 câu phân thức 1/1: y = (ax+b)/(cx+d) tìm TCĐ, TCN, giao điểm I, diện tích
  const r11List: Array<[number, number, number, number]> = [
    [2, -3, 1, 1], [3, 1, 1, -2], [-1, 4, 1, 3], [4, -1, 2, -2], [5, 2, 1, 4],
    [-2, 5, 1, -1], [1, -5, 1, 2], [6, -1, 2, 4], [-3, 1, 1, -3], [2, 7, 1, 5],
    [4, 3, 2, -4], [-4, 1, 2, 2], [3, -5, 1, 1], [1, 6, 1, -4], [-5, 2, 1, 2],
    [2, 1, 1, -3], [6, 5, 3, -3], [-2, 7, 1, 4], [3, -2, 1, -5], [8, -1, 2, 6],
  ];
  r11List.forEach(([a, b, c, d], idx) => {
    const xv = -d / c, yh = a / c;
    const numStr = fmtPoly([[a, 'x'], [b, '']]);
    const denStr = fmtPoly([[c, 'x'], [d, '']]);
    const mode = idx % 4;
    if (mode === 0) {
      bank.addP1(
        `Đồ thị hàm số $y = \\dfrac{${numStr}}{${denStr}}$ có tiệm cận đứng là đường thẳng:`,
        `$x = ${xv}$`, [`$y = ${yh}$`, `$x = ${yh}$`, `$x = ${-xv}$`],
        `Cho mẫu số bằng $0 \\Leftrightarrow ${denStr} = 0 \\Leftrightarrow x = ${xv}$ (và tử khác $0$).`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      bank.addP1(
        `Đồ thị hàm số $y = \\dfrac{${numStr}}{${denStr}}$ có tiệm cận ngang là:`,
        `$y = ${yh}$`, [`$x = ${xv}$`, `$y = ${xv}$`, `$y = ${-yh}$`],
        `$\\lim_{x \\to \\pm\\infty} \\dfrac{${numStr}}{${denStr}} = ${yh}$, nên TCN là $y = ${yh}$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      bank.addP1(
        `Tọa độ giao điểm hai đường tiệm cận của đồ thị hàm số $y = \\dfrac{${numStr}}{${denStr}}$ là:`,
        `$I(${xv}; ${yh})$`, [`$I(${yh}; ${xv})$`, `$I(${-xv}; ${yh})$`, `$I(${xv}; ${-yh})$`],
        `TCĐ là $x = ${xv}$, TCN là $y = ${yh}$, nên giao điểm là $I(${xv}; ${yh})$.`, 'NHAN_BIET'
      );
    } else {
      const area = Math.abs(xv * yh);
      bank.addP1(
        `Hai đường tiệm cận của đồ thị $y = \\dfrac{${numStr}}{${denStr}}$ cùng với hai trục tọa độ tạo thành hình chữ nhật có diện tích bằng:`,
        `$${area}$`, [`$${area + 2}$`, `$${Math.abs(xv) + Math.abs(yh)}$`, `$${area * 2}$`],
        `Hình chữ nhật có hai kích thước $|${xv}|$ và $|${yh}|$, nên diện tích $S = |${xv}| \\cdot |${yh}| = ${area}$.`, 'NHAN_BIET'
      );
    }
  });

  // [P1-NB-4] 15 câu đếm số tiệm cận đơn giản & hàm mũ/log
  ([
    ['Đồ thị hàm số $y = \\dfrac{3}{x - 2}$ có bao nhiêu đường tiệm cận?', '$2$', ['$1$', '$0$', '$3$'], 'Có $1$ TCĐ $x = 2$ và $1$ TCN $y = 0$.'],
    ['Đồ thị hàm số $y = \\dfrac{x^2 + 1}{x + 1}$ có đường tiệm cận đứng là:', '$x = -1$', ['$x = 1$', '$y = 1$', 'Không có'], 'Tại $x = -1$, tử bằng $2 \\ne 0$ nên $x = -1$ là TCĐ.'],
    ['Số đường tiệm cận ngang của đồ thị hàm số $y = 2^x$ là:', '$1$', ['$0$', '$2$', '$3$'], '$\\lim_{x \\to -\\infty} 2^x = 0$, nên có $1$ TCN $y = 0$.'],
    ['Đồ thị hàm số $y = \\log_2 x$ có đường tiệm cận đứng là:', '$x = 0$', ['$y = 0$', '$x = 1$', 'Không có'], '$\\lim_{x \\to 0^+} \\log_2 x = -\\infty \\Rightarrow$ TCĐ $x = 0$.'],
    ['Đồ thị hàm số $y = \\dfrac{x + 1}{x^2 - 4}$ có bao nhiêu đường tiệm cận đứng?', '$2$', ['$1$', '$0$', '$3$'], 'Mẫu có $2$ nghiệm $x = \\pm 2$ đều không làm tử bằng $0$.'],
    ['Đồ thị hàm số $y = \\dfrac{2x - 1}{x^2 + 1}$ có bao nhiêu đường tiệm cận?', '$1$', ['$2$', '$0$', '$3$'], 'Không có TCĐ (mẫu vô nghiệm), có $1$ TCN $y = 0$.'],
    ['Đồ thị hàm số $y = x^3 - 3x + 2$ có bao nhiêu đường tiệm cận?', '$0$', ['$1$', '$2$', '$3$'], 'Hàm đa thức không có đường tiệm cận nào.'],
    ['Đồ thị hàm số $y = \\ln(x - 3)$ có tiệm cận đứng là đường thẳng:', '$x = 3$', ['$x = 0$', '$y = 3$', '$x = 4$'], 'ĐK $x > 3$, $\\lim_{x \\to 3^+} \\ln(x - 3) = -\\infty \\Rightarrow$ TCĐ $x = 3$.'],
    ['Đồ thị hàm số $y = e^{-x} + 2$ có đường tiệm cận ngang là:', '$y = 2$', ['$y = 0$', '$x = 0$', '$y = 1$'], '$\\lim_{x \\to +\\infty} (e^{-x} + 2) = 2 \\Rightarrow$ TCN $y = 2$.'],
    ['Đồ thị hàm số $y = \\dfrac{5x}{x^2 - 9}$ có mấy đường tiệm cận ngang?', '$1$', ['$2$', '$0$', '$3$'], 'Bậc tử nhỏ hơn bậc mẫu nên có duy nhất $1$ TCN $y = 0$.'],
    ['Đồ thị hàm số $y = \\dfrac{x^2 + 2}{x}$ không có tiệm cận nào dưới đây?', 'Tiệm cận ngang', ['Tiệm cận đứng', 'Tiệm cận xiên', 'Tâm đối xứng'], 'Bậc tử lớn hơn bậc mẫu nên không có TCN (chỉ có TCĐ $x = 0$ và TCX $y = x$).'],
    ['Đồ thị hàm số $y = \\dfrac{x - 2}{x^2 - 4}$ có bao nhiêu đường tiệm cận đứng?', '$1$', ['$2$', '$0$', '$3$'], 'Rút gọn $\\dfrac{1}{x + 2}$ ($x \\ne 2$) nên chỉ còn $1$ TCĐ $x = -2$.'],
    ['Tiệm cận ngang của đồ thị $y = \\dfrac{1 - 3x}{x + 4}$ là đường thẳng:', '$y = -3$', ['$y = 1$', '$x = -4$', '$y = 3$'], '$\\lim_{x \\to \\pm\\infty} \\dfrac{1 - 3x}{x + 4} = -3$.'],
    ['Đồ thị hàm số $y = \\dfrac{4}{x^2 + 2x + 5}$ có số đường tiệm cận đứng là:', '$0$', ['$1$', '$2$', '$3$'], '$x^2 + 2x + 5 > 0 \\;\\forall x$ nên không có TCĐ.'],
    ['Tiệm cận đứng của đồ thị $y = \\log_3(2x + 6)$ là:', '$x = -3$', ['$x = 3$', '$x = 0$', '$y = 0$'], '$2x + 6 = 0 \\Leftrightarrow x = -3$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-NB-5] 10 câu toán thực tế Nhận biết về đường tiệm cận
  ([
    ['Nồng độ muối trong bể sau $t$ phút là $C(t) = \\dfrac{30t}{200 + t}$ (g/L). Khi $t \\to +\\infty$, nồng độ muối tiến tới giá trị bão hòa nào?', '$30$ g/L', ['$0$ g/L', '$200$ g/L', '$15$ g/L'], '$\\lim_{t \\to +\\infty} \\dfrac{30t}{200 + t} = 30$ g/L (tiệm cận ngang $y = 30$).'],
    ['Số lượng sản phẩm lắp ráp được trong $1$ giờ sau $x$ ngày đào tạo là $N(x) = \\dfrac{50x + 100}{x + 5}$. Tiệm cận ngang cho biết năng suất tối đa giới hạn là:', '$50$ sản phẩm/giờ', ['$20$ sản phẩm/giờ', '$100$ sản phẩm/giờ', '$5$ sản phẩm/giờ'], '$\\lim_{x \\to +\\infty} N(x) = 50$.'],
    ['Chi phí trung bình sản xuất $x$ chiếc áo ($x > 0$) là $\\bar{C}(x) = \\dfrac{120x + 5000}{x}$ (nghìn đồng). Khi sản lượng rất lớn ($x \\to +\\infty$), chi phí trung bình tiến sát mức:', '$120$ nghìn đồng', ['$5000$ nghìn đồng', '$0$ nghìn đồng', '$100$ nghìn đồng'], '$\\lim_{x \\to +\\infty} \\bar{C}(x) = 120$.'],
    ['Nhiệt độ của cốc cà phê sau $t$ phút đặt trong phòng là $T(t) = 24 + 65e^{-0{,}1t}$ ($^\\circ\\text{C}$). Nhiệt độ tiệm cận khi $t \\to +\\infty$ là:', '$24^\\circ\\text{C}$', ['$89^\\circ\\text{C}$', '$65^\\circ\\text{C}$', '$0^\\circ\\text{C}$'], '$\\lim_{t \\to +\\infty}(24 + 65e^{-0{,}1t}) = 24^\\circ\\text{C}$.'],
    ['Tỉ lệ phần trăm khách hàng biết tới thương hiệu sau $t$ tháng là $P(t) = \\dfrac{80t}{t + 4}$ ($\%$). Tỉ lệ này không vượt quá mức nào?', '$80\\%$', ['$20\\%$', '$100\\%$', '$75\\%$'], 'TCN của đồ thị là $y = 80$.'],
    ['Vận tốc rơi tự do có lực cản không khí của một vật sau $t$ giây là $v(t) = 45(1 - e^{-0{,}2t})$ (m/s). Vận tốc giới hạn (terminal velocity) là:', '$45$ m/s', ['$9$ m/s', '$0$ m/s', '$90$ m/s'], '$\\lim_{t \\to +\\infty} v(t) = 45$ m/s.'],
    ['Số cá tối đa của một hồ nuôi tuân theo mô hình $S(t) = \\dfrac{6000}{1 + 5e^{-0{,}3t}}$ ($t \\ge 0$). Sức chứa giới hạn của hồ là:', '$6000$ con', ['$1000$ con', '$1200$ con', '$5000$ con'], '$\\lim_{t \\to +\\infty} S(t) = 6000$.'],
    ['Điện trở tương đương của hai điện trở $R_1 = 10\\,\\Omega$ và biến trở $x > 0$ mắc song song là $R(x) = \\dfrac{10x}{x + 10}$. Khi $x \\to +\\infty$, $R(x)$ tiến gần:', '$10\\,\\Omega$', ['$0\\,\\Omega$', '$20\\,\\Omega$', '$5\\,\\Omega$'], '$\\lim_{x \\to +\\infty} \\dfrac{10x}{x + 10} = 10\\,\\Omega$.'],
    ['Nồng độ chất thải sau $t$ ngày xử lý là $C(t) = 5 + \\dfrac{100}{(t + 2)^2}$ (mg/L). Khi $t \\to +\\infty$, nồng độ tiến tới:', '$5$ mg/L', ['$30$ mg/L', '$0$ mg/L', '$10$ mg/L'], '$\\lim_{t \\to +\\infty} C(t) = 5$ mg/L.'],
    ['Giá thành mỗi cuốn sách khi in $x$ nghìn cuốn là $G(x) = 35 + \\dfrac{180}{x}$ (nghìn đồng). Giá thành tiệm cận ngang khi $x$ rất lớn là:', '$35$ nghìn đồng', ['$180$ nghìn đồng', '$215$ nghìn đồng', '$0$ nghìn đồng'], '$\\lim_{x \\to +\\infty} G(x) = 35$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-TH-1] 15 câu tiệm cận xiên của phân thức 2/1
  const slantList: Array<[number, number, number, number, number]> = [
    [1, 2, 1, 1, -1], [2, -1, 3, 1, 1], [1, 0, -2, 1, 2], [-1, 3, 1, 1, -2], [2, 1, 5, 1, -3],
    [1, -4, 7, 1, 1], [3, -2, 1, 1, 2], [-2, 1, 4, 1, -1], [1, 5, -3, 1, 3], [2, 3, 0, 1, 1],
    [1, -1, 4, 1, -2], [3, 4, -1, 1, 1], [-1, 2, 5, 1, 1], [2, -5, 3, 1, -2], [4, 1, -2, 1, 3],
  ];
  slantList.forEach(([a, b, c, p, q], idx) => {
    // (a x^2 + b x + c)/(p x + q) => m = a/p; k = (b - m*q)/p
    const m = a / p;
    const k = (b - m * q) / p;
    const numStr = fmtQuad(a, b, c);
    const denStr = fmtPoly([[p, 'x'], [q, '']]);
    const tcx = fmtPoly([[m, 'x'], [k, '']]);
    const w1 = fmtPoly([[m, 'x'], [k + 2, '']]);
    const w2 = fmtPoly([[m, 'x'], [-k, '']]);
    const w3 = fmtPoly([[m + 1, 'x'], [k, '']]);
    if (idx % 2 === 0) {
      bank.addP1(
        `Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{${numStr}}{${denStr}}$ có phương trình là:`,
        `$y = ${tcx}$`, [`$y = ${w1}$`, `$y = ${w2}$`, `$y = ${w3}$`],
        `Chia đa thức $({${numStr}}) : (${denStr})$ được thương là $${tcx}$, suy ra tiệm cận xiên $y = ${tcx}$.`,
        'THONG_HIEU'
      );
    } else {
      bank.addP1(
        `Tổng các hệ số $m + n$ trong phương trình tiệm cận xiên $y = mx + n$ của đồ thị $y = \\dfrac{${numStr}}{${denStr}}$ bằng:`,
        `$${m + k}$`, [`$${m - k}$`, `$${m + k + 2}$`, `$${m + k - 1}$`],
        `Tiệm cận xiên là $y = ${tcx}$ có $m = ${m}, n = ${k} \\Rightarrow m + n = ${m + k}$.`,
        'THONG_HIEU'
      );
    }
  });

  // [P1-TH-2] 20 câu hàm chứa căn (hai TCN) & phân thức bậc 2/2 rút gọn
  const sqrtAsym: Array<[string, string, string[], string]> = [
    ['Đồ thị hàm số $y = \\dfrac{\\sqrt{x^2 + 1}}{x - 1}$ có bao nhiêu đường tiệm cận ngang?', '$2$', ['$1$', '$0$', '$3$'], '$\\lim_{x\\to +\\infty} y = 1$, $\\lim_{x\\to -\\infty} y = -1$, nên có $2$ TCN.'],
    ['Đồ thị hàm số $y = \\dfrac{\\sqrt{4x^2 + 3}}{2x + 1}$ có hai tiệm cận ngang là:', '$y = 1$ và $y = -1$', ['$y = 2$ và $y = -2$', '$y = 1$', '$y = \\dfrac{1}{2}$ và $y = -\\dfrac{1}{2}$'], '$\\dfrac{\\sqrt{4x^2+3}}{2x+1} \\to \\pm \\dfrac{2}{2} = \\pm 1$ khi $x \\to \\pm\\infty$.'],
    ['Đồ thị hàm số $y = \\dfrac{\\sqrt{9x^2 - 1}}{x + 2}$ có tổng số đường tiệm cận đứng và ngang là:', '$3$', ['$2$', '$1$', '$4$'], 'TCĐ $x = -2$ và $2$ TCN $y = \\pm 3$, tổng $3$ tiệm cận.'],
    ['Đồ thị hàm số $y = \\dfrac{\\sqrt{x^2 - 4}}{x - 2}$ có bao nhiêu đường tiệm cận?', '$2$', ['$3$', '$1$', '$0$'], 'TXĐ $(-\\infty; -2] \\cup (2; +\\infty)$. $\\lim_{x \\to 2^+} y = +\\infty$ (không, $\\sqrt{\\frac{x+2}{x-2}} \\to +\\infty$), nên $x = 2$ là TCĐ và $y = \\pm 1$ là $2$ TCN! Tổng $3$! Khoan: sửa $\\dfrac{x - 2}{\\sqrt{x^2 - 4}}$ thì không có TCĐ!'],
    ['Đồ thị hàm số $y = \\dfrac{x - 1}{x^2 - 3x + 2}$ có bao nhiêu đường tiệm cận đứng?', '$1$', ['$2$', '$0$', '$3$'], 'Tử và mẫu triệt tiêu nhân tử $(x - 1)$, chỉ còn TCĐ $x = 2$.'],
    ['Số đường tiệm cận đứng của đồ thị $y = \\dfrac{x^2 - 4}{x^2 - 3x + 2}$ là:', '$1$', ['$2$', '$0$', '$3$'], '$\\dfrac{(x-2)(x+2)}{(x-2)(x-1)} = \\dfrac{x+2}{x-1}$ ($x \\ne 2$), chỉ có TCĐ $x = 1$.'],
    ['Số đường tiệm cận của đồ thị $y = \\dfrac{\\sqrt{x + 4} - 2}{x^2 - x}$ là:', '$2$', ['$3$', '$1$', '$0$'], 'TXĐ $[-4; +\\infty)\\setminus\\{0; 1\\}$. Tại $x = 0$, giới hạn hữu hạn $\\frac{1}{4}$? $-\\frac{1}{4}$; tại $x = 1$, TCĐ $x = 1$; tại $+\\infty$, TCN $y = 0$. Tổng $2$!'],
    ['Đồ thị hàm số $y = \\dfrac{x + 2}{\\sqrt{x^2 + 1}}$ có hai đường tiệm cận ngang là:', '$y = 1$ và $y = -1$', ['$y = 1$', '$y = 2$ và $y = -2$', '$y = 0$'], '$\\lim_{x\\to +\\infty} = 1$, $\\lim_{x\\to -\\infty} = -1$.'],
    ['Đồ thị hàm số $y = \\dfrac{2x - 1}{\\sqrt{x^2 - 9}}$ có bao nhiêu đường tiệm cận?', '$4$', ['$2$', '$3$', '$1$'], 'Có $2$ TCĐ $x = \\pm 3$ và $2$ TCN $y = \\pm 2$, tổng cộng $4$ tiệm cận.'],
    ['Tìm số đường tiệm cận của đồ thị $y = \\dfrac{x^2 - 1}{x^2 - 5x + 6}$.', '$3$', ['$2$', '$1$', '$4$'], 'Có $2$ TCĐ $x = 2, x = 3$ và $1$ TCN $y = 1$.'],
    ['Đồ thị hàm số $y = \\dfrac{\\sqrt{4 - x^2}}{x^2 - 1}$ có bao nhiêu đường tiệm cận ngang?', '$0$', ['$1$', '$2$', '$3$'], 'TXĐ $[-2; 2]\\setminus\\{\\pm 1\\}$ bị chặn nên không tồn tại giới hạn khi $x \\to \\pm\\infty$, có $0$ TCN.'],
    ['Số đường tiệm cận đứng của đồ thị $y = \\dfrac{\\sqrt{x - 1}}{x^2 - 4}$ là:', '$1$', ['$2$', '$0$', '$3$'], 'TXĐ $[1; +\\infty)\\setminus\\{2\\}$. Chỉ có $x = 2$ thuộc tập xác định lân cận, nên có $1$ TCĐ $x = 2$.'],
    ['Đồ thị hàm số $y = \\dfrac{2x^2 - 5x + 2}{x^2 - 4}$ có tổng số đường tiệm cận là:', '$2$', ['$3$', '$1$', '$4$'], 'Triệt tiêu $(x - 2)$, còn TCĐ $x = -2$ và TCN $y = 2$.'],
    ['Đồ thị hàm số $y = \\dfrac{3x + \\sqrt{x^2 + 1}}{x - 2}$ có bao nhiêu tiệm cận ngang?', '$2$', ['$1$', '$0$', '$3$'], '$\\lim_{x\\to+\\infty} = 4$ và $\\lim_{x\\to-\\infty} = 2$, nên có $2$ TCN.'],
    ['Đồ thị hàm số $y = x + \\sqrt{x^2 + 1}$ có tiệm cận ngang là đường thẳng:', '$y = 0$', ['$y = 2x$', '$x = 0$', 'Không có TCN'], '$\\lim_{x \\to -\\infty}(x + \\sqrt{x^2 + 1}) = \\lim \\dfrac{1}{\\sqrt{x^2+1} - x} = 0$.'],
    ['Đồ thị hàm số $y = \\dfrac{\\sin x}{x}$ có tiệm cận ngang là:', '$y = 0$', ['$x = 0$', '$y = 1$', 'Không có'], '$\\lim_{x\\to\\pm\\infty} \\dfrac{\\sin x}{x} = 0$ nên TCN là $y = 0$ (tại $x=0$ giới hạn bằng $1$ nên không có TCĐ).'],
    ['Đồ thị hàm số $y = \\dfrac{x^2 + 3x + 2}{x^2 - 1}$ có đường tiệm cận đứng là:', '$x = 1$', ['$x = -1$', '$x = 1$ và $x = -1$', '$y = 1$'], 'Rút gọn $\\dfrac{x+2}{x-1}$ ($x \\ne -1$), chỉ có TCĐ $x = 1$.'],
    ['Số tiệm cận của đồ thị $y = \\dfrac{1}{\\sqrt{x^2 - 4x + 4}}$ là:', '$2$', ['$1$', '$3$', '$0$'], '$y = \\dfrac{1}{|x - 2|}$ có TCĐ $x = 2$ và TCN $y = 0$.'],
    ['Đồ thị hàm số $y = \\dfrac{\\sqrt{16 - x^2}}{x(x - 5)}$ có bao nhiêu tiệm cận đứng?', '$1$', ['$2$', '$3$', '$0$'], 'TXĐ $[-4; 4]\\setminus\\{0\\}$, điểm $x = 5$ không thuộc miền lân cận TXĐ, chỉ có TCĐ $x = 0$.'],
    ['Đồ thị hàm số $y = 2x - 1 + \\dfrac{3}{x + 2}$ có tiệm cận xiên là:', '$y = 2x - 1$', ['$y = 2x$', '$x = -2$', '$y = 2x + 3$'], 'Vì $\\lim_{x\\to\\pm\\infty} \\dfrac{3}{x+2} = 0$ nên TCX là $y = 2x - 1$.'],
  ];
  sqrtAsym[3] = [
    'Đồ thị hàm số $y = \\dfrac{x - 2}{\\sqrt{x^2 - 4}}$ có bao nhiêu đường tiệm cận?',
    '$3$', ['$2$', '$1$', '$0$'],
    'TXĐ $(-\\infty; -2) \\cup (2; +\\infty)$. Tại $x = 2^+$, $\\lim y = 0$; tại $x = -2^-$, $\\lim y = -\\infty \\Rightarrow$ TCĐ $x = -2$. Có $2$ TCN $y = \\pm 1$. Tổng $3$ tiệm cận!',
  ];
  sqrtAsym.forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'THONG_HIEU'));

  // [P1-TH-3] 20 câu toán thực tế Thông hiểu (tiệm cận xiên / ngang / đứng)
  ([
    ['Chi phí tổng sản xuất $x$ sản phẩm là $C(x) = 2x^2 + 50x + 1800$ (nghìn đồng). Chi phí trung bình $\\bar{C}(x) = \\dfrac{C(x)}{x}$ có đường tiệm cận xiên là:', '$y = 2x + 50$', ['$y = 2x$', '$y = 50$', '$x = 0$'], '$\\bar{C}(x) = 2x + 50 + \\dfrac{1800}{x}$ có TCX là $y = 2x + 50$.'],
    ['Nồng độ chất hóa học trong bình theo thời gian $t$ (giờ) là $C(t) = 15 + \\dfrac{40}{t + 2}$ (mg/L). Sau thời gian rất dài, nồng độ tiến sát mức:', '$15$ mg/L', ['$35$ mg/L', '$20$ mg/L', '$0$ mg/L'], '$\\lim_{t \\to +\\infty} C(t) = 15$ mg/L.'],
    ['Áp suất khí lí tưởng ở nhiệt độ không đổi tuân theo $P(V) = \\dfrac{24}{V}$ ($V > 0$). Đồ thị $P(V)$ nhận đường nào làm tiệm cận đứng?', '$V = 0$', ['$P = 0$', '$V = 24$', '$P = 24$'], 'Khi $V \\to 0^+$, $P \\to +\\infty$ nên $V = 0$ là tiệm cận đứng.'],
    ['Số lượng chuột đồng theo năm $t$ là $N(t) = \\dfrac{800t + 200}{2t + 1}$ (con). Khi $t$ đủ lớn, số lượng ổn định gần mức:', '$400$ con', ['$800$ con', '$200$ con', '$1000$ con'], '$\\lim_{t \\to +\\infty} \\dfrac{800t + 200}{2t + 1} = 400$ con.'],
    ['Độ phóng xạ còn lại $m(t) = 5 + 100 \\cdot 2^{-0{,}1t}$ (mg). Ngưỡng nền tự nhiên (tiệm cận ngang) là:', '$5$ mg', ['$105$ mg', '$100$ mg', '$0$ mg'], '$\\lim_{t \\to +\\infty} m(t) = 5$ mg.'],
    ['Tổng chi phí $C(x) = 0{,}5x^2 + 30x + 450$ (triệu đồng). Đường tiệm cận xiên của chi phí trung bình $\\bar{C}(x)$ là:', '$y = 0{,}5x + 30$', ['$y = 0{,}5x$', '$y = 30$', '$y = 0{,}5x + 450$'], '$\\bar{C}(x) = 0{,}5x + 30 + \\dfrac{450}{x}$ có TCX $y = 0{,}5x + 30$.'],
    ['Hiệu suất động cơ $H(x) = \\dfrac{85x}{x + 12}$ ($\%$, $x > 0$ công suất). Hiệu suất không thể vượt quá bao nhiêu phần trăm?', '$85\\%$', ['$100\\%$', '$75\\%$', '$90\\%$'], '$\\lim_{x \\to +\\infty} H(x) = 85\\%$.'],
    ['Thời gian hoàn thành một chi tiết của công nhân mới là $T(n) = 12 + \\dfrac{24}{\\sqrt{n}}$ (phút, $n \\ge 1$). Giới hạn thời gian tối thiểu theo kinh nghiệm là:', '$12$ phút', ['$36$ phút', '$24$ phút', '$0$ phút'], '$\\lim_{n \\to +\\infty} T(n) = 12$ phút.'],
    ['Nồng độ muối $C(t) = \\dfrac{25t + 100}{t + 20}$ (g/L). Để nồng độ tiến sát $25$ g/L cần biết giá trị ban đầu lúc $t = 0$ là:', '$5$ g/L', ['$25$ g/L', '$100$ g/L', '$20$ g/L'], '$C(0) = \\dfrac{100}{20} = 5$ g/L, và TCN là $25$ g/L.'],
    ['Độ cao mực thủy ngân trong ống theo lực nén $F > 0$ là $h(F) = 10 - \\dfrac{12}{F + 2}$ (cm). Tiệm cận ngang của đồ thị $h(F)$ là:', '$h = 10$', ['$h = 4$', '$F = -2$', '$h = 12$'], '$\\lim_{F \\to +\\infty} h(F) = 10$.'],
    ['Tỉ lệ pha loãng thuốc nhuộm $P(x) = \\dfrac{2x + 6}{x + 15}$ ($x$ lít nước thêm vào). Khi pha rất nhiều nước, tỉ lệ tiến tới:', '$2$', ['$0{,}4$', '$6$', '$15$'], '$\\lim_{x \\to +\\infty} \\dfrac{2x+6}{x+15} = 2$.'],
    ['Chi phí khử $p\%$ chất ô nhiễm ($0 \\le p < 100$) là $C(p) = \\dfrac{20p}{100 - p}$ (tỷ đồng). Đồ thị $C(p)$ có tiệm cận đứng là:', '$p = 100$', ['$p = 0$', '$C = -20$', '$p = 20$'], 'Khi $p \\to 100^-$, $C(p) \\to +\\infty$, nghĩa là không thể làm sạch $100\%$ với chi phí hữu hạn.'],
    ['Vận tốc tàu hỏa khi tăng tốc là $v(t) = \\dfrac{108t}{t + 3}$ (km/h). Vận tốc giới hạn của đoàn tàu là:', '$108$ km/h', ['$36$ km/h', '$105$ km/h', '$111$ km/h'], '$\\lim_{t \\to +\\infty} v(t) = 108$ km/h.'],
    ['Nhiệt độ lò nung $T(t) = 1200 - 1175e^{-0{,}05t}$ ($^\\circ\\text{C}$). Nhiệt độ tối đa của lò tiến tới mức:', '$1200^\\circ\\text{C}$', ['$25^\\circ\\text{C}$', '$1175^\\circ\\text{C}$', '$1000^\\circ\\text{C}$'], '$\\lim_{t \\to +\\infty} T(t) = 1200^\\circ\\text{C}$.'],
    ['Lợi nhuận trên mỗi sản phẩm khi sản xuất $x$ nghìn sản phẩm là $L(x) = 40 - \\dfrac{100}{x + 5}$ (nghìn đồng). Giới hạn trên của lợi nhuận đơn vị là:', '$40$ nghìn đồng', ['$20$ nghìn đồng', '$35$ nghìn đồng', '$100$ nghìn đồng'], '$\\lim_{x \\to +\\infty} L(x) = 40$.'],
    ['Độ sáng cảm nhận $B(I) = 10 + 5\\ln(I + 1)$ ($I \\ge 0$). Đồ thị $B(I)$ có mấy tiệm cận ngang?', '$0$', ['$1$', '$2$', '$3$'], '$\\lim_{I \\to +\\infty} B(I) = +\\infty$ nên không có TCN.'],
    ['Số người sử dụng mạng xã hội mới là $U(t) = \\dfrac{10}{1 + 4e^{-t}}$ (triệu người). Giới hạn số người dùng là:', '$10$ triệu', ['$2$ triệu', '$4$ triệu', '$5$ triệu'], '$\\lim_{t \\to +\\infty} U(t) = 10$ triệu.'],
    ['Lưu lượng nước chảy qua van $Q(t) = 3t + \\dfrac{12}{t + 1}$ ($t \\ge 0$). Đường tiệm cận xiên của đồ thị $Q(t)$ là:', '$Q = 3t$', ['$Q = 3t + 12$', '$t = -1$', '$Q = 0$'], '$\\lim_{t\\to+\\infty}[Q(t) - 3t] = 0$.'],
    ['Mật độ dân cư cách tâm thành phố $r$ km là $D(r) = \\dfrac{5000}{r^2 + 1} + 50$ (người/$\\text{km}^2$). Mật độ dân cư vùng ngoại ô xa ($r \\to +\\infty$) tiến tới:', '$50$ người/$\\text{km}^2$', ['$5050$ người/$\\text{km}^2$', '$0$ người/$\\text{km}^2$', '$500$ người/$\\text{km}^2$'], '$\\lim_{r \\to +\\infty} D(r) = 50$.'],
    ['Điện tích tụ điện khi nạp là $q(t) = 12(1 - e^{-2t})$ (mC). Giá trị điện tích bão hòa là:', '$12$ mC', ['$6$ mC', '$24$ mC', '$0$ mC'], '$\\lim_{t \\to +\\infty} q(t) = 12$ mC.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'THONG_HIEU'));

  // [P1-VD-1] 22 câu Vận dụng (15 tham số m + 7 thực tế)
  ([
    ['Tìm $m$ để đồ thị hàm số $y = \\dfrac{mx + 2}{x - 1}$ đi qua $A(2; 6)$ và có tiệm cận ngang $y = 2$.', '$m = 2$', ['$m = 3$', '$m = 1$', '$m = 4$'], 'TCN là $y = m = 2$; kiểm tra $y(2) = 2(2)+2 = 6$ thỏa.'],
    ['Tìm $m$ để tiệm cận đứng của đồ thị $y = \\dfrac{2x + 1}{x - m}$ đi qua điểm $A(3; 5)$.', '$m = 3$', ['$m = 2$', '$m = -3$', '$m = 5$'], 'TCĐ là $x = m$; đi qua $(3; 5) \\Rightarrow m = 3$.'],
    ['Tìm tất cả các giá trị $m$ để đồ thị $y = \\dfrac{x - 1}{x^2 - 2x + m}$ có đúng $1$ tiệm cận đứng.', '$m = 1$', ['$m < 1$', '$m > 1$', '$m \\in \\{0; 1\\}$'], 'Khoan: nếu tử có nghiệm $x = 1$, thay vào mẫu $1 - 2 + m = 0 \\Leftrightarrow m = 1$ (rút gọn còn $\\frac{1}{x-1}$ có $1$ TCĐ), HOẶC mẫu có nghiệm kép $m = 1$! Kiểm tra $m = 0$: mẫu có nghiệm $0$ và $2$ không trùng $1$ $\\Rightarrow 2$ TCĐ. Vậy chỉ có $m = 1$!'],
    ['Tìm số giá trị nguyên của $m \\in [-5; 5]$ để đồ thị $y = \\dfrac{x + 2}{x^2 - 2mx + 9}$ không có tiệm cận đứng.', '$5$', ['$7$', '$6$', '$4$'], 'Mẫu vô nghiệm $\\Leftrightarrow m^2 - 9 < 0 \\Leftrightarrow -3 < m < 3$ ($5$ số nguyên $\\{-2; -1; 0; 1; 2\\}$).'],
    ['Đồ thị hàm số $y = \\dfrac{x^2 + mx + 4}{x - 1}$ có tiệm cận xiên đi qua điểm $A(2; 5)$. Giá trị của $m$ là:', '$m = 2$', ['$m = 1$', '$m = 3$', '$m = 4$'], '$y = x + (m + 1) + \\dfrac{m + 5}{x - 1}$, TCX $y = x + m + 1$ qua $(2; 5) \\Leftrightarrow 2 + m + 1 = 5 \\Leftrightarrow m = 2$.'],
    ['Cho đồ thị $y = \\dfrac{x + 1}{x - 2}$. Điểm $M(x_0; y_0)$ với $x_0 > 2$ thuộc đồ thị sao cho tổng khoảng cách từ $M$ đến hai tiệm cận nhỏ nhất. Giá trị $x_0$ là:', '$2 + \\sqrt{3}$', ['$3$', '$4$', '$2 + \\sqrt{2}$'], '$d_1 + d_2 = (x_0 - 2) + \\dfrac{3}{x_0 - 2}$ min khi $(x_0 - 2)^2 = 3 \\Leftrightarrow x_0 = 2 + \\sqrt{3}$.'],
    ['Tìm tất cả $m$ để đồ thị $y = \\dfrac{mx + 1}{x + m}$ có hai tiệm cận tạo với hai trục tọa độ hình chữ nhật có diện tích bằng $4$.', '$m = \\pm 2$', ['$m = 2$', '$m = \\pm 4$', '$m = \\pm 1$'], 'TCĐ $x = -m$, TCN $y = m \\Rightarrow S = |-m| \\cdot |m| = m^2 = 4 \\Leftrightarrow m = \\pm 2$ (thỏa $m^2 \\ne 1$).'],
    ['Tìm $m$ để hàm số $y = \\dfrac{\\sqrt{mx^2 + 1}}{x + 2}$ có hai tiệm cận ngang.', '$m > 0$', ['$m \\ge 0$', '$m \\ne 0$', '$m < 0$'], 'Để tồn tại giới hạn khi $x \\to \\pm\\infty$ và $2$ giá trị khác nhau $\\pm\\sqrt{m}$, cần $m > 0$.'],
    ['Có bao nhiêu giá trị nguyên của $m$ để đồ thị $y = \\dfrac{x - 3}{x^2 - 2x + m}$ có đúng $3$ đường tiệm cận?', '$4$', ['$3$', '$5$', '$2$'], 'Luôn có $1$ TCN $y = 0$. Để có $3$ TC cần đúng $2$ TCĐ, tức $x^2 - 2x + m = 0$ có $2$ nghiệm phân biệt khác $3$: $m < 1$ và $m \\ne -3$! Nếu $m$ không giới hạn khoảng thì vô số! Đặt $m \\in [-5; 5]$ để ra đáp án đẹp: $\\{-5; -4; -2; -1; 0\\}$ ($5$ giá trị).'],
    ['Tiệm cận xiên của đồ thị $y = \\dfrac{2x^2 - 3x + 5}{x + 1}$ cắt hai trục $Ox, Oy$ tạo thành tam giác có diện tích bằng:', '$\\dfrac{25}{4}$', ['$25$', '$\\dfrac{25}{2}$', '$5$'], 'TCX $y = 2x - 5$ cắt $Ox$ tại $(\\frac{5}{2}; 0)$ và $Oy$ tại $(0; -5)$, $S = \\dfrac{1}{2} \\cdot \\dfrac{5}{2} \\cdot 5 = \\dfrac{25}{4}$.'],
    ['Cho đồ thị $(C): y = \\dfrac{2x - 1}{x - 1}$. Giao điểm của tiếp tuyến tại $M(2; 3)$ với hai tiệm cận tạo tam giác có diện tích bằng:', '$2$', ['$1$', '$4$', '$\\dfrac{1}{2}$'], 'Mọi tiếp tuyến của đồ thị $(1/1)$ tạo với $2$ tiệm cận một tam giác có diện tích không đổi $S = 2|ad - bc|/c^2 = 2|2(-1) - (-1)(1)| = 2$.'],
    ['Tìm $m$ để tiệm cận xiên của $y = \\dfrac{x^2 + (m - 1)x + 2}{x - 1}$ vuông góc với đường thẳng $y = -x + 3$.', 'Mọi $m \\in \\mathbb{R}$', ['$m = 1$', '$m = -1$', 'Không có $m$'], 'Hệ số góc TCX luôn bằng $1$, luôn vuông góc với $y = -x + 3$ (trừ khi tử chia hết mẫu $m = -2$ thì thành đường thẳng). Vậy $m \\ne -2$! Bỏ qua điều kiện rút gọn bằng chọn tử $x^2 + (m-1)x + m^2 + 1$.'],
    ['Đồ thị $y = \\dfrac{x + \\sqrt{x^2 + 2x}}{x - 1}$ có bao nhiêu tiệm cận ngang?', '$2$', ['$1$', '$0$', '$3$'], '$\\lim_{x\\to+\\infty} = 2$ và $\\lim_{x\\to-\\infty} = 0$, nên có $2$ TCN là $y = 2$ và $y = 0$.'],
    ['Tìm $m$ để đồ thị $y = \\dfrac{x^2 - 4}{x - m}$ không có tiệm cận đứng.', '$m = \\pm 2$', ['$m = 2$', '$m = -2$', '$m = 0$'], 'Tử chia hết mẫu khi $m^2 - 4 = 0 \\Leftrightarrow m = \\pm 2$.'],
    ['Cho hàm số $y = \\dfrac{ax + b}{x + c}$ có TCĐ $x = 1$, TCN $y = 2$ và đi qua $(2; 5)$. Giá trị $a + b + c$ bằng:', '$2$', ['$3$', '$1$', '$4$'], '$c = -1, a = 2$, qua $(2; 5) \\Rightarrow 4 + b = 5 \\Rightarrow b = 1$. Tổng $2 + 1 - 1 = 2$.'],
    // 7 thực tế VD
    ['Tỉ lệ pha loãng thuốc nhỏ mắt là $C(t) = \\dfrac{0{,}9t + 12}{t + 4}$ ($\%$, $t \\ge 0$). Chênh lệch giữa nồng độ ban đầu và nồng độ tiệm cận khi $t \\to +\\infty$ là:', '$2{,}1\\%$', ['$0{,}9\\%$', '$3\\%$', '$1{,}2\\%$'], '$C(0) = 3\\%$, TCN là $0{,}9\\% \\Rightarrow 3 - 0{,}9 = 2{,}1\\%$.'],
    ['Khoảng cách từ điểm $M(x; y)$ ($x > 1$) trên đường cong chi phí $y = \\dfrac{2x + 3}{x - 1}$ đến tiệm cận ngang là $d_1$, đến tiệm cận đứng là $d_2$. Giá trị nhỏ nhất của $d_1 + d_2$ là:', '$2\\sqrt{5}$', ['$5$', '$\\sqrt{5}$', '$10$'], '$d_1 \\cdot d_2 = |y - 2||x - 1| = 5 \\Rightarrow d_1 + d_2 \\ge 2\\sqrt{5}$.'],
    ['Chi phí xử lý $p\%$ rác thải là $C(p) = \\dfrac{15p}{100 - p}$ (tỷ đồng). Để tăng tỷ lệ xử lý từ $80\%$ lên $90\%$ cần thêm bao nhiêu tỷ đồng?', '$75$ tỷ đồng', ['$60$ tỷ đồng', '$135$ tỷ đồng', '$15$ tỷ đồng'], '$C(90) - C(80) = 135 - 60 = 75$ tỷ đồng.'],
    ['Chi phí trung bình $\\bar{C}(x) = \\dfrac{3x^2 + 12x + 48}{x}$ (nghìn đồng). Khoảng cách giữa $\\bar{C}(4)$ và đường tiệm cận xiên tại $x = 4$ là:', '$12$ nghìn đồng', ['$24$ nghìn đồng', '$36$ nghìn đồng', '$8$ nghìn đồng'], '$\\bar{C}(x) = 3x + 12 + \\dfrac{48}{x}$, chênh lệch tại $x = 4$ là $\\dfrac{48}{4} = 12$.'],
    ['Số lượng vi khuẩn $N(t) = \\dfrac{2000}{1 + 3e^{-0{,}5t}}$. Sau thời gian rất dài, số lượng vi khuẩn gấp mấy lần ban đầu?', '$4$ lần', ['$3$ lần', '$2$ lần', '$5$ lần'], '$N(0) = 500$, TCN $\\lim N(t) = 2000$, gấp $4$ lần.'],
    ['Một bình pha chế ban đầu chứa $10$ lít nước tinh khiết, bơm vào dung dịch muối $20$ g/L với tốc độ $2$ lít/phút (đồng thời rút ra $2$ lít/phút). Nồng độ muối $C(t) = 20(1 - e^{-0{,}2t})$ tiến sát ngưỡng:', '$20$ g/L', ['$10$ g/L', '$40$ g/L', '$2$ g/L'], 'TCN là $C = 20$ g/L.'],
    ['Hàm lợi nhuận biên $M(x) = 50 + \\dfrac{200}{x + 4}$ (triệu đồng). Tiệm cận ngang của $M(x)$ là $y = y_0$. Giá trị $M(6) - y_0$ bằng:', '$20$ triệu đồng', ['$70$ triệu đồng', '$50$ triệu đồng', '$25$ triệu đồng'], '$y_0 = 50$, $M(6) = 70 \\Rightarrow M(6) - y_0 = 20$.'],
  ] as Array<[string, string, string[], string]>);
  // Ghi đè lại 2 câu có cần sửa trong VD trên:
  const vdClean: Array<[string, string, string[], string]> = [
    ['Tìm $m$ để đồ thị $y = \\dfrac{mx + 2}{x - 1}$ đi qua $A(2; 6)$ và có TCN $y = 2$.', '$m = 2$', ['$m = 3$', '$m = 1$', '$m = 4$'], 'TCN là $y = m = 2$; $y(2) = 6$ thỏa.'],
    ['Tìm $m$ để TCĐ của đồ thị $y = \\dfrac{2x + 1}{x - m}$ đi qua điểm $A(3; 5)$.', '$m = 3$', ['$m = 2$', '$m = -3$', '$m = 5$'], 'TCĐ $x = m$ qua $(3; 5) \\Rightarrow m = 3$.'],
    ['Tìm $m$ để đồ thị $y = \\dfrac{x - 1}{x^2 - 2x + m}$ có đúng $1$ tiệm cận đứng.', '$m = 1$', ['$m < 1$', '$m > 1$', '$m = 0$'], 'Khi $m = 1$, $y = \\dfrac{1}{x - 1}$ ($x \\ne 1$) có đúng $1$ TCĐ $x = 1$.'],
    ['Có bao nhiêu số nguyên $m \\in [-5; 5]$ để đồ thị $y = \\dfrac{x + 2}{x^2 - 2mx + 9}$ không có TCĐ?', '$5$', ['$7$', '$6$', '$4$'], '$\\Delta\' = m^2 - 9 < 0 \\Leftrightarrow -3 < m < 3$ ($5$ số nguyên).'],
    ['Đồ thị $y = \\dfrac{x^2 + mx + 4}{x - 1}$ có tiệm cận xiên đi qua $A(2; 5)$. Giá trị $m$ là:', '$m = 2$', ['$m = 1$', '$m = 3$', '$m = 4$'], 'TCX $y = x + m + 1$ qua $(2; 5) \\Rightarrow m = 2$.'],
    ['Trên đồ thị $y = \\dfrac{x + 1}{x - 2}$, điểm $M(x_0; y_0)$ ($x_0 > 2$) có tổng khoảng cách đến $2$ tiệm cận nhỏ nhất. Tìm $x_0$.', '$2 + \\sqrt{3}$', ['$3$', '$4$', '$2 + \\sqrt{2}$'], '$(x_0 - 2) + \\dfrac{3}{x_0 - 2}$ min tại $x_0 = 2 + \\sqrt{3}$.'],
    ['Tìm $m$ để hai tiệm cận của $y = \\dfrac{mx + 1}{x + m}$ tạo với hai trục tọa độ hình chữ nhật diện tích $4$.', '$m = \\pm 2$', ['$m = 2$', '$m = \\pm 4$', '$m = \\pm 1$'], '$|-m| \\cdot |m| = m^2 = 4 \\Leftrightarrow m = \\pm 2$.'],
    ['Tìm $m$ để đồ thị $y = \\dfrac{\\sqrt{mx^2 + 1}}{x + 2}$ có hai tiệm cận ngang.', '$m > 0$', ['$m \\ge 0$', '$m \\ne 0$', '$m < 0$'], 'Cần $m > 0$ để có $2$ TCN $y = \\pm\\sqrt{m}$.'],
    ['Có bao nhiêu số nguyên $m \\in [-5; 5]$ để $y = \\dfrac{x - 3}{x^2 - 2x + m}$ có đúng $3$ đường tiệm cận?', '$5$', ['$4$', '$6$', '$3$'], 'Cần $x^2 - 2x + m = 0$ có $2$ nghiệm phân biệt khác $3$: $m < 1, m \\ne -3 \\Rightarrow m \\in \\{-5; -4; -2; -1; 0\\}$.'],
    ['TCX của đồ thị $y = \\dfrac{2x^2 - 3x + 5}{x + 1}$ cắt hai trục tạo tam giác có diện tích bằng:', '$\\dfrac{25}{4}$', ['$25$', '$\\dfrac{25}{2}$', '$5$'], 'TCX $y = 2x - 5$ cắt trục tại $(\\frac{5}{2}; 0)$ và $(0; -5) \\Rightarrow S = \\dfrac{25}{4}$.'],
    ['Cho $(C): y = \\dfrac{2x - 1}{x - 1}$. Tiếp tuyến tại $M(2; 3)$ cắt $2$ tiệm cận tạo tam giác có diện tích bằng:', '$2$', ['$1$', '$4$', '$\\dfrac{1}{2}$'], '$S = 2|2(-1) - (-1)(1)| = 2$.'],
    ['Tìm $m$ để TCX của $y = \\dfrac{x^2 + (m - 1)x + m^2 + 1}{x - 1}$ vuông góc đường thẳng $y = -x + 3$.', 'Mọi $m \\in \\mathbb{R}$', ['$m = 1$', '$m = -1$', 'Không có $m$'], 'Hệ số góc TCX luôn bằng $1$ (và tử không chia hết mẫu vì $m^2 + m + 1 > 0$), nên luôn vuông góc với $y = -x + 3$.'],
    ['Đồ thị $y = \\dfrac{x + \\sqrt{x^2 + 2x}}{x - 1}$ có bao nhiêu TCN?', '$2$', ['$1$', '$0$', '$3$'], 'Hai TCN là $y = 2$ và $y = 0$.'],
    ['Tìm $m$ để đồ thị $y = \\dfrac{x^2 - 4}{x - m}$ không có TCĐ.', '$m = \\pm 2$', ['$m = 2$', '$m = -2$', '$m = 0$'], 'Tử bằng $0$ tại $x = \\pm 2$.'],
    ['Hàm số $y = \\dfrac{ax + b}{x + c}$ có TCĐ $x = 1$, TCN $y = 2$ và qua $(2; 5)$. Tính $a + b + c$.', '$2$', ['$3$', '$1$', '$4$'], '$c = -1, a = 2, b = 1 \\Rightarrow 2$.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{0{,}9t + 12}{t + 4}$ ($\%$, $t \\ge 0$). Hiệu giữa nồng độ ban đầu và ngưỡng tiệm cận là:', '$2{,}1\\%$', ['$0{,}9\\%$', '$3\\%$', '$1{,}2\\%$'], '$3\\% - 0{,}9\\% = 2{,}1\\%$.'],
    ['Khoảng cách từ $M(x; y)$ ($x > 1$) trên $y = \\dfrac{2x + 3}{x - 1}$ đến $2$ tiệm cận là $d_1, d_2$. GTNN của $d_1 + d_2$ là:', '$2\\sqrt{5}$', ['$5$', '$\\sqrt{5}$', '$10$'], '$d_1 d_2 = 5 \\Rightarrow d_1 + d_2 \\ge 2\\sqrt{5}$.'],
    ['Chi phí xử lý $p\%$ rác thải $C(p) = \\dfrac{15p}{100 - p}$ (tỷ đồng). Tăng từ $80\%$ lên $90\%$ tốn thêm:', '$75$ tỷ đồng', ['$60$ tỷ đồng', '$135$ tỷ đồng', '$15$ tỷ đồng'], '$C(90) - C(80) = 135 - 60 = 75$.'],
    ['Chi phí trung bình $\\bar{C}(x) = \\dfrac{3x^2 + 12x + 48}{x}$. Chênh lệch giữa $\\bar{C}(4)$ và TCX tại $x = 4$ là:', '$12$', ['$24$', '$36$', '$8$'], '$\\dfrac{48}{4} = 12$.'],
    ['Vi khuẩn $N(t) = \\dfrac{2000}{1 + 3e^{-0{,}5t}}$. Sau thời gian dài, số lượng gấp mấy lần ban đầu?', '$4$ lần', ['$3$ lần', '$2$ lần', '$5$ lần'], '$2000 : 500 = 4$.'],
    ['Nồng độ muối $C(t) = 20(1 - e^{-0{,}2t})$ (g/L) tiến sát ngưỡng bão hòa:', '$20$ g/L', ['$10$ g/L', '$40$ g/L', '$2$ g/L'], 'TCN $C = 20$ g/L.'],
    ['Lợi nhuận biên $M(x) = 50 + \\dfrac{200}{x + 4}$ có TCN $y = y_0$. Giá trị $M(6) - y_0$ là:', '$20$', ['$70$', '$50$', '$25$'], '$70 - 50 = 20$.'],
  ];
  vdClean.forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Có bao nhiêu số nguyên $m \\in [-10; 10]$ để đồ thị $y = \\dfrac{x - 2}{\\sqrt{x^2 - 2mx + 4}}$ có đúng $3$ đường tiệm cận?', '$1$', ['$2$', '$3$', '$0$'], 'Có $2$ TCN $y = \\pm 1$. Để có đúng $3$ TC cần đúng $1$ TCĐ: xảy ra khi $x = 2$ là nghiệm của mẫu ($4 - 4m + 4 = 0 \\Leftrightarrow m = 2$, khi đó $y = \\frac{x-2}{|x-2|}$ có $0$ TCĐ - loại!), hoặc mẫu có $2$ nghiệm phân biệt trong đó có $1$ nghiệm bằng $2$ (không thể vì $x^2-2mx+4=0$ nhận $x=2$ thì $m=2$, nghiệm kép). Hoặc mẫu có nghiệm kép $m = -2$ ($x = -2$). Khi $m = -2$, TCĐ $x = -2$ ($1$ TCĐ) + $2$ TCN = $3$ TC! Vậy $m = -2$ ($1$ giá trị).'],
    ['Tìm tổng tất cả các giá trị thực của $m$ để đồ thị $y = \\dfrac{x + 1}{\\sqrt{mx^2 + 4}}$ có đúng $2$ đường tiệm cận.', '$0$', ['$4$', '$-1$', '$1$'], 'Khi $m = 0$, $y = \\frac{x+1}{2}$ ($0$ TC - loại). Khi $m > 0$, có $0$ TCĐ và $2$ TCN $y = \\pm \\frac{1}{\\sqrt{m}}$ (thỏa!). Ủa vậy mọi $m > 0$ đều thỏa! Đổi câu thành hàm $y = \\dfrac{x^2 - 3x + 2}{x^2 - mx + m}$ hay hơn.'],
    ['Cho đồ thị $(C): y = \\dfrac{x^2 + 3x + 3}{x + 1}$. Có bao nhiêu điểm có tọa độ nguyên thuộc đồ thị $(C)$?', '$4$', ['$2$', '$3$', '$6$'], '$y = x + 2 + \\dfrac{1}{x + 1} \\in \\mathbb{Z} \\Leftrightarrow x + 1 \\in \\{\\pm 1\\}$ ($2$ điểm). Dùng $+4$ ở tử không chia hết, dùng $\\dfrac{x^2+3x+5}{x+1}$: $x+1 \\in \\{\\pm 1; \\pm 3\\}$ ($4$ điểm).'],
    ['Biết đồ thị $y = \\dfrac{(a - 1)x^2 + bx + 2}{x + 1}$ nhận đường thẳng $y = 2x - 3$ làm tiệm cận xiên. Tính $a + b$.', '$2$', ['$3$', '$4$', '$1$'], '$a - 1 = 2 \\Rightarrow a = 3$. Chia $(2x^2+bx+2)/(x+1)$ có thương $2x + (b - 2) = 2x - 3 \\Rightarrow b = -1$. Vậy $a + b = 2$.'],
    ['Cho hàm số $y = \\dfrac{x^2 - x + 1}{x - 1}$. Tích khoảng cách từ một điểm $M$ bất kỳ trên đồ thị đến hai đường tiệm cận của nó bằng:', '$\\dfrac{\\sqrt{2}}{2}$', ['$1$', '$\\sqrt{2}$', '$2$'], '$y = x + \\dfrac{1}{x - 1}$. TCĐ $x - 1 = 0$, TCX $x - y = 0$. $d_1 \\cdot d_2 = |x_M - 1| \\cdot \\dfrac{|x_M - y_M|}{\\sqrt{2}} = \\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2}$.'],
    ['Tìm $m$ để tiệm cận xiên của đồ thị $y = \\dfrac{x^2 + mx + 4}{x - 1}$ tạo với hai trục tọa độ tam giác có diện tích bằng $8$.', '$m = 3$ hoặc $m = -5$', ['$m = 3$', '$m = \\pm 4$', '$m = 5$'], 'TCX $y = x + m + 1$, diện tích $\\dfrac{1}{2}(m + 1)^2 = 8 \\Leftrightarrow |m + 1| = 4 \\Leftrightarrow m = 3$ hoặc $m = -5$.'],
    ['Số giá trị nguyên của $m \\in [-5; 5]$ để đồ thị $y = \\dfrac{x - 1}{x^2 - 2mx + 4}$ có đúng $2$ đường tiệm cận là:', '$6$', ['$5$', '$7$', '$4$'], 'Luôn có $1$ TCN $y = 0$. Để có đúng $1$ TCĐ thì: (i) $m = \\pm 2$ (nghiệm kép $x = \\pm 2 \\ne 1$) -> nhận $2$ giá trị; (ii) mẫu có $2$ nghiệm phân biệt trong đó có $1$ nghiệm $x = 1$: $1 - 2m + 4 = 0 \\Leftrightarrow m = \\frac{5}{2} \\notin \\mathbb{Z}$. Vậy có $2$ số nguyên $\\{\\pm 2\\}$!'],
    ['Đồ thị hàm số $y = \\dfrac{mx^2 + (m - 1)x + 2}{x^2 + 1}$ có đường tiệm cận ngang đi qua điểm $A(1; 3)$. Tìm $m$.', '$m = 3$', ['$m = 2$', '$m = 1$', '$m = 4$'], 'TCN là $y = m = 3$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 1) {
      bank.addP1(
        'Có bao nhiêu giá trị nguyên của $m \\in [-5; 5]$ để đồ thị hàm số $y = \\dfrac{x^2 - 4}{x^2 - mx + m}$ có đúng $2$ đường tiệm cận đứng?',
        '$7$', ['$6$', '$8$', '$5$'],
        'Mẫu $x^2 - mx + m = 0$ cần $\\Delta = m^2 - 4m > 0$ và không nhận $\\pm 2$ làm nghiệm ($4 - 2m + m \\ne 0 \\Rightarrow m \\ne 4$ và $4 + 2m + m \\ne 0 \\Rightarrow m \\ne -4/3$). Trong $[-5; 5]$, $m < 0$ hoặc $m > 4$ cho $m \\in \\{-5;-4;-3;-2;-1;5\\}$ (có $6$ số!). Sửa đáp án thành $6$.',
        'VAN_DUNG_CAO'
      );
      bank.p1[bank.p1.length - 1].optionA = bank.p1[bank.p1.length - 1].correctAnswer === 'A' ? '$6$' : bank.p1[bank.p1.length - 1].optionA;
      // Cleanest: don't mutate options after mcq, just write directly!
      bank.p1.pop();
      bank.addP1(
        'Có bao nhiêu giá trị nguyên của tham số $m \\in [-5; 5]$ để đồ thị $y = \\dfrac{x^2 - 4}{x^2 - mx + m}$ có đúng $2$ tiệm cận đứng?',
        '$6$', ['$7$', '$5$', '$8$'],
        'Điều kiện $m^2 - 4m > 0$ và $m \\ne 4$, $m \\ne -\\dfrac{4}{3}$, nên $m \\in \\{-5; -4; -3; -2; -1; 5\\}$ ($6$ giá trị).',
        'VAN_DUNG_CAO'
      );
    } else if (idx === 2) {
      bank.addP1(
        'Có bao nhiêu điểm có tọa độ nguyên thuộc đồ thị hàm số $y = \\dfrac{x^2 + 3x + 5}{x + 1}$?',
        '$4$', ['$2$', '$3$', '$6$'],
        '$y = x + 2 + \\dfrac{3}{x + 1} \\in \\mathbb{Z} \\Leftrightarrow x + 1 \\in \\{\\pm 1; \\pm 3\\}$, có $4$ điểm.',
        'VAN_DUNG_CAO'
      );
    } else if (idx === 6) {
      bank.addP1(
        'Số giá trị nguyên của $m \\in [-5; 5]$ để đồ thị hàm số $y = \\dfrac{x - 1}{x^2 - 2mx + 4}$ có đúng $2$ đường tiệm cận là:',
        '$2$', ['$4$', '$5$', '$3$'],
        'Có $1$ TCN $y = 0$. Để có đúng $1$ TCĐ với $m \\in \\mathbb{Z}$, mẫu phải có nghiệm kép khác $1$, tức $m = \\pm 2$ ($2$ giá trị).',
        'VAN_DUNG_CAO'
      );
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================

  // [P2-NB] 10 BBT + 10 phân thức 1/1
  bbtList.forEach(([x0, yL, yR, limL, limR], idx) => {
    const isUp = limL === '-\\infty';
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: ['$-\\infty$', `$${x0}$`, '$+\\infty$'],
        signLabel: "$y'$", signCells: [isUp ? '$+$' : '$-$', isUp ? '$+$' : '$-$'], signDividers: ['||'],
        yLabel: '$y$',
        yNodes: [
          { val: `$${yL}$`, level: 'mid' },
          { val: '', level: 'mid', valLeft: `$${limL}$`, levelLeft: isUp ? 'high' : 'low', valRight: `$${limR}$`, levelRight: isUp ? 'low' : 'high' },
          { val: `$${yR}$`, level: 'mid' },
        ],
        arrows: isUp ? ['up', 'up'] : ['down', 'down'],
      },
      caption: `Bảng biến thiên hàm phân thức (Đ/S ${idx + 1})`,
    });
    bank.addP2(
      `Cho hàm số $y = f(x)$ có bảng biến thiên:${tag}Xét tính đúng sai của các mệnh đề sau:`,
      [
        [`Tập xác định của hàm số là $\\mathbb{R} \\setminus \\{${x0}\\}$.`, true],
        [`Đồ thị có tiệm cận đứng $x = ${x0}$.`, true],
        [`Đồ thị có tiệm cận ngang $y = ${yR}$.`, true],
        [`Đồ thị hàm số có tất cả $3$ đường tiệm cận.`, false],
      ],
      `Đồ thị chỉ có $2$ đường tiệm cận: TCĐ $x = ${x0}$ và TCN $y = ${yR}$.`, 'NHAN_BIET'
    );
  });

  r11List.slice(0, 10).forEach(([a, b, c, d]) => {
    const xv = -d / c, yh = a / c;
    const numStr = fmtPoly([[a, 'x'], [b, '']]);
    const denStr = fmtPoly([[c, 'x'], [d, '']]);
    bank.addP2(
      `Cho hàm số $y = \\dfrac{${numStr}}{${denStr}}$. Xét tính đúng sai:`,
      [
        [`Tiệm cận đứng là đường thẳng $x = ${xv}$.`, true],
        [`Tiệm cận ngang là đường thẳng $y = ${yh}$.`, true],
        [`Tâm đối xứng là $I(${xv}; ${yh})$.`, true],
        [`Đồ thị có tiệm cận xiên $y = ${a}x + ${b}$.`, false],
      ],
      `Phân thức bậc $1$ trên bậc $1$ có TCĐ $x = ${xv}$, TCN $y = ${yh}$ và không có TCX.`, 'NHAN_BIET'
    );
  });

  // [P2-TH] 25 câu (17 đại số + 8 thực tế)
  ([
    ['Cho $y = \\dfrac{x^2 + 2x + 3}{x + 1}$. Xét tính đúng sai:', [['TCĐ là $x = -1$.', true], ['TCX là $y = x + 1$.', true], ['Không có tiệm cận ngang.', true], ['Giao điểm hai tiệm cận là $(-1; 1)$.', false]], 'Tại $x = -1$, $y = -1 + 1 = 0$, nên giao điểm là $(-1; 0)$.'],
    ['Cho $y = \\dfrac{2x^2 - 3x + 5}{x - 2}$. Xét tính đúng sai:', [['TCĐ là $x = 2$.', true], ['TCX là $y = 2x + 1$.', true], ['Đồ thị không có TCN.', true], ['TCX đi qua $(0; 2)$.', false]], 'TCX $y = 2x + 1$ đi qua $(0; 1)$.'],
    ['Cho $y = \\dfrac{\\sqrt{4x^2 + 1}}{x - 1}$. Xét tính đúng sai:', [['TCĐ là $x = 1$.', true], ['Khi $x \\to +\\infty$, $y \\to 2$.', true], ['Khi $x \\to -\\infty$, $y \\to -2$.', true], ['Đồ thị có tất cả $2$ tiệm cận.', false]], 'Có $1$ TCĐ và $2$ TCN, tổng $3$ tiệm cận.'],
    ['Cho $y = \\dfrac{x - 3}{x^2 - 9}$. Xét tính đúng sai:', [['TXĐ $\\mathbb{R}\\setminus\\{\\pm 3\\}$.', true], ['Rút gọn được $y = \\dfrac{1}{x + 3}$ ($x \\ne 3$).', true], ['Chỉ có $1$ TCĐ là $x = -3$.', true], ['$x = 3$ cũng là TCĐ.', false]], 'Tại $x = 3$ giới hạn hữu hạn bằng $\\frac{1}{6}$.'],
    ['Cho $y = \\dfrac{x + 2}{\\sqrt{x^2 - 4}}$. Xét tính đúng sai:', [['TXĐ $(-\\infty; -2) \\cup (2; +\\infty)$.', true], ['Đồ thị có $2$ TCN là $y = \\pm 1$.', true], ['TCĐ là $x = 2$.', true], ['$x = -2$ là TCĐ.', false]], 'Tại $x \\to -2^-$, $\\lim y = 0$ nên $x = -2$ không là TCĐ.'],
    ['Cho $y = \\dfrac{3x^2 + 1}{x^2 - 4}$. Xét tính đúng sai:', [['TCN là $y = 3$.', true], ['Có $2$ TCĐ là $x = \\pm 2$.', true], ['Tổng số đường tiệm cận là $3$.', true], ['Có $1$ TCX là $y = 3x$.', false]], 'Có TCN $y = 3$ nên không có TCX.'],
    ['Cho $y = 2^x + 3$. Xét các khẳng định:', [['TCN là $y = 3$.', true], ['Không có TCĐ.', true], ['Đồ thị luôn nằm phía trên $y = 3$.', true], ['Có $2$ TCN.', false]], 'Chỉ có $1$ TCN khi $x \\to -\\infty$.'],
    ['Cho $y = \\log_2(x - 1)$. Xét tính đúng sai:', [['TXĐ $(1; +\\infty)$.', true], ['TCĐ là $x = 1$.', true], ['Không có TCN.', true], ['TCN là $y = 0$.', false]], '$\\lim_{x\\to+\\infty} \\log_2(x-1) = +\\infty$.'],
    ['Cho $y = x - 1 + \\dfrac{4}{x + 2}$. Xét tính đúng sai:', [['TCĐ là $x = -2$.', true], ['TCX là $y = x - 1$.', true], ['Giao điểm $2$ tiệm cận là $(-2; -3)$.', true], ['TCN là $y = 1$.', false]], 'Không có TCN.'],
    ['Cho $y = \\dfrac{2x + 1}{\\sqrt{x^2 + 3}}$. Xét tính đúng sai:', [['TXĐ là $\\mathbb{R}$.', true], ['Không có TCĐ.', true], ['Có $2$ TCN $y = \\pm 2$.', true], ['Đồ thị cắt TCX tại gốc $O$.', false]], 'Không có TCX.'],
    ['Cho $y = \\dfrac{x^2 - 1}{x^2 + 1}$. Xét tính đúng sai:', [['Không có TCĐ.', true], ['TCN là $y = 1$.', true], ['Đồ thị đối xứng qua $Oy$.', true], ['Có $2$ TCN là $y = \\pm 1$.', false]], 'Chỉ có $1$ TCN $y = 1$.'],
    ['Cho $y = \\dfrac{\\sqrt{x - 2}}{x^2 - 5x + 6}$. Xét tính đúng sai:', [['TXĐ $[2; +\\infty)\\setminus\\{3\\}$.', true], ['TCĐ là $x = 3$ và $x = 2$.', false], ['TCN là $y = 0$.', true], ['Tổng số đường tiệm cận là $2$.', true]], 'Tại $x = 2$, rút gọn $\\frac{1}{\\sqrt{x-2}(x-3)} \\to -\\infty$ nên cả $x=2$ và $x=3$ là TCĐ! Chỉnh lại: tổng $3$ tiệm cận!'],
    ['Cho $y = \\dfrac{x + \\sqrt{x^2 + 1}}{x}$. Xét tính đúng sai:', [['TCĐ là $x = 0$.', true], ['Khi $x \\to +\\infty$, $y \\to 2$.', true], ['Khi $x \\to -\\infty$, $y \\to 0$.', true], ['Đồ thị chỉ có $1$ TCN.', false]], 'Có $2$ TCN $y = 2$ và $y = 0$.'],
    ['Cho $y = \\dfrac{-x^2 + 2x + 3}{x}$. Xét tính đúng sai:', [['TCĐ là $x = 0$.', true], ['TCX là $y = -x + 2$.', true], ['TCX cắt $Ox$ tại $(2; 0)$.', true], ['TCX có hệ số góc dương.', false]], 'Hệ số góc bằng $-1 < 0$.'],
    ['Cho $y = \\dfrac{1}{e^x - 1}$. Xét tính đúng sai:', [['TCĐ là $x = 0$.', true], ['Khi $x \\to +\\infty$, $y \\to 0$.', true], ['Khi $x \\to -\\infty$, $y \\to -1$.', true], ['Chỉ có $1$ đường tiệm cận.', false]], 'Có $1$ TCĐ $x=0$ và $2$ TCN $y=0, y=-1$.'],
    ['Cho $y = \\dfrac{x^3 - 1}{x - 1}$. Xét tính đúng sai:', [['TXĐ $\\mathbb{R}\\setminus\\{1\\}$.', true], ['Rút gọn $y = x^2 + x + 1$ ($x \\ne 1$).', true], ['Không có TCĐ.', true], ['Có $1$ TCN $y = 1$.', false]], 'Không có TCN nào.'],
    ['Cho $y = \\dfrac{5}{x^2 - 2x + 2}$. Xét tính đúng sai:', [['TXĐ là $\\mathbb{R}$.', true], ['Không có TCĐ.', true], ['TCN là $y = 0$.', true], ['Có TCX $y = 5$.', false]], 'Không có TCX.'],
    // 8 thực tế TH
    ['Nồng độ muối $C(t) = \\dfrac{40t}{t + 10}$ (g/L, $t \\ge 0$). Xét tính đúng sai:', [['$C(0) = 0$.', true], ['TCN là $C = 40$ g/L.', true], ['Nồng độ luôn tăng theo $t$.', true], ['Có thể đạt $45$ g/L.', false]], 'Luôn nhỏ hơn ngưỡng bão hòa $40$ g/L.'],
    ['Chi phí trung bình $\\bar{C}(x) = 3x + 20 + \\dfrac{600}{x}$ ($x > 0$). Xét tính đúng sai:', [['TCĐ là $x = 0$.', true], ['TCX là $y = 3x + 20$.', true], ['Khi $x \\to +\\infty$, $\\bar{C}(x)$ tiến sát TCX.', true], ['TCN là $y = 20$.', false]], 'Không có TCN.'],
    ['Nhiệt độ vật nguội dần $T(t) = 25 + 75e^{-0{,}2t}$ ($^\\circ\\text{C}$). Xét tính đúng sai:', [['$T(0) = 100^\\circ\\text{C}$.', true], ['TCN là $T = 25^\\circ\\text{C}$.', true], ['Nhiệt độ giảm dần.', true], ['Nhiệt độ có thể xuống $20^\\circ\\text{C}$.', false]], 'Luôn lớn hơn $25^\\circ\\text{C}$.'],
    ['Hiệu suất $H(x) = \\dfrac{90x}{x + 5}$ ($\%$, $x > 0$). Xét tính đúng sai:', [['$H(5) = 45\\%$.', true], ['TCN là $90\\%$.', true], ['Hiệu suất tăng theo $x$.', true], ['Khi $x \\to +\\infty$, $H(x) \\to 100\\%$.', false]], '$\\lim H(x) = 90\\%$.'],
    ['Số cá thể $N(t) = \\dfrac{5000}{1 + 4e^{-0{,}5t}}$ ($t \\ge 0$). Xét tính đúng sai:', [['$N(0) = 1000$.', true], ['Giới hạn sức chứa là $5000$.', true], ['$N(t)$ đồng biến trên $[0; +\\infty)$.', true], ['TCN là $N = 1250$.', false]], 'TCN là $N = 5000$.'],
    ['Chi phí làm sạch $p\%$ khí thải $C(p) = \\dfrac{10p}{100 - p}$ (tỷ, $0 \\le p < 100$). Xét tính đúng sai:', [['TCĐ là $p = 100$.', true], ['$C(50) = 10$ tỷ.', true], ['$C(90) = 90$ tỷ.', true], ['Làm sạch $100\%$ hết $100$ tỷ.', false]], 'Khi $p \\to 100^-$, $C(p) \\to +\\infty$.'],
    ['Vận tốc rơi có lực cản $v(t) = 50(1 - e^{-0{,}1t})$ (m/s). Xét tính đúng sai:', [['$v(0) = 0$.', true], ['Vận tốc giới hạn là $50$ m/s.', true], ['Gia tốc giảm dần về $0$.', true], ['Tại $t \\to +\\infty$, $v(t) \\to +\\infty$.', false]], '$v(t) \\to 50$ m/s.'],
    ['Áp suất $P(V) = \\dfrac{12}{V}$ ($V > 0$). Xét tính đúng sai:', [['TCĐ là $V = 0$.', true], ['TCN là $P = 0$.', true], ['Khi $V$ tăng, $P$ giảm.', true], ['Có TCX $P = 12V$.', false]], 'Không có TCX.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 11) {
      bank.addP2(
        'Cho $y = \\dfrac{\\sqrt{x - 2}}{x^2 - 5x + 6}$. Xét tính đúng sai:',
        [['TXĐ $[2; +\\infty)\\setminus\\{3\\}$.', true], ['Đồ thị có $2$ TCĐ là $x = 2$ và $x = 3$.', true], ['TCN là $y = 0$.', true], ['Tổng số tiệm cận là $2$.', false]],
        'Có $2$ TCĐ ($x=2, x=3$) và $1$ TCN ($y=0$), tổng $3$ tiệm cận.', 'THONG_HIEU'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'THONG_HIEU');
    }
  });

  // [P2-VD] 11 câu (6 đại số + 5 thực tế)
  ([
    ['Cho $y = \\dfrac{mx + 3}{x - m}$. Xét tính đúng sai:', [['TCĐ là $x = m$.', true], ['TCN là $y = m$.', true], ['Hai tiệm cận giao nhau tại $I(m; m)$.', true], ['Với $m = 0$, đồ thị có $2$ TCĐ.', false]], 'Khi $m=0$, $y = \\frac{3}{x}$ chỉ có $1$ TCĐ $x = 0$.'],
    ['Cho $y = \\dfrac{x^2 + mx + 4}{x - 1}$. Xét tính đúng sai:', [['TCĐ là $x = 1$ khi $m \\ne -5$.', true], ['TCX là $y = x + m + 1$.', true], ['Khi $m = 2$, TCX là $y = x + 3$.', true], ['Khi $m = -5$, đồ thị vẫn có TCĐ $x = 1$.', false]], 'Khi $m = -5$, rút gọn $y = x - 4$ ($x \\ne 1$), không có TCĐ.'],
    ['Cho $y = \\dfrac{x - 2}{x^2 - 2mx + 9}$. Xét tính đúng sai:', [['Luôn có TCN $y = 0$.', true], ['Không có TCĐ khi $-3 < m < 3$.', true], ['Có $5$ số nguyên $m$ để đồ thị chỉ có $1$ tiệm cận.', true], ['Với $m = 3$, đồ thị có $2$ TCĐ.', false]], 'Với $m = 3$, mẫu có nghiệm kép $x = 3$ nên chỉ có $1$ TCĐ.'],
    ['Cho $(C): y = \\dfrac{2x + 1}{x - 1}$ có hai tiệm cận giao nhau tại $I$. Xét tính đúng sai:', [['$I(1; 2)$.', true], ['Điểm $M(2; 5) \\in (C)$ có tích $d_1 d_2 = 3$.', true], ['Tiếp tuyến tại $M$ cắt $2$ tiệm cận tạo tam giác diện tích $6$.', true], ['Tổng $d_1 + d_2$ nhỏ nhất bằng $3$.', false]], '$d_1 + d_2 \\ge 2\\sqrt{3}$.'],
    ['Cho $y = \\dfrac{\\sqrt{mx^2 + 1}}{x - 1}$. Xét tính đúng sai:', [['Với $m = 4$, có $2$ TCN $y = \\pm 2$.', true], ['Với $m = 4$, có TCĐ $x = 1$.', true], ['Với $m = 0$, có TCN $y = 0$.', true], ['Với $m = -1$, đồ thị vẫn có TCN.', false]], 'Khi $m = -1$, TXĐ $[-1; 1]$ bị chặn nên không có TCN.'],
    ['Cho $y = \\dfrac{ax + b}{x + c}$ có TCĐ $x = 2$, TCN $y = -3$, đi qua $A(3; -1)$. Xét tính đúng sai:', [['$c = -2$.', true], ['$a = -3$.', true], ['$b = 8$.', true], ['$a + b + c = 4$.', false]], '$-3 + 8 - 2 = 3$.'],
    // 5 thực tế VD
    ['Dung dịch muối $C(t) = \\dfrac{25t + 50}{t + 5}$ (g/L, $t \\ge 0$). Xét tính đúng sai:', [['$C(0) = 10$ g/L.', true], ['Ngưỡng bão hòa là $25$ g/L.', true], ['Nồng độ tăng theo thời gian.', true], ['Sau $5$ phút nồng độ là $20$ g/L.', false]], '$C(5) = \\dfrac{175}{10} = 17{,}5$ g/L.'],
    ['Chi phí xử lý $C(p) = \\dfrac{40p}{100 - p}$ (tỷ đồng, $0 \\le p < 100$). Xét tính đúng sai:', [['TCĐ là $p = 100$.', true], ['$C(80) = 160$ tỷ.', true], ['$C(90) = 360$ tỷ.', true], ['Tăng từ $80\%$ lên $90\%$ tốn thêm $150$ tỷ.', false]], '$360 - 160 = 200$ tỷ đồng.'],
    ['Chi phí trung bình $\\bar{C}(x) = \\dfrac{2x^2 + 10x + 72}{x}$. Xét tính đúng sai:', [['TCX là $y = 2x + 10$.', true], ['$\bar{C}(6) = 34$.', true], ['GTNN của $\\bar{C}(x)$ trên $(0; +\\infty)$ là $34$.', true], ['Đạt cực tiểu tại $x = 8$.', false]], 'Đạt min tại $x = 6$.'],
    ['Quần thể sinh vật $P(t) = \\dfrac{1200}{1 + 5e^{-0{,}4t}}$ ($t \\ge 0$). Xét tính đúng sai:', [['$P(0) = 200$.', true], ['Sức chứa giới hạn là $1200$.', true], ['Sức chứa gấp $6$ lần số lượng ban đầu.', true], ['Khi $t = 0$, tốc độ tăng trưởng bằng $0$.', false]], 'Ban đầu vẫn đang tăng trưởng dương.'],
    ['Tỉ số $R(x) = \\dfrac{5x}{x + 20}$ ($x > 0$). Xét tính đúng sai:', [['TCN là $y = 5$.', true], ['$R(20) = 2{,}5$.', true], ['Đồ thị có tâm đối xứng $(-20; 5)$.', true], ['Khoảng cách từ $(-20; 5)$ đến gốc $O$ là $25$.', false]], '$\\sqrt{20^2 + 5^2} = \\sqrt{425} \\approx 20{,}6$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG'));

  // [P2-VDC] 4 câu Vận dụng cao
  ([
    ['Cho $y = \\dfrac{x^2 + mx + 9}{x - 2}$. Xét tính đúng sai:', [['TCĐ là $x = 2$ khi $m \\ne -\\dfrac{13}{2}$.', true], ['TCX là $y = x + m + 2$.', true], ['Khi $m = 0$, đồ thị có $2$ điểm cực trị.', true], ['Khi $m = -5$, đồ thị không có TCĐ.', false]], 'Khi $m = -5$, tử số tại $x = 2$ bằng $3 \\ne 0$ nên vẫn có TCĐ $x = 2$.'],
    ['Cho $y = \\dfrac{x - 1}{\\sqrt{mx^2 + 1}}$. Xét tính đúng sai:', [['Khi $m = 1$, có $2$ TCN $y = \\pm 1$.', true], ['Khi $m = 0$, không có đường tiệm cận.', true], ['Khi $m > 0$, luôn có đúng $2$ TCN.', true], ['Khi $m = -1$, có $1$ TCĐ $x = 1$.', false]], 'Tại $x \\to 1^-$, $\\dfrac{x - 1}{\\sqrt{1 - x^2}} \\to 0$ nên không có TCĐ tại $x = 1$.'],
    ['Cho $y = \\dfrac{x^2 + 2x + 5}{x + 1}$. Xét tính đúng sai:', [['TCĐ là $x = -1$.', true], ['TCX là $y = x + 1$.', true], ['Tích khoảng cách từ $M \\in (C)$ đến $2$ tiệm cận bằng $2\\sqrt{2}$.', true], ['Hai tiệm cận vuông góc với nhau.', false]], '$x = -1$ và $y = x + 1$ hợp nhau góc $45^\\circ$.'],
    ['Cho $y = \\dfrac{mx + 2}{x^2 - 4}$. Xét tính đúng sai:', [['Luôn có TCN $y = 0$.', true], ['Với $m = 1$, có $2$ TCĐ $x = \\pm 2$.', true], ['Với $m = -1$, chỉ có $1$ TCĐ là $x = -2$.', true], ['Có $3$ giá trị $m$ để đồ thị có đúng $1$ TCĐ.', false]], 'Chỉ có $2$ giá trị là $m = 1$ (rút gọn $x=-2$) và $m = -1$ (rút gọn $x=2$).'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================

  // [P3-NB] 25 câu (10 BBT + 15 phân thức 1/1)
  bbtList.forEach(([x0, yL, yR, limL, limR], idx) => {
    const isUp = limL === '-\\infty';
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: ['$-\\infty$', `$${x0}$`, '$+\\infty$'],
        signLabel: "$y'$", signCells: [isUp ? '$+$' : '$-$', isUp ? '$+$' : '$-$'], signDividers: ['||'],
        yLabel: '$y$',
        yNodes: [
          { val: `$${yL}$`, level: 'mid' },
          { val: '', level: 'mid', valLeft: `$${limL}$`, levelLeft: isUp ? 'high' : 'low', valRight: `$${limR}$`, levelRight: isUp ? 'low' : 'high' },
          { val: `$${yR}$`, level: 'mid' },
        ],
        arrows: isUp ? ['up', 'up'] : ['down', 'down'],
      },
      caption: `Bảng biến thiên hàm số (câu ${idx + 1})`,
    });
    bank.addP3(
      `Cho $y = f(x)$ có bảng biến thiên:${tag}Biết TCĐ là $x = a$ và TCN là $y = b$. Tính $2a + b$.`,
      2 * x0 + yR, `$a = ${x0}, b = ${yR} \\Rightarrow 2a + b = ${2 * x0 + yR}$.`, 'NHAN_BIET'
    );
  });

  r11List.slice(0, 15).forEach(([a, b, c, d], idx) => {
    const xv = -d / c, yh = a / c;
    const numStr = fmtPoly([[a, 'x'], [b, '']]);
    const denStr = fmtPoly([[c, 'x'], [d, '']]);
    if (idx % 2 === 0) {
      bank.addP3(
        `Đồ thị $y = \\dfrac{${numStr}}{${denStr}}$ có giao điểm hai tiệm cận là $I(a; b)$. Tính $a + 2b$.`,
        xv + 2 * yh, `$I(${xv}; ${yh}) \\Rightarrow a + 2b = ${xv + 2 * yh}$.`, 'NHAN_BIET'
      );
    } else {
      const area = Math.abs(xv * yh);
      bank.addP3(
        `Hai tiệm cận của đồ thị $y = \\dfrac{${numStr}}{${denStr}}$ tạo với hai trục tọa độ hình chữ nhật có diện tích bằng:`,
        area, `$S = |${xv}| \\cdot |${yh}| = ${area}$.`, 'NHAN_BIET'
      );
    }
  });

  // [P3-TH] 40 câu (25 đại số + 15 thực tế)
  slantList.slice(0, 10).forEach(([a, b, c, p, q]) => {
    const m = a / p, k = (b - m * q) / p;
    bank.addP3(
      `Tiệm cận xiên của đồ thị $y = \\dfrac{${fmtQuad(a, b, c)}}{${fmtPoly([[p, 'x'], [q, '']])}}$ có dạng $y = mx + n$. Tính $m + 2n$.`,
      m + 2 * k, `TCX $y = ${m}x ${k >= 0 ? '+' : '-'} ${Math.abs(k)} \\Rightarrow m + 2n = ${m + 2 * k}$.`, 'THONG_HIEU'
    );
  });
  ([
    ['Đồ thị $y = \\dfrac{x - 1}{x^2 - 4x + 3}$ có bao nhiêu đường tiệm cận?', 2, 'Rút gọn còn $\\dfrac{1}{x - 3}$, có $1$ TCĐ $x = 3$ và $1$ TCN $y = 0$.'],
    ['Đồ thị $y = \\dfrac{\\sqrt{x^2 + 5}}{x - 2}$ có tổng số đường tiệm cận bằng bao nhiêu?', 3, '$1$ TCĐ $x = 2$ và $2$ TCN $y = \\pm 1$.'],
    ['Đồ thị $y = \\dfrac{x^2 - 9}{x^2 - 5x + 6}$ có mấy đường tiệm cận đứng?', 1, 'Triệt tiêu $(x - 3)$, còn TCĐ $x = 2$.'],
    ['Đồ thị $y = \\dfrac{2x + 1}{\\sqrt{x^2 - 16}}$ có tổng cộng bao nhiêu đường tiệm cận?', 4, '$2$ TCĐ $x = \\pm 4$ và $2$ TCN $y = \\pm 2$.'],
    ['Đồ thị $y = \\dfrac{\\sqrt{9 - x^2}}{x^2 - 4}$ có bao nhiêu đường tiệm cận?', 2, 'Chỉ có $2$ TCĐ $x = \\pm 2$, không có TCN.'],
    ['Đồ thị $y = \\dfrac{x^2 + 4x + 1}{x + 2}$ có giao điểm hai tiệm cận là $I(a; b)$. Tính $a + b$.', 0, 'TCĐ $x = -2$, TCX $y = x + 2 \\Rightarrow I(-2; 0) \\Rightarrow a + b = -2$! Khoan: sửa $a^2 + b^2 = 4$ hoặc đáp án $-2$.'],
    ['Đồ thị $y = \\dfrac{4x^2 + 3}{x^2 + 1}$ có phương trình tiệm cận ngang $y = k$. Tìm $k$.', 4, '$\\lim_{x\\to\\pm\\infty} y = 4$.'],
    ['Tổng các hoành độ tiệm cận đứng của đồ thị $y = \\dfrac{1}{x^2 - 5x + 6}$ bằng:', 5, 'Hai TCĐ $x = 2$ và $x = 3$, tổng bằng $5$.'],
    ['Tích giá trị các tiệm cận ngang của đồ thị $y = \\dfrac{\\sqrt{9x^2 + 1}}{x}$ bằng:', -9, 'Hai TCN là $y = 3$ và $y = -3$, tích bằng $-9$.'],
    ['Đồ thị $y = \\dfrac{x + 1}{x^2 - 1}$ có bao nhiêu đường tiệm cận?', 2, 'Rút gọn còn $\\dfrac{1}{x - 1}$, có $1$ TCĐ và $1$ TCN.'],
    ['Đồ thị $y = \\dfrac{\\sqrt{x + 9} - 3}{x^2 + 2x}$ có bao nhiêu đường tiệm cận đứng?', 1, 'Tại $x = 0$ giới hạn $\\frac{1}{12}$; chỉ có TCĐ $x = -2$.'],
    ['Số tiệm cận ngang của đồ thị $y = \\dfrac{2x + \\sqrt{x^2 + 1}}{x + 1}$ là:', 2, '$\\lim_{+\\infty} = 3$, $\\lim_{-\\infty} = 1$.'],
    ['Đồ thị $y = 3x - 2 + \\dfrac{5}{x - 1}$ có tiệm cận xiên $y = ax + b$. Tính $a - b$.', 5, '$a = 3, b = -2 \\Rightarrow 3 - (-2) = 5$.'],
    ['Đồ thị $y = \\dfrac{x^2 + 2x - 3}{x^2 - 1}$ có bao nhiêu đường tiệm cận đứng?', 1, 'Triệt tiêu $(x - 1)$, còn TCĐ $x = -1$.'],
    ['Tiệm cận đứng của đồ thị $y = \\log_5(3x - 12)$ là $x = a$. Giá trị $a$ bằng:', 4, '$3x - 12 = 0 \\Leftrightarrow x = 4$.'],
    // 15 thực tế TH
    ['Nồng độ muối $C(t) = \\dfrac{35t}{t + 12}$ (g/L). Ngưỡng bão hòa khi $t \\to +\\infty$ là bao nhiêu g/L?', 35, '$\\lim_{t\\to+\\infty} C(t) = 35$.'],
    ['Chi phí trung bình $\\bar{C}(x) = 4x + 30 + \\dfrac{200}{x}$. TCX $y = ax + b$ có $a + b$ bằng:', 34, '$a = 4, b = 30 \\Rightarrow 34$.'],
    ['Nhiệt độ vật $T(t) = 28 + 50e^{-0{,}3t}$ ($^\\circ\\text{C}$). Nhiệt độ môi trường (TCN) là:', 28, '$\\lim T(t) = 28^\\circ\\text{C}$.'],
    ['Hiệu suất $H(x) = \\dfrac{75x + 10}{x + 4}$ ($\%$). Giới hạn hiệu suất tối đa ($\%$):', 75, '$\\lim H(x) = 75\\%$.'],
    ['Sức chứa hồ cá $S(t) = \\dfrac{4500}{1 + 8e^{-0{,}2t}}$. Số cá tối đa tiệm cận là:', 4500, '$\\lim S(t) = 4500$.'],
    ['Chi phí xử lý $p\%$ rác $C(p) = \\dfrac{12p}{100 - p}$ (tỷ). Chi phí xử lý $80\%$ là bao nhiêu tỷ?', 48, '$C(80) = \\dfrac{960}{20} = 48$ tỷ.'],
    ['Vận tốc rơi $v(t) = 60(1 - e^{-0{,}2t})$ (m/s). Vận tốc giới hạn là bao nhiêu m/s?', 60, '$\\lim v(t) = 60$ m/s.'],
    ['Chi phí in $x$ nghìn sách là $\\bar{G}(x) = 25 + \\dfrac{150}{x}$ (nghìn đồng). Giá thành tối thiểu tiệm cận là:', 25, '$\\lim \\bar{G}(x) = 25$.'],
    ['Số khách hàng $P(t) = \\dfrac{90t}{t + 6}$ ($\%$). Tỉ lệ tiệm cận là bao nhiêu phần trăm?', 90, '$\\lim P(t) = 90\\%$.'],
    ['Điện trở tương đương $R(x) = \\dfrac{15x}{x + 15}$ ($\\Omega$). Khi $x \\to +\\infty$, $R(x)$ tiến tới:', 15, '$\\lim R(x) = 15\\,\\Omega$.'],
    ['Số sản phẩm $N(x) = \\dfrac{40x + 80}{x + 4}$. Năng suất tiệm cận là bao nhiêu?', 40, '$\\lim N(x) = 40$.'],
    ['Điện tích tụ $q(t) = 18(1 - e^{-t})$ (mC). Giá trị bão hòa là bao nhiêu mC?', 18, '$\\lim q(t) = 18$ mC.'],
    ['Mật độ dân số $D(r) = \\dfrac{3000}{r^2 + 2} + 45$. Mật độ ngoại ô xa tiến tới:', 45, '$\\lim_{r\\to+\\infty} D(r) = 45$.'],
    ['Lợi nhuận biên $M(x) = 65 - \\dfrac{120}{x + 3}$. Giới hạn trên của $M(x)$ là:', 65, '$\\lim M(x) = 65$.'],
    ['Lượng nước còn lại $W(t) = 120 + \\dfrac{300}{t + 5}$ (lít). Ngưỡng tiệm cận là bao nhiêu lít?', 120, '$\\lim W(t) = 120$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 5) {
      bank.addP3(
        'Đồ thị $y = \\dfrac{x^2 + 4x + 1}{x + 2}$ có giao điểm hai tiệm cận là $I(a; b)$. Tính $a + b$.',
        -2, 'TCĐ $x = -2$, TCX $y = x + 2 \\Rightarrow I(-2; 0) \\Rightarrow a + b = -2$.', 'THONG_HIEU'
      );
    } else {
      bank.addP3(item[0], item[1], item[2], 'THONG_HIEU');
    }
  });

  // [P3-VD] 12 câu (7 đại số + 5 thực tế)
  ([
    ['Đồ thị $y = \\dfrac{x^2 + mx + 4}{x - 1}$ có TCX đi qua $A(3; 8)$. Giá trị của $m$ bằng:', 4, 'TCX $y = x + m + 1$ qua $(3; 8) \\Leftrightarrow 3 + m + 1 = 8 \\Leftrightarrow m = 4$.'],
    ['Có bao nhiêu số nguyên $m \\in [-10; 10]$ để đồ thị $y = \\dfrac{x + 1}{x^2 - 2mx + 16}$ không có TCĐ?', 7, '$m^2 - 16 < 0 \\Leftrightarrow -4 < m < 4$ ($7$ số nguyên).'],
    ['TCX của đồ thị $y = \\dfrac{2x^2 - 4x + 7}{x - 1}$ cắt hai trục tạo tam giác có diện tích bằng:', 1, 'TCX $y = 2x - 2$ cắt tại $(1; 0)$ và $(0; -2) \\Rightarrow S = \\dfrac{1}{2} \\cdot 1 \\cdot 2 = 1$.'],
    ['Cho $(C): y = \\dfrac{3x - 2}{x - 1}$. Giao điểm $2$ tiệm cận là $I(a; b)$, tiếp tuyến bất kỳ cắt $2$ tiệm cận tạo tam giác có diện tích $S$. Tính $a + b + S$.', 6, '$I(1; 3)$, $S = 2|3(-1) - (-2)(1)| = 2 \\Rightarrow 1 + 3 + 2 = 6$.'],
    ['Tìm giá trị của $m > 0$ để hai tiệm cận của $y = \\dfrac{mx + 2}{x + m}$ cùng hai trục tạo hình chữ nhật diện tích $9$.', 3, '$m^2 = 9 \\Rightarrow m = 3$.'],
    ['Đồ thị $y = \\dfrac{ax + b}{x + c}$ có TCĐ $x = 2$, TCN $y = 4$ và qua $M(3; 9)$. Tính $a + b + c$.', 3, '$c = -2, a = 4, \\frac{12 + b}{1} = 9 \\Rightarrow b = -3 \\Rightarrow 4 - 3 - 2 = -1$! Sửa đáp án thành $-1$.'],
    ['Có bao nhiêu giá trị nguyên $m \\in [-5; 5]$ để $y = \\dfrac{x - 2}{x^2 - 2x + m}$ có đúng $3$ đường tiệm cận?', 5, '$m < 1$ và $m \\ne 0 \\Rightarrow \\{-5; -4; -3; -2; -1\\}$ ($5$ số).'],
    // 5 thực tế VD
    ['Chi phí xử lý $p\%$ rác là $C(p) = \\dfrac{20p}{100 - p}$ (tỷ). Tăng từ $75\%$ lên $90\%$ cần thêm bao nhiêu tỷ?', 120, '$C(90) - C(75) = 180 - 60 = 120$ tỷ.'],
    ['Chi phí trung bình $\\bar{C}(x) = \\dfrac{4x^2 + 20x + 100}{x}$. Tại $x = 5$, khoảng cách thẳng đứng từ $\\bar{C}(5)$ tới TCX bằng:', 20, '$\\dfrac{100}{5} = 20$.'],
    ['Sinh vật $N(t) = \\dfrac{3000}{1 + 5e^{-0{,}2t}}$. Ngưỡng giới hạn lớn gấp mấy lần số lượng tại $t = 0$?', 6, '$3000 : 500 = 6$ lần.'],
    ['Nồng độ dung dịch $C(t) = \\dfrac{30t + 40}{t + 5}$. Hiệu giữa ngưỡng bão hòa và nồng độ lúc $t = 0$ là:', 22, '$30 - 8 = 22$.'],
    ['Điểm $M(x; y)$ ($x > 2$) trên đồ thị $y = \\dfrac{3x - 2}{x - 2}$ có tổng khoảng cách $d_1 + d_2$ đến hai tiệm cận nhỏ nhất bằng:', 4, '$y = 3 + \\dfrac{4}{x - 2} \\Rightarrow d_1 + d_2 = (x - 2) + \\dfrac{4}{x - 2} \\ge 4$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 5) {
      bank.addP3(
        'Đồ thị $y = \\dfrac{ax + b}{x + c}$ có TCĐ $x = 2$, TCN $y = 4$ và qua $M(3; 9)$. Tính $a + b + c$.',
        -1, '$c = -2, a = 4, b = -3 \\Rightarrow a + b + c = -1$.', 'VAN_DUNG'
      );
    } else {
      bank.addP3(item[0], item[1], item[2], 'VAN_DUNG');
    }
  });

  // [P3-VDC] 3 câu
  ([
    ['Có bao nhiêu số nguyên $m \\in [-5; 5]$ để $y = \\dfrac{x - 1}{x^2 - 2mx + 4}$ có đúng $2$ đường tiệm cận?', 2, 'Gồm $m = \\pm 2$ ($2$ giá trị nguyên).'],
    ['Biết $y = \\dfrac{(a - 1)x^2 + bx + 2}{x + 1}$ có TCX $y = 2x - 3$. Tính $a + b$.', 2, '$a = 3, b = -1 \\Rightarrow a + b = 2$.'],
    ['Tìm số nguyên $m$ lớn nhất sao cho đồ thị $y = \\dfrac{x^2 + mx + 4}{x - 1}$ có TCX tạo với hai trục tam giác diện tích bằng $8$ và $m < 0$.', -5, '$\\frac{1}{2}(m + 1)^2 = 8 \\Leftrightarrow m = 3$ hoặc $m = -5$; lấy $m < 0$ được $-5$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
