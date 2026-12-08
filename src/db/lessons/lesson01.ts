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

export function lesson01Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(1);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 20 câu đọc BBT (đồng biến, nghịch biến, xCD, xCT, yCD, yCT)
  {
    const xPairs: Array<[number, number, number, number, '+' | '-']> = [
      [-2, 1, 5, -3, '+'], [-1, 2, 4, -5, '+'], [0, 3, -2, 6, '-'], [-3, 0, 7, -1, '+'],
      [1, 4, -4, 5, '-'], [-2, 3, -6, 2, '-'], [-4, -1, 8, 0, '+'], [2, 5, 9, -2, '+'],
      [-1, 4, -3, 7, '-'], [-3, 2, 6, -4, '+'],
    ];
    xPairs.forEach(([x1, x2, y1, y2, s0], idx) => {
      const s = s0 === '+' ? (['+', '-', '+'] as const) : (['-', '+', '-'] as const);
      const arr = s0 === '+' ? (['up', 'down', 'up'] as const) : (['down', 'up', 'down'] as const);
      const tag = graphTag({
        kind: 'variation_table',
        variation: {
          xVals: ['$-\\infty$', `$${x1}$`, `$${x2}$`, '$+\\infty$'],
          signLabel: "$f'(x)$",
          signCells: s.map((c) => `$${c}$`),
          signDividers: ['0', '0'],
          yLabel: '$f(x)$',
          yNodes: [
            { val: s0 === '+' ? '$-\\infty$' : '$+\\infty$', level: s0 === '+' ? 'low' : 'high' },
            { val: `$${y1}$`, level: s0 === '+' ? 'high' : 'low' },
            { val: `$${y2}$`, level: s0 === '+' ? 'low' : 'high' },
            { val: s0 === '+' ? '$+\\infty$' : '$-\\infty$', level: s0 === '+' ? 'high' : 'low' },
          ],
          arrows: [...arr],
        },
        caption: `Bảng biến thiên hàm số y = f(x) (mẫu ${idx + 1})`,
      });
      const xCD = s0 === '+' ? x1 : x2;
      const yCD = s0 === '+' ? y1 : y2;
      const xCT = s0 === '+' ? x2 : x1;
      const yCT = s0 === '+' ? y2 : y1;

      const decAns = s0 === '+' ? `$(${x1}; ${x2})$` : `$(-\\infty; ${x1})$`;
      const incAns = s0 === '+' ? `$(${x2}; +\\infty)$` : `$(${x1}; ${x2})$`;
      if (idx % 2 === 0) {
        bank.addP1(
          `Cho hàm số $y = f(x)$ có bảng biến thiên như sau:${tag}Hàm số đã cho nghịch biến trên khoảng nào dưới đây?`,
          decAns,
          [incAns, `$(-\\infty; ${x2})$`, `$(${Math.min(y1, y2)}; ${Math.max(y1, y2)})$`],
          `Từ dòng dấu $f'(x)$, ta thấy $f'(x) < 0$ trên ${decAns} nên hàm số nghịch biến trên khoảng này.`,
          'NHAN_BIET'
        );
      } else {
        bank.addP1(
          `Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên:${tag}Hàm số đồng biến trên khoảng nào sau đây?`,
          incAns,
          [decAns, `$(-\\infty; ${x2})$`, `$(${x1}; +\\infty)$`],
          `Quan sát bảng biến thiên, $f'(x) > 0$ trên ${incAns} nên hàm số đồng biến trên ${incAns}.`,
          'NHAN_BIET'
        );
      }

      if (idx % 2 === 0) {
        bank.addP1(
          `Cho hàm số $y = f(x)$ có bảng biến thiên như hình vẽ:${tag}Điểm cực đại của hàm số $y = f(x)$ là:`,
          `$x = ${xCD}$`,
          [`$x = ${xCT}$`, `$x = ${yCD}$`, `$x = ${yCT}$`],
          `Đạo hàm $f'(x)$ đổi dấu từ dương sang âm khi đi qua $x = ${xCD}$ nên đây là điểm cực đại.`,
          'NHAN_BIET'
        );
      } else {
        bank.addP1(
          `Từ bảng biến thiên của hàm số $y = f(x)$ dưới đây:${tag}Giá trị cực tiểu của hàm số bằng:`,
          `$${yCT}$`,
          [`$${yCD}$`, `$${xCT}$`, `$${xCD}$`],
          `Tại $x = ${xCT}$, đạo hàm đổi dấu từ âm sang dương và $f(${xCT}) = ${yCT}$.`,
          'NHAN_BIET'
        );
      }
    });
  }

  // [P1-NB-2] 10 câu đọc đồ thị hàm số f(x)
  {
    const gList = [
      { a: 1, b: -3, c: 0, d: 2, x1: 0, x2: 2, y1: 2, y2: -2 },
      { a: -1, b: 3, c: 0, d: -1, x1: 0, x2: 2, y1: -1, y2: 3 },
      { a: 1, b: 0, c: -3, d: 1, x1: -1, x2: 1, y1: 3, y2: -1 },
      { a: -1, b: 0, c: 3, d: 0, x1: -1, x2: 1, y1: -2, y2: 2 },
      { a: 1, b: -6, c: 9, d: -2, x1: 1, x2: 3, y1: 2, y2: -2 },
      { a: 1, b: 3, c: 0, d: -2, x1: -2, x2: 0, y1: 2, y2: -2 },
      { a: -1, b: -3, c: 0, d: 1, x1: -2, x2: 0, y1: -3, y2: 1 },
      { a: 1, b: 0, c: -3, d: 4, x1: -1, x2: 1, y1: 6, y2: 2 },
      { a: -1, b: 6, c: -9, d: 5, x1: 1, x2: 3, y1: 1, y2: 5 },
      { a: 1, b: -3, c: 0, d: 3, x1: 0, x2: 2, y1: 3, y2: -1 },
    ];
    gList.forEach((g, idx) => {
      const tag = graphTag({
        kind: 'axes',
        xMin: g.x1 - 2, xMax: g.x2 + 2,
        yMin: Math.min(g.y1, g.y2) - 2, yMax: Math.max(g.y1, g.y2) + 2,
        curves: [{ kind: 'cubic', a: g.a, b: g.b, c: g.c, d: g.d, color: '#2563eb', strokeWidth: 2.5 }],
        points: [
          { x: g.x1, y: g.y1, label: `(${g.x1};${g.y1})`, dy: g.y1 > g.y2 ? -10 : 14 },
          { x: g.x2, y: g.y2, label: `(${g.x2};${g.y2})`, dy: g.y2 > g.y1 ? -10 : 14 },
        ],
        caption: `Đồ thị hàm số y = f(x) (Hình ${idx + 1})`,
      });
      const xCD = g.a > 0 ? g.x1 : g.x2;
      const yCD = g.a > 0 ? g.y1 : g.y2;
      const xCT = g.a > 0 ? g.x2 : g.x1;
      const yCT = g.a > 0 ? g.y2 : g.y1;
      const mode = idx % 3;
      if (mode === 0) {
        bank.addP1(
          `Cho hàm số $y = f(x)$ có đồ thị như hình vẽ dưới đây:${tag}Giá trị cực đại của hàm số đã cho là:`,
          `$${yCD}$`, [`$${yCT}$`, `$${xCD}$`, `$${xCT}$`],
          `Quan sát đồ thị, điểm cực đại là $(${xCD}; ${yCD})$ nên giá trị cực đại bằng $${yCD}$.`,
          'NHAN_BIET'
        );
      } else if (mode === 1) {
        bank.addP1(
          `Quan sát đồ thị hàm số $y = f(x)$ trong hình sau:${tag}Điểm cực tiểu của hàm số là:`,
          `$x = ${xCT}$`, [`$x = ${xCD}$`, `$x = ${yCT}$`, `$x = ${yCD}$`],
          `Đồ thị chuyển từ đi xuống sang đi lên tại hoành độ $x = ${xCT}$.`,
          'NHAN_BIET'
        );
      } else {
        const inc = g.a > 0 ? `$(${g.x2}; +\\infty)$` : `$(${g.x1}; ${g.x2})$`;
        bank.addP1(
          `Cho hàm số $y = f(x)$ có đồ thị như hình vẽ:${tag}Hàm số đồng biến trên khoảng nào dưới đây?`,
          inc, [`$(-\\infty; ${g.x2})$`, g.a > 0 ? `$(${g.x1}; ${g.x2})$` : `$(${g.x2}; +\\infty)$`, `$(${g.x1}; +\\infty)$`],
          `Trên ${inc}, đồ thị hàm số đi lên từ trái sang phải nên hàm số đồng biến.`,
          'NHAN_BIET'
        );
      }
    });
  }

  // [P1-NB-3] 15 câu hàm bậc 3 đại số (đơn điệu & cực trị)
  {
    const cubicRoots: Array<[number, number, number, number]> = [
      [1, -1, 1, 2], [1, 0, 2, -1], [-1, 0, 2, 3], [1, -2, 0, 1], [-1, -1, 1, 4],
      [1, 1, 3, -2], [-1, 1, 3, 5], [1, -2, 2, 0], [1, -3, 1, 3], [-1, -2, 0, -1],
      [1, 0, 4, -5], [-1, -1, 3, 2], [1, -1, 2, 1], [1, 1, 2, -3], [-1, 0, 3, 4],
    ];
    cubicRoots.forEach(([aSign, r1, r2, d], idx) => {
      const scale = (r1 + r2) % 2 !== 0 ? 2 : 1;
      const A = aSign * scale;
      const B = (-3 * A * (r1 + r2)) / 2;
      const C = 3 * A * r1 * r2;
      const fn = (x: number) => A * x ** 3 + B * x ** 2 + C * x + d;
      const expr = fmtCubic(A, B, C, d);
      const xCD = A > 0 ? r1 : r2;
      const xCT = A > 0 ? r2 : r1;
      const yCD = fn(xCD);
      const yCT = fn(xCT);
      const mode = idx % 4;
      if (mode === 0) {
        const inc = A > 0 ? `$(${r2}; +\\infty)$` : `$(${r1}; ${r2})$`;
        bank.addP1(
          `Cho hàm số $y = ${expr}$. Hàm số đã cho đồng biến trên khoảng nào dưới đây?`,
          inc, [A > 0 ? `$(${r1}; ${r2})$` : `$(-\\infty; ${r1})$`, `$(-\\infty; ${r2})$`, `$(${r1}; +\\infty)$`],
          `$y' = ${fmtQuad(3 * A, 2 * B, C)} = ${3 * A}(x - ${r1})(x - ${r2}) > 0$ trên ${inc}.`,
          'NHAN_BIET'
        );
      } else if (mode === 1) {
        const dec = A > 0 ? `$(${r1}; ${r2})$` : `$(-\\infty; ${r1})$`;
        bank.addP1(
          `Tìm khoảng nghịch biến của hàm số $y = ${expr}$.`,
          dec, [A > 0 ? `$(-\\infty; ${r1})$` : `$(${r1}; ${r2})$`, `$(-\\infty; ${r2})$`, `$(${r1}; +\\infty)$`],
          `$y' = ${fmtQuad(3 * A, 2 * B, C)} < 0$ trên ${dec}.`,
          'NHAN_BIET'
        );
      } else if (mode === 2) {
        bank.addP1(
          `Điểm cực đại của hàm số $y = ${expr}$ là:`,
          `$x = ${xCD}$`, [`$x = ${xCT}$`, `$x = ${yCD}$`, `$x = ${r1 + r2 + 2}$`],
          `$y' = ${fmtQuad(3 * A, 2 * B, C)} = 0 \\Leftrightarrow x \\in \\{${r1}; ${r2}\\}$, đổi dấu $(+ \\to -)$ tại $x = ${xCD}$.`,
          'NHAN_BIET'
        );
      } else {
        bank.addP1(
          `Giá trị cực tiểu của hàm số $y = ${expr}$ bằng:`,
          `$${yCT}$`, [`$${yCD}$`, `$${xCT}$`, `$${yCT + 3}$`],
          `Hàm đạt cực tiểu tại $x = ${xCT}$ với $y_{\\text{CT}} = ${yCT}$.`,
          'NHAN_BIET'
        );
      }
    });
  }

  // [P1-NB-4] 10 câu hàm bậc 4 trùng phương
  {
    const b4 = [
      [1, -2, 3], [-1, 4, -1], [1, -8, 5], [-1, 2, 7], [2, -4, 1],
      [1, 4, -2], [-1, -6, 4], [1, -18, 2], [-2, 8, -3], [3, -6, 5],
    ];
    b4.forEach(([a, b, c], idx) => {
      const expr = fmtPoly([[a, 'x^4'], [b, 'x^2'], [c, '']]);
      const has3 = a * b < 0;
      const x0 = has3 ? Math.sqrt(-b / (2 * a)) : 0;
      if (idx < 4) {
        const ans = has3 ? '$3$' : '$1$';
        bank.addP1(
          `Số điểm cực trị của hàm số $y = ${expr}$ là:`,
          ans, has3 ? ['$1$', '$2$', '$4$'] : ['$3$', '$2$', '$0$'],
          `$y' = ${fmtPoly([[4 * a, 'x^3'], [2 * b, 'x']])} = 0$ có ${has3 ? 3 : 1} nghiệm đơn phân biệt.`,
          'NHAN_BIET'
        );
      } else if (idx < 7) {
        const numCT = a > 0 ? (has3 ? '$2$' : '$1$') : has3 ? '$1$' : '$0$';
        bank.addP1(
          `Hàm số $y = ${expr}$ có bao nhiêu điểm cực tiểu?`,
          numCT, ['$0$', '$1$', '$2$', '$3$'].filter((s) => s !== numCT),
          `Lập bảng biến thiên của $y' = ${fmtPoly([[4 * a, 'x^3'], [2 * b, 'x']])}$ suy ra có ${numCT} điểm cực tiểu.`,
          'NHAN_BIET'
        );
      } else {
        const ans = a > 0 ? `$(0; ${fmtNum(x0)})$` : `$(-${fmtNum(x0)}; 0)$`;
        bank.addP1(
          `Hàm số trùng phương $y = ${expr}$ nghịch biến trên khoảng nào dưới đây?`,
          ans, [a > 0 ? `$(-${fmtNum(x0)}; 0)$` : `$(0; ${fmtNum(x0)})$`, `$(${fmtNum(x0)}; +\\infty)$`, `$(-\\infty; -${fmtNum(x0)})$`],
          `Giải $y' < 0$ với $y' = ${4 * a}x(x^2 - ${fmtNum(x0 * x0)})$ ta được khoảng ${ans}.`,
          'NHAN_BIET'
        );
      }
    });
  }

  // [P1-NB-5] 10 câu phân thức bậc 1 / bậc 1
  {
    const r11 = [
      [2, -1, 1, 1], [1, 3, 1, -2], [-1, 2, 1, 3], [3, 1, 1, -1], [2, 5, 1, 2],
      [-2, 1, 1, -4], [1, -4, 2, 1], [4, -3, 1, 2], [-3, 2, 1, -1], [5, -1, 1, 3],
    ];
    r11.forEach(([a, b, c, d], idx) => {
      const det = a * d - b * c;
      const asym = fracTex(-d, c);
      const numStr = fmtPoly([[a, 'x'], [b, '']]);
      const denStr = fmtPoly([[c, 'x'], [d, '']]);
      const mono = det > 0 ? 'Đồng biến' : 'Nghịch biến';
      const opp = det > 0 ? 'Nghịch biến' : 'Đồng biến';
      if (idx % 2 === 0) {
        bank.addP1(
          `Cho hàm số $y = \\dfrac{${numStr}}{${denStr}}$. Mệnh đề nào sau đây đúng?`,
          `${mono} trên các khoảng $(-\\infty; ${asym})$ và $(${asym}; +\\infty)$.`,
          [
            `${mono} trên $\\mathbb{R}$.`,
            `${opp} trên các khoảng $(-\\infty; ${asym})$ và $(${asym}; +\\infty)$.`,
            `${mono} trên $(-\\infty; ${asym}) \\cup (${asym}; +\\infty)$.`,
          ],
          `$y' = \\dfrac{${det}}{(${denStr})^2} ${det > 0 ? '> 0' : '< 0'}$ với mọi $x \\ne ${asym}$.`,
          'NHAN_BIET'
        );
      } else {
        bank.addP1(
          `Số điểm cực trị của hàm số $y = \\dfrac{${numStr}}{${denStr}}$ là:`,
          `$0$`, [`$1$`, `$2$`, `$3$`],
          `$y' = \\dfrac{${det}}{(${denStr})^2}$ không đổi dấu và luôn khác $0$ nên hàm số không có cực trị.`,
          'NHAN_BIET'
        );
      }
    });
  }

  // [P1-NB-6] 10 câu toán thực tế Nhận biết
  {
    const realNBList: Array<[string, string, string[], string]> = [
      [
        'Một trạm khí tượng ghi lại nhiệt độ $T(t)$ ($^\\circ\\text{C}$) trong $24$ giờ bởi đường gấp khúc qua $(0;20)$, $(5;16)$, $(14;32)$, $(24;22)$:' +
          graphTag({
            kind: 'axes', xMin: 0, xMax: 25, yMin: 10, yMax: 36,
            curves: [{ kind: 'polyline', pts: [[0, 20], [5, 16], [14, 32], [24, 22]], color: '#dc2626', strokeWidth: 2.5 }],
            points: [{ x: 5, y: 16, label: '(5;16)', dy: 14 }, { x: 14, y: 32, label: '(14;32)', dy: -10 }],
            caption: 'Biểu đồ nhiệt độ trong ngày theo giờ t',
          }) + 'Trong khoảng thời gian nào nhiệt độ tăng liên tục?',
        'Từ $5$ giờ đến $14$ giờ', ['Từ $0$ giờ đến $5$ giờ', 'Từ $14$ giờ đến $24$ giờ', 'Từ $0$ giờ đến $14$ giờ'],
        'Đồ thị đi lên trên đoạn $[5; 14]$ nên nhiệt độ tăng liên tục từ $5$ giờ đến $14$ giờ.',
      ],
      [
        'Thể tích nước $V(t)$ (nghìn $\\text{m}^3$) trong hồ chứa theo giờ $t \\in [0; 12]$ có bảng biến thiên:' +
          graphTag({
            kind: 'variation_table',
            variation: {
              xVals: ['$0$', '$4$', '$9$', '$12$'],
              signLabel: "$V'(t)$", signCells: ['$+$', '$-$', '$+$'], signDividers: ['0', '0'],
              yLabel: '$V(t)$',
              yNodes: [{ val: '$120$', level: 'low' }, { val: '$250$', level: 'high' }, { val: '$90$', level: 'low' }, { val: '$180$', level: 'mid' }],
              arrows: ['up', 'down', 'up'],
            },
            caption: 'Bảng biến thiên thể tích nước V(t)',
          }) + 'Khoảng thời gian lượng nước giảm là:',
        '$(4; 9)$ giờ', ['$(0; 4)$ giờ', '$(9; 12)$ giờ', '$(0; 9)$ giờ'],
        '$V\'(t) < 0$ trên khoảng $(4; 9)$ nên lượng nước giảm từ giờ thứ $4$ đến giờ thứ $9$.',
      ],
      [
        'Độ cao $h(t)$ (m) của một drone trong $10$ giây đầu là $h(t) = -t^2 + 8t + 5$ ($0 \\le t \\le 10$). Drone bay lên trong khoảng thời gian nào?',
        '$(0; 4)$ giây', ['$(4; 10)$ giây', '$(0; 8)$ giây', '$(5; 10)$ giây'],
        '$h\'(t) = -2t + 8 > 0 \\Leftrightarrow 0 \\le t < 4$.',
      ],
      [
        'Doanh thu $R(x)$ (triệu đồng) theo số lượng hàng $x \\in (0; 10)$ (trăm sản phẩm) có $R\'(x) = 12 - 2x$. Doanh thu tăng khi $x$ thuộc khoảng nào?',
        '$(0; 6)$', ['$(6; 10)$', '$(0; 12)$', '$(2; 10)$'],
        '$R\'(x) > 0 \\Leftrightarrow 0 < x < 6$.',
      ],
      [
        'Số vi khuẩn trong mẫu nuôi cấy lúc $t$ giờ ($t \\ge 0$) là $N(t) = 500e^{0{,}2t}$. Phát biểu nào đúng?',
        'Số vi khuẩn luôn tăng theo thời gian.', ['Số vi khuẩn giảm khi $t > 5$.', 'Đạt cực đại tại $t = 5$.', 'Không đổi theo $t$.'],
        '$N\'(t) = 100e^{0{,}2t} > 0 \\;\\forall t \\ge 0$.',
      ],
      [
        'Vận tốc của một vận động viên chạy là $v(t) = -0{,}5t^2 + 4t + 1$ (m/s, $0 \\le t \\le 8$). Vận tốc đạt cực đại tại thời điểm nào?',
        '$t = 4$ giây', ['$t = 2$ giây', '$t = 8$ giây', '$t = 1$ giây'],
        '$v\'(t) = -t + 4 = 0 \\Leftrightarrow t = 4$ giây.',
      ],
      [
        'Chi phí vận hành tàu theo tốc độ $x > 0$ (km/h) có đạo hàm $C\'(x) = 2 - \\dfrac{800}{x^2}$. Chi phí giảm khi tốc độ thuộc khoảng nào?',
        '$(0; 20)$ km/h', ['$(20; +\\infty)$ km/h', '$(0; 40)$ km/h', '$(10; 20)$ km/h'],
        '$C\'(x) < 0 \\Leftrightarrow x^2 < 400 \\Leftrightarrow 0 < x < 20$.',
      ],
      [
        'Cường độ ánh sáng qua lớp nước dày $x \\ge 0$ (m) là $I(x) = I_0 e^{-0{,}3x}$ ($I_0 > 0$). Khẳng định nào đúng?',
        '$I(x)$ nghịch biến trên $[0; +\\infty)$.', ['$I(x)$ đồng biến trên $[0; +\\infty)$.', '$I(x)$ có cực tiểu tại $x = 1$.', '$I(x)$ đạt cực đại tại $x = 0{,}3$.'],
        '$I\'(x) = -0{,}3 I_0 e^{-0{,}3x} < 0$ với mọi $x \\ge 0$.',
      ],
      [
        'Một quả bóng được đá lên với độ cao $h(t) = -5t^2 + 15t$ ($0 \\le t \\le 3$ giây). Thời điểm bóng đạt độ cao cực đại là:',
        '$t = 1{,}5$ giây', ['$t = 3$ giây', '$t = 2$ giây', '$t = 1$ giây'],
        '$h\'(t) = -10t + 15 = 0 \\Leftrightarrow t = 1{,}5$ giây.',
      ],
      [
        'Lưu lượng xe qua một cây cầu theo giờ $t \\in [5; 21]$ tăng liên tục từ $5$ giờ đến $17$ giờ rồi giảm từ $17$ giờ đến $21$ giờ. Thời điểm lưu lượng đạt cực đại là:',
        '$17$ giờ', ['$5$ giờ', '$21$ giờ', '$13$ giờ'],
        'Hàm số tăng trên $(5; 17)$ và giảm trên $(17; 21)$ nên đạt cực đại tại $t = 17$ giờ.',
      ],
    ];
    realNBList.forEach(([q, ans, wr, exp]) => bank.addP1(q, ans, wr, exp, 'NHAN_BIET'));
  }

  // [P1-TH-1] 10 câu xét dấu đạo hàm bậc cao
  {
    const dCases: Array<{ r: number[]; pows: number[]; s: number }> = [
      { r: [-2, 1, 3], pows: [1, 2, 1], s: 1 },
      { r: [-1, 0, 2], pows: [2, 1, 3], s: 1 },
      { r: [-3, 1, 4], pows: [1, 2, 2], s: -1 },
      { r: [-2, 0, 1, 3], pows: [1, 2, 1, 2], s: 1 },
      { r: [-1, 2, 5], pows: [3, 2, 1], s: -1 },
      { r: [0, 1, 4], pows: [2, 1, 1], s: 1 },
      { r: [-3, -1, 2], pows: [1, 3, 2], s: 1 },
      { r: [-2, 1, 5], pows: [2, 1, 3], s: -1 },
      { r: [-4, 0, 2], pows: [1, 2, 1], s: 1 },
      { r: [-1, 2, 3, 4], pows: [1, 2, 1, 2], s: 1 },
    ];
    dCases.forEach((d, idx) => {
      const terms = d.r
        .map((rt, i) => {
          const base = rt === 0 ? 'x' : rt > 0 ? `(x - ${rt})` : `(x + ${-rt})`;
          return d.pows[i] === 1 ? base : `${base}^${d.pows[i]}`;
        })
        .join('');
      const prefix = d.s === -1 ? '-' : '';
      const oddRoots = d.r.filter((_, i) => d.pows[i] % 2 === 1);
      if (idx < 5) {
        const cnt = oddRoots.length;
        bank.addP1(
          `Cho hàm số $y = f(x)$ có đạo hàm $f'(x) = ${prefix}${terms}$ với mọi $x \\in \\mathbb{R}$. Số điểm cực trị của hàm số là:`,
          `$${cnt}$`, [`$${d.r.length}$`, `$${cnt + 1}$`, `$${Math.max(0, cnt - 1)}$`],
          `$f'(x)$ chỉ đổi dấu qua các nghiệm bội lẻ $${oddRoots.join(', ')}$, nên có $${cnt}$ điểm cực trị.`,
          'THONG_HIEU'
        );
      } else {
        let cur = d.s;
        let ct = 0;
        let cd = 0;
        for (let i = d.r.length - 1; i >= 0; i--) {
          if (d.pows[i] % 2 === 1) {
            if (-cur < 0 && cur > 0) ct++;
            if (-cur > 0 && cur < 0) cd++;
            cur = -cur;
          }
        }
        const askCT = idx % 2 === 0;
        const val = askCT ? ct : cd;
        bank.addP1(
          `Hàm số $y = f(x)$ có đạo hàm $f'(x) = ${prefix}${terms}$. Hàm số có bao nhiêu điểm ${askCT ? 'cực tiểu' : 'cực đại'}?`,
          `$${val}$`, [`$${val + 1}$`, `$${d.r.length}$`, `$${val === 0 ? 2 : 0}$`],
          `Xét dấu $f'(x)$ qua các nghiệm bội lẻ $${oddRoots.join(', ')}$, có $${val}$ điểm ${askCT ? 'cực tiểu' : 'cực đại'}.`,
          'THONG_HIEU'
        );
      }
    });
  }

  // [P1-TH-2] 8 câu đọc đồ thị f'(x)
  {
    const fpList: Array<{
      kind: 'quad' | 'cubic';
      coef: number[];
      roots: number[];
      q: string;
      ans: string;
      wr: string[];
      exp: string;
    }> = [
      { kind: 'quad', coef: [1, -2, -3], roots: [-1, 3], q: 'Hàm số $y = f(x)$ có bao nhiêu điểm cực trị?', ans: '$2$', wr: ['$1$', '$3$', '$0$'], exp: 'Đồ thị $f\'(x)$ cắt $Ox$ tại $x=-1$ và $x=3$ nên có $2$ cực trị.' },
      { kind: 'quad', coef: [-1, 0, 4], roots: [-2, 2], q: 'Hàm số $y = f(x)$ đồng biến trên khoảng nào?', ans: '$(-2; 2)$', wr: ['$(-\\infty; -2)$', '$(2; +\\infty)$', '$(0; +\\infty)$'], exp: 'Trên $(-2; 2)$, $f\'(x) > 0$.' },
      { kind: 'quad', coef: [1, -4, 3], roots: [1, 3], q: 'Hàm số $y = f(x)$ nghịch biến trên khoảng nào?', ans: '$(1; 3)$', wr: ['$(-\\infty; 1)$', '$(3; +\\infty)$', '$(-\\infty; 3)$'], exp: 'Trên $(1; 3)$, $f\'(x) < 0$.' },
      { kind: 'quad', coef: [-1, 3, 0], roots: [0, 3], q: 'Hàm số $y = f(x)$ đạt cực đại tại điểm nào?', ans: '$x = 3$', wr: ['$x = 0$', '$x = -3$', '$x = 1{,}5$'], exp: '$f\'(x)$ đổi dấu từ dương sang âm tại $x = 3$.' },
      { kind: 'cubic', coef: [1, 0, -1, 0], roots: [-1, 0, 1], q: 'Số điểm cực tiểu của hàm số $y = f(x)$ là:', ans: '$2$', wr: ['$1$', '$3$', '$0$'], exp: '$f\'(x)$ đổi dấu $(- \\to +)$ tại $x = -1$ và $x = 1$.' },
      { kind: 'cubic', coef: [-1, 0, 4, 0], roots: [-2, 0, 2], q: 'Số điểm cực đại của hàm số $y = f(x)$ là:', ans: '$2$', wr: ['$1$', '$3$', '$0$'], exp: '$f\'(x)$ đổi dấu $(+ \\to -)$ tại $x = -2$ và $x = 2$.' },
      { kind: 'cubic', coef: [1, -3, 2, 0], roots: [0, 1, 2], q: 'Hàm số $y = f(x)$ đồng biến trên khoảng nào dưới đây?', ans: '$(0; 1)$', wr: ['$(1; 2)$', '$(-\\infty; 0)$', '$(-1; 1)$'], exp: 'Trên $(0; 1)$, đồ thị $f\'(x)$ nằm trên $Ox$.' },
      { kind: 'cubic', coef: [-1, 2, 0, 0], roots: [0, 2], q: 'Đồ thị $y = f\'(x)$ tiếp xúc $Ox$ tại $x = 0$ và cắt $Ox$ tại $x = 2$. Số điểm cực trị của $y = f(x)$ là:', ans: '$1$', wr: ['$2$', '$3$', '$0$'], exp: '$f\'(x)$ không đổi dấu tại $x = 0$, chỉ đổi dấu tại $x = 2$.' },
    ];
    fpList.forEach((g, idx) => {
      const curve = g.kind === 'quad'
        ? { kind: 'quadratic' as const, a: g.coef[0], b: g.coef[1], c: g.coef[2], color: '#059669', strokeWidth: 2.5 }
        : { kind: 'cubic' as const, a: g.coef[0], b: g.coef[1], c: g.coef[2], d: g.coef[3], color: '#059669', strokeWidth: 2.5 };
      const tag = graphTag({
        kind: 'axes', xMin: -3, xMax: 4, yMin: -4, yMax: 4,
        curves: [curve],
        points: g.roots.map((rx) => ({ x: rx, y: 0, label: `${rx}`, dy: 14 })),
        caption: `Đồ thị đạo hàm y = f'(x) (Hình ${idx + 1})`,
      });
      bank.addP1(`Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có đồ thị đạo hàm $y = f'(x)$ như hình vẽ:${tag}${g.q}`, g.ans, g.wr, g.exp, 'THONG_HIEU');
    });
  }

  // [P1-TH-3] 12 câu phân thức bậc 2 / bậc 1
  {
    const r21 = [
      [-1, 1, 2], [1, 2, 1], [2, 0, 2], [-2, 1, 3], [0, -1, 2], [1, -2, 3],
      [-1, -2, 1], [3, 1, 2], [-3, 2, 1], [2, -1, 3], [0, 3, 1], [-1, 4, 2],
    ];
    r21.forEach(([p, m, r], idx) => {
      const b = m - 2 * p;
      const c = p * p - m * p + r * r;
      const numStr = fmtQuad(1, b, c);
      const denStr = fmtPoly([[1, 'x'], [-p, '']]);
      const xCD = p - r, xCT = p + r;
      const yCD = m - 2 * r, yCT = m + 2 * r;
      if (idx % 3 === 0) {
        bank.addP1(
          `Cho hàm số $y = \\dfrac{${numStr}}{${denStr}}$. Điểm cực đại của hàm số là:`,
          `$x = ${xCD}$`, [`$x = ${xCT}$`, `$x = ${p}$`, `$x = ${yCD}$`],
          `$y' = 1 - \\dfrac{${r * r}}{(${denStr})^2} = 0 \\Leftrightarrow x = ${xCD}$ (CĐ) hoặc $x = ${xCT}$ (CT).`,
          'THONG_HIEU'
        );
      } else if (idx % 3 === 1) {
        bank.addP1(
          `Hàm số $y = \\dfrac{${numStr}}{${denStr}}$ nghịch biến trên khoảng nào dưới đây?`,
          `$(${p}; ${xCT})$`, [`$(${xCT}; +\\infty)$`, `$(-\\infty; ${xCD})$`, `$(${xCD}; ${xCT})$`],
          `$y' < 0$ trên $(${xCD}; ${p})$ và $(${p}; ${xCT})$.`,
          'THONG_HIEU'
        );
      } else {
        bank.addP1(
          `Giá trị cực tiểu của hàm số $y = \\dfrac{${numStr}}{${denStr}}$ bằng:`,
          `$${yCT}$`, [`$${yCD}$`, `$${xCT}$`, `$${yCT + 3}$`],
          `Hàm số đạt cực tiểu tại $x = ${xCT}$ với $y_{\\text{CT}} = ${yCT}$.`,
          'THONG_HIEU'
        );
      }
    });
  }

  // [P1-TH-4] 13 câu hàm căn, mũ, log
  {
    const tList: Array<[string, string, string[], string]> = [
      ['Tìm khoảng đồng biến của hàm số $y = \\sqrt{9 - x^2}$.', '$(-3; 0)$', ['$(0; 3)$', '$(-3; 3)$', '$(-\\infty; 0)$'], 'TXĐ $[-3; 3]$, $y\' = \\dfrac{-x}{\\sqrt{9-x^2}} > 0 \\Leftrightarrow -3 < x < 0$.'],
      ['Hàm số $y = \\sqrt{x^2 - 4x}$ nghịch biến trên khoảng nào?', '$(-\\infty; 0)$', ['$(4; +\\infty)$', '$(0; 2)$', '$(2; 4)$'], 'TXĐ $(-\\infty; 0] \\cup [4; +\\infty)$, $y\' = \\dfrac{x-2}{\\sqrt{x^2-4x}} < 0$ với $x < 0$.'],
      ['Hàm số $y = \\sqrt{2x - x^2}$ đồng biến trên khoảng nào?', '$(0; 1)$', ['$(1; 2)$', '$(0; 2)$', '$(-\\infty; 1)$'], 'TXĐ $[0; 2]$, $y\' = \\dfrac{1-x}{\\sqrt{2x-x^2}} > 0 \\Leftrightarrow 0 < x < 1$.'],
      ['Tìm điểm cực tiểu của hàm số $y = x e^x$.', '$x = -1$', ['$x = 0$', '$x = 1$', '$x = -e^{-1}$'], '$y\' = (x+1)e^x = 0 \\Leftrightarrow x = -1$ (đổi dấu $- \\to +$).'],
      ['Giá trị cực đại của hàm số $y = x e^{-x}$ là:', '$\\dfrac{1}{e}$', ['$1$', '$-\\dfrac{1}{e}$', '$e$'], '$y\' = (1-x)e^{-x} = 0 \\Leftrightarrow x = 1 \\Rightarrow y(1) = \\dfrac{1}{e}$.'],
      ['Hàm số $y = (x - 2)e^x$ nghịch biến trên khoảng nào?', '$(-\\infty; 1)$', ['$(1; +\\infty)$', '$(-\\infty; 2)$', '$(0; 2)$'], '$y\' = (x - 1)e^x < 0 \\Leftrightarrow x < 1$.'],
      ['Hàm số $y = x^2 e^{-x}$ có bao nhiêu điểm cực trị?', '$2$', ['$1$', '$3$', '$0$'], '$y\' = x(2 - x)e^{-x} = 0$ có $2$ nghiệm đơn $x = 0, x = 2$.'],
      ['Tìm khoảng đồng biến của hàm số $y = x - \\ln x$ trên $(0; +\\infty)$.', '$(1; +\\infty)$', ['$(0; 1)$', '$(0; +\\infty)$', '$(e; +\\infty)$'], '$y\' = \\dfrac{x - 1}{x} > 0 \\Leftrightarrow x > 1$.'],
      ['Hàm số $y = x \\ln x$ đạt cực tiểu tại:', '$x = \\dfrac{1}{e}$', ['$x = e$', '$x = 1$', '$x = -\\dfrac{1}{e}$'], '$y\' = \\ln x + 1 = 0 \\Leftrightarrow x = \\dfrac{1}{e}$.'],
      ['Hàm số $y = \\dfrac{\\ln x}{x}$ nghịch biến trên khoảng nào?', '$(e; +\\infty)$', ['$(0; e)$', '$(1; e)$', '$(0; 1)$'], '$y\' = \\dfrac{1 - \\ln x}{x^2} < 0 \\Leftrightarrow x > e$.'],
      ['Giá trị cực tiểu của hàm số $y = \\ln(x^2 + 1)$ là:', '$0$', ['$1$', '$\\ln 2$', '$-1$'], '$y\' = \\dfrac{2x}{x^2+1} = 0 \\Leftrightarrow x = 0 \\Rightarrow y_{\\text{CT}} = \\ln 1 = 0$.'],
      ['Hàm số $y = \\ln(x^2 - 2x + 5)$ đồng biến trên khoảng nào?', '$(1; +\\infty)$', ['$(-\\infty; 1)$', '$(-1; +\\infty)$', '$(0; 1)$'], '$y\' = \\dfrac{2x - 2}{x^2 - 2x + 5} > 0 \\Leftrightarrow x > 1$.'],
      ['Hàm số $y = x^2 - 2\\ln x$ đạt cực tiểu tại điểm nào?', '$x = 1$', ['$x = -1$', '$x = \\sqrt{2}$', '$x = e$'], 'Với $x > 0$, $y\' = \\dfrac{2(x^2 - 1)}{x} = 0 \\Leftrightarrow x = 1$.'],
    ];
    tList.forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'THONG_HIEU'));
  }

  // [P1-TH-5] 12 câu toán thực tế Thông hiểu
  {
    const realTH: Array<[string, string, string[], string]> = [
      ['Lợi nhuận $P(x) = -x^3 + 12x^2 + 45x - 100$ (triệu đồng) theo sản lượng $x > 0$ (tấn). Lợi nhuận tăng trên khoảng sản lượng nào?', '$(0; 9)$ tấn', ['$(9; 15)$ tấn', '$(0; 12)$ tấn', '$(5; 15)$ tấn'], '$P\'(x) = -3x^2 + 24x + 45 > 0$ với $x > 0$ khi $0 < x < 9$.'],
      ['Độ cao tên lửa mô hình $h(t) = -t^3 + 9t^2 + 21t$ (m, $t \\ge 0$). Trong khoảng nào tên lửa bay lên?', '$(0; 7)$ giây', ['$(7; 10)$ giây', '$(0; 3)$ giây', '$(3; 7)$ giây'], '$h\'(t) = -3(t + 1)(t - 7) > 0 \\Leftrightarrow 0 \\le t < 7$.'],
      ['Công suất $P(R) = \\dfrac{36R}{(R + 3)^2}$ (W) đồng biến khi điện trở $R > 0$ thuộc khoảng nào?', '$(0; 3)\\,\\Omega$', ['$(3; +\\infty)\\,\\Omega$', '$(0; 6)\\,\\Omega$', '$(3; 9)\\,\\Omega$'], '$P\'(R) = \\dfrac{36(3 - R)}{(R + 3)^3} > 0 \\Leftrightarrow 0 < R < 3$.'],
      ['Số lượng cá thể $N(t) = \\dfrac{1000}{1 + 9e^{-0{,}5t}}$ ($t \\ge 0$). Phát biểu nào đúng về $N(t)$?', 'Luôn đồng biến trên $[0; +\\infty)$.', ['Đạt cực đại tại $t = 2$.', 'Nghịch biến khi $t > 4$.', 'Đạt cực tiểu tại $t = 0$.'], '$N\'(t) = \\dfrac{4500e^{-0{,}5t}}{(1+9e^{-0{,}5t})^2} > 0 \\;\\forall t \\ge 0$.'],
      ['Nồng độ thuốc trong máu $C(t) = \\dfrac{6t}{t^2 + 4}$ (mg/L, $t \\ge 0$). Nồng độ giảm khi nào?', '$(2; +\\infty)$ giờ', ['$(0; 2)$ giờ', '$(1; 4)$ giờ', '$(0; 4)$ giờ'], '$C\'(t) = \\dfrac{6(4 - t^2)}{(t^2 + 4)^2} < 0 \\Leftrightarrow t > 2$.'],
      ['Chi phí trung bình $\\bar{C}(x) = x + 15 + \\dfrac{100}{x}$ ($x > 0$). Chi phí trung bình giảm khi $x$ thuộc khoảng nào?', '$(0; 10)$', ['$(10; +\\infty)$', '$(0; 15)$', '$(5; 20)$'], '$\\bar{C}\'(x) = 1 - \\dfrac{100}{x^2} < 0 \\Leftrightarrow 0 < x < 10$.'],
      ['Hiệu suất nhiên liệu $E(v)$ có $E\'(v) = \\dfrac{60 - v}{200}$ ($v \\in [20; 100]$ km/h). Xe tiết kiệm nhất ở tốc độ nào?', '$60$ km/h', ['$40$ km/h', '$80$ km/h', '$100$ km/h'], '$E\'(v)$ đổi dấu $(+ \\to -)$ tại $v = 60$.'],
      ['Lượng khí thải $Q(x) = 200e^{-0{,}1x} + 30$ (tấn/tháng, $x \\ge 0$). Nhận xét nào đúng?', 'Lượng khí thải giảm đều theo thời gian.', ['Đạt cực tiểu tại $x = 10$.', 'Tăng khi $x > 3$.', 'Đạt cực đại tại $x = 20$.'], '$Q\'(x) = -20e^{-0{,}1x} < 0 \\;\\forall x \\ge 0$.'],
      ['Doanh số ngày $S(t) = 20t e^{-0{,}2t}$ ($t \\ge 0$). Ngày thứ mấy doanh số đạt cực đại?', 'Ngày thứ $5$', ['Ngày thứ $4$', 'Ngày thứ $10$', 'Ngày thứ $2$'], '$S\'(t) = 20(1 - 0{,}2t)e^{-0{,}2t} = 0 \\Leftrightarrow t = 5$.'],
      ['Lượng tảo trong hồ theo nhiệt độ $x \\in [15; 35]$ là $A(x) = -x^2 + 52x - 400$. Lượng tảo cực đại ở nhiệt độ nào?', '$26^\\circ\\text{C}$', ['$25^\\circ\\text{C}$', '$28^\\circ\\text{C}$', '$30^\\circ\\text{C}$'], '$A\'(x) = -2x + 52 = 0 \\Leftrightarrow x = 26$.'],
      ['Vật chuyển động với $s(t) = \\dfrac{1}{3}t^3 - 3t^2 + 8t$ ($t \\ge 0$). Trong khoảng nào vận tốc của vật đang giảm?', '$(0; 3)$ giây', ['$(3; +\\infty)$ giây', '$(2; 4)$ giây', '$(0; 4)$ giây'], '$v(t) = t^2 - 6t + 8$, $v\'(t) = 2t - 6 < 0 \\Leftrightarrow 0 \\le t < 3$.'],
      ['Chi phí bảo dưỡng $M(t) = t + \\dfrac{25}{t}$ ($t > 0$ tháng). Chu kỳ $t$ nào có chi phí cực tiểu?', '$t = 5$ tháng', ['$t = 4$ tháng', '$t = 6$ tháng', '$t = 25$ tháng'], '$M\'(t) = 1 - \\dfrac{25}{t^2} = 0 \\Leftrightarrow t = 5$.'],
    ];
    realTH.forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'THONG_HIEU'));
  }

  // [P1-VD-1] 22 câu Vận dụng (10 tham số m + 5 hàm hợp + 7 thực tế)
  {
    for (const a of [1, 2, 3, -2]) {
      const mMin = a * a;
      bank.addP1(
        `Tìm tất cả các giá trị thực của $m$ để hàm số $y = \\dfrac{1}{3}x^3 ${a > 0 ? '-' : '+'} ${Math.abs(a)}x^2 + mx - 2$ đồng biến trên $\\mathbb{R}$.`,
        `$m \\ge ${mMin}$`, [`$m > ${mMin}$`, `$m \\le ${mMin}$`, `$m \\ge ${mMin - 1}$`],
        `$y' = x^2 ${a > 0 ? '-' : '+'} ${2 * Math.abs(a)}x + m \\ge 0 \\;\\forall x \\Leftrightarrow \\Delta' = ${mMin} - m \\le 0 \\Leftrightarrow m \\ge ${mMin}$.`,
        'VAN_DUNG'
      );
    }
    for (const [c, d, inc] of [[-4, 1, true], [9, -1, false], [-6, 2, true]] as Array<[number, number, boolean]>) {
      const ans = d > 0 ? `$m ${inc ? '>' : '<'} ${c / d}$` : `$m ${inc ? '<' : '>'} ${c / d}$`;
      const numStr = `mx ${c >= 0 ? '+' : '-'} ${Math.abs(c)}`;
      const denStr = `x ${d >= 0 ? '+' : '-'} ${Math.abs(d)}`;
      bank.addP1(
        `Tìm tập giá trị của tham số $m$ để hàm số $y = \\dfrac{${numStr}}{${denStr}}$ ${inc ? 'đồng biến' : 'nghịch biến'} trên từng khoảng xác định.`,
        ans,
        [ans.includes('>') ? ans.replace('>', '\\ge') : ans.replace('<', '\\le'), ans.includes('>') ? ans.replace('>', '<') : ans.replace('<', '>'), `$m \\ne ${c / d}$`],
        `Yêu cầu $y' = \\dfrac{${d === 1 ? '' : d}m ${-c >= 0 ? '+' : '-'} ${Math.abs(c)}}{(${denStr})^2} ${inc ? '> 0' : '< 0'}$, giải được ${ans}.`,
        'VAN_DUNG'
      );
    }
    for (const x0 of [1, 2, 3]) {
      const isCT = x0 % 2 === 1;
      const mVal = isCT ? x0 - 2 : x0 + 2;
      bank.addP1(
        `Tìm $m$ để hàm số $y = \\dfrac{1}{3}x^3 - mx^2 + (m^2 - 4)x + 1$ đạt ${isCT ? 'cực tiểu' : 'cực đại'} tại $x = ${x0}$.`,
        `$m = ${mVal}$`, [`$m = ${isCT ? x0 + 2 : x0 - 2}$`, `$m = ${mVal + 1}$`, `$m = ${-mVal}$`],
        `$y' = (x - m - 2)(x - m + 2)$, $y''(${x0}) = 2(${x0} - m) ${isCT ? '> 0' : '< 0'} \\Rightarrow m = ${mVal}$.`,
        'VAN_DUNG'
      );
    }
    // 5 câu hàm hợp
    bank.addP1(
      `Cho $f'(x) = (x - 1)(x + 2)$ với mọi $x \\in \\mathbb{R}$. Hàm số $g(x) = f(2x - 3)$ nghịch biến trên khoảng nào?`,
      `$\\left(\\dfrac{1}{2}; 2\\right)$`, [`$(-2; 1)$`, `$(2; +\\infty)$`, `$(-\\infty; 0)$`],
      `$g'(x) = 2f'(2x - 3) < 0 \\Leftrightarrow -2 < 2x - 3 < 1 \\Leftrightarrow \\dfrac{1}{2} < x < 2$.`,
      'VAN_DUNG'
    );
    bank.addP1(
      `Cho $f'(x) = x(x - 3)$ với mọi $x \\in \\mathbb{R}$. Số điểm cực trị của hàm số $g(x) = f(x^2 - 2x)$ là:`,
      `$5$`, [`$3$`, `$2$`, `$4$`],
      `$g'(x) = 2(x - 1)(x^2 - 2x)(x^2 - 2x - 3) = 0$ có $5$ nghiệm đơn phân biệt $x \\in \\{-1; 0; 1; 2; 3\\}$.`,
      'VAN_DUNG'
    );
    bank.addP1(
      `Cho $f'(x) = (x + 1)(x - 3)$ với mọi $x \\in \\mathbb{R}$. Hàm số $g(x) = f(5 - 2x)$ đồng biến trên khoảng nào?`,
      `$(1; 3)$`, [`$(-1; 3)$`, `$(3; +\\infty)$`, `$(-\\infty; 1)$`],
      `$g'(x) = -2f'(5 - 2x) > 0 \\Leftrightarrow -1 < 5 - 2x < 3 \\Leftrightarrow 1 < x < 3$.`,
      'VAN_DUNG'
    );
    bank.addP1(
      `Cho $f'(x) = (x - 2)^2(x + 2)$ trên $\\mathbb{R}$. Số điểm cực trị của hàm số $g(x) = f(x^2 - 2x)$ là:`,
      `$1$`, [`$2$`, `$3$`, `$5$`],
      `$g'(x) = 2(x - 1)(x^2 - 2x - 2)^2(x^2 - 2x + 2)$ chỉ đổi dấu qua $x = 1$.`,
      'VAN_DUNG'
    );
    bank.addP1(
      `Cho $f'(x) = x^2 - 4x + 3$. Hàm số $g(x) = f(1 - x) + 3x$ đồng biến trên khoảng nào?`,
      `$(-3; 1)$`, [`$(-\\infty; -3)$`, `$(1; 3)$`, `$(3; +\\infty)$`],
      `$g'(x) = -f'(1 - x) + 3 = -x^2 - 2x + 3 > 0 \\Leftrightarrow -3 < x < 1$.`,
      'VAN_DUNG'
    );
    // 7 câu thực tế VD
    const realVD: Array<[string, string, string[], string]> = [
      ['Một hộ dệt bán giá $x \\in [40; 120]$ (nghìn đồng/chiếc) thì bán được $q(x) = 360 - 3x$ chiếc. Chi phí $40$ nghìn/chiếc. Giá bán để lãi cực đại là:', '$80$ nghìn đồng', ['$60$ nghìn đồng', '$90$ nghìn đồng', '$75$ nghìn đồng'], '$L(x) = (x - 40)(360 - 3x)$ có $L\'(x) = -6x + 480 = 0 \\Leftrightarrow x = 80$.'],
      ['Một hồ bơi chữ nhật diện tích $200\\,\\text{m}^2$ có chiều rộng $x$ (m). Chu vi đạt cực tiểu khi $x$ bằng:', '$10\\sqrt{2}$ m', ['$10$ m', '$20$ m', '$20\\sqrt{2}$ m'], '$P(x) = 2(x + \\dfrac{200}{x}) \\Rightarrow P\'(x) = 0 \\Leftrightarrow x = 10\\sqrt{2}$.'],
      ['Nồng độ chất phản ứng $C(t) = 8(e^{-0{,}2t} - e^{-0{,}6t})$. Thời điểm đạt nồng độ cực đại là:', '$t = \\dfrac{5\\ln 3}{2}$ phút', ['$t = \\dfrac{5\\ln 2}{2}$ phút', '$t = 2\\ln 3$ phút', '$t = 5\\ln 3$ phút'], '$C\'(t) = 0 \\Leftrightarrow e^{0{,}4t} = 3 \\Leftrightarrow t = \\dfrac{5\\ln 3}{2}$.'],
      ['Chi phí nhiên liệu một giờ chạy tàu là $8 + 0{,}02v^2$ (triệu đồng). Trên quãng đường $100$ km, chi phí thấp nhất khi $v$ bằng:', '$20$ km/h', ['$25$ km/h', '$15$ km/h', '$40$ km/h'], '$T(v) = \\dfrac{800}{v} + 2v$ có $T\'(v) = 0 \\Leftrightarrow v = 20$ km/h.'],
      ['Lượng khách $N(p) = 1000e^{-0{,}01p}$ với giá vé $p$ (nghìn đồng). Giá vé cho doanh thu $R(p) = pN(p)$ cực đại là:', '$100$ nghìn đồng', ['$50$ nghìn đồng', '$150$ nghìn đồng', '$200$ nghìn đồng'], '$R\'(p) = 1000(1 - 0{,}01p)e^{-0{,}01p} = 0 \\Leftrightarrow p = 100$.'],
      ['Thu hoạch xoài ngay được $400$ kg giá $30$ nghìn/kg; mỗi ngày chờ thêm tăng $20$ kg nhưng giá giảm $1$ nghìn/kg. Nên chờ thêm mấy ngày để doanh thu cực đại?', '$5$ ngày', ['$10$ ngày', '$4$ ngày', '$8$ ngày'], '$R(t) = (400 + 20t)(30 - t) \\Rightarrow R\'(t) = -40t + 200 = 0 \\Leftrightarrow t = 5$.'],
      ['Bể chứa không nắp đáy vuông cạnh $x$ (m) có thể tích $32\\,\\text{m}^3$. Diện tích toàn phần vật liệu nhỏ nhất khi $x$ bằng:', '$4$ m', ['$2$ m', '$8$ m', '$2\\sqrt{2}$ m'], '$S(x) = x^2 + \\dfrac{128}{x} \\Rightarrow S\'(x) = 2x - \\dfrac{128}{x^2} = 0 \\Leftrightarrow x = 4$.'],
    ];
    realVD.forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));
  }

  // [P1-VDC-1] 8 câu Vận dụng cao
  {
    const vdc: Array<[string, string, string[], string]> = [
      ['Có bao nhiêu giá trị nguyên $m \\in [-10; 10]$ để hàm số $y = \\dfrac{x - m}{x + 2}$ đồng biến trên $(1; +\\infty)$?', '$12$', ['$11$', '$13$', '$10$'], 'Cần $y\' = \\dfrac{2 + m}{(x+2)^2} > 0 \\Leftrightarrow m > -2$. Có $12$ số nguyên từ $-1$ đến $10$.'],
      ['Có bao nhiêu giá trị nguyên của $m$ để hàm số $y = \\dfrac{mx - 9}{x - m}$ đồng biến trên khoảng $(1; +\\infty)$?', '$4$', ['$3$', '$5$', '$2$'], 'Cần $9 - m^2 > 0$ và $m \\le 1 \\Leftrightarrow -3 < m \\le 1$, có $4$ giá trị nguyên $\\{-2; -1; 0; 1\\}$.'],
      ['Có bao nhiêu giá trị nguyên của $m$ sao cho hàm số $g(x) = |x^3 - 3x^2 - 9x + m|$ có đúng $5$ điểm cực trị?', '$31$', ['$30$', '$32$', '$29$'], 'Cần $(m + 5)(m - 27) < 0 \\Leftrightarrow -5 < m < 27$, có $31$ giá trị nguyên.'],
      ['Có bao nhiêu giá trị nguyên $m \\in [-5; 10]$ để hàm số $y = x^3 - 3x^2 + mx + 2$ nghịch biến trên $(0; 2)$?', '$6$', ['$5$', '$7$', '$4$'], '$m \\le \\min_{[0;2]}(-3x^2 + 6x) = 0$, nên $m \\in \\{-5; -4; \\dots; 0\\}$ ($6$ giá trị).'],
      ['Tìm số giá trị nguyên dương của $m$ để hàm số $y = x^4 - 2(m - 1)x^2 + 3$ có đúng $1$ điểm cực tiểu.', '$1$', ['$2$', '$0$', '$3$'], 'Cần $-2(m - 1) \\ge 0 \\Leftrightarrow m \\le 1$, suy ra $m = 1$.'],
      ['Cho $f\'(x) = (x - 1)(x - 3)$ trên $\\mathbb{R}$. Có bao nhiêu số nguyên $m \\in (0; 10)$ để $g(x) = f(x^2 - 4x + m)$ có đúng $3$ điểm cực trị?', '$2$', ['$3$', '$4$', '$5$'], 'Xét $u = x^2 - 4x + m \\ge m - 4$, cần $1 \\le m - 4 < 3 \\Leftrightarrow m \\in \\{5; 6\\}$ ($2$ giá trị).'],
      ['Có bao nhiêu giá trị nguyên $m \\in [-5; 5]$ để hàm số $y = \\dfrac{x + m}{x - 1}$ đồng biến trên $(2; +\\infty)$?', '$4$', ['$5$', '$6$', '$3$'], '$y\' = \\dfrac{-1 - m}{(x-1)^2} > 0 \\Leftrightarrow m < -1$, có $4$ số nguyên $\\{-5; -4; -3; -2\\}$.'],
      ['Có bao nhiêu giá trị nguyên $m \\in [-10; 10]$ để hàm số $y = x^3 - 3x^2 + mx + 5$ đồng biến trên khoảng $(2; +\\infty)$?', '$11$', ['$10$', '$9$', '$12$'], '$3x^2 - 6x + m \\ge 0 \\;\\forall x > 2 \\Leftrightarrow m \\ge 0$, có $11$ giá trị nguyên.'],
    ];
    vdc.forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG_CAO'));
  }

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================

  // [P2-NB-1] 10 câu BBT Đúng/Sai
  {
    const list = [
      [-1, 2, 4, -1, '+'], [0, 3, -2, 5, '-'], [-2, 1, 6, -3, '+'], [1, 4, 1, 7, '-'], [-3, 0, 5, -4, '+'],
      [-1, 3, -5, 2, '-'], [0, 2, 8, 0, '+'], [-2, 2, -1, 6, '-'], [1, 5, 4, -2, '+'], [-4, -1, -3, 4, '-'],
    ] as Array<[number, number, number, number, '+' | '-']>;
    list.forEach(([x1, x2, y1, y2, s0], idx) => {
      const s = s0 === '+' ? ['+', '-', '+'] : ['-', '+', '-'];
      const arr = s0 === '+' ? ['up', 'down', 'up'] : ['down', 'up', 'down'];
      const tag = graphTag({
        kind: 'variation_table',
        variation: {
          xVals: ['$-\\infty$', `$${x1}$`, `$${x2}$`, '$+\\infty$'],
          signLabel: "$f'(x)$", signCells: s.map((c) => `$${c}$`), signDividers: ['0', '0'],
          yLabel: '$f(x)$',
          yNodes: [
            { val: s0 === '+' ? '$-\\infty$' : '$+\\infty$', level: s0 === '+' ? 'low' : 'high' },
            { val: `$${y1}$`, level: s0 === '+' ? 'high' : 'low' },
            { val: `$${y2}$`, level: s0 === '+' ? 'low' : 'high' },
            { val: s0 === '+' ? '$+\\infty$' : '$-\\infty$', level: s0 === '+' ? 'high' : 'low' },
          ],
          arrows: arr,
        },
        caption: `Bảng biến thiên hàm số y = f(x) (Đ/S ${idx + 1})`,
      });
      const xCD = s0 === '+' ? x1 : x2;
      const yCD = s0 === '+' ? y1 : y2;
      bank.addP2(
        `Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có bảng biến thiên:${tag}Xét tính đúng sai của các khẳng định sau:`,
        [
          [`Hàm số đồng biến trên khoảng $(${x1}; ${x2})$.`, s0 === '-'],
          [`Hàm số đạt cực đại tại $x = ${xCD}$.`, true],
          [`Giá trị cực tiểu của hàm số bằng $${yCD}$.`, false],
          [`Tổng hai giá trị cực trị bằng $${y1 + y2}$.`, true],
        ],
        `Từ BBT: $y_{\\text{CĐ}} + y_{\\text{CT}} = ${y1 + y2}$ và $x_{\\text{CĐ}} = ${xCD}$.`,
        'NHAN_BIET'
      );
    });
  }

  // [P2-NB-2] 10 câu hàm số bậc 3 / trùng phương / 1-1
  {
    const cfgs = [
      { t: 'c', A: 1, r1: 0, r2: 2, d: 1 }, { t: 'c', A: -1, r1: -1, r2: 1, d: 3 },
      { t: 'c', A: 1, r1: -2, r2: 0, d: -2 }, { t: 'c', A: -1, r1: 1, r2: 3, d: 0 },
      { t: 'b4', a: 1, b: -2, c: 4 }, { t: 'b4', a: -1, b: 4, c: -1 }, { t: 'b4', a: 1, b: -8, c: 2 },
      { t: 'r', a: 2, b: 1, c: 1, d: -1 }, { t: 'r', a: -1, b: 3, c: 1, d: 2 }, { t: 'r', a: 3, b: -2, c: 1, d: 1 },
    ];
    cfgs.forEach((cfg) => {
      if (cfg.t === 'c') {
        const A = cfg.A!, r1 = cfg.r1!, r2 = cfg.r2!, d = cfg.d!;
        const B = (-3 * A * (r1 + r2)) / 2, C = 3 * A * r1 * r2;
        const fn = (x: number) => A * x ** 3 + B * x ** 2 + C * x + d;
        const xCD = A > 0 ? r1 : r2;
        const yCD = fn(xCD);
        bank.addP2(
          `Cho hàm số $y = ${fmtCubic(A, B, C, d)}$. Xét các mệnh đề sau:`,
          [
            [`Đạo hàm là $y' = ${fmtQuad(3 * A, 2 * B, C)}$.`, true],
            [`Hàm số có hai điểm cực trị $x = ${r1}$ và $x = ${r2}$.`, true],
            [`Hàm số đồng biến trên $(${r1}; ${r2})$.`, A < 0],
            [`Giá trị cực đại bằng $${yCD + 2}$.`, false],
          ],
          `$y' = ${fmtQuad(3 * A, 2 * B, C)} = 0 \\Rightarrow x_{\\text{CĐ}} = ${xCD}, y_{\\text{CĐ}} = ${yCD}$.`,
          'NHAN_BIET'
        );
      } else if (cfg.t === 'b4') {
        const a = cfg.a!, b = cfg.b!, c = cfg.c!;
        const x0 = Math.sqrt(-b / (2 * a));
        const y0 = a * x0 ** 4 + b * x0 ** 2 + c;
        bank.addP2(
          `Cho hàm số trùng phương $y = ${fmtPoly([[a, 'x^4'], [b, 'x^2'], [c, '']])}$. Các khẳng định sau đúng hay sai?`,
          [
            [`Đồ thị cắt trục $Oy$ tại $(0; ${c})$.`, true],
            [`Hàm số có $3$ điểm cực trị phân biệt.`, true],
            [`$x = 0$ là điểm cực đại của hàm số.`, a > 0],
            [`Tại $x = ${fmtNum(x0)}$, giá trị hàm số bằng $${fmtNum(y0)}$.`, true],
          ],
          `$y' = ${fmtPoly([[4 * a, 'x^3'], [2 * b, 'x']])} = 0$ có $3$ nghiệm; $x = 0$ là ${a > 0 ? 'cực đại' : 'cực tiểu'}.`,
          'NHAN_BIET'
        );
      } else {
        const a = cfg.a!, b = cfg.b!, c = cfg.c!, d = cfg.d!;
        const det = a * d - b * c;
        const asym = -d / c;
        const numStr = fmtPoly([[a, 'x'], [b, '']]);
        const denStr = fmtPoly([[c, 'x'], [d, '']]);
        bank.addP2(
          `Cho hàm số phân thức $y = \\dfrac{${numStr}}{${denStr}}$. Xét các mệnh đề:`,
          [
            [`Tập xác định là $\\mathbb{R} \\setminus \\{${asym}\\}$.`, true],
            [`$y' = \\dfrac{${det}}{(${denStr})^2}$ với $x \\ne ${asym}$.`, true],
            [`Hàm số đồng biến trên $\\mathbb{R} \\setminus \\{${asym}\\}$.`, false],
            [`Hàm số ${det > 0 ? 'đồng biến' : 'nghịch biến'} trên $(${asym}; +\\infty)$.`, true],
          ],
          `Hàm phân thức chỉ đơn điệu trên từng khoảng xác định, không kết luận trên $\\mathbb{R} \\setminus \\{${asym}\\}$.`,
          'NHAN_BIET'
        );
      }
    });
  }

  // [P2-TH] 25 câu (10 phân thức 2/1 & siêu việt + 7 đồ thị + 8 thực tế)
  {
    const thItems: Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]> = [
      ['Cho hàm số $y = \\dfrac{x^2 + 3}{x + 1}$. Xét tính đúng sai:', [['TXĐ là $\\mathbb{R}\\setminus\\{-1\\}$.', true], ['$y\' = \\dfrac{x^2 + 2x - 3}{(x+1)^2}$.', true], ['Đồng biến trên $(-3; 1)$.', false], ['Giá trị cực tiểu bằng $2$.', true]], '$y\'=0\\Leftrightarrow x=-3$ hoặc $x=1$; $y_{\\text{CT}}=y(1)=2$.'],
      ['Cho hàm số $y = \\dfrac{x^2 - 2x + 2}{x - 1}$. Các khẳng định sau đúng hay sai?', [['$y\' = \\dfrac{x^2 - 2x}{(x-1)^2}$.', true], ['Cực đại tại $x=0$, cực tiểu tại $x=2$.', true], ['Nghịch biến trên $(0; 2)$.', false], ['$y_{\\text{CĐ}} - y_{\\text{CT}} = -4$.', true]], 'Gián đoạn tại $x=1$ nên không nói nghịch biến trên $(0;2)$.'],
      ['Cho hàm số $y = \\dfrac{x^2 + 2x + 5}{x + 1}$. Xét các mệnh đề:', [['$y\' = 1 - \\dfrac{4}{(x+1)^2}$.', true], ['Có $2$ cực trị $x=-3$ và $x=1$.', true], ['Điểm cực đại là $x=1$.', false], ['Đồng biến trên $(1; +\\infty)$.', true]], '$x_{\\text{CĐ}}=-3$, $x_{\\text{CT}}=1$.'],
      ['Cho hàm số $y = \\sqrt{16 - x^2}$. Xét các khẳng định:', [['TXĐ $[-4; 4]$.', true], ['$y\' = \\dfrac{-x}{\\sqrt{16 - x^2}}$ trên $(-4; 4)$.', true], ['Đồng biến trên $(0; 4)$.', false], ['Giá trị cực đại bằng $4$.', true]], 'Đồng biến trên $(-4; 0)$ và đạt cực đại $y(0) = 4$.'],
      ['Cho hàm số $y = x e^{2x}$. Xét tính đúng sai:', [['$y\' = (2x + 1)e^{2x}$.', true], ['Nghịch biến trên $(-\\infty; -\\frac{1}{2})$.', true], ['Hàm số có $1$ điểm cực đại.', false], ['Giá trị cực tiểu bằng $-\\dfrac{1}{2e}$.', true]], 'Hàm chỉ có $1$ cực tiểu tại $x = -\\frac{1}{2}$.'],
      ['Cho hàm số $y = \\ln(x^2 - 4x + 5)$. Xét các khẳng định:', [['TXĐ là $\\mathbb{R}$.', true], ['$y\' = \\dfrac{2x - 4}{x^2 - 4x + 5}$.', true], ['Nghịch biến trên $(2; +\\infty)$.', false], ['Giá trị cực tiểu bằng $0$.', true]], 'Đạt cực tiểu tại $x = 2$ với $\\ln 1 = 0$.'],
      ['Cho hàm số $y = x - 2\\ln x$ ($x > 0$). Xét các mệnh đề:', [['$y\' = 1 - \\dfrac{2}{x}$.', true], ['Nghịch biến trên $(0; 2)$.', true], ['Đạt cực đại tại $x = 2$.', false], ['$y_{\\text{CT}} = 2 - 2\\ln 2$.', true]], 'Đổi dấu $(- \\to +)$ tại $x = 2$ nên đạt cực tiểu tại $x = 2$.'],
      ['Cho hàm số $y = (x^2 - 3)e^x$. Xét các khẳng định:', [['$y\' = (x^2 + 2x - 3)e^x$.', true], ['Phương trình $y\'=0$ có nghiệm $1$ và $-3$.', true], ['Đồng biến trên $(-3; 1)$.', false], ['Đạt cực đại tại $x = -3$.', true]], 'Nghịch biến trên $(-3; 1)$.'],
      ['Cho hàm số $y = \\dfrac{x}{e^x}$. Các phát biểu sau đúng hay sai?', [['$y\' = \\dfrac{1 - x}{e^x}$.', true], ['Đồng biến trên $(-\\infty; 1)$.', true], ['Đạt cực tiểu tại $x = 1$.', false], ['Giá trị cực đại là $\\dfrac{1}{e}$.', true]], 'Đạt cực đại tại $x = 1$.'],
      ['Cho hàm số $y = \\sqrt{x^2 + 2x + 5}$. Xét tính đúng sai:', [['TXĐ là $\\mathbb{R}$.', true], ['$y\' = \\dfrac{x + 1}{\\sqrt{x^2 + 2x + 5}}$.', true], ['Nghịch biến trên $(-1; +\\infty)$.', false], ['Giá trị cực tiểu bằng $2$.', true]], 'Đạt cực tiểu tại $x = -1$ với $y(-1) = 2$.'],
    ];
    thItems.forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'THONG_HIEU'));

    // 7 câu đồ thị f(x) và f'(x)
    const gP2 = [
      { isPrime: false, cubic: [1, -3, 0, 2], pts: [[0, 2], [2, -2]], x1: 0, x2: 2, y1: 2, y2: -2 },
      { isPrime: false, cubic: [-1, 3, 0, 1], pts: [[0, 1], [2, 5]], x1: 0, x2: 2, y1: 1, y2: 5 },
      { isPrime: false, cubic: [1, 0, -3, 0], pts: [[-1, 2], [1, -2]], x1: -1, x2: 1, y1: 2, y2: -2 },
      { isPrime: true, cubic: [1, 0, -4, 0], roots: [-2, 0, 2] },
      { isPrime: true, cubic: [-1, 0, 1, 0], roots: [-1, 0, 1] },
      { isPrime: true, quad: [1, -2, -3], roots: [-1, 3] },
      { isPrime: true, quad: [-1, 4, -3], roots: [1, 3] },
    ];
    gP2.forEach((g, idx) => {
      if (!g.isPrime && g.cubic) {
        const [a, b, c, d] = g.cubic;
        const tag = graphTag({
          kind: 'axes', xMin: -2, xMax: 4, yMin: -4, yMax: 6,
          curves: [{ kind: 'cubic', a, b, c, d, color: '#2563eb', strokeWidth: 2.5 }],
          points: g.pts!.map(([px, py]) => ({ x: px, y: py, label: `(${px};${py})`, dy: -10 })),
          caption: `Đồ thị hàm số y = f(x) (Đ/S ${idx + 1})`,
        });
        const xCD = a > 0 ? g.x1! : g.x2!, yCD = a > 0 ? g.y1! : g.y2!;
        const yCT = a > 0 ? g.y2! : g.y1!;
        bank.addP2(
          `Cho đồ thị hàm số $y = f(x)$ như hình vẽ:${tag}Xét các khẳng định sau:`,
          [
            ['Hàm số có $2$ điểm cực trị.', true],
            [`Hàm số đồng biến trên $(${g.x1}; ${g.x2})$.`, a < 0],
            [`Điểm cực đại là $x = ${xCD}$ với giá trị $${yCD}$.`, true],
            [`Hiệu $y_{\\text{CĐ}} - y_{\\text{CT}} = ${yCD - yCT + 2}$.`, false],
          ],
          `Hai điểm cực trị là $(${g.x1}; ${g.y1})$ và $(${g.x2}; ${g.y2})$.`,
          'THONG_HIEU'
        );
      } else if (g.cubic) {
        const [a, b, c, d] = g.cubic;
        const [r1, r2, r3] = g.roots!;
        const tag = graphTag({
          kind: 'axes', xMin: -3, xMax: 3, yMin: -4, yMax: 4,
          curves: [{ kind: 'cubic', a, b, c, d, color: '#059669', strokeWidth: 2.5 }],
          points: [r1, r2, r3].map((rx) => ({ x: rx, y: 0, label: `${rx}`, dy: 14 })),
          caption: `Đồ thị đạo hàm y = f'(x) (Đ/S ${idx + 1})`,
        });
        bank.addP2(
          `Cho đồ thị đạo hàm $y = f'(x)$ của hàm số $y = f(x)$ trên $\\mathbb{R}$:${tag}Các khẳng định dưới đây đúng hay sai?`,
          [
            ['Hàm số $y = f(x)$ có $3$ điểm cực trị.', true],
            [`Hàm số $y = f(x)$ đồng biến trên $(${r1}; ${r2})$.`, a < 0],
            [`Tại $x = ${r2}$, $f(x)$ đạt ${a > 0 ? 'cực đại' : 'cực tiểu'}.`, true],
            [`$f(${r2}) > f(${r3})$.`, a > 0],
          ],
          `Dựa vào dấu $f'(x)$ trên các khoảng để xét cực trị và tính đơn điệu của $f(x)$.`,
          'THONG_HIEU'
        );
      } else {
        const [a, b, c] = g.quad!;
        const [r1, r2] = g.roots!;
        const tag = graphTag({
          kind: 'axes', xMin: -3, xMax: 5, yMin: -5, yMax: 5,
          curves: [{ kind: 'quadratic', a, b, c, color: '#059669', strokeWidth: 2.5 }],
          points: [r1, r2].map((rx) => ({ x: rx, y: 0, label: `${rx}`, dy: 14 })),
          caption: `Đồ thị đạo hàm y = f'(x) (Đ/S ${idx + 1})`,
        });
        bank.addP2(
          `Cho đồ thị đạo hàm $y = f'(x)$ như hình vẽ:${tag}Xét các mệnh đề:`,
          [
            ['Hàm số $y = f(x)$ có $2$ điểm cực trị.', true],
            [`Hàm số $y = f(x)$ đồng biến trên $(${r1}; ${r2})$.`, a < 0],
            [`$x = ${r1}$ là điểm cực đại của $y = f(x)$.`, a > 0],
            [`Với $x > ${r2}$ thì $f'(x) < 0$.`, a < 0],
          ],
          `Xét dấu $f'(x)$ từ vị trí đồ thị so với trục $Ox$.`,
          'THONG_HIEU'
        );
      }
    });

    // 8 câu thực tế TH
    const realTHP2: Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]> = [
      ['Quãng đường chuyển động $s(t) = -\\dfrac{1}{3}t^3 + 3t^2 + 7t$ (m, $t \\ge 0$). Xét tính đúng sai:', [['Vận tốc $v(t) = -t^2 + 6t + 7$.', true], ['Vận tốc tăng trên $(0; 3)$ giây.', true], ['Vận tốc cực đại bằng $16$ m/s.', true], ['Tại $t = 5$ giây, vận tốc đang tăng.', false]], 'Tại $t = 5 > 3$, $v\'(5) < 0$ nên vận tốc đang giảm.'],
      ['Nồng độ oxy $C(t) = 10 - \\dfrac{12t}{t^2 + 9}$ (mg/L, $t \\ge 0$). Xét các phát biểu:', [['Tại $t = 0$, $C(0) = 10$ mg/L.', true], ['$C\'(t) = \\dfrac{12(t^2 - 9)}{(t^2 + 9)^2}$.', true], ['Nồng độ giảm trên $(0; 3)$ giờ.', true], ['Mức oxy thấp nhất bằng $6$ mg/L.', false]], 'Tại $t = 3$, $C(3) = 8$ mg/L.'],
      ['Chi phí sản xuất $C(x) = x^3 - 6x^2 + 15x + 10$ ($x > 0$). Xét tính đúng sai:', [['$C\'(x) = 3x^2 - 12x + 15$.', true], ['$C(x)$ luôn tăng theo $x$.', true], ['Chi phí biên đạt cực tiểu tại $x = 2$.', true], ['Giá trị cực tiểu của chi phí biên là $6$.', false]], '$C\'(2) = 3$.'],
      ['Số ca nhiễm cúm $P(t) = 40t^2 e^{-0{,}2t}$ ($t \\ge 0$ ngày). Xét các mệnh đề:', [['$P\'(t) = 40t(2 - 0{,}2t)e^{-0{,}2t}$.', true], ['Số ca đạt đỉnh vào ngày $t = 10$.', true], ['Từ ngày $10$ trở đi số ca giảm.', true], ['Số ca tại đỉnh dịch là $4000e^{-2}$.', true]], '$P\'(t) = 0 \\Leftrightarrow t = 10$, $P(10) = 4000e^{-2}$.'],
      ['Doanh thu $R(x) = x(200 - 2x)$ ($0 \\le x \\le 100$). Xét các mệnh đề:', [['$R\'(x) = 200 - 4x$.', true], ['Doanh thu tăng trên $(0; 50)$.', true], ['Doanh thu cực đại tại $x = 50$.', true], ['Doanh thu cực đại bằng $10\\,000$.', false]], '$R(50) = 5000$.'],
      ['Nhiệt độ cơ thể $T(t) = 37 + 1{,}5t^2 - 0{,}25t^3$ ($0 \\le t \\le 8$ giờ). Xét tính đúng sai:', [['$T\'(t) = 3t - 0{,}75t^2$.', true], ['Nhiệt độ giảm trên $(0; 4)$ giờ.', false], ['Đạt cực đại tại $t = 4$ giờ.', true], ['Nhiệt độ cực đại là $45^\\circ\\text{C}$.', true]], 'Nhiệt độ tăng trên $(0; 4)$ và $T(4) = 45^\\circ\\text{C}$.'],
      ['Lưu lượng bơm $q(t) = -0{,}3t^2 + 3t + 2$ ($0 \\le t \\le 10$ giây). Xét tính đúng sai:', [['Tại $t = 0$, $q(0) = 2$ lít/s.', true], ['$q\'(t) = -0{,}6t + 3$.', true], ['Lưu lượng tăng trên $(0; 5)$ giây.', true], ['Lưu lượng lớn nhất bằng $10$ lít/s.', false]], '$q(5) = 9{,}5$ lít/s.'],
      ['Lợi nhuận $L(x) = -x^2 + 60x - 500$ ($x \\ge 0$ máy). Xét các nhận định:', [['$L\'(x) = -2x + 60$.', true], ['Xưởng có lãi khi $10 < x < 50$.', true], ['Lợi nhuận tăng khi $0 < x < 30$.', true], ['Lợi nhuận cực đại là $300$ triệu.', false]], '$L(30) = 400$ triệu đồng.'],
    ];
    realTHP2.forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'THONG_HIEU'));
  }

  // [P2-VD] 11 câu (6 tham số/hàm hợp + 5 thực tế)
  {
    const vdList: Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]> = [
      ['Cho $y = x^3 - 3mx^2 + 3(m^2 - 1)x - m^3$. Xét tính đúng sai:', [['$y\' = 3(x - m - 1)(x - m + 1)$.', true], ['Luôn có $2$ cực trị với mọi $m$.', true], ['Đạt cực đại tại $x = m + 1$.', false], ['Có duy nhất $m = 1$ để đạt cực tiểu tại $x = 2$.', true]], '$x_{\\text{CĐ}} = m - 1, x_{\\text{CT}} = m + 1$.'],
      ['Cho hàm số $y = \\dfrac{mx + 4}{x + m}$. Xét tính đúng sai:', [['$y\' = \\dfrac{m^2 - 4}{(x + m)^2}$.', true], ['Với $m = 3$, đồng biến trên từng khoảng xác định.', true], ['Nghịch biến trên $(0; +\\infty)$ khi $0 \\le m < 2$.', true], ['Có $5$ giá trị nguyên $m$ để nghịch biến trên $(0; +\\infty)$.', false]], 'Chỉ có $2$ số nguyên $m \\in \\{0; 1\\}$.'],
      ['Cho $f\'(x) = x(x - 2)^2(x + 1)$. Xét hàm $g(x) = f(2x - 1)$:', [['$f(x)$ có $2$ điểm cực trị.', true], ['$g\'(x) = 2f\'(2x - 1)$.', true], ['$g(x)$ đồng biến trên $(0; \\frac{1}{2})$.', false], ['$g(x)$ đạt cực tiểu tại $x = \\frac{1}{2}$.', true]], 'Nghịch biến trên $(0; \\frac{1}{2})$.'],
      ['Cho $y = x^3 - 3x^2 + mx + 4$. Các mệnh đề sau đúng hay sai?', [['$y\' = 3x^2 - 6x + m$.', true], ['Đồng biến trên $\\mathbb{R}$ khi và chỉ khi $m > 3$.', false], ['Có $2$ cực trị khi $m < 3$.', true], ['Với $m = 0$, có hai điểm cực trị $(0; 4)$ và $(2; 0)$.', true]], 'Đồng biến trên $\\mathbb{R}$ khi $m \\ge 3$.'],
      ['Cho $y = x^4 - 2mx^2 + m + 1$. Xét các khẳng định:', [['$y\' = 4x(x^2 - m)$.', true], ['Có $3$ cực trị khi và chỉ khi $m > 0$.', true], ['Với $m = -2$, đạt cực đại tại $x = 0$.', false], ['Với $m = 1$, hai điểm cực tiểu đều có tung độ $1$.', true]], 'Với $m = -2$, $x = 0$ là điểm cực tiểu.'],
      ['Cho $f\'(x) = x^2 - 1$. Xét hàm $g(x) = f(x^2 - 2)$:', [['$g\'(x) = 2x[(x^2 - 2)^2 - 1]$.', true], ['$g\'(x) = 0$ có $5$ nghiệm phân biệt.', true], ['$g(x)$ có $3$ điểm cực tiểu và $2$ cực đại.', true], ['$g(x)$ nghịch biến trên $(0; 1)$.', false]], '$g\'(x) > 0$ trên $(0; 1)$ nên đồng biến.'],
    ];
    vdList.forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG'));

    // 5 thực tế VD
    bank.addP2(
      'Cắt bốn góc tấm tôn vuông cạnh $12$ cm các hình vuông cạnh $x$ ($0 < x < 6$) để gập thành hộp không nắp:' +
        graphTag({
          kind: 'geometry', xMin: -1, xMax: 13, yMin: -1, yMax: 13,
          polygons: [{ pts: [[0, 0], [12, 0], [12, 12], [0, 12]], fill: 'rgba(37,99,235,0.08)', stroke: '#2563eb' }],
          segments: [{ from: [2, 2], to: [10, 2], dashed: true }, { from: [10, 2], to: [10, 10], dashed: true }, { from: [10, 10], to: [2, 10], dashed: true }, { from: [2, 10], to: [2, 2], dashed: true }],
          texts: [{ x: 1, y: 1, text: 'x', size: 12 }, { x: 6, y: 12.6, text: '12 cm', size: 12 }],
          caption: 'Gập hộp không nắp từ tấm tôn 12 cm',
        }) + 'Xét các khẳng định:',
      [['Cạnh đáy hộp là $12 - 2x$.', true], ['Thể tích hộp $V(x) = x(12 - 2x)^2$.', true], ['Thể tích tăng trên $(0; 2)$.', true], ['Thể tích cực đại bằng $144\\,\\text{cm}^3$.', false]],
      '$V(2) = 128\\,\\text{cm}^3$.',
      'VAN_DUNG'
    );
    const realVDP2: Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]> = [
      ['Giá nhập áo là $150$ nghìn; bán giá $x$ nghìn thì bán được $450 - x$ chiếc. Xét tính đúng sai:', [['Lợi nhuận $L(x) = (x - 150)(450 - x)$.', true], ['$L(x)$ đồng biến trên $(150; 300)$.', true], ['Lãi cực đại khi bán giá $300$ nghìn.', true], ['Khi lãi tối đa, bán được $200$ chiếc.', false]], 'Tại $x = 300$, số áo là $150$ chiếc.'],
      ['Đèn treo cao $h$ (m) trên tâm bàn tròn bán kính $3$ m, cường độ sáng mép bàn $I(h) = \\dfrac{kh}{(h^2+9)^{3/2}}$. Xét tính đúng sai:', [['$I\'(h) = \\dfrac{k(9 - 2h^2)}{(h^2 + 9)^{5/2}}$.', true], ['Tăng khi $0 < h < \\dfrac{3}{\\sqrt{2}}$.', true], ['Đạt cực đại tại $h = 3$ m.', false], ['Độ cao tối ưu là $\\dfrac{3\\sqrt{2}}{2}$ m.', true]], '$I\'(h) = 0 \\Leftrightarrow h = \\dfrac{3\\sqrt{2}}{2}$ m.'],
      ['Tốc độ bơm nước vào bể $v(t) = 6t - t^2$ (lít/phút, $0 \\le t \\le 6$). Xét tính đúng sai:', [['Sau $3$ phút tốc độ bơm đạt cực đại.', true], ['Tốc độ cực đại là $9$ lít/phút.', true], ['Từ phút $3$ đến phút $6$, nước trong bể giảm.', false], ['Tốc độ bơm giảm trên $(3; 6)$ phút.', true]], 'Trong $(3; 6)$, $v(t) > 0$ nên lượng nước vẫn tăng.'],
      ['Chi phí chạy tàu trên $100$ km là $F(v) = \\dfrac{1000}{v} + 0{,}4v$ (triệu đồng). Xét tính đúng sai:', [['$F\'(v) = -\\dfrac{1000}{v^2} + 0{,}4$.', true], ['Chi phí giảm khi $10 < v < 50$.', true], ['Đạt cực tiểu tại $v = 50$ km/h.', true], ['Chi phí cực tiểu là $35$ triệu.', false]], '$F(50) = 40$ triệu đồng.'],
    ];
    realVDP2.forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG'));
  }

  // [P2-VDC] 4 câu Vận dụng cao Đúng/Sai
  {
    const vdcP2: Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]> = [
      ['Cho $f(x) = x^3 - 3x^2 + m$ và $g(x) = |f(x)|$. Xét tính đúng sai:', [['$f(x)$ có hai cực trị tại $x=0$ và $x=2$.', true], ['Giá trị CĐ và CT lần lượt là $m$ và $m - 4$.', true], ['$g(x)$ có đúng $5$ cực trị khi $0 < m < 4$.', true], ['Có $5$ số nguyên $m$ để $g(x)$ có $5$ cực trị.', false]], 'Có $3$ số nguyên $m \\in \\{1; 2; 3\\}$.'],
      ['Cho $y = \\dfrac{x^2 + mx + 1}{x + m}$. Xét tính đúng sai:', [['Với $m = 0$, $y = x + \\dfrac{1}{x}$.', true], ['Với $m = 0$, hàm có $2$ cực trị $x = \\pm 1$.', true], ['Với mọi $m \\in \\mathbb{R}$, luôn có $2$ cực trị phân biệt.', true], ['Với $m = 2$, đạt cực đại tại $x = -1$.', false]], 'Với $m = 2$, $x_{\\text{CĐ}} = -3, x_{\\text{CT}} = -1$.'],
      ['Cho $f\'(x) = (x - 1)(x - 4)$ và $h(x) = f(x^2 - 2x + m)$. Xét tính đúng sai:', [['$h\'(x) = 2(x - 1)f\'(x^2 - 2x + m)$.', true], ['Với $m = 2$, $h\'(x) = 0$ có $3$ nghiệm phân biệt.', true], ['Với $m = 2$, $h(x)$ có $3$ điểm cực trị.', true], ['Với $m = 6$, $h(x)$ có $3$ điểm cực trị.', false]], 'Với $m = 6$, $x^2 - 2x + 6 \\ge 5 > 4$ nên $h(x)$ chỉ có $1$ cực trị.'],
      ['Cho $y = \\dfrac{x^3}{3} - (m + 1)x^2 + (m^2 + 2m)x - 3$. Xét các mệnh đề:', [['$y\' = (x - m)(x - m - 2)$.', true], ['Khoảng cách hai hoành độ cực trị luôn bằng $2$.', true], ['Nghịch biến trên $(m; m + 2)$ với mọi $m$.', true], ['Để nghịch biến trên $(1; 3)$, cần $m \\ge 2$.', false]], 'Cần $m \\le 1$ và $m + 2 \\ge 3 \\Leftrightarrow m = 1$.'],
    ];
    vdcP2.forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));
  }

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================

  // [P3-NB] 25 câu (10 BBT + 15 bậc 3)
  {
    for (let i = 0; i < 10; i++) {
      const x1 = -2 + (i % 3), x2 = x1 + 2 + (i % 2), y1 = 3 + i, y2 = -2 - (i % 4);
      const s0 = i % 2 === 0 ? '+' : '-';
      const tag = graphTag({
        kind: 'variation_table',
        variation: {
          xVals: ['$-\\infty$', `$${x1}$`, `$${x2}$`, '$+\\infty$'],
          signLabel: "$f'(x)$", signCells: s0 === '+' ? ['$+$', '$-$', '$+$'] : ['$-$', '$+$', '$-$'], signDividers: ['0', '0'],
          yLabel: '$f(x)$',
          yNodes: [
            { val: s0 === '+' ? '$-\\infty$' : '$+\\infty$', level: s0 === '+' ? 'low' : 'high' },
            { val: `$${y1}$`, level: s0 === '+' ? 'high' : 'low' },
            { val: `$${y2}$`, level: s0 === '+' ? 'low' : 'high' },
            { val: s0 === '+' ? '$+\\infty$' : '$-\\infty$', level: s0 === '+' ? 'high' : 'low' },
          ],
          arrows: s0 === '+' ? ['up', 'down', 'up'] : ['down', 'up', 'down'],
        },
        caption: `Bảng biến thiên câu trả lời ngắn ${i + 1}`,
      });
      const yCD = s0 === '+' ? y1 : y2, yCT = s0 === '+' ? y2 : y1;
      const ans = yCD - 2 * yCT;
      bank.addP3(
        `Cho hàm số $y = f(x)$ có bảng biến thiên:${tag}Tính giá trị biểu thức $T = y_{\\text{CĐ}} - 2y_{\\text{CT}}$.`,
        ans, `Từ BBT: $y_{\\text{CĐ}} = ${yCD}, y_{\\text{CT}} = ${yCT} \\Rightarrow T = ${ans}$.`, 'NHAN_BIET'
      );
    }
    const nbCubics = [
      [1, -1, 1, 2], [1, 0, 2, -3], [-1, 0, 2, 1], [1, -2, 0, 4], [-1, -1, 1, 5],
      [1, 1, 3, -1], [-1, 1, 3, 2], [1, -2, 2, 3], [1, -3, 1, -2], [-1, -2, 0, 6],
      [1, 0, 4, -5], [-1, -1, 3, 0], [1, -1, 3, 2], [1, -3, -1, 4], [-1, 0, 4, 1],
    ];
    nbCubics.forEach(([aSign, r1, r2, d], idx) => {
      const scale = (r1 + r2) % 2 !== 0 ? 2 : 1;
      const A = aSign * scale, B = (-3 * A * (r1 + r2)) / 2, C = 3 * A * r1 * r2;
      const fn = (x: number) => A * x ** 3 + B * x ** 2 + C * x + d;
      const xCD = A > 0 ? r1 : r2, xCT = A > 0 ? r2 : r1;
      const expr = fmtCubic(A, B, C, d);
      if (idx % 2 === 0) {
        const val = 2 * xCD + 3 * xCT;
        bank.addP3(`Cho $y = ${expr}$. Tính $P = 2x_{\\text{CĐ}} + 3x_{\\text{CT}}$.`, val, `$x_{\\text{CĐ}} = ${xCD}, x_{\\text{CT}} = ${xCT} \\Rightarrow P = ${val}$.`, 'NHAN_BIET');
      } else {
        const val = fn(xCD) + fn(xCT);
        bank.addP3(`Tính tổng giá trị cực đại và cực tiểu của hàm số $y = ${expr}$.`, val, `$y_{\\text{CĐ}} + y_{\\text{CT}} = ${fn(xCD)} + (${fn(xCT)}) = ${val}$.`, 'NHAN_BIET');
      }
    });
  }

  // [P3-TH] 40 câu (26 đại số + 14 thực tế)
  {
    const distCubics = [
      [1, 0, -3, 1], [1, -3, 0, 2], [-1, 0, 3, 4], [-1, 3, 0, -1], [1, 3, 0, 5],
      [1, -6, 9, 0], [-1, 6, -9, 3], [1, 0, -12, 2], [-1, 0, 12, -3], [1, 3, -9, 1],
    ];
    distCubics.forEach(([a, b, c, d], idx) => {
      const disc = (2 * b) ** 2 - 12 * a * c;
      const x1 = (-2 * b - Math.sqrt(disc)) / (6 * a);
      const x2 = (-2 * b + Math.sqrt(disc)) / (6 * a);
      const fn = (x: number) => a * x ** 3 + b * x ** 2 + c * x + d;
      const y1 = fn(x1), y2 = fn(x2);
      const expr = fmtCubic(a, b, c, d);
      if (idx < 6) {
        const ab2 = Math.round((x1 - x2) ** 2 + (y1 - y2) ** 2);
        bank.addP3(`Gọi $A, B$ là hai điểm cực trị của đồ thị $y = ${expr}$. Tính $AB^2$.`, ab2, `$A(${fmtNum(x1)};${fmtNum(y1)}), B(${fmtNum(x2)};${fmtNum(y2)}) \\Rightarrow AB^2 = ${ab2}$.`, 'THONG_HIEU');
      } else {
        const val = Math.round((x1 + x2) / 2 + 2 * ((y1 + y2) / 2));
        bank.addP3(`Hai điểm cực trị của đồ thị $y = ${expr}$ có trung điểm $I(x_I; y_I)$. Tính $x_I + 2y_I$.`, val, `$I(${fmtNum((x1 + x2) / 2)}; ${fmtNum((y1 + y2) / 2)}) \\Rightarrow x_I + 2y_I = ${val}$.`, 'THONG_HIEU');
      }
    });

    const r21 = [
      [-1, 2, 1], [1, 1, 2], [2, 3, 1], [-2, 0, 2], [0, 4, 3], [3, -1, 2], [-1, -3, 2], [1, 5, 3],
    ];
    r21.forEach(([p, m, r]) => {
      const b = m - 2 * p, c = p * p - m * p + r * r;
      const xCD = p - r, xCT = p + r, yCD = m - 2 * r, yCT = m + 2 * r;
      const val = xCT * yCT - xCD * yCD;
      bank.addP3(
        `Hàm số $y = \\dfrac{${fmtQuad(1, b, c)}}{${fmtPoly([[1, 'x'], [-p, '']])}}$ đạt cực đại tại $(x_1; y_1)$ và cực tiểu tại $(x_2; y_2)$. Tính $x_2 y_2 - x_1 y_1$.`,
        val, `$(x_1;y_1)=(${xCD};${yCD}), (x_2;y_2)=(${xCT};${yCT}) \\Rightarrow ${val}$.`, 'THONG_HIEU'
      );
    });

    const p3Alg: Array<[string, number, string]> = [
      ['Cho $f\'(x) = x(x - 1)^2(x + 3)^3(x - 4)^4$. Số điểm cực trị của $y = f(x)$ là bao nhiêu?', 2, 'Chỉ đổi dấu qua $x = 0$ và $x = -3$.'],
      ['Cho $f\'(x) = (x^2 - 1)(x^2 - 4)(x - 1)^2$. Có bao nhiêu điểm cực trị của $y = f(x)$?', 4, 'Bốn nghiệm bội lẻ $-2, -1, 1, 2$.'],
      ['Tính tích các hoành độ cực trị của hàm số $y = x^3 - 6x^2 + 3x - 5$.', 1, '$x_1 x_2 = \\dfrac{3}{3} = 1$.'],
      ['Hàm số $y = \\ln(x^2 - 6x + 13)$ đạt cực tiểu tại $x_0$ bằng bao nhiêu?', 3, '$2x - 6 = 0 \\Leftrightarrow x = 3$.'],
      ['Hàm số $y = x - 3\\ln x$ ($x > 0$) đạt cực tiểu tại $x = a$ với giá trị $b - 3\\ln c$ ($a,b,c \\in \\mathbb{Z}^+$). Tính $a + b + c$.', 9, '$a=3, b=3, c=3 \\Rightarrow 9$.'],
      ['Hàm số $y = (x^2 - 5x + 7)e^x$ có hai điểm cực trị $x_1, x_2$. Tính $x_1 + x_2$.', 3, '$y\' = (x^2 - 3x + 2)e^x = 0 \\Rightarrow x_1 + x_2 = 3$.'],
      ['Cho $y = \\sqrt{25 - x^2}$. Tổng $x_{\\text{CĐ}} + y_{\\text{CĐ}}$ bằng bao nhiêu?', 5, '$x_{\\text{CĐ}}=0, y_{\\text{CĐ}}=5 \\Rightarrow 5$.'],
      ['Hàm số $y = x^4 - 8x^2 + 10$ có giá trị cực tiểu bằng bao nhiêu?', -6, '$y(\\pm 2) = 16 - 32 + 10 = -6$.'],
    ];
    p3Alg.forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'THONG_HIEU'));

    const realP3TH: Array<[string, number, string]> = [
      ['Độ cao pháo hoa $h(t) = -5t^2 + 40t + 2$ ($t \\ge 0$). Pháo hoa đạt độ cao cực đại ở giây thứ mấy?', 4, '$h\'(t) = -10t + 40 = 0 \\Leftrightarrow t = 4$.'],
      ['Doanh thu $R(x) = -x^3 + 15x^2 + 72x$ ($x > 0$ tấn). Doanh thu cực đại tại $x$ bằng bao nhiêu tấn?', 12, '$R\'(x) = -3x^2 + 30x + 72 = 0 \\Leftrightarrow x = 12$.'],
      ['Nồng độ thuốc $C(t) = \\dfrac{16t}{t^2 + 9}$ ($t \\ge 0$ giờ). Nồng độ cực đại sau mấy giờ?', 3, '$C\'(t) = 0 \\Leftrightarrow t = 3$.'],
      ['Chi phí trung bình $\\bar{C}(x) = 2x + 30 + \\dfrac{200}{x}$ ($x > 0$). Tìm $x$ để $\\bar{C}(x)$ cực tiểu.', 10, '$2 - \\dfrac{200}{x^2} = 0 \\Leftrightarrow x = 10$.'],
      ['Ô tô đi quãng đường $s(t) = -\\dfrac{1}{3}t^3 + 4t^2 + 9t$. Vận tốc đạt cực đại ở giây thứ bao nhiêu?', 4, '$v\'(t) = -2t + 8 = 0 \\Leftrightarrow t = 4$.'],
      ['Lưu lượng khách siêu thị $K(t) = -t^2 + 30t - 100$ ($t \\in [8; 22]$). Giờ cao điểm là mấy giờ?', 15, '$-2t + 30 = 0 \\Leftrightarrow t = 15$.'],
      ['Công suất $P(R) = \\dfrac{144R}{(R + 6)^2}$ ($R > 0$). Công suất cực đại khi $R$ bằng bao nhiêu $\\Omega$?', 6, '$P\'(R) = 0 \\Leftrightarrow R = 6$.'],
      ['Lợi nhuận $L(x) = -2x^2 + 56x - 120$ (triệu đồng). Để lãi cực đại cần bán bao nhiêu tạ hàng?', 14, '$-4x + 56 = 0 \\Leftrightarrow x = 14$.'],
      ['Tốc độ gió $v(t) = 20 + 12t - 1{,}5t^2$ ($0 \\le t \\le 8$). Tốc độ gió cực đại bằng bao nhiêu km/h?', 44, 'Tại $t = 4$, $v(4) = 44$.'],
      ['Chất điểm chuyển động theo $x(t) = t^3 - 6t^2 + 9t + 1$ ($t \\ge 0$). Tổng hai thời điểm đổi chiều là:', 4, '$3t^2 - 12t + 9 = 0 \\Rightarrow t_1 + t_2 = 4$.'],
      ['Sản lượng xoài $Y(x) = -x^2 + 10x + 80$. Bón mấy tạ/ha phân để đạt sản lượng cực đại?', 5, '$-2x + 10 = 0 \\Leftrightarrow x = 5$.'],
      ['Doanh số $S(t) = 15t e^{-0{,}1t}$ ($t \\ge 0$). Doanh số đạt cực đại ở ngày thứ mấy?', 10, '$1 - 0{,}1t = 0 \\Leftrightarrow t = 10$.'],
      ['Độ cao sóng $h(x) = \\dfrac{20x}{x^2 + 16}$ ($x > 0$). Sóng cao nhất tại vị trí $x$ bằng bao nhiêu mét?', 4, '$16 - x^2 = 0 \\Leftrightarrow x = 4$.'],
      ['Nhiệt độ lò $T(t) = 200 + 60t - 3t^2$ ($0 \\le t \\le 20$ phút). Sau bao nhiêu phút nhiệt độ bắt đầu giảm?', 10, '$60 - 6t < 0 \\Leftrightarrow t > 10$.'],
    ];
    realP3TH.forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'THONG_HIEU'));
  }

  // [P3-VD] 12 câu (7 đại số + 5 thực tế)
  {
    const vdP3: Array<[string, number, string]> = [
      ['Có bao nhiêu số nguyên $m \\in [-5; 15]$ để $y = \\dfrac{1}{3}x^3 - 2x^2 + mx - 3$ đồng biến trên $\\mathbb{R}$?', 12, '$4 - m \\le 0 \\Leftrightarrow m \\ge 4$, từ $4$ đến $15$ có $12$ số.'],
      ['Có bao nhiêu số nguyên $m$ để $y = \\dfrac{mx - 16}{x - m}$ đồng biến trên từng khoảng xác định?', 7, '$16 - m^2 > 0 \\Leftrightarrow m \\in \\{-3;\\dots;3\\}$ ($7$ số).'],
      ['Tìm giá trị nguyên nhỏ nhất của $m$ để $y = x^3 + 3x^2 + (m - 2)x + 1$ không có cực trị.', 5, '$9 - 3(m - 2) \\le 0 \\Leftrightarrow m \\ge 5$.'],
      ['Cho $f\'(x) = (x - 2)(x + 1)(x - 4)^2$. Hàm số $g(x) = f(x^2 - 3)$ có bao nhiêu điểm cực trị?', 5, 'Năm nghiệm đơn $0, \\pm\\sqrt{2}, \\pm\\sqrt{5}$.'],
      ['Có bao nhiêu số nguyên dương $m$ để $y = -x^3 + 3mx^2 - 12x + 5$ nghịch biến trên $\\mathbb{R}$?', 2, '$9m^2 - 36 \\le 0 \\Leftrightarrow -2 \\le m \\le 2$, chọn $m \\in \\{1; 2\\}$.'],
      ['Tìm $m$ để $y = \\dfrac{1}{3}x^3 - mx^2 + (m^2 - 9)x + 4$ đạt cực đại tại $x = 2$.', 5, '$x_{\\text{CĐ}} = m - 3 = 2 \\Leftrightarrow m = 5$.'],
      ['Có bao nhiêu số nguyên $m \\in [-5; 5]$ để $y = (m + 1)x^4 - 2(m - 2)x^2 + 1$ có đúng $1$ cực trị?', 4, 'Gồm $m = -1$ và $-1 < m \\le 2 \\Rightarrow m \\in \\{-1; 0; 1; 2\\}$.'],
      ['Hộp không nắp đáy vuông cạnh $x$ (dm) có thể tích $108\\,\\text{dm}^3$. Tìm $x$ để diện tích vật liệu nhỏ nhất.', 6, '$S\'(x) = 2x - \\dfrac{432}{x^2} = 0 \\Leftrightarrow x = 6$.'],
      ['Cắt bốn góc tấm bìa $16\\text{ cm} \\times 10\\text{ cm}$ các hình vuông cạnh $x$ (cm) để gập hộp. Tìm $x$ để thể tích lớn nhất.', 2, '$V\'(x) = 12x^2 - 104x + 160 = 0 \\Leftrightarrow x = 2$.'],
      ['Khách sạn $60$ phòng, giá $400$ nghìn kín phòng; tăng $20$ nghìn thì trống $2$ phòng. Giá phòng tối ưu (nghìn đồng) là:', 500, '$R(k) = (400 + 20k)(60 - 2k)$ cực đại tại $k = 5 \\Rightarrow 500$ nghìn.'],
      ['Rào $3$ mặt mảnh vườn chữ nhật sát tường bằng $120$ m lưới. Diện tích vườn lớn nhất bằng bao nhiêu $\\text{m}^2$?', 1800, '$S(x) = x(120 - 2x)$ cực đại tại $x = 30 \\Rightarrow 1800$.'],
      ['Đường dây từ bờ $A$ qua điểm $M$ trên bờ $AB = 8$ km đến đảo $C$ ($BC = 6$ km, $BC \\perp AB$). Giá trên bờ $3$ tỷ/km, dưới biển $5$ tỷ/km. Tìm khoảng cách $BM$ (km) để chi phí nhỏ nhất.', 4.5, '$F(x) = 3(8 - x) + 5\\sqrt{x^2 + 36}$ cực tiểu tại $x = 4{,}5$.'],
    ];
    vdP3.forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG'));
  }

  // [P3-VDC] 3 câu
  {
    bank.addP3(
      'Có bao nhiêu giá trị nguyên của $m$ sao cho hàm số $g(x) = |x^3 - 6x^2 + 9x + m|$ có đúng $5$ điểm cực trị?',
      3, 'Hàm $f(x) = x^3 - 6x^2 + 9x + m$ có $f(1) = m + 4, f(3) = m$. Để $g(x)$ có $5$ cực trị cần $m < 0 < m + 4 \\Leftrightarrow -4 < m < 0$, có $3$ số nguyên.', 'VAN_DUNG_CAO'
    );
    bank.addP3(
      'Có bao nhiêu số nguyên $m \\in [-10; 10]$ để $y = \\dfrac{mx + 9}{x + m}$ nghịch biến trên $(1; +\\infty)$?',
      4, '$-3 < m < 3$ và $-m \\le 1 \\Rightarrow m \\in \\{-1; 0; 1; 2\\}$.', 'VAN_DUNG_CAO'
    );
    bank.addP3(
      'Cho $f\'(x) = x(x - 3)$. Có bao nhiêu số nguyên $m \\in [-5; 10]$ để $g(x) = f(x^2 - 2x + m)$ có đúng $5$ điểm cực trị?',
      6, 'Cần $m - 1 < 0 \\Leftrightarrow m < 1$, có $6$ số nguyên từ $-5$ đến $0$.', 'VAN_DUNG_CAO'
    );
  }

  return bank.build();
}
