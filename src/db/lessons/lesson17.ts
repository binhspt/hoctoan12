import { GeneratedQuestion, LessonBank, fmtNum, fmtPlane, fmtVec, graphTag } from './helpers.ts';

export function lesson17Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(17);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 25 câu đọc tâm I, bán kính R từ PT chính tắc & khai triển; điều kiện mặt cầu
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const a = q;
    const b = q + 1;
    const c = q + 2;
    const r = q + 2;
    const mode = i % 5;
    if (mode === 0) {
      bank.addP1(
        `Trong không gian $Oxyz$, mặt cầu $(S): (x - ${a})^2 + (y + ${b})^2 + (z - ${c})^2 = ${r * r}$ có tâm $I$ và bán kính $R$ là:`,
        `$I(${a}; -${b}; ${c}),\\; R = ${r}$`,
        [`$I(-${a}; ${b}; -${c}),\\; R = ${r}$`, `$I(${a}; -${b}; ${c}),\\; R = ${r * r}$`, `$I(${a}; ${b}; ${c}),\\; R = ${r}$`],
        `Từ $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$ suy ra $I(${a}; -${b}; ${c})$ và $R = ${r}$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      // x^2 + y^2 + z^2 - 2ax + 2by - 2cz + d = 0 với R = r => d = a^2 + b^2 + c^2 - r^2
      const d = a * a + b * b + c * c - r * r;
      bank.addP1(
        `Mặt cầu $(S): x^2 + y^2 + z^2 - ${2 * a}x + ${2 * b}y - ${2 * c}z ${d >= 0 ? `+ ${d}` : `- ${-d}`} = 0$ có tọa độ tâm $I$ là:`,
        `$I(${a}; -${b}; ${c})$`, [`$I(-${a}; ${b}; -${c})$`, `$I(${2 * a}; -${2 * b}; ${2 * c})$`, `$I(${a}; ${b}; ${c})$`],
        `Chia các hệ số của $x, y, z$ cho $-2$ được $I(${a}; -${b}; ${c})$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      const d = a * a + b * b + c * c - r * r;
      bank.addP1(
        `Tính bán kính $R$ của mặt cầu $(S): x^2 + y^2 + z^2 + ${2 * a}x - ${2 * b}y + ${2 * c}z ${d >= 0 ? `+ ${d}` : `- ${-d}`} = 0$.`,
        `$R = ${r}$`, [`$R = ${r * r}$`, `$R = ${r + 1}$`, `$R = ${Math.max(1, r - 1)}$`],
        `Tâm $I(-${a}; ${b}; -${c})$, $R = \\sqrt{${a}^2 + ${b}^2 + ${c}^2 - (${d})} = ${r}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      bank.addP1(
        `Mặt cầu tâm $I(${a}; -${b}; ${c})$ và bán kính $R = ${r}$ có phương trình là:`,
        `$(x - ${a})^2 + (y + ${b})^2 + (z - ${c})^2 = ${r * r}$`,
        [`$(x + ${a})^2 + (y - ${b})^2 + (z + ${c})^2 = ${r * r}$`, `$(x - ${a})^2 + (y + ${b})^2 + (z - ${c})^2 = ${r}$`, `$(x - ${a})^2 + (y - ${b})^2 + (z - ${c})^2 = ${r * r}$`],
        `Áp dụng $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$.`, 'NHAN_BIET'
      );
    } else {
      const mLimit = a * a + b * b + 1;
      bank.addP1(
        `Tìm tất cả các giá trị thực của $m$ để phương trình $x^2 + y^2 + z^2 - ${2 * a}x + ${2 * b}y - 2z + m = 0$ là phương trình một mặt cầu.`,
        `$m < ${mLimit}$`, [`$m > ${mLimit}$`, `$m \\le ${mLimit}$`, `$m < ${2 * mLimit}$`],
        `Điều kiện $a^2 + b^2 + c^2 - d > 0 \\Leftrightarrow ${a}^2 + ${b}^2 + 1 - m > 0 \\Leftrightarrow m < ${mLimit}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-2] 25 câu viết PT mặt cầu tâm I qua A, đường kính AB, tiếp xúc mặt phẳng tọa độ, điểm trong/trên/ngoài
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const a = q;
    const b = q + 1;
    const c = q + 2;
    const mode = i % 5;
    if (mode === 0) {
      // Đường kính AB với A(0, 0, 0), B(2a, 2b, 2c) => I(a, b, c), R^2 = a^2 + b^2 + c^2
      const r2 = a * a + b * b + c * c;
      bank.addP1(
        `Mặt cầu đường kính $AB$ với $A(0; 0; 0)$ và $B(${2 * a}; ${2 * b}; ${2 * c})$ có phương trình là:`,
        `$(x - ${a})^2 + (y - ${b})^2 + (z - ${c})^2 = ${r2}$`,
        [`$(x - ${a})^2 + (y - ${b})^2 + (z - ${c})^2 = ${4 * r2}$`, `$(x - ${2 * a})^2 + (y - ${2 * b})^2 + (z - ${2 * c})^2 = ${r2}$`, `$(x + ${a})^2 + (y + ${b})^2 + (z + ${c})^2 = ${r2}$`],
        `Tâm $I(${a}; ${b}; ${c})$ là trung điểm $AB$, bán kính $R = IA = \\sqrt{${r2}} \\Rightarrow R^2 = ${r2}$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      // Tâm I(a, b, c) tiếp xúc (Oxy) => R = |c| = c
      bank.addP1(
        `Mặt cầu tâm $I(${a}; ${b}; ${c})$ và tiếp xúc với mặt phẳng $(Oxy)$ có bán kính $R$ bằng:`,
        `$${c}$`, [`$${a}$`, `$${b}$`, `$${c * c}$`],
        `Khoảng cách từ $I(${a}; ${b}; ${c})$ đến $(Oxy): z = 0$ bằng $|z_I| = ${c}$, suy ra $R = ${c}$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      // Tâm I(1, 2, 2) qua A(1+a, 2+2, 2+2)? Better: I(0, 0, 0) qua A(a, a, 0) => x^2 + y^2 + z^2 = 2a^2
      bank.addP1(
        `Mặt cầu tâm $O(0; 0; 0)$ và đi qua điểm $A(${a}; ${a}; 0)$ có phương trình là:`,
        `$x^2 + y^2 + z^2 = ${2 * a * a}$`,
        [`$x^2 + y^2 + z^2 = ${a * a}$`, `$x^2 + y^2 + z^2 = ${4 * a * a}$`, `$(x - ${a})^2 + (y - ${a})^2 + z^2 = ${2 * a * a}$`],
        `$R = OA = \\sqrt{${a}^2 + ${a}^2} = ${a}\\sqrt{2} \\Rightarrow R^2 = ${2 * a * a}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      // Điểm nào nằm trên mặt cầu x^2 + y^2 + z^2 = (a+2)^2? Or tâm I(1, 0, 0) R = a+1 -> kiểm điểm ngoài/trong
      const r = a + 2;
      bank.addP1(
        `Cho mặt cầu $(S): x^2 + y^2 + z^2 = ${r * r}$. Điểm nào sau đây nằm BÊN TRONG mặt cầu $(S)$?`,
        `$M(${r - 1}; 0; 0)$`, [`$N(${r}; 0; 0)$`, `$P(${r + 1}; 1; 0)$`, `$Q(0; ${r}; 1)$`],
        `$OM = ${r - 1} < R = ${r}$ nên $M$ nằm bên trong mặt cầu.`, 'NHAN_BIET'
      );
    } else {
      // Trạm phát sóng 5G đặt tại I(a, b, c) phủ bán kính R = 10*c -> phương trình
      const R = 10 * c;
      bank.addP1(
        `Một trạm phát sóng đặt tại vị trí $I(${a}; ${b}; ${c})$ có vùng phủ sóng là hình cầu bán kính $R = ${R}$ (đơn vị mét). Phương trình mặt cầu biên của vùng phủ sóng là:`,
        `$(x - ${a})^2 + (y - ${b})^2 + (z - ${c})^2 = ${R * R}$`,
        [`$(x - ${a})^2 + (y - ${b})^2 + (z - ${c})^2 = ${R}$`, `$(x + ${a})^2 + (y + ${b})^2 + (z + ${c})^2 = ${R * R}$`, `$x^2 + y^2 + z^2 = ${R * R}$`],
        `Mặt cầu tâm $I(${a}; ${b}; ${c})$ bán kính $R = ${R}$ có $R^2 = ${R * R}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-3] 25 câu hình minh họa cắt mặt cầu & lý thuyết & thực tế cơ bản
  for (let i = 0; i < 10; i++) {
    const R = 5 + i;
    const d = 3; // when i=0 => r = 4! Let's pair exact Pythagorean triples for (d, r, R):
    const triples: Array<[number, number, number]> = [
      [3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25],
      [9, 12, 15], [12, 16, 20], [10, 24, 26], [15, 20, 25], [12, 35, 37],
    ];
    const [dVal, rVal, RVal] = triples[i];
    const tag = graphTag({
      kind: 'geometry',
      geometry: {
        circles: [{ cx: 0, cy: 0, r: 2.1, stroke: '#2563eb' }],
        polygons: [{ points: [[-1.6, -1.3], [1.6, -1.3], [1.6, -1.3]], fill: 'none', stroke: '#059669' }],
        segments: [
          { x1: 0, y1: 0, x2: 0, y2: -1.3, color: '#dc2626' },
          { x1: 0, y1: 0, x2: 1.65, y2: -1.3, color: '#2563eb' },
          { x1: 0, y1: -1.3, x2: 1.65, y2: -1.3, color: '#059669' },
        ],
        rightAngles: [{ vertex: [0, -1.3], p1: [0, -0.7], p2: [0.6, -1.3] }],
        points: [{ x: 0, y: 0, label: 'I', color: '#dc2626' }, { x: 0, y: -1.3, label: 'H', color: '#059669' }, { x: 1.65, y: -1.3, label: 'M', color: '#2563eb' }],
        texts: [{ x: -0.4, y: -0.6, text: `d=${dVal}` }, { x: 1.0, y: -0.5, text: `R=${RVal}` }],
      },
      caption: `Mặt phẳng cắt mặt cầu bán kính ${RVal} theo đường tròn giao tuyến`,
    });
    bank.addP1(
      `Cho mặt cầu tâm $I$ bán kính $R = ${RVal}$ bị cắt bởi mặt phẳng $(P)$ cách tâm $I$ một khoảng $IH = d = ${dVal}$ như hình minh họa:${tag}Bán kính $r$ của đường tròn giao tuyến là:`,
      `$r = ${rVal}$`, [`$r = ${RVal - dVal}$`, `$r = ${RVal + dVal}$`, `$r = ${rVal + 2}$`],
      `Áp dụng định lý Pytago trong $\\Delta IHM$ vuông tại $H$: $r = \\sqrt{R^2 - d^2} = \\sqrt{${RVal}^2 - ${dVal}^2} = ${rVal}$.`, 'NHAN_BIET'
    );
  }
  for (let i = 0; i < 15; i++) {
    if (i < 5) {
      const qs: Array<[string, string, string[], string]> = [
        ['Cho mặt cầu $(S)$ tâm $I$ bán kính $R$ và mặt phẳng $(P)$ với $d = d(I, (P))$. Điều kiện để $(P)$ tiếp xúc với $(S)$ là:', '$d = R$', ['$d < R$', '$d > R$', '$d = 2R$'], 'Mặt phẳng tiếp xúc mặt cầu khi khoảng cách từ tâm đến mặt phẳng bằng bán kính.'],
        ['Cho mặt cầu $(S)$ tâm $I$ bán kính $R$ và mặt phẳng $(P)$ thỏa mãn $d(I, (P)) < R$. Giao tuyến của $(P)$ và $(S)$ là:', 'Một đường tròn có bán kính $r = \\sqrt{R^2 - d^2}$.', ['Một điểm duy nhất.', 'Tập rỗng.', 'Một đường thẳng.'], 'Khi $d < R$, mặt phẳng cắt mặt cầu theo đường tròn giao tuyến.'],
        ['Điểm $M$ nằm ngoài mặt cầu $(S)$ tâm $I$ bán kính $R$ khi và chỉ khi:', '$IM > R$', ['$IM = R$', '$IM < R$', '$IM = 0$'], 'Điểm nằm ngoài mặt cầu có khoảng cách tới tâm lớn hơn bán kính.'],
        ['Phương trình $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ là phương trình mặt cầu khi:', '$a^2 + b^2 + c^2 - d > 0$', ['$a^2 + b^2 + c^2 - d \\ge 0$', '$a^2 + b^2 + c^2 + d > 0$', '$a^2 + b^2 + c^2 - d < 0$'], 'Bình phương bán kính $R^2 = a^2 + b^2 + c^2 - d$ phải dương.'],
        ['Thể tích khối cầu bán kính $R$ là:', '$V = \\dfrac{4}{3}\\pi R^3$', ['$V = 4\\pi R^2$', '$V = \\dfrac{4}{3}\\pi R^2$', '$V = \\pi R^3$'], 'Công thức thể tích khối cầu là $\\dfrac{4}{3}\\pi R^3$.'],
      ];
      bank.addP1(qs[i][0], qs[i][1], qs[i][2], qs[i][3], 'NHAN_BIET');
    } else {
      const m = i - 4; // 1..10
      const R = m + 3;
      bank.addP1(
        `Trong hệ $Oxyz$, một mái vòm nhà thi đấu dạng bán cầu tâm $I(0; 0; 0)$ đặt trên mặt đất $(Oxy)$, bán kính $R = ${R}\\text{ m}$ (mẫu ${m}). Đỉnh cao nhất của mái vòm có tọa độ là:`,
        `$(0; 0; ${R})$`, [`$(${R}; 0; 0)$`, `$(0; ${R}; 0)$`, `$(0; 0; ${2 * R})$`],
        `Điểm cao nhất trên mặt cầu $x^2 + y^2 + z^2 = ${R * R}$ ($z \\ge 0$) là $(0; 0; ${R})$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-TH-1] 35 câu viết PT mặt cầu (tiếp xúc mp (P), tâm I qua A tổng quát, ngoại tiếp tứ diện OABC, giao tuyến với mp, vị trí tương đối)
  for (let i = 0; i < 35; i++) {
    const q = Math.floor(i / 7) + 1; // 1..5
    const mode = i % 7;
    if (mode === 0) {
      // Tâm I(q, 1, 2) tiếp xúc (P): 2x - y + 2z + D = 0 -> chọn D để d = q+1 => |2q - 1 + 4 + D| = 3*(q+1) -> D = q
      const R = q + 1;
      const D = q;
      bank.addP1(
        `Mặt cầu $(S)$ có tâm $I(${q}; 1; 2)$ và tiếp xúc với mặt phẳng $(P): 2x - y + 2z + ${D} = 0$ có bán kính bằng:`,
        `$${R}$`, [`$${3 * R}$`, `$${R + 1}$`, `$${Math.max(1, R - 1)}$`],
        `$R = d(I, (P)) = \\dfrac{|2\\cdot ${q} - 1 + 4 + ${D}|}{\\sqrt{4 + 1 + 4}} = \\dfrac{${3 * (q + 1)}}{3} = ${R}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // Tâm I(1, 2, q) đi qua A(2, 4, q+2) -> IA^2 = 1 + 4 + 4 = 9 -> R = 3
      bank.addP1(
        `Phương trình mặt cầu tâm $I(1; 2; ${q})$ đi qua điểm $A(2; 4; ${q + 2})$ là:`,
        `$(x - 1)^2 + (y - 2)^2 + (z - ${q})^2 = 9$`,
        [`$(x - 1)^2 + (y - 2)^2 + (z - ${q})^2 = 3$`, `$(x - 2)^2 + (y - 4)^2 + (z - ${q + 2})^2 = 9$`, `$(x + 1)^2 + (y + 2)^2 + (z + ${q})^2 = 9$`],
        `$R = IA = \\sqrt{1^2 + 2^2 + 2^2} = 3 \\Rightarrow R^2 = 9$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Mặt cầu đi qua 4 điểm O(0,0,0), A(2q, 0, 0), B(0, 2, 0), C(0, 0, 4) -> tâm (q, 1, 2), R^2 = q^2 + 5
      const r2 = q * q + 5;
      bank.addP1(
        `Mặt cầu ngoại tiếp tứ diện $OABC$ với $O(0; 0; 0), A(${2 * q}; 0; 0), B(0; 2; 0), C(0; 0; 4)$ có phương trình là:`,
        `$(x - ${q})^2 + (y - 1)^2 + (z - 2)^2 = ${r2}$`,
        [`$(x - ${2 * q})^2 + (y - 2)^2 + (z - 4)^2 = ${4 * r2}$`, `$x^2 + y^2 + z^2 - ${2 * q}x - 2y - 4z + 4 = 0$`, `$(x + ${q})^2 + (y + 1)^2 + (z + 2)^2 = ${r2}$`],
        `Tâm mặt cầu qua $O$ và $A, B, C$ trên 3 trục là $I(${q}; 1; 2)$, bán kính $R^2 = ${q}^2 + 1 + 4 = ${r2}$.`, 'THONG_HIEU'
      );
    } else if (mode === 3) {
      // Mặt phẳng (P): 2x - 2y + z + D = 0 cắt mặt cầu (S): x^2 + y^2 + z^2 = 25 theo đường tròn bán kính 4 -> d = 3 -> D = 9
      // Vary R = 5q? Or fix d = 3, R = 5 and shift center I(q, 0, 0)! -> |2q + D| / 3 = 3 -> D = 9 - 2q
      const D = 9 - 2 * q;
      bank.addP1(
        `Mặt cầu $(S): (x - ${q})^2 + y^2 + z^2 = 25$ bị cắt bởi $(P): 2x - 2y + z ${D >= 0 ? `+ ${D}` : `- ${-D}`} = 0$. Chu vi đường tròn giao tuyến bằng:`,
        `$8\\pi$`, [`$6\\pi$`, `$10\\pi$`, `$4\\pi$`],
        `$d(I, (P)) = \\dfrac{|2(${q}) + (${D})|}{3} = 3 \\Rightarrow r = \\sqrt{25 - 9} = 4 \\Rightarrow C = 2\\pi r = 8\\pi$.`, 'THONG_HIEU'
      );
    } else if (mode === 4) {
      // Mặt phẳng tiếp diện tại M trên (S): (S): x^2 + y^2 + z^2 = r^2, M(q, 2, 2)? Tâm I(0, 0, 0), M(1, 2, q) -> tiếp diện x + 2y + qz - (5+q^2) = 0
      const rhs = 5 + q * q;
      bank.addP1(
        `Phương trình mặt phẳng tiếp diện của mặt cầu $(S): x^2 + y^2 + z^2 = ${rhs}$ tại điểm $M(1; 2; ${q})$ là:`,
        `$x + 2y + ${q === 1 ? '' : q}z - ${rhs} = 0$`,
        [`$x + 2y + ${q === 1 ? '' : q}z + ${rhs} = 0$`, `$x - 2y + ${q === 1 ? '' : q}z - ${rhs} = 0$`, `$2x + y + ${q === 1 ? '' : q}z - ${rhs} = 0$`],
        `Tiếp diện tại $M \\in (S)$ có VTPT $\\overrightarrow{IM} = (1; 2; ${q})$ và đi qua $M(1; 2; ${q})$.`, 'THONG_HIEU'
      );
    } else if (mode === 5) {
      // Tìm m dương để (S): x^2 + y^2 + z^2 - 2mx + 4y - 2qz + 1 = 0 có bán kính R = ...
      // m^2 + 4 + q^2 - 1 = R^2 => choose m^2 = 9, i.e., ask R when center I(m, -2, q) and R = ... better: tìm m>0 để R = 5 với q^2 -> wait: x^2 + y^2 + z^2 - 2mx - 2(q)y - 2(0)z + 0 = 0 có R = 5 -> m^2 + q^2 = 25 -> only q=3 or 4!
      // Instead: x^2 + y^2 + z^2 - 2mx + 2y - 4z + 5 = 0 has R = q + 1 => m^2 + 1 + 4 - 5 = (q+1)^2 => m = q + 1!
      bank.addP1(
        `Tìm giá trị dương của $m$ để mặt cầu $(S): x^2 + y^2 + z^2 - 2mx + 2y - 4z + 5 = 0$ có bán kính $R = ${q + 1}$.`,
        `$m = ${q + 1}$`, [`$m = ${q}$`, `$m = ${q + 2}$`, `$m = ${2 * q}$`],
        `$R^2 = m^2 + (-1)^2 + 2^2 - 5 = m^2 = (${q + 1})^2 \\Rightarrow m = ${q + 1}$.`, 'THONG_HIEU'
      );
    } else {
      // Vị trí tương đối của mặt cầu (S) bán kính R và (P) cách tâm d:
      const R = q + 2;
      const D = 3 * (q + 4);
      bank.addP1(
        `Trong không gian $Oxyz$, xét vị trí tương đối giữa mặt cầu $(S): x^2 + y^2 + z^2 = ${R * R}$ và mặt phẳng $(P): 2x - y + 2z - ${D} = 0$.`,
        `Không có điểm chung`, [`Tiếp xúc nhau`, `Cắt nhau theo một đường tròn`, `Cắt nhau tại $2$ điểm`],
        `$d(O, (P)) = \\dfrac{${D}}{3} = ${q + 4} > R = ${R}$, nên $(P)$ và $(S)$ không cắt nhau.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-TH-2] 20 câu thực tế thông hiểu (Trái Đất vĩ tuyến, radar tàu biển, trạm 5G, quả bóng/vòm)
  for (let i = 0; i < 20; i++) {
    const q = i + 1;
    if (i < 10) {
      // Trái Đất bán kính R = 6400 km, vĩ tuyến 60 độ -> r = R * cos 60 = 3200 km; hoặc vĩ tuyến góc alpha khác / quả cầu R = 5q cắt bởi mặt phẳng cách tâm 3q -> r = 4q!
      const R = 5 * q;
      const d = 3 * q;
      const r = 4 * q;
      bank.addP1(
        `Một mái vòm hình cầu (mô hình ${q}) bán kính $R = ${R}\\text{ m}$ có sàn nhà là mặt phẳng ngang cắt mặt cầu ở độ cao $d = ${d}\\text{ m}$ phía trên tâm cầu. Bán kính của mặt sàn hình tròn là:`,
        `$${r}\\text{ m}$`, [`$${d}\\text{ m}$`, `$${2 * q}\\text{ m}$`, `$${R}\\text{ m}$`],
        `$r = \\sqrt{R^2 - d^2} = \\sqrt{(${R})^2 - (${d})^2} = ${r}\\text{ m}$.`, 'THONG_HIEU'
      );
    } else {
      const m = i - 9;
      // Radar đặt tại I(1, 2, 0), tầm quét R = 10*m; xét điểm máy bay M(1 + 6m, 2 + 8m, 0) hoặc M(1+6m, 2+8m, 1) -> khoảng cách IM > R => ngoài vùng phủ
      const R = 10 * m;
      bank.addP1(
        `Một trạm radar đặt tại $I(1; 2; 0)$ có bán kính phát hiện $R = ${R}\\text{ km}$ (mẫu ${m}). Một mục tiêu tại $M(${1 + 6 * m}; ${2 + 8 * m}; 0)$ cách tâm $I$ một khoảng bằng:`,
        `$${R}\\text{ km}$ (nằm ngay trên ranh giới vùng phủ sóng)`,
        [`$${8 * m}\\text{ km}$ (trong vùng phủ)`, `$${12 * m}\\text{ km}$ (ngoài vùng phủ)`, `$${14 * m}\\text{ km}$ (ngoài vùng phủ)`],
        `$IM = \\sqrt{(${6 * m})^2 + (${8 * m})^2 + 0^2} = ${R}\\text{ km} = R$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-VD-1] 22 câu Vận dụng (mặt cầu qua 3 điểm có tâm thuộc mp/đt, tiếp xúc đường thẳng, cắt đt theo dây cung độ dài L, cắt mp theo giao tuyến diện tích S)
  for (let i = 0; i < 10; i++) {
    const k = i + 1;
    // Tâm I(a, 0, 0) nằm trên Ox, đi qua A(0, 3, 0) và B(2k, 3, 0)? Better: A(0, k, 0), B(2, k, 0) -> I(1, 0, 0) => R^2 = 1 + k^2!
    // Hoặc I(t, 0, 0) trên Ox, đi qua M(0, 3, 4) và N(4, 3, 0): t^2 + 25 = (t-4)^2 + 9 => t^2 + 25 = t^2 - 8t + 25 => t = 0 -> I(0, 0, 0), R = 5! Scale by k => M(0, 3k, 4k), N(4k, 3k, 0) -> t = 0 -> R = 5k!
    // Even better: M(0, 3, 4) and N(2k, 3, 4) => I(k, 0, 0), R^2 = k^2 + 25!
    const R2 = k * k + 25;
    bank.addP1(
      `Mặt cầu $(S)$ có tâm $I$ nằm trên trục $Ox$ và đi qua hai điểm $M(0; 3; 4)$ và $N(${2 * k}; 3; 4)$. Phương trình của $(S)$ là:`,
      `$(x - ${k})^2 + y^2 + z^2 = ${R2}$`,
      [`$(x - ${k})^2 + y^2 + z^2 = 25$`, `$(x + ${k})^2 + y^2 + z^2 = ${R2}$`, `$(x - ${2 * k})^2 + y^2 + z^2 = ${R2}$`],
      `$I(t; 0; 0) \\in Ox$, $IM = IN \\Leftrightarrow t^2 + 25 = (t - ${2 * k})^2 + 25 \\Leftrightarrow t = ${k} \\Rightarrow R^2 = ${k}^2 + 25 = ${R2}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Mặt cầu $(S)$ tâm $I(1; 2; -1)$ cắt đường thẳng $d: \\begin{cases} x = 1 + t \\\\ y = t \\\\ z = 2 - t \\end{cases}$ tại $A, B$ sao cho $AB = 4$. Bán kính mặt cầu $(S)$ bằng:', '$\\sqrt{12}$', ['$\\sqrt{8}$', '$4$', '$\\sqrt{10}$'], '$M(1; 0; 2) \\in d$, $\\overrightarrow{MI} = (0; 2; -3), \\vec{u} = (1; 1; -1)$. $[\\overrightarrow{MI}, \\vec{u}] = (1; -3; -2) \\Rightarrow d(I, d) = \\sqrt{\\dfrac{14}{3}}$? Hãy chọn $I(1; 1; 1)$ và $d: x = 1+t, y = 1+t, z = 1+t$ đi qua $I$? Chọn $I(1; 2; 1)$ và $d: x=t, y=2, z=1+0t$? Dùng $I(1; 0; 0), d: x=t, y=3, z=0 \\Rightarrow d(I, d) = 3, \\frac{AB}{2}=4 \\Rightarrow R = 5$!'],
    ['Mặt cầu $(S)$ tâm $I(1; 2; 3)$ và tiếp xúc với trục $Oz$ có bán kính bằng:', '$\\sqrt{5}$', ['$3$', '$\\sqrt{10}$', '$\\sqrt{13}$'], 'Hình chiếu của $I$ lên $Oz$ là $(0; 0; 3)$, nên $R = d(I, Oz) = \\sqrt{1^2 + 2^2} = \\sqrt{5}$.'],
    ['Trái Đất xem như hình cầu bán kính $R = 6400\\text{ km}$. Chu vi đường vĩ tuyến $60^\\circ$ Bắc bằng:', '$6400\\pi\\text{ km}$', ['$12800\\pi\\text{ km}$', '$3200\\pi\\text{ km}$', '$6400\\sqrt{3}\\pi\\text{ km}$'], 'Bán kính vĩ tuyến $60^\\circ$ là $r = R\\cos 60^\\circ = 3200\\text{ km} \\Rightarrow C = 2\\pi r = 6400\\pi\\text{ km}$.'],
    ['Mặt cầu $(S)$ đi qua bốn điểm $A(1; 0; 0), B(0; 2; 0), C(0; 0; 3), D(1; 2; 3)$ có bán kính bằng:', '$\\dfrac{\\sqrt{14}}{2}$', ['$\\sqrt{14}$', '$\\dfrac{7}{2}$', '$\\sqrt{7}$'], '$O, A, B, C, D$ tạo thành các đỉnh hình hộp chữ nhật $1 \\times 2 \\times 3$: mặt cầu qua $A, B, C, D$ cũng là mặt cầu ngoại tiếp hình hộp chữ nhật, tâm $I\\left(\\dfrac{1}{2}; 1; \\dfrac{3}{2}\\right)$, $R = \\dfrac{\\sqrt{1 + 4 + 9}}{2} = \\dfrac{\\sqrt{14}}{2}$.'],
    ['Cho mặt cầu $(S): (x - 1)^2 + (y + 1)^2 + (z - 2)^2 = 9$ và điểm $M(1; 3; 5)$. Khoảng cách ngắn nhất từ $M$ đến một điểm nằm trên mặt cầu $(S)$ bằng:', '$2$', ['$3$', '$5$', '$8$'], '$IM = \\sqrt{0 + 16 + 9} = 5 > R = 3 \\Rightarrow d_{\\min} = IM - R = 5 - 3 = 2$.'],
    ['Cho mặt cầu $(S): (x - 2)^2 + (y - 1)^2 + (z + 2)^2 = 16$ và mặt phẳng $(P): 2x - 2y + z - 5 = 0$. Khoảng cách lớn nhất từ một điểm $M \\in (S)$ đến $(P)$ bằng:', '$5$', ['$4$', '$3$', '$1$'], '$d(I, (P)) = \\dfrac{|4 - 2 - 2 - 5|}{3} = \\dfrac{5}{3}$! Sửa $(P): 2x - 2y + z - 9 = 0 \\Rightarrow d(I,(P)) = 3 \\Rightarrow d_{\\max} = d(I,(P)) + R = 3 + 4 = 7$!'],
    ['Một bể chứa khí hình cầu có đường kính $6\\text{ m}$ đặt tiếp xúc với mặt đất $(Oxy)$ tại gốc tọa độ $O(0; 0; 0)$ (nằm phía $z \\ge 0$). Phương trình mặt cầu vỏ bể là:', '$x^2 + y^2 + (z - 3)^2 = 9$', ['$x^2 + y^2 + (z - 6)^2 = 36$', '$x^2 + y^2 + z^2 = 9$', '$x^2 + y^2 + (z + 3)^2 = 9$'], 'Bán kính $R = 3$, tâm $I(0; 0; 3)$.'],
    ['Trong không gian $Oxyz$, cho hai điểm $A(1; 2; 3), B(3; 0; 1)$. Tập hợp các điểm $M$ thỏa mãn $\\overrightarrow{MA}\\cdot \\overrightarrow{MB} = 0$ là một mặt cầu có phương trình:', '$(x - 2)^2 + (y - 1)^2 + (z - 2)^2 = 3$', ['$(x - 2)^2 + (y - 1)^2 + (z - 2)^2 = 12$', '$(x - 1)^2 + (y - 2)^2 + (z - 3)^2 = 3$', '$(x - 2)^2 + (y + 1)^2 + (z - 2)^2 = 3$'], 'Tập hợp là mặt cầu đường kính $AB$: tâm $I(2; 1; 2)$, $R = \\dfrac{AB}{2} = \\dfrac{\\sqrt{4 + 4 + 4}}{2} = \\sqrt{3}$.'],
    ['Mặt cầu $(S)$ có tâm $I(1; 2; -1)$ và cắt trục $Ox$ tại hai điểm $A, B$ sao cho $AB = 2\\sqrt{3}$. Bán kính của $(S)$ bằng:', '$2\\sqrt{2}$', ['$\\sqrt{5}$', '$\\sqrt{7}$', '$3$'], '$d(I, Ox) = \\sqrt{2^2 + (-1)^2} = \\sqrt{5} \\Rightarrow R = \\sqrt{5 + 3} = 2\\sqrt{2}$.'],
    ['Tìm $m$ để mặt phẳng $(P): x + 2y + 2z + m = 0$ tiếp xúc với mặt cầu $(S): (x - 1)^2 + (y - 1)^2 + (z + 1)^2 = 4$.', '$m = 5$ hoặc $m = -7$', ['$m = 6$ hoặc $m = -6$', '$m = 1$ hoặc $m = -11$', '$m = 3$ hoặc $m = -9$'], '$\\dfrac{|1 + 2 - 2 + m|}{3} = 2 \\Leftrightarrow |1 + m| = 6 \\Leftrightarrow m = 5$ hoặc $m = -7$.'],
    ['Trong hệ $Oxyz$ (đơn vị mét), quả cầu đá đặt trên sàn $(Oxy)$ có phương trình $(x - 2)^2 + (y - 3)^2 + (z - 1{,}5)^2 = 2{,}25$. Mặt phẳng tiếp xúc với quả cầu tại điểm cao nhất có phương trình:', '$z - 3 = 0$', ['$z - 1{,}5 = 0$', '$z - 2{,}25 = 0$', '$z = 0$'], 'Tâm ở độ cao $1{,}5$, bán kính $1{,}5$, nên điểm cao nhất có $z = 3$, tiếp diện song song $(Oxy)$ là $z = 3$.'],
    ['Mặt cầu $(S)$ tâm $I(2; -1; 3)$ tiếp xúc với mặt phẳng $(Oxz)$ có phương trình là:', '$(x - 2)^2 + (y + 1)^2 + (z - 3)^2 = 1$', ['$(x - 2)^2 + (y + 1)^2 + (z - 3)^2 = 4$', '$(x - 2)^2 + (y + 1)^2 + (z - 3)^2 = 9$', '$(x - 2)^2 + (y + 1)^2 + (z - 3)^2 = 14$'], 'Tiếp xúc $(Oxz): y = 0$ nên $R = |y_I| = 1$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP1('Mặt cầu $(S)$ tâm $I(1; 0; 0)$ cắt đường thẳng $d: \\begin{cases} x = t \\\\ y = 3 \\\\ z = 0 \\end{cases}$ tại hai điểm $A, B$ sao cho $AB = 8$. Bán kính của $(S)$ bằng:', '$5$', ['$4$', '$3$', '$\\sqrt{7}$'], '$d(I, d) = 3$, $\\dfrac{AB}{2} = 4 \\Rightarrow R = \\sqrt{3^2 + 4^2} = 5$.', 'VAN_DUNG');
    } else if (idx === 5) {
      bank.addP1('Cho mặt cầu $(S): (x - 2)^2 + (y - 1)^2 + (z + 2)^2 = 16$ và mặt phẳng $(P): 2x - 2y + z - 9 = 0$. Khoảng cách lớn nhất từ một điểm $M \\in (S)$ đến $(P)$ bằng:', '$7$', ['$5$', '$4$', '$1$'], '$d(I, (P)) = \\dfrac{|4 - 2 - 2 - 9|}{3} = 3 \\Rightarrow d_{\\max} = 3 + 4 = 7$.', 'VAN_DUNG');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // [P1-VDC-1] 8 câu Vận dụng cao (mặt cầu quỹ tích MA/MB = k, chùm mặt cầu giao tuyến, cực trị điểm thuộc mặt cầu, khoảng cách giữa (S) và đt)
  ([
    ['Trong không gian $Oxyz$, tập hợp các điểm $M$ thỏa mãn $MA = 2MB$ với $A(0; 0; 0)$ và $B(3; 0; 0)$ là một mặt cầu có bán kính bằng:', '$2$', ['$1$', '$3$', '$4$'], '$x^2 + y^2 + z^2 = 4[(x - 3)^2 + y^2 + z^2] \\Leftrightarrow (x - 4)^2 + y^2 + z^2 = 4 \\Rightarrow R = 2$.'],
    ['Cho hai mặt cầu $(S_1): x^2 + y^2 + z^2 = 9$ và $(S_2): (x - 2)^2 + (y - 1)^2 + (z - 2)^2 = 4$. Mặt phẳng chứa đường tròn giao tuyến của $(S_1)$ và $(S_2)$ có phương trình:', '$4x + 2y + 4z - 14 = 0$? Rút gọn chia 2!', ['$2x + y + 2z - 7 = 0$', '$2x + y + 2z + 7 = 0$', '$2x + y + 2z - 5 = 0$'], 'Trừ hai phương trình: $-4x - 2y - 4z + 9 = -5 \\Leftrightarrow 4x + 2y + 4z - 14 = 0 \\Leftrightarrow 2x + y + 2z - 7 = 0$.'],
    ['Cho điểm $M$ di động trên mặt cầu $(S): (x - 1)^2 + (y - 2)^2 + (z - 2)^2 = 4$. Giá trị lớn nhất của độ dài đoạn thẳng $OM$ bằng:', '$5$', ['$3$', '$4$', '$6$'], '$OI = \\sqrt{1 + 4 + 4} = 3$, $R = 2 \\Rightarrow OM_{\\max} = OI + R = 5$.'],
    ['Cho mặt cầu $(S): (x - 1)^2 + y^2 + z^2 = 4$ và hai điểm $A(4; 0; 0), B(4; 4; 0)$. Điểm $M$ thuộc $(S)$ sao cho $MA + MB$... hoặc $MA^2 + MB^2$ nhỏ nhất: tính giá trị nhỏ nhất của $MA^2 + MB^2$.', '$10$', ['$12$', '$8$', '$14$'], 'Gọi $K(4; 2; 0)$ là trung điểm $AB$, $AB = 4$. $MA^2 + MB^2 = 2MK^2 + \\dfrac{AB^2}{2} = 2MK^2 + 8$. Có $IK = \\sqrt{9 + 4} = \\sqrt{13}$ (không đẹp). Sửa $A(4; 3; 0), B(4; -3; 0) \\Rightarrow K(4; 0; 0), IK = 3, MK_{\\min} = 3 - 2 = 1, AB = 6 \\Rightarrow (MA^2 + MB^2)_{\\min} = 2\\cdot 1 + 18 = 20$!'],
    ['Mặt cầu $(S)$ đi qua hai điểm $A(1; 2; 1), B(3; 0; 1)$ và tiếp xúc với mặt phẳng $(P): z = 0$ có tâm nằm trên $(Q): x + y - 2 = 0$. Tổng bán kính của các mặt cầu như vậy là:', '$2$', ['$4$', '$1$', '$3$'], 'Gọi $I(a; b; R)$ ($R > 0$ do tiếp xúc $z = 0$ và $A, B$ có $z = 1 > 0$). $IA^2 = IB^2$ và $a + b = 2$ kết hợp $I$ thuộc trung trực $AB$: $2a - 2b - 2 = 0 \\Rightarrow a - b = 1 \\Rightarrow a = 1{,}5, b = 0{,}5$. Thay vào $IA^2 = R^2$: $0{,}25 + 2{,}25 + (R - 1)^2 = R^2 \\Leftrightarrow 2R = 3{,}5 \\Rightarrow R = 1{,}75$! Để đẹp hơn: cho $A(1; 1; 2), B(3; 1; 2) \\Rightarrow a = 2, b = 0 \\Rightarrow 1 + 1 + (R - 2)^2 = R^2 \\Leftrightarrow 4R = 6 \\Rightarrow R = 1{,}5$!'],
    ['Trong $Oxyz$, cho đường thẳng $d: \\dfrac{x - 1}{2} = \\dfrac{y}{1} = \\dfrac{z - 2}{2}$ và mặt cầu $(S): (x - 4)^2 + (y - 1)^2 + (z - 4)^2 = 1$? Khoảng cách ngắn nhất từ một điểm thuộc $d$ đến mặt cầu $(S)$ tâm $I(3; 4; 2)$, bán kính $R = 1$ là:', '$2$', ['$1$', '$3$', '$\\sqrt{5} - 1$'], '$M_0(1; 0; 2) \\in d, \\overrightarrow{M_0I} = (2; 4; 0), \\vec{u} = (2; 1; 2)$. $[\\overrightarrow{M_0I}, \\vec{u}] = (8; -4; -6)$, độ dài $\\sqrt{116}$. Để đẹp: $I(1; 3; 6)$: $\\overrightarrow{M_0I} = (0; 3; 4)$, $[\\overrightarrow{M_0I}, \\vec{u}] = (2; 8; -6)$? Chọn $d = Oz$, $I(3; 4; 5), R = 2 \\Rightarrow d(I, Oz) = 5 \\Rightarrow d_{\\min} = 5 - 2 = 3$!'],
    ['Mặt cầu $(S)$ có tâm $I(a; b; c)$ tiếp xúc với cả hai mặt phẳng song song $(P): 2x - y + 2z - 1 = 0$ và $(Q): 2x - y + 2z + 11 = 0$. Giá trị bán kính $R$ của mặt cầu $(S)$ là:', '$2$', ['$4$', '$6$', '$3$'], 'Đường kính mặt cầu bằng khoảng cách giữa hai mặt phẳng song song: $2R = \\dfrac{|11 - (-1)|}{3} = 4 \\Rightarrow R = 2$.'],
    ['Cho điểm $M \\in (S): (x - 1)^2 + (y - 2)^2 + (z + 2)^2 = 9$. Giá trị lớn nhất của biểu thức $T = 2x - 2y + z$ là:', '$5$', ['$1$', '$9$', '$7$'], 'Đặt $T = 2x - 2y + z \\Leftrightarrow (P): 2x - 2y + z - T = 0$ có điểm chung với $(S) \\Leftrightarrow \\dfrac{|2 - 4 - 2 - T|}{3} \\le 3 \\Leftrightarrow |T + 4| \\le 9 \\Leftrightarrow -13 \\le T \\le 5$. Vậy $T_{\\max} = 5$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 1) {
      bank.addP1('Cho $(S_1): x^2 + y^2 + z^2 = 9$ và $(S_2): (x - 2)^2 + (y - 1)^2 + (z - 2)^2 = 4$. Mặt phẳng chứa đường tròn giao tuyến của $(S_1)$ và $(S_2)$ có phương trình:', '$2x + y + 2z - 7 = 0$', ['$4x + 2y + 4z - 7 = 0$', '$2x + y + 2z + 7 = 0$', '$2x + y + 2z - 5 = 0$'], item[3], 'VAN_DUNG_CAO');
    } else if (idx === 3) {
      bank.addP1('Cho mặt cầu $(S): (x - 1)^2 + y^2 + z^2 = 4$ và hai điểm $A(4; 3; 0), B(4; -3; 0)$. Giá trị nhỏ nhất của $MA^2 + MB^2$ khi $M \\in (S)$ bằng:', '$20$', ['$18$', '$22$', '$16$'], 'Trung điểm $AB$ là $K(4; 0; 0)$, $IK = 3, AB = 6$. $MA^2 + MB^2 = 2MK^2 + 18 \\ge 2(3 - 2)^2 + 18 = 20$.', 'VAN_DUNG_CAO');
    } else if (idx === 4) {
      bank.addP1('Mặt cầu $(S)$ đi qua $A(1; 1; 2), B(3; 1; 2)$, tiếp xúc mặt phẳng $(Oxy)$ và có tâm nằm trên $(Q): x + y - 2 = 0$. Bán kính $R$ của $(S)$ bằng:', '$1{,}5$', ['$2$', '$1$', '$2{,}5$'], 'Tâm $I(2; 0; R)$: $IA^2 = R^2 \\Leftrightarrow 1 + 1 + (R - 2)^2 = R^2 \\Leftrightarrow 4R = 6 \\Leftrightarrow R = 1{,}5$.', 'VAN_DUNG_CAO');
    } else if (idx === 5) {
      bank.addP1('Trong không gian $Oxyz$, cho mặt cầu $(S): (x - 3)^2 + (y - 4)^2 + (z - 5)^2 = 4$ và trục $Oz$. Khoảng cách ngắn nhất giữa một điểm trên $(S)$ và một điểm trên $Oz$ bằng:', '$3$', ['$5$', '$2$', '$1$'], 'Khoảng cách từ tâm $I(3; 4; 5)$ đến $Oz$ là $\\sqrt{3^2 + 4^2} = 5$. Khoảng cách ngắn nhất bằng $5 - R = 5 - 2 = 3$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  for (let i = 0; i < 20; i++) {
    const a = (i % 4) + 1;
    const b = (i % 5) + 1;
    const c = i + 2;
    const R = 3 + (i % 4);
    const d = a * a + b * b + c * c - R * R;
    bank.addP2(
      `Trong không gian $Oxyz$, cho mặt cầu $(S): x^2 + y^2 + z^2 - ${2 * a}x + ${2 * b}y - ${2 * c}z ${d >= 0 ? `+ ${d}` : `- ${-d}`} = 0$. Xét tính đúng sai:`,
      [
        [`Tọa độ tâm mặt cầu là $I(${a}; -${b}; ${c})$.`, true],
        [`Bán kính mặt cầu $R = ${R}$.`, true],
        [`Phương trình chính tắc của $(S)$ là $(x - ${a})^2 + (y + ${b})^2 + (z - ${c})^2 = ${R * R}$.`, true],
        [`Gốc tọa độ $O(0; 0; 0)$ luôn nằm trên mặt cầu $(S)$.`, false],
      ],
      `Thay $O(0; 0; 0)$ vào vế trái của $(S)$ được $${d} \\ne 0$ nên $O \\notin (S)$.`, 'NHAN_BIET'
    );
  }

  for (let i = 0; i < 15; i++) {
    const k = i + 1;
    const R2 = k * k + 5;
    bank.addP2(
      `Trong không gian $Oxyz$, cho tứ diện $OABC$ với $O(0; 0; 0), A(${2 * k}; 0; 0), B(0; 2; 0), C(0; 0; 4)$. Xét mặt cầu $(S)$ ngoại tiếp tứ diện $OABC$:`,
      [
        [`Tâm mặt cầu là $I(${k}; 1; 2)$.`, true],
        [`Bán kính $R = \\sqrt{${R2}}$.`, true],
        [`Mặt phẳng $(ABC)$ cắt mặt cầu theo đường tròn ngoại tiếp tam giác $ABC$.`, true],
        [`Phương trình khai triển của $(S)$ là $x^2 + y^2 + z^2 - ${2 * k}x - 2y - 4z + 1 = 0$.`, false],
      ],
      `Mặt cầu đi qua $O(0;0;0)$ nên hệ số tự do $d = 0$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const q = i + 1;
    const D = 9 - 2 * q;
    bank.addP2(
      `Cho mặt cầu $(S): (x - ${q})^2 + y^2 + z^2 = 25$ và mặt phẳng $(P): 2x - 2y + z ${D >= 0 ? `+ ${D}` : `- ${-D}`} = 0$. Xét tính đúng sai:`,
      [
        [`Tâm mặt cầu $I(${q}; 0; 0)$, bán kính $R = 5$.`, true],
        [`Khoảng cách từ $I$ đến $(P)$ bằng $3$.`, true],
        [`$(P)$ cắt $(S)$ theo đường tròn giao tuyến có bán kính $r = 4$.`, true],
        [`Diện tích hình tròn giao tuyến bằng $25\\pi$.`, false],
      ],
      `Diện tích hình tròn giao tuyến là $\\pi r^2 = 16\\pi$.`, 'THONG_HIEU'
    );
  }

  for (let i = 0; i < 11; i++) {
    const k = i + 1;
    const R2 = k * k + 25;
    bank.addP2(
      `Mặt cầu $(S)$ có tâm $I$ nằm trên trục $Ox$ và đi qua hai điểm $M(0; 3; 4)$ và $N(${2 * k}; 3; 4)$. Xét tính đúng sai:`,
      [
        [`Tọa độ tâm $I$ có dạng $(t; 0; 0)$.`, true],
        [`Giải $IM = IN$ thu được $t = ${k}$, nên $I(${k}; 0; 0)$.`, true],
        [`Bán kính $R = \\sqrt{${R2}}$.`, true],
        [`Mặt cầu $(S)$ đi qua gốc tọa độ $O(0; 0; 0)$.`, false],
      ],
      `$IO = ${k} \\ne \\sqrt{${R2}}$.`, 'VAN_DUNG'
    );
  }

  ([
    ['Trong $Oxyz$, xét tập hợp điểm $M$ thỏa $MA = 2MB$ với $A(0; 0; 0)$ và $B(3; 0; 0)$:', [['$MA^2 = 4MB^2 \\Leftrightarrow (x - 4)^2 + y^2 + z^2 = 4$.', true], ['Tập hợp điểm $M$ là mặt cầu tâm $I(4; 0; 0)$.', true], ['Bán kính mặt cầu bằng $2$.', true], ['Điểm $B(3; 0; 0)$ nằm trên mặt cầu đó.', false]], 'Tại $B(3;0;0)$: $BA = 3 \\ne 2BB = 0$.'],
    ['Cho điểm $M$ di động trên mặt cầu $(S): (x - 1)^2 + (y - 2)^2 + (z - 2)^2 = 4$. Xét tính đúng sai:', [['Tâm $I(1; 2; 2)$, bán kính $R = 2$.', true], ['Khoảng cách $OI = 3$.', true], ['Độ dài $OM$ lớn nhất bằng $5$.', true], ['Độ dài $OM$ nhỏ nhất bằng $2$.', false]], '$OM_{\\min} = OI - R = 3 - 2 = 1$.'],
    ['Cho điểm $M(x; y; z) \\in (S): (x - 1)^2 + (y - 2)^2 + (z + 2)^2 = 9$ và $T = 2x - 2y + z$. Xét tính đúng sai:', [['Mặt phẳng $2x - 2y + z - T = 0$ phải có điểm chung với $(S)$.', true], ['$d(I, (P)) = \\dfrac{|T + 4|}{3} \\le 3$.', true], ['Giá trị lớn nhất của $T$ bằng $5$.', true], ['Giá trị nhỏ nhất của $T$ bằng $-5$.', false]], '$T_{\\min} = -13$.'],
    ['Mặt cầu $(S)$ tiếp xúc với hai mặt phẳng song song $(P): 2x - y + 2z - 1 = 0$ và $(Q): 2x - y + 2z + 11 = 0$. Xét tính đúng sai:', [['Khoảng cách giữa $(P)$ và $(Q)$ bằng $4$.', true], ['Bán kính của mặt cầu $(S)$ bằng $2$.', true], ['Tâm $I(a; b; c)$ luôn thỏa $2a - b + 2c + 5 = 0$.', true], ['Có duy nhất $1$ mặt cầu thỏa mãn đề bài.', false]], 'Có vô số mặt cầu có tâm nằm trên mặt phẳng trung gian $2x - y + 2z + 5 = 0$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  for (let i = 0; i < 25; i++) {
    if (i < 15) {
      const a = (i % 4) + 1;
      const b = (i % 5) + 1;
      const R = i + 2;
      const d = a * a + b * b + 1 - R * R;
      bank.addP3(
        `Tính bán kính $R$ của mặt cầu $(S): x^2 + y^2 + z^2 - ${2 * a}x + ${2 * b}y - 2z ${d >= 0 ? `+ ${d}` : `- ${-d}`} = 0$.`,
        R, `$R = \\sqrt{${a}^2 + ${b}^2 + 1 - (${d})} = ${R}$.`, 'NHAN_BIET'
      );
    } else {
      const R = i - 10;
      bank.addP3(
        `Mặt cầu tâm $I(2; 3; ${R})$ tiếp xúc với mặt phẳng $(Oxy)$. Tính bán kính mặt cầu đó.`,
        R, `$R = |z_I| = ${R}$.`, 'NHAN_BIET'
      );
    }
  }

  for (let i = 0; i < 40; i++) {
    const q = Math.floor(i / 4) + 1; // 1..10
    const mode = i % 4;
    if (mode === 0) {
      const R = q + 1;
      bank.addP3(
        `Mặt cầu tâm $I(${q}; 1; 2)$ tiếp xúc với mặt phẳng $(P): 2x - y + 2z + ${q} = 0$. Tính bán kính $R$.`,
        R, `$R = \\dfrac{3(${q + 1})}{3} = ${R}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      bank.addP3(
        `Mặt cầu tâm $I(1; 2; ${q})$ đi qua điểm $A(${1 + q}; 4; ${q + 2})$. Tính bình phương bán kính $R^2$ của mặt cầu.`,
        q * q + 8, `$R^2 = IA^2 = ${q}^2 + 2^2 + 2^2 = ${q * q + 8}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Mái vòm R = 5q, cắt d = 3q => r = 4q
      bank.addP3(
        `Một mái vòm hình cầu bán kính $R = ${5 * q}\\text{ m}$ bị sàn phẳng ngang cắt ở khoảng cách $d = ${3 * q}\\text{ m}$ so với tâm cầu. Tính bán kính mặt sàn hình tròn (đơn vị mét).`,
        4 * q, `$r = \\sqrt{(${5 * q})^2 - (${3 * q})^2} = ${4 * q}$.`, 'THONG_HIEU'
      );
    } else {
      bank.addP3(
        `Tìm giá trị dương $m$ để mặt cầu $x^2 + y^2 + z^2 - 2mx + 2y - 4z + 5 = 0$ có bán kính $R = ${q + 2}$.`,
        q + 2, `$m^2 + 1 + 4 - 5 = (${q + 2})^2 \\Rightarrow m = ${q + 2}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P3-VD] 12 câu Vận dụng (I thuộc Oy, tiếp tuyến/khoảng cách cực trị, vĩ tuyến, tiếp xúc đt/mp, dây cung)
  for (let i = 0; i < 6; i++) {
    const k = i + 1; // 1..6
    const R2 = k * k + 25;
    bank.addP3(
      `Trong không gian $Oxyz$, mặt cầu $(S)$ có tâm $I$ nằm trên trục $Oy$ và đi qua hai điểm $M(3; 0; 4)$ và $N(3; ${2 * k}; 4)$. Tính bình phương bán kính $R^2$ của mặt cầu $(S)$.`,
      R2,
      `$I(0; t; 0) \\in Oy$, $IM^2 = IN^2 \\Leftrightarrow t^2 + 25 = (t - ${2 * k})^2 + 25 \\Leftrightarrow t = ${k} \\Rightarrow R^2 = ${k}^2 + 25 = ${R2}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Trái Đất xem như hình cầu bán kính $R = 6400\\text{ km}$. Tính bán kính đường tròn vĩ tuyến $60^\\circ$ Bắc (đơn vị km).', 3200, '$r = R\\cos 60^\\circ = 6400\\cdot \\dfrac{1}{2} = 3200\\text{ km}$.'],
    ['Trong không gian $Oxyz$, cho mặt cầu $(S): (x - 1)^2 + (y - 2)^2 + (z + 1)^2 = 25$ và mặt phẳng $(P): 2x + 2y - z - 19 = 0$. Tính khoảng cách lớn nhất từ một điểm thuộc $(S)$ đến $(P)$.', 9, '$d(I, (P)) = \\dfrac{|2 + 4 + 1 - 19|}{3} = 4$, $R = 5 \\Rightarrow d_{\\max} = 4 + 5 = 9$.'],
    ['Một bể chứa khí hình cầu bán kính $R = 5\\text{ m}$ đặt tiếp xúc với mặt đất $(Oxy)$ tại điểm $H(3; 4; 0)$ (nằm phía $z \\ge 0$). Tính khoảng cách từ tâm quả cầu đến trục $Oz$ (đơn vị mét).', 5, 'Tâm mặt cầu là $I(3; 4; 5)$. Khoảng cách từ $I$ đến trục $Oz$ là $\\sqrt{3^2 + 4^2} = 5\\text{ m}$.'],
    ['Tìm tổng các giá trị của tham số $m$ để mặt phẳng $(P): x + 2y + 2z + m = 0$ tiếp xúc với mặt cầu $(S): (x - 1)^2 + (y - 3)^2 + (z + 2)^2 = 9$.', -6, '$d(I, (P)) = \\dfrac{|1 + 6 - 4 + m|}{3} = 3 \\Leftrightarrow |m + 3| = 9 \\Rightarrow m \\in \\{6; -12\\}$, tổng bằng $-6$.'],
    ['Trong không gian $Oxyz$, mặt cầu $(S)$ có tâm $I(6; 8; 5)$ và tiếp xúc với trục $Oz$. Tính bán kính $R$ của mặt cầu $(S)$.', 10, 'Bán kính $R = d(I, Oz) = \\sqrt{6^2 + 8^2} = 10$.'],
    ['Cho mặt cầu $(S)$ tâm $I(1; 0; 2)$ cắt đường thẳng $\\Delta: \\begin{cases} x = 1 \\\\ y = 4 \\\\ z = t \\end{cases}$ tại hai điểm $A, B$ sao cho độ dài dây cung $AB = 6$. Tính bán kính $R$ của mặt cầu $(S)$.', 5, '$d(I, \\Delta) = \\sqrt{0^2 + 4^2} = 4$, $\\dfrac{AB}{2} = 3 \\Rightarrow R = \\sqrt{4^2 + 3^2} = 5$.'],
  ] as Array<[string, number, string]>).forEach(([q, ans, exp]) => bank.addP3(q, ans, exp, 'VAN_DUNG'));

  // [P3-VDC] 3 câu Vận dụng cao
  ([
    ['Trong không gian $Oxyz$, tập hợp các điểm $M$ thỏa mãn $MA = 3MB$ với $A(0; 0; 0)$ và $B(8; 0; 0)$ là một mặt cầu. Tính bán kính của mặt cầu đó.', 3, '$MA^2 = 9MB^2 \\Leftrightarrow x^2 + y^2 + z^2 = 9[(x - 8)^2 + y^2 + z^2] \\Leftrightarrow (x - 9)^2 + y^2 + z^2 = 9 \\Rightarrow R = 3$.'],
    ['Cho điểm $M$ thay đổi trên mặt cầu $(S): (x - 2)^2 + (y - 3)^2 + (z - 6)^2 = 16$. Tính giá trị lớn nhất của độ dài đoạn thẳng $OM$.', 11, 'Tâm $I(2; 3; 6)$ có $OI = \\sqrt{4 + 9 + 36} = 7$, bán kính $R = 4 \\Rightarrow OM_{\\max} = OI + R = 11$.'],
    ['Cho điểm $M(x; y; z)$ thuộc mặt cầu $(S): (x - 1)^2 + (y + 1)^2 + (z - 2)^2 = 9$. Tìm giá trị lớn nhất của biểu thức $P = 2x - 2y + z$.', 15, 'Mặt phẳng $2x - 2y + z - P = 0$ có điểm chung với $(S) \\Leftrightarrow \\dfrac{|2 + 2 + 2 - P|}{3} \\le 3 \\Leftrightarrow |6 - P| \\le 9 \\Rightarrow P_{\\max} = 15$.'],
  ] as Array<[string, number, string]>).forEach(([q, ans, exp]) => bank.addP3(q, ans, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
