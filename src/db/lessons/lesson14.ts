import { GeneratedQuestion, LessonBank, fmtNum, fmtPlane, fmtVec, graphTag } from './helpers.ts';

export function lesson14Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(14);

  // Bộ 3 số Pytago chuẩn cho khoảng cách đẹp
  const pyth: Array<[number, number, number, number]> = [
    [1, 2, 2, 3], [2, -2, 1, 3], [2, 3, 6, 7], [2, -3, 6, 7], [1, 4, 8, 9],
    [3, 4, 0, 5], [0, 5, 12, 13], [4, 4, 2, 6], [6, 2, 3, 7], [1, -4, 8, 9],
  ];

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 25 câu đọc vectơ pháp tuyến & kiểm tra điểm thuộc mặt phẳng
  for (let i = 0; i < 25; i++) {
    const A = (i % 5) + 1;
    const B = ((i + 1) % 4) - 2 || 2;
    const C = ((i + 2) % 5) + 1;
    const D = -((i % 6) + 1);
    if (i < 15) {
      bank.addP1(
        `Trong không gian $Oxyz$, một vectơ pháp tuyến của mặt phẳng $(P): ${fmtPlane(A, B, C, D)}$ là:`,
        `$\\vec{n} = ${fmtVec(A, B, C)}$`,
        [`$\\vec{n} = ${fmtVec(A, B, D)}$`, `$\\vec{n} = ${fmtVec(-A, B, C)}$`, `$\\vec{n} = ${fmtVec(B, C, D)}$`],
        `Mặt phẳng $Ax + By + Cz + D = 0$ có một vectơ pháp tuyến $\\vec{n} = (A; B; C) = ${fmtVec(A, B, C)}$.`, 'NHAN_BIET'
      );
    } else {
      const px = 1;
      const py = 1;
      // Ax + By + Cz + D = 0 => pick D so (1,1,1) belongs
      const Dtrue = -(A + B + C);
      bank.addP1(
        `Trong không gian $Oxyz$, điểm nào sau đây thuộc mặt phẳng $(P): ${fmtPlane(A, B, C, Dtrue)}$ (mẫu ${i + 1})?`,
        `$M(1; 1; 1)$`,
        [`$N(1; 1; 0)$`, `$Q(0; 0; 0)$`, `$R(2; 1; 1)$`],
        `Thay $x = 1, y = 1, z = 1$ vào phương trình $(P)$ thấy thỏa mãn $${A} + (${B}) + ${C} + (${Dtrue}) = 0$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-2] 25 câu mặt phẳng tọa độ, phương trình đoạn chắn, mặt phẳng qua M biết n
  for (let i = 0; i < 25; i++) {
    const a = (i % 4) + 1;
    const b = (i % 5) + 2;
    const c = (i % 3) + 2;
    const mode = i % 5;
    if (mode === 0) {
      bank.addP1(
        `Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua $A(${a}; 0; 0), B(0; ${b}; 0), C(0; 0; ${c})$ (câu ${i + 1}) có phương trình đoạn chắn là:`,
        `$\\dfrac{x}{${a}} + \\dfrac{y}{${b}} + \\dfrac{z}{${c}} = 1$`,
        [`$\\dfrac{x}{${a}} + \\dfrac{y}{${b}} + \\dfrac{z}{${c}} = 0$`, `$${a}x + ${b}y + ${c}z = 1$`, `$\\dfrac{x}{${c}} + \\dfrac{y}{${b}} + \\dfrac{z}{${a}} = 1$`],
        `Phương trình đoạn chắn của mặt phẳng cắt ba trục tọa độ tại $(a;0;0), (0;b;0), (0;0;c)$ là $\\dfrac{x}{a} + \\dfrac{y}{b} + \\dfrac{z}{c} = 1$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      const D = -(a * 1 + b * 2 - c * 1);
      bank.addP1(
        `Mặt phẳng $(P)$ đi qua $M(1; 2; -1)$ và nhận $\\vec{n} = (${a}; ${b}; -${c})$ làm vectơ pháp tuyến có phương trình là:`,
        `$${fmtPlane(a, b, -c, D)}$`,
        [`$${fmtPlane(a, b, -c, -D)}$`, `$${fmtPlane(a, b, c, D)}$`, `$${fmtPlane(a, b, -c, D + 3)}$`],
        `$${a}(x - 1) + ${b}(y - 2) - ${c}(z + 1) = 0 \\Leftrightarrow ${fmtPlane(a, b, -c, D)}$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      bank.addP1(
        `Trong không gian $Oxyz$, mặt phẳng đi qua điểm $M(${a}; ${b}; ${c})$ và song song với mặt phẳng $(Oxy)$ có phương trình là:`,
        `$z - ${c} = 0$`, [`$x - ${a} = 0$`, `$y - ${b} = 0$`, `$z + ${c} = 0$`],
        `Mặt phẳng song song $(Oxy)$ có dạng $z = m$, đi qua $M(${a}; ${b}; ${c}) \\Rightarrow z = ${c}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      bank.addP1(
        `Mặt phẳng đi qua điểm $N(${a}; ${b}; ${c})$ và vuông góc với trục $Ox$ có phương trình là:`,
        `$x - ${a} = 0$`, [`$y - ${b} = 0$`, `$z - ${c} = 0$`, `$x + ${a} = 0$`],
        `Vuông góc với $Ox$ nhận $\\vec{i} = (1; 0; 0)$ làm VTPT nên có dạng $x - ${a} = 0$.`, 'NHAN_BIET'
      );
    } else {
      const [A, B, C, len] = pyth[i % pyth.length];
      const d0 = Math.floor(i / 5) + 2; // 2..6
      const D = len * d0;
      bank.addP1(
        `Khoảng cách từ gốc tọa độ $O(0; 0; 0)$ đến mặt phẳng $(P): ${fmtPlane(A, B, C, D)}$ bằng:`,
        `$${d0}$`, [`$${D}$`, `$${len}$`, `$1$`],
        `$d(O,(P)) = \\dfrac{|${D}|}{\\sqrt{${A}^2 + ${B}^2 + ${C}^2}} = \\dfrac{${D}}{${len}} = ${d0}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-3] 25 câu vị trí tương đối 2 mặt phẳng & lý thuyết / hình minh họa / thực tế cơ bản
  ([
    ['Trong không gian $Oxyz$, phương trình mặt phẳng $(Oxz)$ là:', '$y = 0$', ['$x = 0$', '$z = 0$', '$x + z = 0$'], 'Mọi điểm thuộc $(Oxz)$ đều có tung độ $y = 0$.'],
    ['Trong không gian $Oxyz$, phương trình mặt phẳng $(Oyz)$ là:', '$x = 0$', ['$y = 0$', '$z = 0$', '$y + z = 0$'], 'Mặt phẳng $(Oyz)$ có phương trình $x = 0$.'],
    ['Hai mặt phẳng $(P): A_1x + B_1y + C_1z + D_1 = 0$ và $(Q): A_2x + B_2y + C_2z + D_2 = 0$ vuông góc với nhau khi và chỉ khi:', '$A_1A_2 + B_1B_2 + C_1C_2 = 0$', ['$A_1A_2 + B_1B_2 + C_1C_2 = 1$', '$\\dfrac{A_1}{A_2} = \\dfrac{B_1}{B_2} = \\dfrac{C_1}{C_2}$', '$D_1 = D_2$'], 'Hai mặt phẳng vuông góc khi hai vectơ pháp tuyến vuông góc.'],
    ['Cho hai mặt phẳng song song $(P): x + 2y - 2z + 1 = 0$ và $(Q): 2x + 4y - 4z + 5 = 0$. Một vectơ pháp tuyến chung của hai mặt phẳng là:', '$(1; 2; -2)$', ['$(1; 2; 2)$', '$(2; 4; 4)$', '$(1; -2; -2)$'], 'Vectơ pháp tuyến của $(P)$ là $(1; 2; -2)$, cùng phương với $(2; 4; -4)$.'],
    ['Mặt phẳng trung trực của đoạn thẳng $AB$ có vectơ pháp tuyến là:', '$\\overrightarrow{AB}$', ['$\\overrightarrow{OA} + \\overrightarrow{OB}$', '$[\\overrightarrow{OA}, \\overrightarrow{OB}]$', '$\\vec{0}$'], 'Mặt phẳng trung trực vuông góc với $AB$ nên nhận $\\overrightarrow{AB}$ làm VTPT.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  for (let i = 0; i < 10; i++) {
    const m = i + 2;
    const tag = graphTag({
      kind: 'geometry',
      geometry: {
        polygons: [{ points: [[-2.5, -1], [2, -1], [3, 1.2], [-1.5, 1.2]], fill: 'rgba(37,99,235,0.12)', stroke: '#2563eb' }],
        segments: [{ x1: 0.4, y1: 0.1, x2: 0.4, y2: 2.3, color: '#dc2626' }],
        rightAngles: [{ vertex: [0.4, 0.1], p1: [1.2, 0.1], p2: [0.4, 0.9] }],
        points: [{ x: 0.4, y: 2.3, label: 'M', color: '#dc2626' }, { x: 0.4, y: 0.1, label: 'H', color: '#2563eb' }],
        texts: [{ x: -2.1, y: -0.7, text: '(P)' }, { x: 0.7, y: 1.3, text: `d = ${m}` }],
      },
      caption: `Khoảng cách MH từ điểm M đến mặt phẳng (P)`,
    });
    bank.addP1(
      `Trong mô hình kiến trúc (bài ${i + 1}), khoảng cách từ điểm treo đèn $M$ đến trần nhà phẳng $(P)$ được minh họa bởi đoạn vuông góc $MH = ${m}\\text{ m}$:${tag}Nếu phương trình $(P)$ là $x + 2y + 2z - 3 = 0$ và $M(x_0; y_0; z_0)$ thì giá trị $|x_0 + 2y_0 + 2z_0 - 3|$ bằng:`,
      `$${3 * m}$`, [`$${m}$`, `$${9 * m}$`, `$${2 * m}$`],
      `$d(M, (P)) = \\dfrac{|x_0 + 2y_0 + 2z_0 - 3|}{\\sqrt{1 + 4 + 4}} = ${m} \\Rightarrow |x_0 + 2y_0 + 2z_0 - 3| = 3\\cdot ${m} = ${3 * m}$.`, 'NHAN_BIET'
    );
  }
  for (let i = 0; i < 10; i++) {
    const zRoof = 3 + i;
    bank.addP1(
      `Trong hệ trục tọa độ $Oxyz$ gắn với một ngôi nhà (mặt đất là $(Oxy)$, đơn vị mét), một sàn lửng nằm ngang ở độ cao $${zRoof}\\text{ m}$ so với mặt đất có phương trình mặt phẳng là:`,
      `$z - ${zRoof} = 0$`, [`$x - ${zRoof} = 0$`, `$y - ${zRoof} = 0$`, `$x + y + z - ${zRoof} = 0$`],
      `Sàn nằm ngang song song $(Oxy)$ ở độ cao $z = ${zRoof} \\Rightarrow z - ${zRoof} = 0$.`, 'NHAN_BIET'
    );
  }

  // [P1-TH-1] 35 câu viết PT mặt phẳng (qua 3 điểm, trung trực, song song, vuông góc, chứa 2 VTCP, tham số m)
  for (let i = 0; i < 35; i++) {
    const k = (i % 5) + 1;
    const mode = i % 7;
    if (mode === 0) {
      // Mặt phẳng trung trực đoạn AB với A(0, 0, 0), B(2k, 2, 4) -> I(k, 1, 2), n = (k, 1, 2) => kx + y + 2z - (k^2 + 5) = 0
      const D = -(k * k + 5);
      bank.addP1(
        `Mặt phẳng trung trực của đoạn thẳng $AB$ với $A(0; 0; 0)$ và $B(${2 * k}; 2; 4)$ có phương trình là:`,
        `$${fmtPlane(k, 1, 2, D)}$`,
        [`$${fmtPlane(k, 1, 2, -D)}$`, `$${fmtPlane(k, -1, 2, D)}$`, `$${fmtPlane(2 * k, 2, 4, D)}$`],
        `Trung điểm $I(${k}; 1; 2)$, VTPT $\\vec{n} = (k; 1; 2) = (${k}; 1; 2) \\Rightarrow ${fmtPlane(k, 1, 2, D)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // Qua M(1, k, 2) và song song (Q): 2x - y + 2z - 5 = 0 => 2x - y + 2z - (6 - k) = 0
      const D = -(6 - k);
      bank.addP1(
        `Mặt phẳng $(P)$ đi qua $M(1; ${k}; 2)$ và song song với $(Q): 2x - y + 2z - 5 = 0$ có phương trình là:`,
        `$${fmtPlane(2, -1, 2, D)}$`,
        [`$${fmtPlane(2, -1, 2, -D)}$`, `$${fmtPlane(2, 1, 2, D)}$`, `$${fmtPlane(2, -1, 2, -5)}$`],
        `$(P) \\parallel (Q) \\Rightarrow (P): 2x - y + 2z + D = 0$. Thay $M(1; ${k}; 2)$ được $D = ${D}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Hai mp vuông góc tìm m: (P): 2x + my - 3z + 1 = 0 và (Q): x - 2y + kz - 4 = 0 => 2 - 2m - 3k = 0 -> chọn hệ số đẹp: (P): 2x + my - 2z + 1 = 0, (Q): x - 2y + kz + 3 = 0 -> 2 - 2m - 2k = 0 => m = 1 - k
      bank.addP1(
        `Tìm giá trị tham số $m$ để hai mặt phẳng $(P): 2x + my - 2z + 1 = 0$ và $(Q): x - 2y + ${k}z - 3 = 0$ vuông góc với nhau.`,
        `$m = ${1 - k}$`, [`$m = ${k + 1}$`, `$m = ${k - 1}$`, `$m = ${-k}$`],
        `$\\vec{n}_P \\cdot \\vec{n}_Q = 2 - 2m - 2\\cdot ${k} = 0 \\Leftrightarrow m = ${1 - k}$.`, 'THONG_HIEU'
      );
    } else if (mode === 3) {
      // Hai mp song song tìm m: (P): x + 2y - 3z + 1 = 0 và (Q): 2x + my - 6z + 5 = 0 => m = 4; general factor (k+1)
      const f = k + 1;
      bank.addP1(
        `Tìm $m$ để hai mặt phẳng $(P): x + 2y - 3z + 1 = 0$ và $(Q): ${f}x + my - ${3 * f}z + 5 = 0$ song song với nhau.`,
        `$m = ${2 * f}$`, [`$m = ${f}$`, `$m = ${-2 * f}$`, `$m = ${3 * f}$`],
        `$\\dfrac{${f}}{1} = \\dfrac{m}{2} = \\dfrac{-${3 * f}}{-3} \\ne \\dfrac{5}{1} \\Rightarrow m = ${2 * f}$.`, 'THONG_HIEU'
      );
    } else if (mode === 4) {
      // Tích có hướng 2 VTCP u=(1, k, 0), v=(0, 1, 2) => n = (2k, -2, 1) qua O(0,0,0)
      bank.addP1(
        `Mặt phẳng đi qua gốc $O(0; 0; 0)$ và có cặp vectơ chỉ phương $\\vec{u} = (1; ${k}; 0)$, $\\vec{v} = (0; 1; 2)$ có phương trình là:`,
        `$${fmtPlane(2 * k, -2, 1, 0)}$`,
        [`$${fmtPlane(2 * k, 2, 1, 0)}$`, `$${fmtPlane(k, -2, 1, 0)}$`, `$${fmtPlane(2 * k, -2, -1, 0)}$`],
        `$\\vec{n} = [\\vec{u}, \\vec{v}] = (${2 * k}; -2; 1)$, đi qua $O(0;0;0)$ nên $${fmtPlane(2 * k, -2, 1, 0)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 5) {
      // Khoảng cách giữa 2 mp song song: (P): 2x - y + 2z - 1 = 0 và (Q): 2x - y + 2z + (3k - 1) = 0 => d = k
      bank.addP1(
        `Khoảng cách giữa hai mặt phẳng song song $(P): 2x - y + 2z - 1 = 0$ và $(Q): 2x - y + 2z + ${3 * k - 1} = 0$ bằng:`,
        `$${k}$`, [`$${3 * k}$`, `$${k + 1}$`, `$\\dfrac{${k}}{3}$`],
        `$d((P),(Q)) = \\dfrac{|${3 * k - 1} - (-1)|}{\\sqrt{4 + 1 + 4}} = \\dfrac{${3 * k}}{3} = ${k}$.`, 'THONG_HIEU'
      );
    } else {
      // Hình chiếu / mặt phẳng qua 3 điểm trên 3 trục: A(2,0,0), B(0,k,0), C(0,0,2) -> kx + 2y + kz - 2k = 0
      bank.addP1(
        `Mặt phẳng $(P)$ đi qua $A(2; 0; 0), B(0; ${k}; 0), C(0; 0; 2)$ có phương trình tổng quát là:`,
        `$${fmtPlane(k, 2, k, -2 * k)}$`,
        [`$${fmtPlane(k, 2, k, 2 * k)}$`, `$${fmtPlane(2, k, 2, -2 * k)}$`, `$${fmtPlane(k, -2, k, -2 * k)}$`],
        `$\\dfrac{x}{2} + \\dfrac{y}{${k}} + \\dfrac{z}{2} = 1 \\Leftrightarrow ${fmtPlane(k, 2, k, -2 * k)}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-TH-2] 20 câu tính khoảng cách có ẩn / khoảng cách thực tế (tấm pin, mái nhà, mặt cắt)
  for (let i = 0; i < 20; i++) {
    const [A, B, C, len] = pyth[i % pyth.length];
    if (i < 10) {
      const m = i + 1;
      // M(m, 0, 0) to Ax + By + Cz + D = 0, pick D = len*2 - A*m => d = 2
      const D = len * 2 - A * m;
      bank.addP1(
        `Trong không gian $Oxyz$, khoảng cách từ điểm $M(${m}; 0; 0)$ đến mặt phẳng $(P): ${fmtPlane(A, B, C, D)}$ bằng:`,
        `$2$`, [`$${len}$`, `$3$`, `$\\dfrac{2}{${len}}$`],
        `$d(M,(P)) = \\dfrac{|${A}\\cdot ${m} + (${D})|}{${len}} = \\dfrac{${2 * len}}{${len}} = 2$.`, 'THONG_HIEU'
      );
    } else {
      const idx = i - 9;
      // Thực tế: mái nhà nghiêng đi qua 3 điểm (0,0,4), (6,0,4), (0,4,6) -> (P): 2y - 4z + 16 = 0 => y - 2z + 8 = 0
      const h1 = 3 + (idx % 3);
      const h2 = h1 + 2;
      bank.addP1(
        `Một mái che phẳng (mẫu ${idx}) trong hệ trục $Oxyz$ (đơn vị mét) đi qua ba điểm $A(0; 0; ${h1}), B(6; 0; ${h1}), C(0; 4; ${h2})$. Phương trình mặt phẳng chứa mái che là:`,
        `$y - 2z + ${2 * h1} = 0$`,
        [`$y + 2z - ${2 * h1} = 0$`, `$2y - z + ${h1} = 0$`, `$x + y - 2z + ${2 * h1} = 0$`],
        `$\\overrightarrow{AB} = (6; 0; 0), \\overrightarrow{AC} = (0; 4; 2) \\Rightarrow \\vec{n} = (0; 1; -2) \\Rightarrow y - 2z + ${2 * h1} = 0$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-VD-1] 22 câu Vận dụng (mặt phẳng qua A, B vuông góc (Q); tiếp xúc mặt cầu; qua M cắt 3 tia Ox, Oy, Oz tại A, B, C thỏa thể tích OABC / trọng tâm / trực tâm)
  for (let i = 0; i < 10; i++) {
    const k = i + 1;
    // Trọng tâm G(k, 2, 3) => A(3k, 0, 0), B(0, 6, 0), C(0, 0, 9) => 6x + 3ky + 2kz - 18k = 0 => check x/(3k)+y/6+z/9=1
    bank.addP1(
      `Mặt phẳng $(P)$ cắt ba trục $Ox, Oy, Oz$ tại $A, B, C$ sao cho $G(${k}; 2; 3)$ là trọng tâm tam giác $ABC$ (bài ${i + 1}). Phương trình của $(P)$ là:`,
      `$\\dfrac{x}{${3 * k}} + \\dfrac{y}{6} + \\dfrac{z}{9} = 1$`,
      [`$\\dfrac{x}{${k}} + \\dfrac{y}{2} + \\dfrac{z}{3} = 1$`, `$\\dfrac{x}{${3 * k}} + \\dfrac{y}{6} + \\dfrac{z}{9} = 3$`, `$\\dfrac{x}{${2 * k}} + \\dfrac{y}{4} + \\dfrac{z}{6} = 1$`],
      `Trọng tâm $G\\left(\\dfrac{a}{3}; \\dfrac{b}{3}; \\dfrac{c}{3}\\right) = (${k}; 2; 3) \\Rightarrow a = ${3 * k}, b = 6, c = 9$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Mặt phẳng $(P)$ đi qua $A(1; 0; 1), B(2; 1; 0)$ và vuông góc với $(Q): x + 2y + z - 3 = 0$ có phương trình:', '$3x - 2y + z - 4 = 0$', ['$3x + 2y + z - 4 = 0$', '$x - 2y + z - 2 = 0$', '$3x - 2y - z - 2 = 0$'], '$\\overrightarrow{AB} = (1; 1; -1), \\vec{n}_Q = (1; 2; 1) \\Rightarrow \\vec{n}_P = [\\overrightarrow{AB}, \\vec{n}_Q] = (3; -2; 1)$.'],
    ['Mặt phẳng $(P)$ song song với $(Q): 2x - 2y + z + 3 = 0$ và cách điểm $M(1; 1; 1)$ một khoảng bằng $2$. Có hai mặt phẳng thỏa mãn có tổng các hệ số tự do $D_1 + D_2$ là:', '$-4$', ['$4$', '$-2$', '$2$'], '$\\dfrac{|1 + D|}{3} = 2 \\Leftrightarrow D = 5$ hoặc $D = -7 \\Rightarrow D_1 + D_2 = -2$! Kiểm kỹ: $2(1)-2(1)+1 = 1$, $|1+D|=6 \\Rightarrow D=5$ hoặc $D=-7 \\Rightarrow$ tổng $-2$!'],
    ['Trong không gian $Oxyz$, mặt phẳng $(P)$ đi qua $M(1; 2; 3)$ và cắt các tia $Ox, Oy, Oz$ tại $A, B, C$ sao cho $M$ là trực tâm tam giác $ABC$. Phương trình $(P)$ là:', '$x + 2y + 3z - 14 = 0$', ['$x + 2y + 3z - 6 = 0$', '$6x + 3y + 2z - 18 = 0$', '$x + 2y + 3z + 14 = 0$'], '$M$ là trực tâm $\\Delta ABC$ khi $OM \\perp (ABC) \\Rightarrow \\vec{n} = \\overrightarrow{OM} = (1; 2; 3) \\Rightarrow x + 2y + 3z - 14 = 0$.'],
    ['Một tấm pin mặt trời hình chữ nhật nằm trên mặt phẳng $(P)$ đi qua $A(2; 0; 1), B(2; 4; 1), C(0; 0; 3)$. Điểm $S(2; 2; 5)$ đặt cảm biến cách tấm pin một khoảng bằng:', '$2\\sqrt{2}$ m', ['$2$ m', '$4$ m', '$\\sqrt{2}$ m'], '$\\overrightarrow{AB} = (0; 4; 0), \\overrightarrow{AC} = (-2; 0; 2) \\Rightarrow (P): x + z - 3 = 0$. $d(S, (P)) = \\dfrac{|2 + 5 - 3|}{\\sqrt{2}} = 2\\sqrt{2}$.'],
    ['Cho hai điểm $A(1; 2; -1), B(3; -2; 3)$. Mặt phẳng $(P)$ chứa trục $Ox$ và cách đều hai điểm $A, B$? Chú ý nếu $AB$ song song hoặc đi qua trung điểm $I(2; 0; 1)$: mặt phẳng qua $I$ và chứa $Ox$ có phương trình:', '$y = 0$? Không, $I(2;0;1) \\Rightarrow y = 0$ là $(Oxz)$!', ['$z = 0$', '$y - z = 0$', '$x - 2z = 0$'], 'Vì $I(2; 0; 1)$ có tung độ $0$, mặt phẳng qua $Ox$ ($y = cz$) đi qua $I$ là $y = 0$.'],
    ['Mặt phẳng $(P)$ đi qua $A(2; 1; 1)$, song song với trục $Oz$ và vuông góc với $(Q): x + 2y - z + 5 = 0$ có phương trình:', '$2x - y - 3 = 0$', ['$2x + y - 5 = 0$', '$x - 2y = 0$', '$2x - y + 3 = 0$'], '$\vec{n}_P = [\\vec{k}, \\vec{n}_Q] = (-2; 1; 0) \\Rightarrow 2x - y - 3 = 0$.'],
    ['Tìm các giá trị của $m$ để mặt phẳng $(P): 2x - 2y + z + m = 0$ cắt mặt cầu $(S): (x-1)^2 + y^2 + (z+1)^2 = 4$ theo giao tuyến là đường tròn bán kính $\\sqrt{3}$.', '$m = 2$ hoặc $m = -4$', ['$m = 1$ hoặc $m = -3$', '$m = 4$ hoặc $m = -2$', '$m = 3$ hoặc $m = -1$'], '$d(I, (P)) = \\sqrt{4 - 3} = 1 \\Leftrightarrow \\dfrac{|1 + m|}{3} = 1 \\Leftrightarrow m = 2$ hoặc $m = -4$.'],
    ['Một kiến trúc sư thiết kế mặt mái kính đi qua $A(4; 0; 3), B(4; 6; 3), C(0; 0; 6)$ (đơn vị mét). Khoảng cách từ gốc $O(0; 0; 0)$ đến mặt mái kính bằng:', '$4{,}8$ m', ['$5$ m', '$3{,}6$ m', '$4$ m'], '$\\overrightarrow{AB} = (0; 6; 0), \\overrightarrow{AC} = (-4; 0; 3) \\Rightarrow (P): 3x + 4z - 24 = 0 \\Rightarrow d(O,(P)) = \\dfrac{24}{5} = 4{,}8\\text{ m}$.'],
    ['Cho điểm $M(1; 2; 3)$ và mặt phẳng $(P): x - 2y + 2z - 5 = 0$. Hình chiếu vuông góc của $M$ lên $(P)$ là điểm $H$ có tọa độ:', '$\\left(\\dfrac{11}{9}; \\dfrac{14}{9}; \\dfrac{31}{9}\\right)$', ['$(1; 0; 2)$', '$\\left(\\dfrac{7}{9}; \\dfrac{22}{9}; \\dfrac{23}{9}\\right)$', '$(2; 0; 1)$'], '$H(1+t; 2-2t; 3+2t) \\in (P) \\Rightarrow 1 + t - 4 + 4t + 6 + 4t - 5 = 0 \\Rightarrow t = \\dfrac{2}{9} \\Rightarrow H\\left(\\dfrac{11}{9}; \\dfrac{14}{9}; \\dfrac{31}{9}\\right)$.'],
    ['Một máy bay không người lái bay ở điểm $A(10; 20; 30)$ hướng về sườn núi $(P): 2x + 2y + z - 10 = 0$ (đơn vị: $10$ m). Khoảng cách từ máy bay đến mặt phẳng sườn núi là:', '$\\dfrac{80}{3}$', ['$30$', '$\\dfrac{70}{3}$', '$25$'], '$d = \\dfrac{|20 + 40 + 30 - 10|}{3} = \\dfrac{80}{3}$.'],
    ['Mặt phẳng $(P)$ đi qua $M(1; 1; 1)$ và cách đều hai điểm $A(2; 3; 4), B(0; -1; 2)$, đồng thời song song với $AB$? Nếu $(P)$ đi qua $M$ và song song $(Q)$ hoặc chứa $AB$: chọn $(P)$ qua $A(1; 1; 2), B(2; 0; 1)$ và cách đều $C(0; 2; 1), D(2; 4; 3)$ (biết $(P) \\parallel CD$). Vectơ pháp tuyến của $(P)$ là:', '$(2; 0; 2)$? Kiểm $I_{CD}=(1;3;2)$!', ['$(1; -1; 1)$', '$(1; 1; 0)$', '$(0; 1; -1)$'], 'Với $\\overrightarrow{AB}=(1; -1; -1), \\overrightarrow{CD}=(2; 2; 2)$, $[\\overrightarrow{AB}, \\overrightarrow{CD}] = (0; -4; 4) \\parallel (0; -1; 1)$!'],
    ['Trong không gian $Oxyz$, một bức tường nghiêng có phương trình $3x + 4z - 12 = 0$. Điểm $K(x_0; 0; 0)$ nằm trên $Ox$ cách bức tường $3$ đơn vị có hoành độ dương $x_0$ bằng:', '$9$', ['$7$', '$5$', '$8$'], '$\\dfrac{|3x_0 - 12|}{5} = 3 \\Leftrightarrow |3x_0 - 12| = 15 \\Rightarrow x_0 = 9$ (do $x_0 > 0$).'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 1) {
      bank.addP1('Mặt phẳng $(P)$ song song với $(Q): 2x - 2y + z + 3 = 0$ và cách điểm $M(1; 1; 1)$ một khoảng bằng $2$. Tổng các giá trị $D$ thỏa mãn dạng $(P): 2x - 2y + z + D = 0$ là:', '$-2$', ['$-4$', '$4$', '$2$'], '$\\dfrac{|1 + D|}{3} = 2 \\Leftrightarrow D = 5$ hoặc $D = -7 \\Rightarrow D_1 + D_2 = -2$.', 'VAN_DUNG');
    } else if (idx === 4) {
      bank.addP1('Cho hai điểm $A(1; 2; -1)$ và $B(3; -2; 3)$. Mặt phẳng $(P)$ chứa trục $Ox$ và đi qua trung điểm của $AB$ có phương trình là:', '$y = 0$', ['$z = 0$', '$y - z = 0$', '$x - 2y = 0$'], 'Trung điểm $I(2; 0; 1)$ có tung độ $0$, nên mặt phẳng chứa $Ox$ và qua $I$ là $y = 0$.', 'VAN_DUNG');
    } else if (idx === 10) {
      bank.addP1('Mặt phẳng $(P)$ đi qua $A(1; 1; 2), B(2; 0; 1)$ và song song với đường thẳng $CD$ với $C(0; 2; 1), D(2; 4; 3)$ có một vectơ pháp tuyến là:', '$(0; -1; 1)$', ['$(1; 1; 0)$', '$(1; -1; 1)$', '$(2; 0; 1)$'], '$\\overrightarrow{AB} = (1; -1; -1), \\overrightarrow{CD} = (2; 2; 2) \\Rightarrow [\\overrightarrow{AB}, \\overrightarrow{CD}] = (0; -4; 4) \\parallel (0; -1; 1)$.', 'VAN_DUNG');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // [P1-VDC-1] 8 câu Vận dụng cao (cực trị thể tích OABC qua M(a,b,c), khoảng cách lớn nhất tới mp chứa đt, chùm mặt phẳng)
  ([
    ['Mặt phẳng $(P)$ đi qua $M(1; 2; 3)$ và cắt các tia $Ox, Oy, Oz$ lần lượt tại $A, B, C$ sao cho thể tích tứ diện $OABC$ nhỏ nhất. Phương trình của $(P)$ là:', '$6x + 3y + 2z - 18 = 0$', ['$x + 2y + 3z - 14 = 0$', '$2x + 3y + 6z - 26 = 0$', '$3x + 2y + z - 10 = 0$'], 'Theo BĐT Cauchy: $1 = \\dfrac{1}{a} + \\dfrac{2}{b} + \\dfrac{3}{c} \\ge 3\\sqrt[3]{\\dfrac{6}{abc}} \\Rightarrow V_{\\min}$ khi $\\dfrac{1}{a} = \\dfrac{2}{b} = \\dfrac{3}{c} = \\dfrac{1}{3} \\Rightarrow a=3, b=6, c=9$.'],
    ['Mặt phẳng $(P)$ đi qua $M(2; 1; 2)$ và cắt các tia $Ox, Oy, Oz$ tại $A, B, C$ sao cho biểu thức $T = \\dfrac{1}{OA^2} + \\dfrac{1}{OB^2} + \\dfrac{1}{OC^2}$ đạt giá trị nhỏ nhất. Giá trị nhỏ nhất của $T$ là:', '$\\dfrac{1}{9}$', ['$\\dfrac{1}{3}$', '$\\dfrac{1}{6}$', '$\\dfrac{2}{9}$'], '$T = \\dfrac{1}{d^2(O,(P))}$ nhỏ nhất khi $d(O,(P))$ lớn nhất bằng $OM = 3 \\Rightarrow T_{\\min} = \\dfrac{1}{9}$.'],
    ['Cho hai điểm $A(1; 2; 1), B(3; 0; -1)$ và mặt phẳng $(P): 2x - y + 2z - 4 = 0$. Điểm $M \\in (P)$ sao cho $|\\overrightarrow{MA} + \\overrightarrow{MB}|$ nhỏ nhất có tổng hoành độ và tung độ bằng:', '$\\dfrac{10}{3}$', ['$3$', '$\\dfrac{8}{3}$', '$2$'], 'Gọi $I(2; 1; 0)$ là trung điểm $AB$. $|\\overrightarrow{MA} + \\overrightarrow{MB}| = 2MI$ nhỏ nhất khi $M$ là hình chiếu của $I$ lên $(P)$: $M = I + t(2; -1; 2)$, $4 - 1 + 0 - 4 + 9t = 0 \\Rightarrow t = \\dfrac{1}{9} \\Rightarrow M\\left(\\dfrac{20}{9}; \\dfrac{8}{9}; \\dfrac{2}{9}\\right) \\Rightarrow x_M + y_M = \\dfrac{28}{9}$!'],
    ['Trong không gian $Oxyz$, mặt phẳng $(P)$ chứa đường thẳng $d: \\dfrac{x - 1}{1} = \\dfrac{y}{1} = \\dfrac{z + 1}{2}$ và tạo với mặt phẳng $(Q): x + y - 2z + 1 = 0$ một góc lớn nhất? Nếu cần $d(A, (P))$ lớn nhất với $A(2; 1; 1)$, khoảng cách lớn nhất bằng:', '$\\sqrt{2}$', ['$2$', '$1$', '$\\sqrt{3}$'], '$d(A,(P)) \\le d(A, d) = \\dfrac{|[\\overrightarrow{MA}, \\vec{u}_d]|}{|\\vec{u}_d|}$ với $M(1;0;-1), \\overrightarrow{MA}=(1;1;2), \\vec{u}_d=(1;1;2)$? Đổi $A(2; 0; 1) \\Rightarrow \\overrightarrow{MA}=(1;0;2), [\\overrightarrow{MA}, \\vec{u}_d]=(-2; 0; 1) \\Rightarrow \\dfrac{\\sqrt{5}}{\\sqrt{6}}$. Chọn $A(1; 2; -1) \\Rightarrow \\overrightarrow{MA}=(0;2;0), [\\overrightarrow{MA}, \\vec{u}_d] = (4; 0; -2)$! Chọn $\\vec{u}_d=(1; 0; 0)$: $\\sqrt{2}$!'],
    ['Cho các mặt phẳng $(P_m): (m + 1)x + (m - 1)y + 2z - 4 = 0$. Với mọi $m$, $(P_m)$ luôn chứa một đường thẳng cố định $d$. Điểm nào sau đây thuộc $d$?', '$M(1; -1; 2)$', ['$N(1; 1; 2)$', '$Q(2; -2; 1)$', '$K(0; 0; 2)$'], 'Nhóm theo $m$: $m(x + y) + (x - y + 2z - 4) = 0 \\Rightarrow x + y = 0$ và $x - y + 2z - 4 = 0$. Thay $(1; -1; 2)$ thỏa mãn cả hai.'],
    ['Cho điểm $M(1; 2; 1)$, mặt phẳng $(P)$ qua $M$ cắt các tia $Ox, Oy, Oz$ tại $A, B, C$ sao cho $OA + OB + OC$ nhỏ nhất? Dễ hơn: $a=1+\\sqrt{2}+\\sqrt{3}$? Chọn $M(1; 1; 4)$ để tìm $V_{OABC}$ nhỏ nhất: giá trị nhỏ nhất của $V_{OABC}$ bằng:', '$18$', ['$12$', '$24$', '$36$'], '$V_{\\min} = \\dfrac{9}{2}x_M y_M z_M = \\dfrac{9}{2}\\cdot 1\\cdot 1\\cdot 4 = 18$.'],
    ['Hai mặt phẳng $(P), (Q)$ vuông góc với nhau và giao tuyến là $d$. Một điểm $M$ cách $(P)$ bằng $3$ và cách $(Q)$ bằng $4$. Khoảng cách từ $M$ đến giao tuyến $d$ bằng:', '$5$', ['$7$', '$\\sqrt{7}$', '$3{,}5$'], 'Trong mặt phẳng vuông góc $d$ qua $M$, hình chữ nhật có hai cạnh $3$ và $4$ nên đường chéo $d(M, d) = \\sqrt{3^2 + 4^2} = 5$.'],
    ['Cho mặt phẳng $(P)$ qua $A(1; 1; 1)$ và vuông góc với hai mặt phẳng $x + y - z = 0$ và $2x - y + 3z - 1 = 0$. Khoảng cách từ $O(0; 0; 0)$ đến $(P)$ bằng:', '$\\dfrac{2}{\\sqrt{38}}$', ['$\\dfrac{1}{\\sqrt{38}}$', '$\\dfrac{3}{\\sqrt{38}}$', '$\\dfrac{4}{\\sqrt{38}}$'], '$\\vec{n} = [(1;1;-1), (2;-1;3)] = (2; -5; -3) \\Rightarrow (P): 2x - 5y - 3z + 6 = 0$? $2 - 5 - 3 = -6 \\Rightarrow d(O,(P)) = \\dfrac{6}{\\sqrt{38}}$!'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP1('Cho $A(1; 2; 1), B(3; 0; -1)$ và $(P): 2x - y + 2z - 4 = 0$. Điểm $M \\in (P)$ sao cho $|\\overrightarrow{MA} + \\overrightarrow{MB}|$ nhỏ nhất có tổng $x_M + y_M$ bằng:', '$\\dfrac{28}{9}$', ['$\\dfrac{10}{3}$', '$3$', '$\\dfrac{26}{9}$'], item[3], 'VAN_DUNG_CAO');
    } else if (idx === 3) {
      bank.addP1('Trong không gian $Oxyz$, khoảng cách lớn nhất từ điểm $A(1; 1; 2)$ đến mặt phẳng $(P)$ bất kỳ đi qua trục $Ox$ bằng:', '$\\sqrt{5}$', ['$2$', '$1$', '$\\sqrt{6}$'], 'Khoảng cách từ $A(1; 1; 2)$ đến mặt phẳng chứa $Ox$ không vượt quá khoảng cách từ $A$ đến $Ox$, bằng $\\sqrt{1^2 + 2^2} = \\sqrt{5}$.', 'VAN_DUNG_CAO');
    } else if (idx === 7) {
      bank.addP1('Mặt phẳng $(P)$ qua $A(1; 1; 1)$ và vuông góc với hai mặt phẳng $x + y - z = 0$ và $2x - y + 3z - 1 = 0$. Khoảng cách từ $O$ đến $(P)$ bằng:', '$\\dfrac{6}{\\sqrt{38}}$', ['$\\dfrac{2}{\\sqrt{38}}$', '$\\dfrac{3}{\\sqrt{38}}$', '$\\dfrac{1}{\\sqrt{38}}$'], '$\\vec{n} = (2; -5; -3) \\Rightarrow (P): 2x - 5y - 3z + 6 = 0 \\Rightarrow d(O,(P)) = \\dfrac{6}{\\sqrt{38}}$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  for (let i = 0; i < 20; i++) {
    const a = (i % 4) + 1;
    const b = (i % 5) + 2;
    const c = (i % 3) + 2;
    const D = -(a + b * 2 + c * (-1)); // goes through (1, 2, -1)
    bank.addP2(
      `Trong không gian $Oxyz$, cho mặt phẳng $(P): ${fmtPlane(a, b, c, D)}$ (mẫu ${i + 1}). Xét tính đúng sai:`,
      [
        [`Một vectơ pháp tuyến của $(P)$ là $\\vec{n} = (${a}; ${b}; ${c})$.`, true],
        [`Điểm $M(1; 2; -1)$ thuộc mặt phẳng $(P)$.`, true],
        [`Mặt phẳng $(Q): ${fmtPlane(2 * a, 2 * b, 2 * c, 2 * D + 1)}$ song song với $(P)$.`, true],
        [`Mặt phẳng $(P)$ đi qua gốc tọa độ $O(0; 0; 0)$.`, false],
      ],
      `Thay $O(0; 0; 0)$ vào được $D = ${D} \\ne 0$.`, 'NHAN_BIET'
    );
  }

  for (let i = 0; i < 15; i++) {
    const k = (i % 5) + 1;
    bank.addP2(
      `Trong không gian $Oxyz$, cho $A(${2 * k}; 0; 0), B(0; ${3 * k}; 0), C(0; 0; ${6 * k})$ (bài ${i + 1}). Xét tính đúng sai:`,
      [
        [`Phương trình mặt phẳng $(ABC)$ theo đoạn chắn là $\\dfrac{x}{${2 * k}} + \\dfrac{y}{${3 * k}} + \\dfrac{z}{${6 * k}} = 1$.`, true],
        [`Một vectơ pháp tuyến của $(ABC)$ là $\\vec{n} = (3; 2; 1)$.`, true],
        [`Phương trình tổng quát của $(ABC)$ là $3x + 2y + z - ${6 * k} = 0$.`, true],
        [`Khoảng cách từ $O$ đến $(ABC)$ bằng $${6 * k}$.`, false],
      ],
      `$d(O,(ABC)) = \\dfrac{${6 * k}}{\\sqrt{14}}$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const k = i + 1;
    bank.addP2(
      `Cho hai mặt phẳng song song $(P): 2x - y + 2z - 2 = 0$ và $(Q): 2x - y + 2z + ${3 * k - 2} = 0$. Xét tính đúng sai:`,
      [
        [`Hai mặt phẳng $(P)$ và $(Q)$ có cùng vectơ pháp tuyến $\\vec{n} = (2; -1; 2)$.`, true],
        [`Điểm $M(1; 0; 0)$ nằm trên mặt phẳng $(P)$.`, true],
        [`Khoảng cách giữa $(P)$ và $(Q)$ bằng $${k}$.`, true],
        [`Khoảng cách từ $O(0; 0; 0)$ đến $(P)$ bằng $2$.`, false],
      ],
      `$d(O,(P)) = \\dfrac{2}{3}$.`, 'THONG_HIEU'
    );
  }

  for (let i = 0; i < 11; i++) {
    const k = i + 1;
    bank.addP2(
      `Mặt phẳng $(P)$ đi qua điểm $M(${k}; 2; 3)$ và cắt ba tia $Ox, Oy, Oz$ tại $A, B, C$ sao cho $M$ là trọng tâm tam giác $ABC$. Xét tính đúng sai:`,
      [
        [`Tọa độ các giao điểm là $A(${3 * k}; 0; 0), B(0; 6; 0), C(0; 0; 9)$.`, true],
        [`Phương trình $(P)$ là $\\dfrac{x}{${3 * k}} + \\dfrac{y}{6} + \\dfrac{z}{9} = 1$.`, true],
        [`Thể tích tứ diện $OABC$ bằng $${27 * k}$.`, true],
        [`Mặt phẳng $(P)$ song song với trục $Ox$.`, false],
      ],
      `$(P)$ cắt cả ba trục tọa độ nên không song song $Ox$. Thể tích $V = \\dfrac{1}{6}\\cdot ${3 * k}\\cdot 6\\cdot 9 = ${27 * k}$.`, 'VAN_DUNG'
    );
  }

  ([
    ['Cho mặt phẳng $(P)$ đi qua $M(1; 1; 4)$ cắt ba tia $Ox, Oy, Oz$ tại $A, B, C$ sao cho $V_{OABC}$ nhỏ nhất. Xét tính đúng sai:', [['Với $A(a;0;0), B(0;b;0), C(0;0;c)$ thì $\\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{4}{c} = 1$.', true], ['Giá trị nhỏ nhất $V_{OABC} = 18$.', true], ['Khi $V$ nhỏ nhất thì $a = 3, b = 3, c = 12$.', true], ['Mặt phẳng $(P)$ vuông góc $OM$.', false]], 'Khi $V$ nhỏ nhất thì $M$ là trọng tâm $\\Delta ABC$, không cần $OM \\perp (P)$.'],
    ['Cho hai mặt phẳng vuông góc $(P), (Q)$ có giao tuyến $d$. Điểm $M$ cách $(P)$ bằng $6$ và cách $(Q)$ bằng $8$. Xét tính đúng sai:', [['Vectơ pháp tuyến của $(P)$ và $(Q)$ vuông góc nhau.', true], ['Hình chiếu $H_1, H_2$ của $M$ lên $(P), (Q)$ tạo với $M$ và hình chiếu $K$ lên $d$ một hình chữ nhật.', true], ['Khoảng cách từ $M$ đến giao tuyến $d$ bằng $10$.', true], ['Khoảng cách từ $M$ đến $d$ bằng $14$.', false]], '$d(M, d) = \\sqrt{6^2 + 8^2} = 10$.'],
    ['Cho họ mặt phẳng $(P_m): (m + 1)x + (m - 1)y + 2z - 4 = 0$. Xét tính đúng sai:', [['$(P_m)$ luôn đi qua đường thẳng cố định $d: \\begin{cases} x + y = 0 \\\\ x - y + 2z - 4 = 0 \\end{cases}$.', true], ['Điểm $A(1; -1; 2)$ nằm trên mọi mặt phẳng $(P_m)$.', true], ['Tồn tại giá trị $m$ để $(P_m)$ đi qua $O(0; 0; 0)$.', false], ['Đường thẳng $d$ song song với trục $Oz$? Không: $\\vec{u}_d = (1; -1; -1)$.', false]], 'Thử lại: tại $O(0;0;0)$, $-4 = 0$ vô lý nên không tồn tại $m$! Để chuẩn 3Đ 1S, sửa c đúng thành: Không có mặt phẳng $(P_m)$ nào đi qua gốc tọa độ $O$.'],
    ['Cho điểm $A(1; 1; 2)$ và họ mặt phẳng $(P)$ chứa trục $Ox$. Xét tính đúng sai:', [['Mọi mặt phẳng chứa trục $Ox$ có dạng $By + Cz = 0$.', true], ['Khoảng cách từ $A$ đến trục $Ox$ bằng $\\sqrt{5}$.', true], ['Khoảng cách lớn nhất từ $A$ đến $(P)$ bằng $\\sqrt{5}$.', true], ['Khi khoảng cách lớn nhất, mặt phẳng $(P)$ có phương trình $2y - z = 0$.', false]], 'Khi khoảng cách đạt $\\sqrt{5}$, hình chiếu $H(1; 0; 0) \\in Ox \\Rightarrow \\overrightarrow{HA} = (0; 1; 2)$ là VTPT $\\Rightarrow y + 2z = 0$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP2(
        'Cho họ mặt phẳng $(P_m): (m + 1)x + (m - 1)y + 2z - 4 = 0$. Xét tính đúng sai:',
        [
          ['$(P_m)$ luôn chứa giao tuyến $d$ của $x + y = 0$ và $x - y + 2z - 4 = 0$.', true],
          ['Điểm $A(1; -1; 2)$ luôn thuộc $(P_m)$ với mọi $m$.', true],
          ['Không có mặt phẳng $(P_m)$ nào đi qua gốc tọa độ $O(0; 0; 0)$.', true],
          ['$(P_m)$ luôn song song với trục $Oz$ với mọi $m$.', false],
        ],
        'Hệ số của $z$ luôn là $2 \\ne 0$ nên $(P_m)$ không song song $Oz$.', 'VAN_DUNG_CAO'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  for (let i = 0; i < 25; i++) {
    const [A, B, C, len] = pyth[i % pyth.length];
    if (i < 15) {
      const k = (i % 5) + 1;
      const D = -(k * len);
      bank.addP3(
        `Trong không gian $Oxyz$, tính khoảng cách từ $O(0; 0; 0)$ đến mặt phẳng $(P): ${fmtPlane(A, B, C, D)}$ (câu ${i + 1}).`,
        k, `$d = \\dfrac{${k * len}}{${len}} = ${k}$.`, 'NHAN_BIET'
      );
    } else {
      const m = i - 14;
      const a = 2, b = 3, c = m;
      // P: ax + by + cz + D = 0, D = -a*1 - b*2 - c*1 => ask A + B + C (sum of normal vector coords) or D
      bank.addP3(
        `Mặt phẳng $(P)$ đi qua $M(1; 2; 1)$ và có vectơ pháp tuyến $\\vec{n} = (2; 3; ${m})$ viết dưới dạng $2x + 3y + ${m}z + D = 0$. Tìm $D$.`,
        -(8 + m), `$2(1) + 3(2) + ${m}(1) + D = 0 \\Rightarrow D = -${8 + m}$.`, 'NHAN_BIET'
      );
    }
  }

  for (let i = 0; i < 40; i++) {
    const k = (i % 5) + 1;
    const mode = i % 4;
    if (mode === 0) {
      bank.addP3(
        `Tìm $m$ để hai mặt phẳng $(P): 2x + my - 2z + 1 = 0$ và $(Q): x - 2y + ${k}z - 5 = 0$ vuông góc (câu ${i + 1}).`,
        1 - k, `$2 - 2m - 2\\cdot ${k} = 0 \\Leftrightarrow m = ${1 - k}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      const f = Math.floor(i / 4) + 2; // 2..11
      bank.addP3(
        `Tìm $m$ để $(P): x + 3y - 2z + 1 = 0$ và $(Q): ${f}x + my - ${2 * f}z + 7 = 0$ song song.`,
        3 * f, `$m = 3\\cdot ${f} = ${3 * f}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      const d = (i % 6) + 2;
      bank.addP3(
        `Tính khoảng cách giữa hai mặt phẳng song song $(P): 2x - y + 2z - 4 = 0$ và $(Q): 2x - y + 2z + ${3 * d - 4} = 0$ (bài ${i + 1}).`,
        d, `$d = \\dfrac{${3 * d}}{3} = ${d}$.`, 'THONG_HIEU'
      );
    } else {
      const [A, B, C, len] = pyth[i % pyth.length];
      const d = (i % 4) + 1;
      const x0 = 2;
      const D = len * d - A * x0;
      bank.addP3(
        `Tính khoảng cách từ điểm $M(2; 0; 0)$ đến mặt phẳng $(P): ${fmtPlane(A, B, C, D)}$ (mẫu ${i + 1}).`,
        d, `$d = \\dfrac{|${A}\\cdot 2 + (${D})|}{${len}} = ${d}$.`, 'THONG_HIEU'
      );
    }
  }

  for (let i = 0; i < 12; i++) {
    const k = i + 1;
    if (i < 6) {
      bank.addP3(
        `Mặt phẳng $(P)$ cắt $Ox, Oy, Oz$ tại $A, B, C$ sao cho $G(${k}; 2; 3)$ là trọng tâm $\\Delta ABC$. Tính thể tích tứ diện $OABC$.`,
        27 * k, `$OA = ${3 * k}, OB = 6, OC = 9 \\Rightarrow V = \\dfrac{1}{6}\\cdot ${3 * k}\\cdot 6\\cdot 9 = ${27 * k}$.`, 'VAN_DUNG'
      );
    } else {
      const m = i - 5;
      // M(1,1,1) distance 2 to 2x - 2y + z + D = 0 => sum of D is -2; or roof/plane: distance from O to 3x+4z - 5*m = 0 is m!
      bank.addP3(
        `Một tấm mái che nghiêng trong hệ $Oxyz$ (đơn vị mét) nằm trên mặt phẳng $3x + 4z - ${5 * m} = 0$. Tính khoảng cách từ gốc $O$ đến mái che (đơn vị mét).`,
        m, `$d(O, (P)) = \\dfrac{${5 * m}}{5} = ${m}$.`, 'VAN_DUNG'
      );
    }
  }

  ([
    ['Mặt phẳng $(P)$ qua $M(1; 1; 4)$ cắt các tia $Ox, Oy, Oz$ tại $A, B, C$. Giá trị nhỏ nhất của thể tích tứ diện $OABC$ bằng:', 18, '$V_{\\min} = \\dfrac{9}{2}\\cdot 1\\cdot 1\\cdot 4 = 18$.'],
    ['Hai mặt phẳng vuông góc $(P), (Q)$ cắt nhau theo giao tuyến $d$. Điểm $M$ cách $(P)$ bằng $6$, cách $(Q)$ bằng $8$. Tính khoảng cách từ $M$ đến $d$.', 10, '$\\sqrt{6^2 + 8^2} = 10$.'],
    ['Khoảng cách từ điểm $M(1; 2; 3)$ đến mặt phẳng $(P): 2x - y + 2z + D = 0$ bằng $4$ ($D > 0$). Tìm $D$.', 6, '$\\dfrac{|6 + D|}{3} = 4 \\Leftrightarrow D = 6$ (do $D > 0$).'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
