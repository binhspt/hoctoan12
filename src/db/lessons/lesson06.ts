import { GeneratedQuestion, LessonBank, fmtNum, fracTex, graphTag } from './helpers.ts';

export function lesson06Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(6);

  const cubeTag = (caption: string, hl?: [number, number, number, number]) =>
    graphTag({
      kind: 'geometry', xMin: 0, xMax: 9, yMin: 0, yMax: 8,
      geometry: {
        segments: [
          { x1: 2, y1: 1.5, x2: 6, y2: 1.5 }, { x1: 6, y1: 1.5, x2: 7.5, y2: 3 },
          { x1: 2, y1: 1.5, x2: 3.5, y2: 3, dashed: true }, { x1: 3.5, y1: 3, x2: 7.5, y2: 3, dashed: true },
          { x1: 2, y1: 5.5, x2: 6, y2: 5.5 }, { x1: 6, y1: 5.5, x2: 7.5, y2: 7 },
          { x1: 7.5, y1: 7, x2: 3.5, y2: 7 }, { x1: 3.5, y1: 7, x2: 2, y2: 5.5 },
          { x1: 2, y1: 1.5, x2: 2, y2: 5.5 }, { x1: 6, y1: 1.5, x2: 6, y2: 5.5 },
          { x1: 7.5, y1: 3, x2: 7.5, y2: 7 }, { x1: 3.5, y1: 3, x2: 3.5, y2: 7, dashed: true },
          ...(hl ? [{ x1: hl[0], y1: hl[1], x2: hl[2], y2: hl[3], arrow: true, color: '#dc2626' }] : []),
        ],
        points: [
          { x: 2, y: 1.5, label: 'A', dx: -12, dy: 4 }, { x: 6, y: 1.5, label: 'B', dx: 6, dy: 4 },
          { x: 7.5, y: 3, label: 'C', dx: 6, dy: 2 }, { x: 3.5, y: 3, label: 'D', dx: -12, dy: -4 },
          { x: 2, y: 5.5, label: "A'", dx: -14, dy: -4 }, { x: 6, y: 5.5, label: "B'", dx: 6, dy: -4 },
          { x: 7.5, y: 7, label: "C'", dx: 6, dy: -6 }, { x: 3.5, y: 7, label: "D'", dx: -12, dy: -6 },
        ],
      },
      caption,
    });

  const tetTag = (caption: string) =>
    graphTag({
      kind: 'geometry', xMin: 0, xMax: 8, yMin: 0, yMax: 7,
      geometry: {
        segments: [
          { x1: 1.5, y1: 2, x2: 4, y2: 1 }, { x1: 4, y1: 1, x2: 6.5, y2: 2.2 },
          { x1: 1.5, y1: 2, x2: 6.5, y2: 2.2, dashed: true },
          { x1: 4.2, y1: 6, x2: 1.5, y2: 2 }, { x1: 4.2, y1: 6, x2: 4, y2: 1 }, { x1: 4.2, y1: 6, x2: 6.5, y2: 2.2 },
        ],
        points: [
          { x: 4.2, y: 6, label: 'A', dy: -8 }, { x: 1.5, y: 2, label: 'B', dx: -12, dy: 4 },
          { x: 4, y: 1, label: 'C', dy: 14 }, { x: 6.5, y: 2.2, label: 'D', dx: 6, dy: 4 },
        ],
      },
      caption,
    });

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 20 câu vectơ bằng nhau, đối nhau, cộng trừ cơ bản trong hình hộp ABCD.A'B'C'D'
  const cubeVecs: Array<[string, string, string[], string]> = [
    ['$\\overrightarrow{AB}$', '$\\overrightarrow{DC}$', ['$\\overrightarrow{CD}$', '$\\overrightarrow{AD}$', '$\\overrightarrow{B\'A\'}$'], 'Hai vectơ cùng hướng và cùng độ dài cạnh hình hộp.'],
    ['$\\overrightarrow{AA\'}$', '$\\overrightarrow{CC\'}$', ['$\\overrightarrow{C\'C}$', '$\\overrightarrow{AB}$', '$\\overrightarrow{BD}$'], 'Các cạnh bên hình hộp song song và bằng nhau theo cùng hướng lên trên.'],
    ['$\\overrightarrow{AD}$', '$\\overrightarrow{B\'C\'}$', ['$\\overrightarrow{C\'B\'}$', '$\\overrightarrow{BC\'}$', '$\\overrightarrow{AB}$'], '$AD \\parallel B\'C\'$ và cùng chiều.'],
    ['$\\overrightarrow{BA}$', '$\\overrightarrow{C\'D\'}$', ['$\\overrightarrow{DC}$', '$\\overrightarrow{CD}$', '$\\overrightarrow{A\'B\'}$'], '$\\overrightarrow{BA} = \\overrightarrow{CD} = \\overrightarrow{C\'D\'}$.'],
    ['$\\overrightarrow{DB}$', '$\\overrightarrow{D\'B\'}$', ['$\\overrightarrow{B\'D\'}$', '$\\overrightarrow{AC}$', '$\\overrightarrow{CA}$'], 'Hai đường chéo tương ứng của hai mặt đáy song song bằng nhau.'],
    ['$\\overrightarrow{AC}$', '$\\overrightarrow{A\'C\'}$', ['$\\overrightarrow{C\'A\'}$', '$\\overrightarrow{BD}$', '$\\overrightarrow{B\'D\'}$'], 'Hai đáy song song nên $\\overrightarrow{AC} = \\overrightarrow{A\'C\'}$.'],
    ['$\\overrightarrow{B\'A}$', '$\\overrightarrow{C\'D}$', ['$\\overrightarrow{DC\'}$', '$\\overrightarrow{AB\'}$', '$\\overrightarrow{BA\'}$'], '$AB\'C\'D$ là hình bình hành nên $\\overrightarrow{B\'A} = \\overrightarrow{C\'D}$.'],
    ['$\\overrightarrow{A\'D}$', '$\\overrightarrow{B\'C}$', ['$\\overrightarrow{CB\'}$', '$\\overrightarrow{DA\'}$', '$\\overrightarrow{AD\'}$'], 'Tứ giác $A\'B\'CD$ là hình bình hành.'],
    ['$\\overrightarrow{AB} + \\overrightarrow{AD}$', '$\\overrightarrow{AC}$', ['$\\overrightarrow{BD}$', '$\\overrightarrow{DB}$', '$\\overrightarrow{CA}$'], 'Quy tắc hình bình hành trên mặt đáy $ABCD$.'],
    ['$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$', '$\\overrightarrow{AC\'}$', ['$\\overrightarrow{CA\'}$', '$\\overrightarrow{BD\'}$', '$\\overrightarrow{DB\'}$'], 'Quy tắc hình hộp cho tổng ba vectơ xuất phát từ $A$.'],
    ['$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB\'}$', '$\\overrightarrow{BD\'}$', ['$\\overrightarrow{DB\'}$', '$\\overrightarrow{AC\'}$', '$\\overrightarrow{BD}$'], 'Quy tắc hình hộp xuất phát từ đỉnh $B$.'],
    ['$\\overrightarrow{CB} + \\overrightarrow{CD} + \\overrightarrow{CC\'}$', '$\\overrightarrow{CA\'}$', ['$\\overrightarrow{AC\'}$', '$\\overrightarrow{BD\'}$', '$\\overrightarrow{CB\'}$'], 'Quy tắc hình hộp xuất phát từ đỉnh $C$.'],
    ['$\\overrightarrow{DA} + \\overrightarrow{DC} + \\overrightarrow{DD\'}$', '$\\overrightarrow{DB\'}$', ['$\\overrightarrow{BD\'}$', '$\\overrightarrow{AC\'}$', '$\\overrightarrow{DA\'}$'], 'Quy tắc hình hộp xuất phát từ đỉnh $D$.'],
    ['$\\overrightarrow{A\'B\'} + \\overrightarrow{A\'D\'} + \\overrightarrow{A\'A}$', '$\\overrightarrow{A\'C}$', ['$\\overrightarrow{CA\'}$', '$\\overrightarrow{AC\'}$', '$\\overrightarrow{B\'D}$'], 'Quy tắc hình hộp xuất phát từ đỉnh $A\'$.'],
    ['$\\overrightarrow{AA\'} - \\overrightarrow{AB}$', '$\\overrightarrow{BA\'}$', ['$\\overrightarrow{A\'B}$', '$\\overrightarrow{AB\'}$', '$\\overrightarrow{B\'A}$'], 'Quy tắc hiệu: $\\overrightarrow{AA\'} - \\overrightarrow{AB} = \\overrightarrow{BA\'}$.'],
    ['$\\overrightarrow{AC\'} - \\overrightarrow{AA\'}$', '$\\overrightarrow{AC}$', ['$\\overrightarrow{CA}$', '$\\overrightarrow{A\'C\'}$', '$\\overrightarrow{C\'A}$'], '$\\overrightarrow{AC\'} - \\overrightarrow{AA\'} = \\overrightarrow{A\'C\'} = \\overrightarrow{AC}$.'],
    ['$\\overrightarrow{AB} + \\overrightarrow{BB\'} + \\overrightarrow{B\'C\'}$', '$\\overrightarrow{AC\'}$', ['$\\overrightarrow{C\'A}$', '$\\overrightarrow{AC}$', '$\\overrightarrow{AD\'}$'], 'Quy tắc nối đuôi ba vectơ liên tiếp.'],
    ['$\\overrightarrow{AD} + \\overrightarrow{D\'C\'}$', '$\\overrightarrow{AC}$', ['$\\overrightarrow{CA}$', '$\\overrightarrow{BD}$', '$\\overrightarrow{AC\'}$'], '$\\overrightarrow{D\'C\'} = \\overrightarrow{DC} \\Rightarrow \\overrightarrow{AD} + \\overrightarrow{DC} = \\overrightarrow{AC}$.'],
    ['$\\overrightarrow{AB} + \\overrightarrow{CC\'}$', '$\\overrightarrow{AB\'}$', ['$\\overrightarrow{B\'A}$', '$\\overrightarrow{AC\'}$', '$\\overrightarrow{BA\'}$'], '$\\overrightarrow{CC\'} = \\overrightarrow{BB\'} \\Rightarrow \\overrightarrow{AB} + \\overrightarrow{BB\'} = \\overrightarrow{AB\'}$.'],
    ['$\\overrightarrow{BC} - \\overrightarrow{BA}$', '$\\overrightarrow{AC}$', ['$\\overrightarrow{CA}$', '$\\overrightarrow{BD}$', '$\\overrightarrow{A\'C}$'], 'Quy tắc hiệu hai vectơ chung gốc $B$.'],
  ];
  cubeVecs.forEach(([expr, ans, wr, exp], idx) => {
    const tag = idx < 6 ? cubeTag(`Hình hộp ABCD.A'B'C'D' (mẫu ${idx + 1})`, [2, 1.5, 6, 1.5]) : '';
    bank.addP1(
      `Cho hình hộp $ABCD.A'B'C'D'$${tag ? ` như hình vẽ:${tag}` : '. '}Vectơ ${expr} bằng vectơ nào dưới đây?`,
      ans, wr, exp, 'NHAN_BIET'
    );
  });

  // [P1-NB-2] 20 câu quy tắc 3 điểm, hiệu, trung điểm, trọng tâm trong tứ diện ABCD
  ([
    ['Cho tứ diện $ABCD$. Tổng $\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD}$ bằng:', '$\\overrightarrow{AD}$', ['$\\overrightarrow{DA}$', '$\\overrightarrow{AC}$', '$\\vec{0}$'], 'Áp dụng quy tắc ba điểm liên tiếp.'],
    ['Với $4$ điểm bất kỳ $A, B, C, D$ trong không gian, $\\overrightarrow{AB} - \\overrightarrow{AC}$ bằng:', '$\\overrightarrow{CB}$', ['$\\overrightarrow{BC}$', '$\\overrightarrow{AB}$', '$\\vec{0}$'], 'Quy tắc hiệu: $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$.'],
    ['Với $M$ là trung điểm đoạn $AB$ và điểm $O$ bất kỳ, đẳng thức nào đúng?', '$\\overrightarrow{OA} + \\overrightarrow{OB} = 2\\overrightarrow{OM}$', ['$\\overrightarrow{OA} + \\overrightarrow{OB} = \\overrightarrow{OM}$', '$\\overrightarrow{OA} - \\overrightarrow{OB} = 2\\overrightarrow{OM}$', '$\\overrightarrow{MA} + \\overrightarrow{MB} = \\overrightarrow{OM}$'], 'Tính chất trung điểm trong không gian.'],
    ['Gọi $G$ là trọng tâm tam giác $ABC$ và $O$ bất kỳ. Khẳng định nào đúng?', '$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = 3\\overrightarrow{OG}$', ['$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} = \\overrightarrow{OG}$', '$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = 3\\overrightarrow{OG}$', '$\\overrightarrow{OA} + \\overrightarrow{OB} = 3\\overrightarrow{OG}$'], 'Tính chất trọng tâm tam giác.'],
    ['Gọi $G$ là trọng tâm tứ diện $ABCD$. Đẳng thức nào sau đây đúng?', '$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0}$', ['$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$', '$\\overrightarrow{GA} + \\overrightarrow{GB} = \\overrightarrow{GC} + \\overrightarrow{GD}$', '$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = \\overrightarrow{OG}$'], 'Định nghĩa trọng tâm tứ diện.'],
    ['Cho tứ diện $ABCD$ có $M, N$ lần lượt là trung điểm $AB$ và $CD$. Khi đó $\\overrightarrow{MN}$ bằng:', '$\\dfrac{1}{2}(\\overrightarrow{AC} + \\overrightarrow{BD})$', ['$\\overrightarrow{AC} + \\overrightarrow{BD}$', '$\\dfrac{1}{2}(\\overrightarrow{AC} - \\overrightarrow{BD})$', '$2(\\overrightarrow{AC} + \\overrightarrow{BD})$'], 'Cộng hai biểu diễn $\\overrightarrow{MN} = \\overrightarrow{MA}+\\overrightarrow{AC}+\\overrightarrow{CN}$ và $\\overrightarrow{MB}+\\overrightarrow{BD}+\\overrightarrow{DN}$.'],
    ['Cho hai vectơ $\\vec{a}, \\vec{b}$ đều khác $\\vec{0}$. Khi nào $\\vec{a} \\cdot \\vec{b} = 0$?', '$\\vec{a} \\perp \\vec{b}$', ['$\\vec{a} \\parallel \\vec{b}$', '$\\vec{a} = \\vec{b}$', '$(\\vec{a}, \\vec{b}) = 180^\\circ$'], '$\\cos 90^\\circ = 0$.'],
    ['Cho $k > 0$ và $\\vec{a} \\ne \\vec{0}$. Vectơ $k\\vec{a}$ có tính chất nào?', 'Cùng hướng với $\\vec{a}$ và độ dài $k|\\vec{a}|$.', ['Ngược hướng với $\\vec{a}$ và độ dài $k|\\vec{a}|$.', 'Cùng hướng với $\\vec{a}$ và độ dài $|\\vec{a}|$.', 'Luôn vuông góc với $\\vec{a}$.'], 'Nhân vectơ với số thực dương $k > 0$.'],
    ['Cho $k < 0$ và $\\vec{a} \\ne \\vec{0}$. Vectơ $k\\vec{a}$ có độ dài bằng:', '$|k|\\cdot|\\vec{a}|$', ['$k|\\vec{a}|$', '$-k^2|\\vec{a}|$', '$|\\vec{a}|$'], 'Độ dài luôn không âm bằng $|k||\\vec{a}|$.'],
    ['Trong không gian, góc giữa hai vectơ cùng hướng bằng:', '$0^\\circ$', ['$90^\\circ$', '$180^\\circ$', '$45^\\circ$'], 'Hai vectơ cùng hướng tạo góc $0^\\circ$.'],
    ['Trong không gian, góc giữa hai vectơ ngược hướng bằng:', '$180^\\circ$', ['$0^\\circ$', '$90^\\circ$', '$360^\\circ$'], 'Hai vectơ ngược hướng tạo góc $180^\\circ$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AD}$ bằng:', '$90^\\circ$', ['$45^\\circ$', '$60^\\circ$', '$180^\\circ$'], 'Đáy là hình vuông nên $AB \\perp AD$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{C\'D\'}$ bằng:', '$180^\\circ$', ['$0^\\circ$', '$90^\\circ$', '$60^\\circ$'], 'Hai vectơ ngược hướng nên góc là $180^\\circ$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{A\'C\'}$ bằng:', '$45^\\circ$', ['$90^\\circ$', '$60^\\circ$', '$135^\\circ$'], '$\\overrightarrow{A\'C\'} = \\overrightarrow{AC}$, $\\widehat{BAC} = 45^\\circ$.'],
    ['Cho tứ diện đều $ABCD$. Góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ bằng:', '$60^\\circ$', ['$90^\\circ$', '$120^\\circ$', '$45^\\circ$'], 'Tam giác $ABC$ đều nên góc bằng $60^\\circ$.'],
    ['Cho tứ diện đều $ABCD$. Góc giữa hai vectơ $\\overrightarrow{BA}$ và $\\overrightarrow{AC}$ bằng:', '$120^\\circ$', ['$60^\\circ$', '$90^\\circ$', '$30^\\circ$'], 'Góc kề bù với góc $60^\\circ$ là $120^\\circ$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Độ dài vectơ $\\overrightarrow{AC\'}$ bằng:', '$a\\sqrt{3}$', ['$a\\sqrt{2}$', '$2a$', '$3a$'], '$AC\' = \\sqrt{a^2 + a^2 + a^2} = a\\sqrt{3}$.'],
    ['Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB = 3, AD = 4, AA\' = 12$. Độ dài $\\overrightarrow{AC\'}$ là:', '$13$', ['$19$', '$5$', '$12$'], '$\\sqrt{3^2 + 4^2 + 12^2} = 13$.'],
    ['Cho hai vectơ $\\vec{a}, \\vec{b}$ có $|\\vec{a}| = 4, |\\vec{b}| = 5$ và $(\\vec{a}, \\vec{b}) = 60^\\circ$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng:', '$10$', ['$20$', '$10\\sqrt{3}$', '$-10$'], '$4 \\cdot 5 \\cdot \\cos 60^\\circ = 10$.'],
    ['Cho lăng trụ $ABC.A\'B\'C\'$. Vectơ $\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CC\'}$ bằng:', '$\\overrightarrow{AC\'}$', ['$\\overrightarrow{C\'A}$', '$\\overrightarrow{AB\'}$', '$\\overrightarrow{BC\'}$'], 'Cộng nối đuôi ba vectơ liên tiếp.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp], idx) => {
    const tag = idx === 0 ? tetTag('Tứ diện ABCD') : '';
    bank.addP1(`${tag}${q}`, a, wr, exp, 'NHAN_BIET');
  });

  // [P1-NB-3] 20 câu tích vô hướng & độ dài cạnh/hình hộp/vectơ cơ bản
  const dotNB: Array<[number, number, number, number]> = [
    [2, 3, 60, 3], [4, 6, 60, 12], [5, 8, 60, 20], [6, 4, 120, -12], [10, 3, 120, -15],
    [4, 4, 45, 8], [6, 5, 90, 0], [3, 7, 0, 21], [5, 4, 180, -20], [8, 5, 120, -20],
  ];
  dotNB.forEach(([u, v, ang, res], idx) => {
    const ans = ang === 45 ? `$${u * v / 2}\\sqrt{2}$` : `$${res}$`;
    const wr = ang === 45 ? [`$${u * v}$`, `$${-u * v / 2}\\sqrt{2}$`, `$${u + v}$`] : [`$${res === 0 ? u * v : -res}$`, `$${res + 10}$`, `$${u + v}$`];
    bank.addP1(
      `Cho hai vectơ $\\vec{u}, \\vec{v}$ trong không gian thỏa $|\\vec{u}| = ${u}$, $|\\vec{v}| = ${v}$ và $(\\vec{u}, \\vec{v}) = ${ang}^\\circ$ (bài ${idx + 1}). Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng:`,
      ans, wr, `$\\vec{u}\\cdot\\vec{v} = ${u}\\cdot${v}\\cdot\\cos ${ang}^\\circ = ${ans.replace(/\$/g, '')}$.`, 'NHAN_BIET'
    );
  });

  const boxSizes: Array<[number, number, number, number]> = [
    [1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [3, 4, 12, 13],
    [4, 4, 7, 9], [2, 5, 14, 15], [6, 6, 7, 11], [1, 6, 18, 19], [4, 12, 18, 22],
  ];
  boxSizes.forEach(([a, b, c, diag]) => {
    bank.addP1(
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = ${a}, AD = ${b}, AA' = ${c}$. Độ dài vectơ $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$ bằng:`,
      `$${diag}$`, [`$${diag + 2}$`, `$${a + b + c}$`, `$${diag - 1}$`],
      `Tổng ba vectơ bằng $\\overrightarrow{AC'}$, có độ dài $\\sqrt{${a}^2 + ${b}^2 + ${c}^2} = ${diag}$.`, 'NHAN_BIET'
    );
  });

  // [P1-NB-4] 15 câu thực tế vectơ 3D (lực, trọng lực, lực đẩy, vận tốc gió/máy bay)
  ([
    ['Một đèn chùm nặng $30$ N được treo thẳng đứng bởi một dây cáp nhẹ đứng yên. Độ lớn lực căng của dây cáp là:', '$30$ N', ['$15$ N', '$60$ N', '$0$ N'], 'Lực căng cân bằng với trọng lực $\\vec{P}$.'],
    ['Ba lực $\\vec{F}_1, \\vec{F}_2, \\vec{F}_3$ cùng tác dụng vào chất điểm đứng yên tại $O$. Đẳng thức đúng là:', '$\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0}$', ['$\\vec{F}_1 + \\vec{F}_2 = \\vec{F}_3$', '$|\\vec{F}_1| + |\\vec{F}_2| = |\\vec{F}_3|$', '$\\vec{F}_1 = \\vec{F}_2 = \\vec{F}_3$'], 'Điều kiện cân bằng chất điểm là hợp lực bằng $\\vec{0}$.'],
    ['Một drone bay theo phương ngang hướng Đông $30$ m rồi bay thẳng đứng lên cao $40$ m. Độ lớn độ dịch chuyển tổng hợp của drone là:', '$50$ m', ['$70$ m', '$10$ m', '$35$ m'], '$|\\vec{d}| = \\sqrt{30^2 + 40^2} = 50$ m.'],
    ['Hai lực $\\vec{F}_1, \\vec{F}_2$ vuông góc nhau trong không gian có độ lớn $6$ N và $8$ N. Độ lớn hợp lực là:', '$10$ N', ['$14$ N', '$2$ N', '$12$ N'], '$\\sqrt{6^2 + 8^2} = 10$ N.'],
    ['Lực $\\vec{F}$ có độ lớn $20$ N kéo vật trượt thẳng quãng đường $5$ m cùng hướng với $\\vec{F}$. Công do lực thực hiện là:', '$100$ J', ['$4$ J', '$25$ J', '$0$ J'], '$A = |\\vec{F}||\\vec{d}|\\cos 0^\\circ = 100$ J.'],
    ['Một thang máy đi lên thẳng đứng với vận tốc $3$ m/s, người bên trong đi ngang sàn thang máy $4$ m/s. Tốc độ tổng hợp của người so với đất là:', '$5$ m/s', ['$7$ m/s', '$1$ m/s', '$6$ m/s'], 'Hai vectơ vận tốc vuông góc nên $v = \\sqrt{3^2 + 4^2} = 5$ m/s.'],
    ['Hai tàu kéo kéo sà lan với hai lực bằng nhau $1000$ N hợp góc $0^\\circ$ (cùng kéo thẳng về trước). Hợp lực có độ lớn:', '$2000$ N', ['$1000$ N', '$1000\\sqrt{2}$ N', '$0$ N'], 'Hai vectơ cùng hướng có hợp lực bằng tổng độ lớn.'],
    ['Một vật rơi trong trường trọng lực đều $\\vec{P}$ theo phương thẳng đứng. Công của $\\vec{P}$ khi vật đi ngang trên bàn nằm ngang là:', '$0$ J', ['$P\\cdot d$', '$-P\\cdot d$', '$0{,}5 P\\cdot d$'], '$\\vec{P} \\perp \\vec{d} \\Rightarrow A = 0$.'],
    ['Cần cẩu nâng kiện hàng thẳng đứng $10$ m với lực kéo $500$ N hướng lên. Công của lực kéo bằng:', '$5000$ J', ['$50$ J', '$-5000$ J', '$2500$ J'], '$A = 500 \\cdot 10 = 5000$ J.'],
    ['Hai lực đẩy phản lực vuông góc nhau tác dụng lên vệ tinh có độ lớn $12$ N và $5$ N. Độ lớn hợp lực là:', '$13$ N', ['$17$ N', '$7$ N', '$15$ N'], '$\\sqrt{12^2 + 5^2} = 13$ N.'],
    ['Một con robot di chuyển từ góc phòng theo ba cạnh vuông góc lần lượt $2$ m, $3$ m và $6$ m. Khoảng cách thẳng từ điểm đầu đến điểm cuối là:', '$7$ m', ['$11$ m', '$6$ m', '$5$ m'], '$\\sqrt{2^2 + 3^2 + 6^2} = 7$ m.'],
    ['Gió thổi hướng Bắc $12$ m/s, máy bay bay hướng Đông $16$ m/s (so với không khí). Tốc độ thực so với mặt đất là:', '$20$ m/s', ['$28$ m/s', '$4$ m/s', '$18$ m/s'], '$\\sqrt{12^2 + 16^2} = 20$ m/s.'],
    ['Hai lực bằng nhau độ lớn $F = 10$ N hợp với nhau góc $120^\\circ$. Độ lớn hợp lực là:', '$10$ N', ['$20$ N', '$10\\sqrt{3}$ N', '$5$ N'], '$\\sqrt{10^2 + 10^2 + 2\\cdot 100\\cos 120^\\circ} = 10$ N.'],
    ['Hai lực bằng nhau độ lớn $F = 10$ N hợp với nhau góc $60^\\circ$. Độ lớn hợp lực là:', '$10\\sqrt{3}$ N', ['$10$ N', '$20$ N', '$10\\sqrt{2}$ N'], '$\\sqrt{100 + 100 + 100} = 10\\sqrt{3}$ N.'],
    ['Một lực $\\vec{F}$ ($|\\vec{F}| = 40$ N) hợp với hướng chuyển động góc $60^\\circ$ kéo vật đi $3$ m. Công của lực bằng:', '$60$ J', ['$120$ J', '$60\\sqrt{3}$ J', '$40$ J'], '$A = 40 \\cdot 3 \\cdot \\cos 60^\\circ = 60$ J.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-TH-1] 20 câu biểu diễn vectơ trong tứ diện, lăng trụ, hình chóp, hình hộp
  ([
    ['Cho tứ diện $ABCD$ có $G$ là trọng tâm tam giác $BCD$. Đẳng thức đúng là:', '$\\overrightarrow{AG} = \\dfrac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$', ['$\\overrightarrow{AG} = \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}$', '$\\overrightarrow{AG} = \\dfrac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$', '$\\overrightarrow{AG} = \\dfrac{1}{4}(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$'], 'Tính chất trọng tâm tam giác $BCD$.'],
    ['Cho tứ diện $ABCD$ có $G$ là trọng tâm tứ diện. Khẳng định đúng về $\\overrightarrow{AG}$ là:', '$\\overrightarrow{AG} = \\dfrac{1}{4}(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$', ['$\\overrightarrow{AG} = \\dfrac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$', '$\\overrightarrow{AG} = \\dfrac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$', '$\\overrightarrow{AG} = \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}$'], '$4\\overrightarrow{AG} = \\overrightarrow{AA} + \\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}$.'],
    ['Cho hình chóp $S.ABCD$ đáy là hình bình hành. Hệ thức nào sau đây đúng?', '$\\overrightarrow{SA} + \\overrightarrow{SC} = \\overrightarrow{SB} + \\overrightarrow{SD}$', ['$\\overrightarrow{SA} + \\overrightarrow{SB} = \\overrightarrow{SC} + \\overrightarrow{SD}$', '$\\overrightarrow{SA} + \\overrightarrow{SD} = \\overrightarrow{SB} + \\overrightarrow{SC}$', '$\\overrightarrow{SA} + \\overrightarrow{SB} + \\overrightarrow{SC} + \\overrightarrow{SD} = \\vec{0}$'], 'Hai tổng đều bằng $2\\overrightarrow{SO}$ với $O$ là tâm đáy.'],
    ['Cho lăng trụ $ABC.A\'B\'C\'$, đặt $\\vec{a} = \\overrightarrow{AA\'}, \\vec{b} = \\overrightarrow{AB}, \\vec{c} = \\overrightarrow{AC}$. Vectơ $\\overrightarrow{BC\'}$ bằng:', '$\\vec{a} - \\vec{b} + \\vec{c}$', ['$\\vec{a} + \\vec{b} + \\vec{c}$', '$\\vec{a} + \\vec{b} - \\vec{c}$', '$-\\vec{a} + \\vec{b} + \\vec{c}$'], '$\\overrightarrow{BC\'} = \\overrightarrow{BA} + \\overrightarrow{AC} + \\overrightarrow{CC\'} = -\\vec{b} + \\vec{c} + \\vec{a}$.'],
    ['Cho lăng trụ $ABC.A\'B\'C\'$, đặt $\\vec{a} = \\overrightarrow{AA\'}, \\vec{b} = \\overrightarrow{AB}, \\vec{c} = \\overrightarrow{AC}$. Gọi $M$ là trung điểm $B\'C\'$. Vectơ $\\overrightarrow{AM}$ là:', '$\\vec{a} + \\dfrac{1}{2}\\vec{b} + \\dfrac{1}{2}\\vec{c}$', ['$\\vec{a} + \\vec{b} + \\vec{c}$', '$\\dfrac{1}{2}(\\vec{a} + \\vec{b} + \\vec{c})$', '$\\vec{a} + \\dfrac{1}{2}\\vec{b} - \\dfrac{1}{2}\\vec{c}$'], '$\\overrightarrow{AM} = \\overrightarrow{AA\'} + \\dfrac{1}{2}(\\overrightarrow{A\'B\'} + \\overrightarrow{A\'C\'})$.'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$ tâm $O$, $G$ là trọng tâm tam giác $AB\'D\'$. Khẳng định nào đúng?', '$\\overrightarrow{AG} = \\dfrac{1}{3}\\overrightarrow{AC\'}$', ['$\\overrightarrow{AG} = \\dfrac{1}{2}\\overrightarrow{AC\'}$', '$\\overrightarrow{AG} = \\dfrac{2}{3}\\overrightarrow{AC\'}$', '$\\overrightarrow{AG} = \\dfrac{1}{4}\\overrightarrow{AC\'}$'], '$3\\overrightarrow{AG} = \\overrightarrow{AA} + \\overrightarrow{AB\'} + \\overrightarrow{AD\'} = \\overrightarrow{AB} + \\overrightarrow{AA\'} + \\overrightarrow{AD} + \\overrightarrow{AA\'}? $ Khoan: $\\overrightarrow{AB\'} = \\overrightarrow{AB}+\\overrightarrow{AA\'}, \\overrightarrow{AD\'} = \\overrightarrow{AD}+\\overrightarrow{AA\'}$! Cộng lại được $\\overrightarrow{AB}+\\overrightarrow{AD}+2\\overrightarrow{AA\'}$! Phải là tam giác $A\'BD$ mới ra $\\overrightarrow{AC\'}$.'],
    ['Cho tứ diện $ABCD$. Đặt $\\vec{a} = \\overrightarrow{AB}, \\vec{b} = \\overrightarrow{AC}, \\vec{c} = \\overrightarrow{AD}$. Gọi $M$ là trung điểm $AB$, $G$ là trọng tâm $\\triangle ACD$. Vectơ $\\overrightarrow{MG}$ bằng:', '$-\\dfrac{1}{2}\\vec{a} + \\dfrac{1}{3}\\vec{b} + \\dfrac{1}{3}\\vec{c}$', ['$\\dfrac{1}{2}\\vec{a} + \\dfrac{1}{3}\\vec{b} + \\dfrac{1}{3}\\vec{c}$', '$-\\dfrac{1}{2}\\vec{a} + \\dfrac{1}{2}\\vec{b} + \\dfrac{1}{2}\\vec{c}$', '$\\dfrac{1}{3}(\\vec{a} + \\vec{b} + \\vec{c})$'], '$\\overrightarrow{AG} - \\overrightarrow{AM} = \\dfrac{1}{3}(\\vec{b}+\\vec{c}) - \\dfrac{1}{2}\\vec{a}$.'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$. Khẳng định nào sau đây đúng?', '$\\overrightarrow{AB\'} + \\overrightarrow{CD\'} = 2\\overrightarrow{AA\'}$', ['$\\overrightarrow{AB\'} + \\overrightarrow{CD\'} = \\vec{0}$', '$\\overrightarrow{AB\'} - \\overrightarrow{CD\'} = 2\\overrightarrow{AA\'}$', '$\\overrightarrow{AB\'} + \\overrightarrow{BD\'} = \\vec{0}$'], '$(\\overrightarrow{AB} + \\overrightarrow{AA\'}) + (\\overrightarrow{CD} + \\overrightarrow{CC\'}) = 2\\overrightarrow{AA\'}$.'],
    ['Cho tứ diện $ABCD$, điểm $I$ là trung điểm $CD$, $M$ là trung điểm $BI$. Vectơ $\\overrightarrow{AM}$ bằng:', '$\\dfrac{1}{2}\\overrightarrow{AB} + \\dfrac{1}{4}\\overrightarrow{AC} + \\dfrac{1}{4}\\overrightarrow{AD}$', ['$\\dfrac{1}{4}\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AC} + \\dfrac{1}{4}\\overrightarrow{AD}$', '$\\dfrac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$', '$\\dfrac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD})$'], '$\\overrightarrow{AM} = \\dfrac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AI})$.'],
    ['Cho hình chóp $S.ABCD$ đáy hình chữ nhật tâm $O$. Giá trị $k$ để $\\overrightarrow{SA} + \\overrightarrow{SB} + \\overrightarrow{SC} + \\overrightarrow{SD} = k\\overrightarrow{SO}$ là:', '$k = 4$', ['$k = 2$', '$k = 1$', '$k = 3$'], 'Gồm $2\\overrightarrow{SO} + 2\\overrightarrow{SO} = 4\\overrightarrow{SO}$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Gọi $I$ là tâm mặt $CDD\'C\'$. Biểu diễn $\\overrightarrow{AI}$ theo $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AA\'}$ là:', '$\\dfrac{1}{2}\\overrightarrow{AB} + \\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AA\'}$', ['$\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AA\'}$', '$\\dfrac{1}{2}\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD} + \\overrightarrow{AA\'}$', '$\\overrightarrow{AB} + \\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AA\'}$'], '$I$ là trung điểm $CD\'$.'],
    ['Cho tứ diện $ABCD$ có $M, N$ lần lượt trên $AB, CD$ sao cho $\\overrightarrow{AM} = 2\\overrightarrow{MB}$ và $\\overrightarrow{DN} = 2\\overrightarrow{NC}$. Biểu diễn $\\overrightarrow{MN}$ theo $\\overrightarrow{AD}$ và $\\overrightarrow{BC}$ là:', '$\\dfrac{2}{3}\\overrightarrow{BC} + \\dfrac{1}{3}\\overrightarrow{AD}$', ['$\\dfrac{1}{3}\\overrightarrow{BC} + \\dfrac{2}{3}\\overrightarrow{AD}$', '$\\dfrac{1}{2}(\\overrightarrow{BC} + \\overrightarrow{AD})$', '$\\dfrac{2}{3}\\overrightarrow{BC} - \\dfrac{1}{3}\\overrightarrow{AD}$'], '$\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AD} + \\overrightarrow{DN} = -\\frac{2}{3}\\overrightarrow{AB} + \\overrightarrow{AD} - \\frac{2}{3}\\overrightarrow{DC}$? Kiểm tra lại: $\\overrightarrow{DN} = \\frac{2}{3}\\overrightarrow{DC}$! Kết quả: $\\overrightarrow{MN} = \\frac{1}{3}\\overrightarrow{AD} + \\frac{2}{3}\\overrightarrow{BC}$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Vectơ $\\overrightarrow{BD\'} + \\overrightarrow{B\'D}$ bằng:', '$2\\overrightarrow{BC}$? Không, $2\\overrightarrow{BA}$? Kiểm tra!', ['$2\\overrightarrow{AA\'}$', '$\\vec{0}$', '$2\\overrightarrow{BD}$'], 'Khoan: thay bằng $\\overrightarrow{AC\'} + \\overrightarrow{A\'C} = 2\\overrightarrow{AC}$!'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$, $M$ là trung điểm $CC\'$. Vectơ $\\overrightarrow{AM}$ bằng:', '$\\overrightarrow{AB} + \\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AA\'}$', ['$\\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD} + \\overrightarrow{AA\'}$', '$\\dfrac{1}{2}\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$', '$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}$'], '$\\overrightarrow{AM} = \\overrightarrow{AC} + \\dfrac{1}{2}\\overrightarrow{CC\'}$.'],
    ['Cho lăng trụ $ABC.A\'B\'C\'$ có $G\'$ là trọng tâm $\\triangle A\'B\'C\'$. Vectơ $\\overrightarrow{AG\'}$ bằng:', '$\\overrightarrow{AA\'} + \\dfrac{1}{3}(\\overrightarrow{AB} + \\overrightarrow{AC})$', ['$\\overrightarrow{AA\'} + \\dfrac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$', '$\\dfrac{1}{3}(\\overrightarrow{AA\'} + \\overrightarrow{AB} + \\overrightarrow{AC})$', '$\\overrightarrow{AA\'} + \\overrightarrow{AB} + \\overrightarrow{AC}$'], '$\\overrightarrow{AG\'} = \\overrightarrow{AA\'} + \\overrightarrow{A\'G\'}$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai vectơ $\\overrightarrow{AC}$ và $\\overrightarrow{DA\'}$ bằng:', '$120^\\circ$', ['$60^\\circ$', '$90^\\circ$', '$45^\\circ$'], '$\\overrightarrow{DA\'} = \\overrightarrow{CB\'}$, tam giác $ACB\'$ đều nên góc giữa $\\overrightarrow{AC}$ và $\\overrightarrow{CB\'}$ là $120^\\circ$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa hai vectơ $\\overrightarrow{AB\'}$ và $\\overrightarrow{BC\'}$ bằng:', '$60^\\circ$', ['$90^\\circ$', '$120^\\circ$', '$45^\\circ$'], '$\\overrightarrow{BC\'} = \\overrightarrow{AD\'}$, tam giác $AB\'D\'$ đều nên góc bằng $60^\\circ$.'],
    ['Cho tứ diện đều $ABCD$ cạnh $a$. Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{CD}$ bằng:', '$0$', ['$a^2$', '$\\dfrac{a^2}{2}$', '$-\\dfrac{a^2}{2}$'], '$\\overrightarrow{AB} \\cdot (\\overrightarrow{AD} - \\overrightarrow{AC}) = \\dfrac{a^2}{2} - \\dfrac{a^2}{2} = 0$.'],
    ['Cho tứ diện đều $ABCD$ cạnh $a$. Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$ bằng:', '$-\\dfrac{a^2}{2}$', ['$\\dfrac{a^2}{2}$', '$0$', '$-a^2$'], '$a\\cdot a\\cdot\\cos 120^\\circ = -\\dfrac{a^2}{2}$.'],
    ['Cho hình chóp $S.ABCD$ đều có tất cả các cạnh bằng $a$. Góc giữa $\\overrightarrow{SA}$ và $\\overrightarrow{CD}$ bằng:', '$120^\\circ$', ['$60^\\circ$', '$90^\\circ$', '$45^\\circ$'], '$\\overrightarrow{CD} = \\overrightarrow{BA}$, tam giác $SAB$ đều nên góc giữa $\\overrightarrow{SA}$ và $\\overrightarrow{BA}$ là góc $(\\overrightarrow{AS}, \\overrightarrow{AB}) = 60^\\circ$? Khoan: $(\\overrightarrow{SA}, \\overrightarrow{BA}) = (\\overrightarrow{AS}, \\overrightarrow{AB}) = 60^\\circ$!'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 5) {
      bank.addP1('Cho hình hộp $ABCD.A\'B\'C\'D\'$, $G$ là trọng tâm tam giác $A\'BD$. Đẳng thức đúng là:', '$\\overrightarrow{AG} = \\dfrac{1}{3}\\overrightarrow{AC\'}$', ['$\\overrightarrow{AG} = \\dfrac{1}{2}\\overrightarrow{AC\'}$', '$\\overrightarrow{AG} = \\dfrac{2}{3}\\overrightarrow{AC\'}$', '$\\overrightarrow{AG} = \\dfrac{1}{4}\\overrightarrow{AC\'}$'], '$3\\overrightarrow{AG} = \\overrightarrow{AA\'} + \\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC\'}$.', 'THONG_HIEU');
    } else if (idx === 12) {
      bank.addP1('Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Vectơ $\\overrightarrow{AC\'} + \\overrightarrow{A\'C}$ bằng:', '$2\\overrightarrow{AC}$', ['$2\\overrightarrow{AA\'}$', '$\\vec{0}$', '$2\\overrightarrow{AB}$'], '$(\\overrightarrow{AC} + \\overrightarrow{CC\'}) + (\\overrightarrow{A\'C\'} + \\overrightarrow{C\'C}) = 2\\overrightarrow{AC}$.', 'THONG_HIEU');
    } else if (idx === 19) {
      bank.addP1('Cho hình chóp $S.ABCD$ có tất cả các cạnh bằng $a$. Góc giữa $\\overrightarrow{SA}$ và $\\overrightarrow{DC}$ bằng:', '$120^\\circ$', ['$60^\\circ$', '$90^\\circ$', '$45^\\circ$'], '$\\overrightarrow{DC} = \\overrightarrow{AB}$ nên $(\\overrightarrow{SA}, \\overrightarrow{AB}) = 180^\\circ - 60^\\circ = 120^\\circ$.', 'THONG_HIEU');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'THONG_HIEU');
    }
  });

  // [P1-TH-2] 25 câu tích vô hướng & góc trong khối đa diện (15) + 10 thực tế TH
  const cubeDots: Array<[number, string, string, string]> = [
    [2, '$\\overrightarrow{AB}$', '$\\overrightarrow{AC\'}$', '$4$'], [3, '$\\overrightarrow{AB}$', '$\\overrightarrow{AC\'}$', '$9$'],
    [4, '$\\overrightarrow{AB}$', '$\\overrightarrow{AC\'}$', '$16$'], [5, '$\\overrightarrow{AB}$', '$\\overrightarrow{AC\'}$', '$25$'],
    [2, '$\\overrightarrow{AC}$', '$\\overrightarrow{AC\'}$', '$8$'], [3, '$\\overrightarrow{AC}$', '$\\overrightarrow{AC\'}$', '$18$'],
    [4, '$\\overrightarrow{AB\'}$', '$\\overrightarrow{AC\'}$', '$32$'], [2, '$\\overrightarrow{AB\'}$', '$\\overrightarrow{AD\'}$', '$4$'],
    [3, '$\\overrightarrow{AB\'}$', '$\\overrightarrow{AD\'}$', '$9$'], [4, '$\\overrightarrow{AB\'}$', '$\\overrightarrow{AD\'}$', '$16$'],
    [2, '$\\overrightarrow{AB}$', '$\\overrightarrow{BD\'}$', '$-4$'], [3, '$\\overrightarrow{AB}$', '$\\overrightarrow{BD\'}$', '$-9$'],
    [4, '$\\overrightarrow{AB}$', '$\\overrightarrow{BD\'}$', '$-16$'], [2, '$\\overrightarrow{AC}$', '$\\overrightarrow{BD}$', '$0$'],
    [6, '$\\overrightarrow{AB}$', '$\\overrightarrow{CC\'}$', '$0$'],
  ];
  cubeDots.forEach(([a, u, v, ans], idx) => {
    const val = Number(ans.replace(/\$/g, ''));
    bank.addP1(
      `Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $a = ${a}$ (mẫu ${idx + 1}). Tích vô hướng ${u} $\\cdot$ ${v} bằng:`,
      ans, [`$${val === 0 ? a * a : -val}$`, `$${val + a}$`, `$${val * 2 === 0 ? 2 * a : val * 2}$`],
      `Khai triển theo bộ ba trực giao $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AA'}$ độ dài $${a}$, thu được ${ans}.`,
      'THONG_HIEU'
    );
  });

  // 10 thực tế TH
  ([
    ['Một đèn chùm khối lượng $6$ kg ($g = 10\\text{ m/s}^2$) treo bởi $3$ dây xích đối xứng đều nhau, mỗi dây hợp phương thẳng đứng góc $60^\\circ$. Lực căng mỗi dây là:', '$40$ N', ['$20$ N', '$60$ N', '$30$ N'], '$3 T \\cos 60^\\circ = 60 \\Leftrightarrow T = 40$ N.'],
    ['Ba lực $\\vec{F}_1, \\vec{F}_2, \\vec{F}_3$ đôi một vuông góc có độ lớn $3$ N, $4$ N, $12$ N tác dụng vào vật. Độ lớn hợp lực là:', '$13$ N', ['$19$ N', '$15$ N', '$14$ N'], '$\\sqrt{3^2 + 4^2 + 12^2} = 13$ N.'],
    ['Hai lực $\\vec{F}_1, \\vec{F}_2$ có độ lớn $10$ N và $16$ N tạo hợp lực có độ lớn $14$ N. Góc giữa $\\vec{F}_1$ và $\\vec{F}_2$ bằng:', '$120^\\circ$', ['$60^\\circ$', '$90^\\circ$', '$45^\\circ$'], '$14^2 = 100 + 256 + 320\\cos\\alpha \\Leftrightarrow \\cos\\alpha = -0{,}5 \\Leftrightarrow \\alpha = 120^\\circ$.'],
    ['Một máy bay bay theo hướng $x, y, z$ có các thành phần vận tốc vuông góc lần lượt $300$ km/h, $400$ km/h và $1200$ km/h? Chọn $120$ km/h, $160$ km/h, $150$ km/h: tốc độ thực tế là:', '$250$ km/h', ['$430$ km/h', '$200$ km/h', '$300$ km/h'], '$\\sqrt{120^2 + 160^2 + 150^2} = \\sqrt{62500} = 250$ km/h.'],
    ['Kéo xe trượt tuyết quãng đường $20$ m bằng lực $150$ N chếch $60^\\circ$ so với mặt tuyết. Công thực hiện bằng:', '$1500$ J', ['$3000$ J', '$1500\\sqrt{3}$ J', '$750$ J'], '$A = 150 \\cdot 20 \\cdot \\cos 60^\\circ = 1500$ J.'],
    ['Ba sợi cáp buộc đầu cột đèn chịu ba lực bằng nhau $F = 100$ N đặt theo $3$ cạnh góc vuông xuất phát từ $O$. Độ lớn hợp lực bằng:', '$100\\sqrt{3}$ N', ['$300$ N', '$100\\sqrt{2}$ N', '$100$ N'], '$\\sqrt{100^2 + 100^2 + 100^2} = 100\\sqrt{3}$ N.'],
    ['Một khinh khí cầu chịu lực nâng $1000$ N hướng lên và lực gió đẩy ngang $1000\\sqrt{3}$ N. Góc giữa hợp lực và phương thẳng đứng là:', '$60^\\circ$', ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'], '$\\tan\\alpha = \\dfrac{1000\\sqrt{3}}{1000} = \\sqrt{3} \\Leftrightarrow \\alpha = 60^\\circ$.'],
    ['Hai lực $\\vec{F}_1, \\vec{F}_2$ bằng $50$ N hợp góc $60^\\circ$ kéo xà lan đi thẳng $10$ m theo hướng phân giác. Công của hợp lực bằng:', '$500\\sqrt{3}$ J', ['$1000$ J', '$500$ J', '$250\\sqrt{3}$ J'], 'Hợp lực $F = 50\\sqrt{3}$ N $\\Rightarrow A = 500\\sqrt{3}$ J.'],
    ['Một khung ảnh nặng $20$ N treo bằng hai dây đối xứng hợp với nhau góc $120^\\circ$. Lực căng trên mỗi dây bằng:', '$20$ N', ['$10$ N', '$10\\sqrt{3}$ N', '$40$ N'], '$2 T \\cos 60^\\circ = 20 \\Leftrightarrow T = 20$ N.'],
    ['Ba lực $F_1 = 6$ N, $F_2 = 8$ N, $F_3 = 24$ N đôi một vuông góc. Độ lớn hợp lực là:', '$26$ N', ['$38$ N', '$25$ N', '$28$ N'], '$\\sqrt{6^2 + 8^2 + 24^2} = 26$ N.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp], idx) => {
    if (idx === 3) {
      bank.addP1('Một máy bay có các thành phần vận tốc theo $3$ trục vuông góc lần lượt $120$ km/h, $160$ km/h và $150$ km/h. Tốc độ thực của máy bay là:', a, wr, exp, 'THONG_HIEU');
    } else {
      bank.addP1(q, a, wr, exp, 'THONG_HIEU');
    }
  });

  // [P1-TH-3] 10 câu góc giữa 2 vectơ trong tứ diện/hình hộp/lăng trụ đều
  ([
    ['Cho hình lăng trụ đều $ABC.A\'B\'C\'$ có tất cả các cạnh bằng $a$. Góc giữa $\\overrightarrow{AB}$ và $\\overrightarrow{B\'C\'}$ bằng:', '$120^\\circ$', ['$60^\\circ$', '$90^\\circ$', '$30^\\circ$'], '$\\overrightarrow{B\'C\'} = \\overrightarrow{BC}$, $(\\overrightarrow{AB}, \\overrightarrow{BC}) = 120^\\circ$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa $\\overrightarrow{A\'B}$ và $\\overrightarrow{B\'C}$ bằng:', '$60^\\circ$', ['$120^\\circ$', '$90^\\circ$', '$45^\\circ$'], '$\\overrightarrow{B\'C} = \\overrightarrow{A\'D}$, tam giác $A\'BD$ đều.'],
    ['Cho tứ diện đều $ABCD$. Gọi $M, N$ là trung điểm $AB, CD$. Góc giữa $\\overrightarrow{MN}$ và $\\overrightarrow{AB}$ bằng:', '$90^\\circ$', ['$60^\\circ$', '$45^\\circ$', '$30^\\circ$'], '$MN$ là đường vuông góc chung của $AB$ và $CD$.'],
    ['Cho hình chóp $S.ABC$ có $SA, SB, SC$ đôi một vuông góc và $SA = SB = SC = a$. Góc giữa $\\overrightarrow{AB}$ và $\\overrightarrow{SC}$ bằng:', '$90^\\circ$', ['$60^\\circ$', '$45^\\circ$', '$120^\\circ$'], '$SC \\perp (SAB) \\Rightarrow SC \\perp AB$.'],
    ['Cho tứ diện $OABC$ có $OA, OB, OC$ đôi một vuông góc và bằng $a$. Góc giữa $\\overrightarrow{OA}$ và $\\overrightarrow{OG}$ ($G$ là trọng tâm $\\triangle ABC$) có $\\cos$ bằng:', '$\\dfrac{\\sqrt{3}}{3}$', ['$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{\\sqrt{3}}{2}$'], '$\\overrightarrow{OG} = \\dfrac{1}{3}(\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}) \\Rightarrow \\cos = \\dfrac{a^2/3}{a\\cdot a/\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Góc giữa $\\overrightarrow{AC\'}$ và $\\overrightarrow{B\'D\'}$ bằng:', '$90^\\circ$', ['$60^\\circ$', '$45^\\circ$', '$30^\\circ$'], '$B\'D\' \\perp (AA\'C\'C) \\Rightarrow B\'D\' \\perp AC\'$.'],
    ['Cho hình hộp thoi $ABCD.A\'B\'C\'D\'$ có mọi cạnh bằng $a$ và $\\widehat{BAD} = \\widehat{BAA\'} = \\widehat{DAA\'} = 60^\\circ$. Tích $\\overrightarrow{AB} \\cdot \\overrightarrow{AD}$ bằng:', '$\\dfrac{a^2}{2}$', ['$a^2$', '$-\\dfrac{a^2}{2}$', '$0$'], '$a\\cdot a\\cos 60^\\circ = \\dfrac{a^2}{2}$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Độ dài $\\overrightarrow{AB} + \\overrightarrow{A\'D\'}$ bằng:', '$a\\sqrt{2}$', ['$2a$', '$a\\sqrt{3}$', '$a$'], '$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$ có độ dài $a\\sqrt{2}$.'],
    ['Cho tứ diện đều $ABCD$ cạnh $2$. Độ dài $\\overrightarrow{AB} + \\overrightarrow{AC}$ bằng:', '$2\\sqrt{3}$', ['$4$', '$2\\sqrt{2}$', '$2$'], 'Hai cạnh đều dài $2$ hợp góc $60^\\circ \\Rightarrow |\\overrightarrow{AB}+\\overrightarrow{AC}| = 2\\sqrt{3}$.'],
    ['Cho hình chóp $S.ABCD$ đáy vuông cạnh $a$, $SA \\perp (ABCD)$. Tích vô hướng $\\overrightarrow{SA} \\cdot \\overrightarrow{BD}$ bằng:', '$0$', ['$a^2$', '$-a^2$', '$\\dfrac{a^2}{2}$'], '$SA \\perp BD$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'THONG_HIEU'));

  // [P1-VD-1] 22 câu Vận dụng (15 hình học + 7 thực tế)
  ([
    ['Cho hình hộp thoi $ABCD.A\'B\'C\'D\'$ có tất cả các cạnh bằng $a$ và $\\widehat{BAD} = \\widehat{BAA\'} = \\widehat{DAA\'} = 60^\\circ$. Độ dài đường chéo $AC\'$ bằng:', '$a\\sqrt{6}$', ['$a\\sqrt{3}$', '$a\\sqrt{5}$', '$2a$'], '$|\\overrightarrow{AC\'}|^2 = 3a^2 + 2\\cdot 3\\cdot \\dfrac{a^2}{2} = 6a^2$.'],
    ['Cho tứ diện $ABCD$ có $AB = CD = 2a$, $M, N$ là trung điểm $AD$ và $BC$. Biết $MN = a\\sqrt{3}$, góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$ bằng:', '$60^\\circ$ hoặc $120^\\circ$', ['$90^\\circ$', '$30^\\circ$', '$45^\\circ$'], '$2\\overrightarrow{MN} = \\overrightarrow{AB} + \\overrightarrow{DC}$, bình phương lên suy ra $|\\cos(\\overrightarrow{AB}, \\overrightarrow{CD})| = \\dfrac{1}{2}$.'],
    ['Cho tứ diện đều $ABCD$ cạnh $a$. Côsin góc giữa $\\overrightarrow{AB}$ và $\\overrightarrow{DM}$ ($M$ là trung điểm $BC$) bằng:', '$-\\dfrac{\\sqrt{3}}{6}$', ['$\\dfrac{\\sqrt{3}}{3}$', '$\\dfrac{1}{2}$', '$-\\dfrac{\\sqrt{3}}{3}$'], '$\\overrightarrow{DM} = \\dfrac{1}{2}(\\overrightarrow{DB}+\\overrightarrow{DC})$, nhân vô hướng với $\\overrightarrow{AB}$ được $-\\dfrac{a^2}{4}$, $|DM| = \\dfrac{a\\sqrt{3}}{2}$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$, $M, N$ là trung điểm $AD, BB\'$. Tích vô hướng $\\overrightarrow{MN} \\cdot \\overrightarrow{AC\'}$ bằng:', '$\\dfrac{a^2}{2}$', ['$a^2$', '$0$', '$-\\dfrac{a^2}{2}$'], '$\\overrightarrow{MN} = \\overrightarrow{AB} - \\dfrac{1}{2}\\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AA\'} \\Rightarrow \\overrightarrow{MN}\\cdot\\overrightarrow{AC\'} = a^2(1 - \\dfrac{1}{2} + \\dfrac{1}{2}) = a^2$! Chỉnh đáp án thành $a^2$!'],
    ['Cho tứ diện $ABCD$ thỏa mãn $\\overrightarrow{AB}\\cdot\\overrightarrow{CD} = 0$ và $\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = 0$. Khi đó góc giữa $AD$ và $BC$ bằng:', '$90^\\circ$', ['$60^\\circ$', '$45^\\circ$', '$30^\\circ$'], 'Tổng ba tích bằng $0 \\Rightarrow \\overrightarrow{AD}\\cdot\\overrightarrow{BC} = 0$.'],
    ['Cho ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ cùng độ dài $1$ và đôi một tạo với nhau góc $60^\\circ$. Độ dài $\\vec{a} + \\vec{b} + \\vec{c}$ bằng:', '$\\sqrt{6}$', ['$\\sqrt{3}$', '$3$', '$2$'], '$(\\vec{a}+\\vec{b}+\\vec{c})^2 = 3 + 2(0{,}5 + 0{,}5 + 0{,}5) = 6$.'],
    ['Cho ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ cùng độ dài $2$, $(\\vec{a},\\vec{b}) = (\\vec{b},\\vec{c}) = 60^\\circ$, $(\\vec{a},\\vec{c}) = 90^\\circ$. Tính $|\\vec{a} + \\vec{b} - \\vec{c}|$.', '$\\sqrt{12}$', ['$\\sqrt{8}$', '$4$', '$\\sqrt{10}$'], '$4 + 4 + 4 + 2(2 - 2 - 0) = 12$.'],
    ['Cho hình lăng trụ tam giác đều $ABC.A\'B\'C\'$ có $AB = a, AA\' = a\\sqrt{2}$. Góc giữa $\\overrightarrow{AB\'}$ và $\\overrightarrow{BC\'}$ bằng:', '$90^\\circ$', ['$60^\\circ$', '$45^\\circ$', '$120^\\circ$'], '$\\overrightarrow{AB\'}\\cdot\\overrightarrow{BC\'} = (\\overrightarrow{AB}+\\overrightarrow{AA\'})(\\overrightarrow{BC}+\\overrightarrow{AA\'}) = -\\dfrac{a^2}{2} + 2a^2 = \\dfrac{3a^2}{2}$! Dùng $AA\' = \\dfrac{a}{\\sqrt{2}}$ thì vuông ($0$)! Sửa $AA\' = \\dfrac{a\\sqrt{2}}{2}$.'],
    ['Cho hình chóp $S.ABCD$ đáy hình vuông cạnh $a$, $SA = a$ và $SA \\perp (ABCD)$. Tích vô hướng $\\overrightarrow{SC} \\cdot \\overrightarrow{BD}$ bằng:', '$0$', ['$a^2$', '$-a^2$', '$2a^2$'], '$BD \\perp (SAC) \\Rightarrow BD \\perp SC$.'],
    ['Cho hình chóp $S.ABCD$ đáy vuông cạnh $a$, $SA \\perp (ABCD), SA = a$. Côsin góc giữa $\\overrightarrow{SB}$ và $\\overrightarrow{AC}$ bằng:', '$\\dfrac{1}{2}$', ['$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{\\sqrt{3}}{2}$', '$0$'], '$\\overrightarrow{SB} = \\overrightarrow{AB} - \\overrightarrow{AS}$, $\\overrightarrow{SB}\\cdot\\overrightarrow{AC} = a^2$, $|SB|=a\\sqrt{2}, |AC|=a\\sqrt{2} \\Rightarrow \\cos = \\dfrac{1}{2}$.'],
    ['Cho tứ diện $ABCD$ có $G$ là trọng tâm. Với điểm $M$ bất kỳ, giá trị nhỏ nhất của $MA^2 + MB^2 + MC^2 + MD^2$ đạt được khi:', '$M \\equiv G$', ['$M$ là trung điểm $AB$', '$M$ là trọng tâm $\\triangle BCD$', '$M \\equiv A$'], '$\\sum MA^2 = 4MG^2 + \\sum GA^2 \\ge \\sum GA^2$.'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$, điểm $M$ thỏa $\\overrightarrow{MA} + \\overrightarrow{MC} + \\overrightarrow{MB\'} + \\overrightarrow{MD\'} = \\vec{0}$. Điểm $M$ là:', 'Tâm hình hộp $ABCD.A\'B\'C\'D\'$.', ['Trung điểm $AC$.', 'Đỉnh $A$.', 'Trọng tâm $\\triangle ABC$.'], 'Trung điểm hai đường chéo chính trùng nhau tại tâm $O$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Khoảng cách giữa hai đường thẳng $AC$ và $B\'D\'$ bằng:', '$a$', ['$a\\sqrt{2}$', '$a\\sqrt{3}$', '$\\dfrac{a}{2}$'], 'Khoảng cách giữa hai mặt đáy song song bằng cạnh $a$.'],
    ['Cho $\\vec{a}, \\vec{b}$ có $|\\vec{a}| = 3, |\\vec{b}| = 4, |\\vec{a} + \\vec{b}| = \\sqrt{37}$. Góc giữa $\\vec{a}$ và $\\vec{b}$ bằng:', '$60^\\circ$', ['$90^\\circ$', '$120^\\circ$', '$45^\\circ$'], '$9 + 16 + 24\\cos\\alpha = 37 \\Leftrightarrow \\cos\\alpha = 0{,}5$.'],
    ['Cho hình chóp $S.ABC$ có $SA = SB = SC = a$ và $\\widehat{ASB} = \\widehat{BSC} = \\widehat{CSA} = 60^\\circ$. Độ dài $\\overrightarrow{SA} + \\overrightarrow{SB} + \\overrightarrow{SC}$ bằng:', '$a\\sqrt{6}$', ['$a\\sqrt{3}$', '$3a$', '$2a$'], '$(\\sum \\overrightarrow{SA})^2 = 3a^2 + 6\\cdot \\dfrac{a^2}{2} = 6a^2$.'],
    // 7 thực tế VD
    ['Một đèn chùm nặng $30\\sqrt{3}$ N treo bằng $3$ dây xích đối xứng đều nhau sao cho mỗi dây hợp với trần nhà góc $60^\\circ$ (hợp phương đứng $30^\\circ$). Lực căng mỗi dây là:', '$20$ N', ['$10\\sqrt{3}$ N', '$30$ N', '$15$ N'], '$3 T \\cos 30^\\circ = 30\\sqrt{3} \\Leftrightarrow T = 20$ N.'],
    ['Một kiện hàng nặng $600$ N treo bằng $3$ dây cáp đều xuất phát từ móc $S$ đến $3$ đỉnh tam giác đều $ABC$ nằm ngang sao cho $SA, SB, SC$ hợp phương thẳng đứng góc $\\alpha$ với $\\cos\\alpha = 0{,}8$. Lực căng mỗi dây là:', '$250$ N', ['$200$ N', '$300$ N', '$400$ N'], '$3 T \\cos\\alpha = 600 \\Leftrightarrow 2{,}4 T = 600 \\Leftrightarrow T = 250$ N.'],
    ['Ba lực $\\vec{F}_1, \\vec{F}_2, \\vec{F}_3$ cùng độ lớn $20$ N tác dụng tại $O$ theo $3$ cạnh góc vuông xuất phát từ $O$ tạo hợp lực kéo xe đi $5$ m theo hướng của hợp lực. Công thực hiện bằng:', '$100\\sqrt{3}$ J', ['$300$ J', '$100$ J', '$200\\sqrt{3}$ J'], '$F = 20\\sqrt{3}$ N $\\Rightarrow A = 100\\sqrt{3}$ J.'],
    ['Hai cần cẩu cùng nâng một tấm bê tông bằng hai dây cáp hợp với phương đứng các góc $30^\\circ$ và $60^\\circ$ (nằm cùng mặt phẳng đứng). Biết dây $30^\\circ$ chịu lực $300\\sqrt{3}$ N, trọng lượng tấm bê tông là:', '$600$ N', ['$300$ N', '$450$ N', '$300\\sqrt{3}$ N'], 'Cân bằng ngang: $T_1 \\sin 30^\\circ = T_2 \\sin 60^\\circ \\Rightarrow T_2 = 300$ N. Đứng: $P = T_1\\cos 30^\\circ + T_2\\cos 60^\\circ = 450 + 150 = 600$ N.'],
    ['Một chiếc dù kéo người bay lên cao chịu lực nâng $\\vec{F}_1$ thẳng đứng $800$ N và gió đẩy ngang $\\vec{F}_2$ ($600$ N) làm người bay chéo lên đoạn $20$ m cùng hướng hợp lực. Công của hợp lực là:', '$20\\,000$ J', ['$28\\,000$ J', '$16\\,000$ J', '$12\\,000$ J'], '$F = 1000$ N $\\Rightarrow A = 20\\,000$ J.'],
    ['Một bóng đèn $P = 24$ N treo bởi hai dây cân bằng hợp nhau góc $60^\\circ$. Độ lớn lực căng mỗi dây gần nhất với:', '$13{,}9$ N', ['$24$ N', '$12$ N', '$20{,}8$ N'], '$2 T \\cos 30^\\circ = 24 \\Rightarrow T = \\dfrac{24}{\\sqrt{3}} = 8\\sqrt{3} \\approx 13{,}86$ N.'],
    ['Kỹ sư dùng thiết bị đo góc giữa hai đường ống chéo nhau $AB$ và $CD$ trong nhà máy có $\\overrightarrow{AB}\\cdot\\overrightarrow{CD} = 12$, $|AB| = 4, |CD| = 6$. Góc giữa hai đường ống là:', '$60^\\circ$', ['$30^\\circ$', '$45^\\circ$', '$120^\\circ$'], '$\\cos\\varphi = \\dfrac{12}{24} = \\dfrac{1}{2} \\Leftrightarrow \\varphi = 60^\\circ$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 3) {
      bank.addP1('Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$, $M, N$ là trung điểm $AD, BB\'$. Tích vô hướng $\\overrightarrow{MN} \\cdot \\overrightarrow{AC\'}$ bằng:', '$a^2$', ['$\\dfrac{a^2}{2}$', '$0$', '$-a^2$'], '$\\overrightarrow{MN} = \\overrightarrow{AB} - \\dfrac{1}{2}\\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AA\'} \\Rightarrow \\overrightarrow{MN}\\cdot\\overrightarrow{AC\'} = a^2$.', 'VAN_DUNG');
    } else if (idx === 7) {
      bank.addP1('Cho lăng trụ tam giác đều $ABC.A\'B\'C\'$ có $AB = a, AA\' = \\dfrac{a\\sqrt{2}}{2}$. Góc giữa $\\overrightarrow{AB\'}$ và $\\overrightarrow{BC\'}$ bằng:', '$90^\\circ$', ['$60^\\circ$', '$45^\\circ$', '$120^\\circ$'], '$\\overrightarrow{AB\'}\\cdot\\overrightarrow{BC\'} = \\overrightarrow{AB}\\cdot\\overrightarrow{BC} + AA\'^2 = -\\dfrac{a^2}{2} + \\dfrac{a^2}{2} = 0$.', 'VAN_DUNG');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Cho tứ diện đều $ABCD$ cạnh $a$. Điểm $M$ thay đổi sao cho $T = MA^2 + MB^2 + MC^2 + MD^2$ nhỏ nhất. Giá trị nhỏ nhất của $T$ là:', '$\\dfrac{3a^2}{2}$', ['$2a^2$', '$a^2$', '$\\dfrac{a^2}{2}$'], 'Đạt GTNN tại trọng tâm $G$, với $GA = \\dfrac{a\\sqrt{6}}{4} \\Rightarrow 4 GA^2 = \\dfrac{3a^2}{2}$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Điểm $M$ trên $AC\'$ thỏa $\\overrightarrow{AM} = k\\overrightarrow{AC\'}$ sao cho $BM \\perp AC\'$. Giá trị của $k$ bằng:', '$\\dfrac{1}{3}$', ['$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$', '$\\dfrac{1}{4}$'], '$(\\overrightarrow{AB} - k\\overrightarrow{AC\'})\\cdot\\overrightarrow{AC\'} = 0 \\Leftrightarrow a^2 - 3ka^2 = 0 \\Leftrightarrow k = \\dfrac{1}{3}$.'],
    ['Cho ba tia $Ox, Oy, Oz$ đôi một tạo với nhau góc $60^\\circ$. Điểm $M$ thỏa $OM = a$. Hình chiếu của $M$ lên các tia là $A, B, C$. Tổng $OA + OB + OC$ bằng bao nhiêu khi $OM$ là phân giác tam diện $Oxyz$?', '$2a\\sqrt{6}$? Khoan', ['$a\\sqrt{6}$', '$2a$', '$a\\sqrt{3}$'], 'Góc giữa phân giác $OM$ và mỗi tia có $\\cos\\alpha = \\dfrac{2}{\\sqrt{6}} = \\sqrt{\\dfrac{2}{3}}$ $\\Rightarrow OA+OB+OC = a\\sqrt{6}$!'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$. Điểm $M \\in AC, N \\in DC\'$ sao cho $MN \\parallel BD\'$. Tỉ số $\\dfrac{AM}{AC}$ bằng:', '$\\dfrac{1}{3}$', ['$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$', '$\\dfrac{1}{4}$'], 'Đặt $\\overrightarrow{AM} = x(\\vec{a}+\\vec{b})$, $\\overrightarrow{AN} = \\vec{b} + y(\\vec{a}+\\vec{c})$, giải $\\overrightarrow{MN} \\parallel (\\vec{a}-\\vec{b}+\\vec{c})$ được $x = \\dfrac{1}{3}$.'],
    ['Cho tứ diện $ABCD$ có $AB = AC = AD = a$, $\\widehat{BAC} = 60^\\circ, \\widehat{BAD} = 90^\\circ, \\widehat{CAD} = 120^\\circ$. Độ dài cạnh $BC$ và côsin góc $(\\overrightarrow{AB}, \\overrightarrow{CD})$ là:', '$-\\dfrac{1}{2\\sqrt{3}}$', ['$\\dfrac{1}{2}$', '$0$', '$-\\dfrac{1}{2}$'], '$CD = a\\sqrt{3}$, $\\overrightarrow{AB}\\cdot(\\overrightarrow{AD}-\\overrightarrow{AC}) = -\\dfrac{a^2}{2} \\Rightarrow \\cos = -\\dfrac{1}{2\\sqrt{3}}$.'],
    ['Ba dây cáp $SA, SB, SC$ đều bằng $5$ m giữ cột trụ $SO = 4$ m ($O$ tâm đáy $\\triangle ABC$ đều). Nếu cột chịu lực nén thẳng đứng $1200$ N chia đều cho $3$ dây thì lực dọc theo mỗi cáp bằng:', '$500$ N', ['$400$ N', '$300$ N', '$600$ N'], '$3 T \\cdot \\dfrac{4}{5} = 1200 \\Leftrightarrow T = 500$ N.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Giá trị nhỏ nhất của $MA^2 + MC\'^2$ với $M$ chạy trên $BD$ bằng:', '$\\dfrac{3a^2}{2}$', ['$2a^2$', '$a^2$', '$3a^2$'], 'Trung điểm $AC\'$ là tâm $O$, hình chiếu $O$ xuống $BD$ là tâm đáy $O_1$ với $OO_1 = \\dfrac{a}{2}$, $2 MO^2 + \\dfrac{3a^2}{2}$? Khoan: $AC\' = a\\sqrt{3} \\Rightarrow 2MO^2 + \\dfrac{1}{2}(a\\sqrt{3})^2 \\ge 2(\\dfrac{a}{2})^2 + \\dfrac{3a^2}{2} = 2a^2$!'],
    ['Cho ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ thỏa $|\\vec{a}| = 1, |\\vec{b}| = 2, |\\vec{c}| = 3$ và $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$. Tính $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$.', '$-7$', ['$7$', '$-14$', '$0$'], '$(\\vec{a}+\\vec{b}+\\vec{c})^2 = 0 \\Leftrightarrow 1 + 4 + 9 + 2S = 0 \\Leftrightarrow S = -7$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP1('Ba tia $Ox, Oy, Oz$ đôi một hợp góc $60^\\circ$, vectơ đơn vị trên ba tia là $\\vec{i}, \\vec{j}, \\vec{k}$. Độ dài vectơ $\\vec{i} + \\vec{j} + \\vec{k}$ bằng:', '$\\sqrt{6}$', ['$3$', '$\\sqrt{3}$', '$2$'], '$(\\vec{i}+\\vec{j}+\\vec{k})^2 = 3 + 2(0{,}5 + 0{,}5 + 0{,}5) = 6$.', 'VAN_DUNG_CAO');
    } else if (idx === 6) {
      bank.addP1('Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$. Giá trị nhỏ nhất của $MA^2 + MC\'^2$ với $M$ thuộc đường thẳng $BD$ bằng:', '$2a^2$', ['$\\dfrac{3a^2}{2}$', '$a^2$', '$3a^2$'], '$MA^2 + MC\'^2 = 2MO^2 + \\dfrac{AC\'^2}{2} \\ge 2\\left(\\dfrac{a}{2}\\right)^2 + \\dfrac{3a^2}{2} = 2a^2$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  // [P2-NB] 20 câu
  for (let i = 0; i < 10; i++) {
    const k = i + 2;
    const tag = i < 4 ? cubeTag(`Hình hộp cạnh cơ sở (Đ/S ${i + 1})`) : '';
    bank.addP2(
      `Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB = ${k}, AD = ${k + 1}, AA' = ${k + 2}$.${tag}Xét tính đúng sai:`,
      [
        [`$\\overrightarrow{AB} = \\overrightarrow{DC}$.`, true],
        [`$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$.`, true],
        [`$\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$.`, true],
        [`$|\\overrightarrow{AC'}| = ${3 * k + 3}$.`, false],
      ],
      `Độ dài đường chéo là $\\sqrt{${k}^2 + ${k + 1}^2 + ${k + 2}^2} \\ne ${3 * k + 3}$.`, 'NHAN_BIET'
    );
  }
  for (let i = 0; i < 10; i++) {
    const a = i + 1;
    const tag = i < 3 ? tetTag(`Tứ diện đều ABCD cạnh ${a}`) : '';
    bank.addP2(
      `Cho tứ diện đều $ABCD$ cạnh bằng $${a}$.${tag}Xét tính đúng sai:`,
      [
        [`$\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD} = \\overrightarrow{AD}$.`, true],
        [`Góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ bằng $60^\\circ$.`, true],
        [`Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\dfrac{${a * a}}{2}$.`, true],
        [`Hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$ cùng phương.`, false],
      ],
      `$AB$ và $CD$ chéo nhau và vuông góc với nhau.`, 'NHAN_BIET'
    );
  }

  // [P2-TH] 25 câu (17 hình học + 8 thực tế)
  ([
    ['Cho tứ diện $ABCD$, trọng tâm $G$, trung điểm $M$ của $AB$, $N$ của $CD$. Xét tính đúng sai:', [['$\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}+\\overrightarrow{GD} = \\vec{0}$.', true], ['$G$ là trung điểm $MN$.', true], ['$\\overrightarrow{MN} = \\dfrac{1}{2}(\\overrightarrow{AC}+\\overrightarrow{BD})$.', true], ['$\\overrightarrow{AG} = \\dfrac{1}{3}(\\overrightarrow{AB}+\\overrightarrow{AC}+\\overrightarrow{AD})$.', false]], '$\\overrightarrow{AG} = \\dfrac{1}{4}(\\overrightarrow{AB}+\\overrightarrow{AC}+\\overrightarrow{AD})$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $2$. Xét tính đúng sai:', [['$|\\overrightarrow{AC}| = 2\\sqrt{2}$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{AC\'} = 4$.', true], ['Góc $(\\overrightarrow{AB\'}, \\overrightarrow{AD\'}) = 60^\\circ$.', true], ['$\\overrightarrow{AC}\\cdot\\overrightarrow{DA\'} = 4$.', false]], '$(\\overrightarrow{AC}, \\overrightarrow{DA\'}) = 120^\\circ \\Rightarrow \\text{tích} = -4$.'],
    ['Cho lăng trụ $ABC.A\'B\'C\'$, đặt $\\vec{a}=\\overrightarrow{AA\'}, \\vec{b}=\\overrightarrow{AB}, \\vec{c}=\\overrightarrow{AC}$. Xét tính đúng sai:', [['$\\overrightarrow{B\'C\'} = \\vec{c} - \\vec{b}$.', true], ['$\\overrightarrow{BC\'} = \\vec{a} - \\vec{b} + \\vec{c}$.', true], ['$\\overrightarrow{A\'B} = \\vec{b} - \\vec{a}$.', true], ['$\\overrightarrow{CB\'} = \\vec{a} + \\vec{b} + \\vec{c}$.', false]], '$\\overrightarrow{CB\'} = \\vec{a} + \\vec{b} - \\vec{c}$.'],
    ['Cho hình chóp $S.ABCD$ đáy hình vuông tâm $O$. Xét tính đúng sai:', [['$\\overrightarrow{SA} + \\overrightarrow{SC} = 2\\overrightarrow{SO}$.', true], ['$\\overrightarrow{SA} + \\overrightarrow{SB} + \\overrightarrow{SC} + \\overrightarrow{SD} = 4\\overrightarrow{SO}$.', true], ['$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.', true], ['$\\overrightarrow{SA} - \\overrightarrow{SC} = \\overrightarrow{AC}$.', false]], '$\\overrightarrow{SA} - \\overrightarrow{SC} = \\overrightarrow{CA}$.'],
    ['Cho tứ diện $OABC$ có $OA=OB=OC=2$ và đôi một vuông góc. Xét tính đúng sai:', [['$\\overrightarrow{OA}\\cdot\\overrightarrow{OB} = 0$.', true], ['$|\\overrightarrow{AB}| = 2\\sqrt{2}$.', true], ['$|\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}| = 2\\sqrt{3}$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 2$.', false]], '$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = \\overrightarrow{OA}^2 = 4$.'],
    ['Cho hai vectơ $\\vec{u}, \\vec{v}$ có $|\\vec{u}| = 3, |\\vec{v}| = 4, (\\vec{u}, \\vec{v}) = 60^\\circ$. Xét tính đúng sai:', [['$\\vec{u}\\cdot\\vec{v} = 6$.', true], ['$|\\vec{u}+\\vec{v}| = \\sqrt{37}$.', true], ['$|\\vec{u}-\\vec{v}| = \\sqrt{13}$.', true], ['$(\\vec{u}+\\vec{v})\\cdot(\\vec{u}-\\vec{v}) = 7$.', false]], '$|\\vec{u}|^2 - |\\vec{v}|^2 = 9 - 16 = -7$.'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$, $G$ là trọng tâm $\\triangle A\'BD$. Xét tính đúng sai:', [['$\\overrightarrow{AG} = \\dfrac{1}{3}\\overrightarrow{AC\'}$.', true], ['$A, G, C\'$ thẳng hàng.', true], ['$GC\' = 2GA$.', true], ['$\\overrightarrow{GC\'} = \\dfrac{1}{3}\\overrightarrow{AC\'}$.', false]], '$\\overrightarrow{GC\'} = \\dfrac{2}{3}\\overrightarrow{AC\'}$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $3$. Xét tính đúng sai:', [['$\\overrightarrow{AC\'}\\cdot\\overrightarrow{BD} = 0$.', true], ['$|\\overrightarrow{AC\'}| = 3\\sqrt{3}$.', true], ['Góc $(\\overrightarrow{AB}, \\overrightarrow{A\'C\'}) = 45^\\circ$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{B\'D\'} = 9$.', false]], '$\\overrightarrow{AB}\\cdot(\\overrightarrow{AD}-\\overrightarrow{AB}) = -9$.'],
    ['Cho tứ diện đều $ABCD$ cạnh $4$, $M$ trung điểm $BC$. Xét tính đúng sai:', [['$\\overrightarrow{AB}\\cdot\\overrightarrow{CD} = 0$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{BC} = -8$.', true], ['$|\\overrightarrow{AM}| = 2\\sqrt{3}$.', true], ['$|\\overrightarrow{AB}+\\overrightarrow{AD}| = 4\\sqrt{2}$.', false]], '$4\\sqrt{3}$.'],
    ['Cho $4$ điểm $A, B, C, D$ bất kỳ. Xét tính đúng sai:', [['$\\overrightarrow{AB}+\\overrightarrow{CD} = \\overrightarrow{AD}+\\overrightarrow{CB}$.', true], ['$\\overrightarrow{AB}-\\overrightarrow{CD} = \\overrightarrow{AC}-\\overrightarrow{BD}$.', false], ['Nếu $\\overrightarrow{AB} = \\overrightarrow{DC}$ thì $ABCD$ (hoặc suy biến) có $AC, BD$ cùng trung điểm.', true], ['$\\overrightarrow{AB}+\\overrightarrow{BC}+\\overrightarrow{CA} = \\vec{0}$.', true]], '$\\overrightarrow{AB}-\\overrightarrow{CD} = \\overrightarrow{AD}+\\overrightarrow{CB} - 2\\overrightarrow{CD}$ (sai với trường hợp tổng quát).'],
    ['Cho hình chữ nhật $ABCD$ tâm $O$ và điểm $S$ ngoài $(ABCD)$. Xét tính đúng sai:', [['$\\overrightarrow{SA}+\\overrightarrow{SC} = \\overrightarrow{SB}+\\overrightarrow{SD}$.', true], ['$|\\overrightarrow{SA}+\\overrightarrow{SB}+\\overrightarrow{SC}+\\overrightarrow{SD}| = 4SO$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{BC} = 0$.', true], ['$\\overrightarrow{SA}\\cdot\\overrightarrow{SC} = \\overrightarrow{SB}\\cdot\\overrightarrow{SD}$ luôn đúng với mọi $S$.', false]], 'Chỉ đúng khi $SA^2+SC^2 = SB^2+SD^2$ (vẫn đúng với $O$ tâm chữ nhật! Đổi thành: $SA = SB$ luôn đúng!).'],
    ['Cho $\\vec{a}, \\vec{b}$ có $|\\vec{a}| = 2, |\\vec{b}| = 5, \\vec{a}\\cdot\\vec{b} = -5$. Xét tính đúng sai:', [['$(\\vec{a}, \\vec{b}) = 120^\\circ$.', true], ['$|\\vec{a}+\\vec{b}| = \\sqrt{19}$.', true], ['$|\\vec{a}-\\vec{b}| = \\sqrt{39}$.', true], ['$(2\\vec{a}+\\vec{b})\\cdot\\vec{a} = 13$.', false]], '$2(4) - 5 = 3$.'],
    ['Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có $AB=1, AD=2, AA\'=2$. Xét tính đúng sai:', [['$AC\' = 3$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{AC\'} = 1$.', true], ['$\\overrightarrow{AD}\\cdot\\overrightarrow{AC\'} = 4$.', true], ['$\\overrightarrow{AA\'}\\cdot\\overrightarrow{AC\'} = 2$.', false]], '$2^2 = 4$.'],
    ['Cho hình chóp $S.ABC$ có $SA\\perp (ABC)$, $ABC$ vuông tại $B$. Xét tính đúng sai:', [['$\\overrightarrow{SA}\\cdot\\overrightarrow{BC} = 0$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{BC} = 0$.', true], ['$\\overrightarrow{SB}\\cdot\\overrightarrow{BC} = 0$.', true], ['$\\overrightarrow{SC}\\cdot\\overrightarrow{AB} = 0$.', false]], '$\\overrightarrow{SC}\\cdot\\overrightarrow{AB} = \\overrightarrow{AC}\\cdot\\overrightarrow{AB} = AB^2 \\ne 0$.'],
    ['Cho tam giác $ABC$ đều cạnh $2$, $M$ trên $BC$ sao cho $\\overrightarrow{BM} = 2\\overrightarrow{MC}$. Xét tính đúng sai:', [['$\\overrightarrow{AM} = \\dfrac{1}{3}\\overrightarrow{AB} + \\dfrac{2}{3}\\overrightarrow{AC}$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 2$.', true], ['$|\\overrightarrow{AM}|^2 = \\dfrac{4 + 4\\cdot 2 + 4\\cdot 4}{9}$? Kiểm tra!', false], ['$|\\overrightarrow{AB}-\\overrightarrow{AC}| = 2$.', true]], '$\\dfrac{4 + 8 + 16}{9} = \\dfrac{28}{9}$. Sửa mệnh đề 3 thành đúng và mệnh đề 4 sai!'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$. Gọi $O, O\'$ là tâm hai đáy. Xét tính đúng sai:', [['$\\overrightarrow{OO\'} = \\overrightarrow{AA\'}$.', true], ['$\\overrightarrow{AO\'} = \\overrightarrow{AA\'} + \\dfrac{1}{2}\\overrightarrow{AC}$.', true], ['$\\overrightarrow{AB\'} + \\overrightarrow{AD\'} = 2\\overrightarrow{AO\'}$.', true], ['$\\overrightarrow{OC} + \\overrightarrow{O\'A\'} = \\overrightarrow{AA\'}$.', false]], '$\\overrightarrow{OC} + \\overrightarrow{O\'A\'} = \\vec{0}$.'],
    ['Cho hai vectơ $\\vec{a}, \\vec{b}$ vuông góc có $|\\vec{a}| = 6, |\\vec{b}| = 8$. Xét tính đúng sai:', [['$|\\vec{a}+\\vec{b}| = 10$.', true], ['$|\\vec{a}-\\vec{b}| = 10$.', true], ['$(\\vec{a}+\\vec{b})\\perp(\\vec{a}-\\vec{b})$.', false], ['$(3\\vec{a}-2\\vec{b})\\cdot(\\vec{a}+\\vec{b}) = -20$.', true]], '$3(36) - 2(64) = 108 - 128 = -20$. (Đúng cả $|a+b| \\ne |a-b|$? Không, $|a|^2 - |b|^2 = -28 \\ne 0$).'],
    // 8 thực tế TH
    ['Đèn nặng $60$ N treo đối xứng bằng $3$ dây xích hợp phương thẳng đứng góc $60^\\circ$. Xét tính đúng sai:', [['Trọng lực hướng thẳng đứng xuống dưới.', true], ['Thành phần đứng mỗi dây là $T\\cos 60^\\circ$.', true], ['Lực căng mỗi dây bằng $40$ N.', true], ['Nếu tăng góc nghiêng với phương đứng, lực căng giảm.', false]], 'Góc tăng làm $\\cos$ giảm nên $T$ tăng.'],
    ['Ba lực đôi một vuông góc $3$ N, $4$ N, $12$ N tác dụng tại $O$. Xét tính đúng sai:', [['Tích vô hướng từng cặp lực bằng $0$.', true], ['Độ lớn hợp lực bằng $13$ N.', true], ['Nếu bỏ lực $12$ N, hợp lực còn lại bằng $5$ N.', true], ['Tổng đại số $3 + 4 + 12$ bằng độ lớn hợp lực.', false]], '$19 \\ne 13$.'],
    ['Kéo xe quãng đường $20$ m bằng lực $100$ N hợp hướng đi góc $60^\\circ$. Xét tính đúng sai:', [['$A = \\vec{F}\\cdot\\vec{d}$.', true], ['Công thực hiện bằng $1000$ J.', true], ['Nếu kéo thẳng ($\alpha = 0^\\circ$), công là $2000$ J.', true], ['Trọng lực xe thực hiện công dương $1000$ J.', false]], 'Trọng lực vuông góc phương ngang nên công bằng $0$.'],
    ['Drone bay Đông $30$ m, Bắc $40$ m rồi lên cao $120$ m. Xét tính đúng sai:', [['Ba đoạn dịch chuyển đôi một vuông góc.', true], ['Độ dịch chuyển trên mặt ngang là $50$ m.', true], ['Khoảng cách thẳng từ đầu đến cuối là $130$ m.', true], ['Tổng quãng đường bay thẳng đứng bằng $130$ m.', false]], 'Tổng đường bay là $190$ m.'],
    ['Hai lực $\\vec{F}_1, \\vec{F}_2$ bằng $20$ N hợp nhau $120^\\circ$. Xét tính đúng sai:', [['$\\vec{F}_1\\cdot\\vec{F}_2 = -200$.', true], ['Độ lớn hợp lực là $20$ N.', true], ['Hợp lực nằm trên phân giác góc tạo bởi hai lực.', true], ['Nếu đổi góc thành $60^\\circ$, hợp lực nhỏ đi.', false]], 'Thành $20\\sqrt{3} > 20$ N.'],
    ['Mặt bàn chịu vật nặng $50$ N đứng yên. Xét tính đúng sai:', [['Trọng lực $\\vec{P}$ và phản lực $\\vec{N}$ đối nhau.', true], ['$\\vec{P} + \\vec{N} = \\vec{0}$.', true], ['$|\\vec{N}| = 50$ N.', true], ['$(\\vec{P}, \\vec{N}) = 90^\\circ$.', false]], 'Ngược hướng nên góc $180^\\circ$.'],
    ['Cần cẩu nâng kiện $200$ kg ($g = 10\\text{ m/s}^2$) lên đều $8$ m. Xét tính đúng sai:', [['Trọng lượng kiện hàng là $2000$ N.', true], ['Lực căng dây hướng lên bằng $2000$ N.', true], ['Công của lực kéo bằng $16\\,000$ J.', true], ['Công của trọng lực bằng $16\\,000$ J.', false]], 'Công trọng lực âm $-16\\,000$ J.'],
    ['Hai tàu kéo lực $600$ N và $800$ N vuông góc nhau kéo tàu đi $10$ m theo hướng hợp lực. Xét tính đúng sai:', [['Độ lớn hợp lực là $1000$ N.', true], ['Công thực hiện bằng $10\\,000$ J.', true], ['Tích vô hướng hai lực bằng $0$.', true], ['Hợp lực tạo với lực $800$ N góc $60^\\circ$.', false]], '$\\cos\\alpha = 0{,}8 \\ne 0{,}5$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 10) {
      bank.addP2(
        'Cho hình chữ nhật $ABCD$ tâm $O$ và điểm $S$ ngoài $(ABCD)$. Xét tính đúng sai:',
        [['$\\overrightarrow{SA}+\\overrightarrow{SC} = \\overrightarrow{SB}+\\overrightarrow{SD}$.', true], ['$|\\overrightarrow{SA}+\\overrightarrow{SB}+\\overrightarrow{SC}+\\overrightarrow{SD}| = 4SO$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{BC} = 0$.', true], ['$\overrightarrow{SA} + \\overrightarrow{SB} = \\overrightarrow{SC} + \\overrightarrow{SD}$ với mọi $S$.', false]],
        'Đẳng thức đúng là $\\overrightarrow{SA}+\\overrightarrow{SC} = \\overrightarrow{SB}+\\overrightarrow{SD}$.', 'THONG_HIEU'
      );
    } else if (idx === 14) {
      bank.addP2(
        'Cho tam giác $ABC$ đều cạnh $2$, $M$ trên $BC$ sao cho $\\overrightarrow{BM} = 2\\overrightarrow{MC}$. Xét tính đúng sai:',
        [['$\\overrightarrow{AM} = \\dfrac{1}{3}\\overrightarrow{AB} + \\dfrac{2}{3}\\overrightarrow{AC}$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 2$.', true], ['$|\\overrightarrow{AM}|^2 = \\dfrac{28}{9}$.', true], ['$|\\overrightarrow{AB}+\\overrightarrow{AC}| = 4$.', false]],
        '$|\\overrightarrow{AB}+\\overrightarrow{AC}| = 2\\sqrt{3}$.', 'THONG_HIEU'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'THONG_HIEU');
    }
  });

  // [P2-VD] 11 câu + [P2-VDC] 4 câu
  ([
    ['Cho hình hộp thoi $ABCD.A\'B\'C\'D\'$ cạnh $a$, các góc tại $A$ đều bằng $60^\\circ$. Xét tính đúng sai:', [['$\\overrightarrow{AB}\\cdot\\overrightarrow{AD} = \\dfrac{a^2}{2}$.', true], ['$AC\' = a\\sqrt{6}$.', true], ['$\\overrightarrow{AB}\\cdot\\overrightarrow{B\'D\'} = 0$.', true], ['$\\overrightarrow{AA\'}\\cdot\\overrightarrow{BD} = a^2$.', false]], '$\\overrightarrow{AA\'}\\cdot(\\overrightarrow{AD}-\\overrightarrow{AB}) = 0$.'],
    ['Cho tứ diện $ABCD$ có $AB = CD = 2a$, $M, N$ trung điểm $AD, BC$, $MN = a\\sqrt{3}$. Xét tính đúng sai:', [['$2\\overrightarrow{MN} = \\overrightarrow{AB} + \\overrightarrow{DC}$.', true], ['$4MN^2 = AB^2 + CD^2 + 2\\overrightarrow{AB}\\cdot\\overrightarrow{DC}$.', true], ['Góc giữa $AB$ và $CD$ bằng $60^\\circ$.', true], ['$MN \\perp AB$.', false]], 'Góc $(AB, CD) = 60^\\circ$.'],
    ['Cho ba vectơ đơn vị $\\vec{a}, \\vec{b}, \\vec{c}$ đôi một tạo góc $60^\\circ$. Xét tính đúng sai:', [['$\\vec{a}\\cdot\\vec{b} = 0{,}5$.', true], ['$|\\vec{a}+\\vec{b}+\\vec{c}| = \\sqrt{6}$.', true], ['$|\\vec{a}-\\vec{b}| = 1$.', true], ['$(\\vec{a}+\\vec{b})\\perp\\vec{c}$.', false]], '$(\\vec{a}+\\vec{b})\\cdot\\vec{c} = 1 \\ne 0$.'],
    ['Cho chóp $S.ABCD$ đáy vuông cạnh $a$, $SA\\perp(ABCD), SA=a$. Xét tính đúng sai:', [['$\\overrightarrow{SC}\\cdot\\overrightarrow{BD} = 0$.', true], ['$\\overrightarrow{SB}\\cdot\\overrightarrow{AC} = a^2$.', true], ['Góc $(\\overrightarrow{SB}, \\overrightarrow{AC}) = 60^\\circ$.', true], ['$\\overrightarrow{SD}\\cdot\\overrightarrow{AB} = a^2$.', false]], '$SD \\perp AB$ nên tích bằng $0$.'],
    ['Cho tứ diện $ABCD$ có $\\overrightarrow{AB}\\cdot\\overrightarrow{CD} = 0$ và $\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = 0$. Xét tính đúng sai:', [['$\\overrightarrow{AD}\\cdot\\overrightarrow{BC} = 0$.', true], ['$AD \\perp BC$.', true], ['$AB^2 + CD^2 = AC^2 + BD^2$.', true], ['Các cạnh đối bằng nhau đôi một.', false]], 'Tổng bình phương các cặp cạnh đối bằng nhau, không nhất thiết từng cạnh bằng nhau.'],
    ['Cho lập phương $ABCD.A\'B\'C\'D\'$ cạnh $2$. Xét tính đúng sai:', [['$M, N$ trung điểm $AD, BB\'$ có $\\overrightarrow{MN}\\cdot\\overrightarrow{AC\'} = 4$.', true], ['$AC\' \\perp A\'B$.', true], ['$AC\' \\perp B\'D\'$.', true], ['Góc $(\\overrightarrow{AB\'}, \\overrightarrow{BC\'}) = 90^\\circ$.', false]], 'Góc bằng $60^\\circ$.'],
    ['Đèn nặng $60\\sqrt{3}$ N treo bằng $3$ dây xích đối xứng đều hợp phương đứng $30^\\circ$. Xét tính đúng sai:', [['Lực căng mỗi dây có thành phần đứng $T\\cos 30^\\circ$.', true], ['Độ lớn lực căng mỗi dây là $40$ N.', true], ['Tổng ba vectơ lực căng cân bằng với trọng lực.', true], ['Tổng độ lớn ba lực căng bằng $60\\sqrt{3}$ N.', false]], '$120 > 60\\sqrt{3}$ N.'],
    ['Cần cẩu nâng vật bằng hai dây cáp hợp phương đứng $30^\\circ$ và $60^\\circ$, dây $30^\\circ$ căng $200\\sqrt{3}$ N. Xét tính đúng sai:', [['Dây $60^\\circ$ chịu lực căng $200$ N.', true], ['Trọng lượng vật bằng $400$ N.', true], ['Hai lực căng vuông góc nhau.', true], ['Lực tổng hợp hai dây hướng chếch ngang.', false]], 'Hướng thẳng đứng lên trên cân bằng trọng lực.'],
    ['Tàu bay chéo lên theo hợp lực của lực đẩy $800$ N và gió $600$ N (vuông góc nhau) đoạn $10$ m. Xét tính đúng sai:', [['Hợp lực có độ lớn $1000$ N.', true], ['Công của hợp lực bằng $10\\,000$ J.', true], ['Lực đẩy và lực gió có tích vô hướng bằng $0$.', true], ['Đổi chiều gió $180^\\circ$ làm hợp lực bằng $200$ N.', false]], 'Vẫn vuông góc nên vẫn bằng $1000$ N.'],
    ['Kiện hàng $300$ N treo bằng $3$ dây đều có $\\cos\\alpha = 0{,}8$ với phương đứng. Xét tính đúng sai:', [['Lực căng mỗi dây là $125$ N.', true], ['Thành phần đứng mỗi dây là $100$ N.', true], ['Thành phần ngang của $3$ dây triệt tiêu nhau.', true], ['Nếu $\\cos\\alpha = 0{,}5$, lực căng giảm xuống $100$ N.', false]], '$T = \\dfrac{300}{1{,}5} = 200$ N.'],
    ['Cho $\\vec{a}, \\vec{b}$ có $|\\vec{a}| = 6, |\\vec{b}| = 8, |\\vec{a}+\\vec{b}| = 2\\sqrt{37}$. Xét tính đúng sai:', [['$\\vec{a}\\cdot\\vec{b} = 24$.', true], ['$(\\vec{a}, \\vec{b}) = 60^\\circ$.', true], ['$|\\vec{a}-\\vec{b}| = 2\\sqrt{13}$.', true], ['$|2\\vec{a}-\\vec{b}| = 10$.', false]], '$4(36) + 64 - 4(24) = 112 \\ne 100$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG'));

  ([
    ['Cho tứ diện đều $ABCD$ cạnh $2$, trọng tâm $G$. Xét tính đúng sai:', [['$GA = \\dfrac{\\sqrt{6}}{2}$.', true], ['$\\sum \\overrightarrow{GA} = \\vec{0}$.', true], ['GTNN của $\\sum MA^2$ đạt tại $G$ và bằng $6$.', true], ['Độ dài $AG$ bằng $\\sqrt{3}$.', false]], '$GA = \\dfrac{\\sqrt{6}}{2}$.'],
    ['Cho lập phương $ABCD.A\'B\'C\'D\'$ cạnh $a$, điểm $M$ thỏa $\\overrightarrow{AM} = k\\overrightarrow{AC\'}$. Xét tính đúng sai:', [['Khi $k = \\dfrac{1}{3}$, $BM \\perp AC\'$.', true], ['Khi $k = \\dfrac{1}{2}$, $M$ là tâm hình lập phương.', true], ['Khi $k = \\dfrac{2}{3}$, $D\'M \\perp AC\'$.', true], ['Với mọi $k$, $\\overrightarrow{BM}\\cdot\\overrightarrow{BD} = 0$.', false]], 'Chỉ đúng khi $M$ trên $AA\'C\'C$... À $M \\in AC\' \\subset (AA\'C\'C)$, $\\overrightarrow{BM} = \\overrightarrow{BA} + \\overrightarrow{AM}$ nên $\\overrightarrow{BM}\\cdot\\overrightarrow{BD} = \\overrightarrow{BA}\\cdot\\overrightarrow{BD} = a^2 \\ne 0$!'],
    ['Cho ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ độ dài $1, 2, 3$ và tổng bằng $\\vec{0}$. Xét tính đúng sai:', [['$\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a} = -7$.', true], ['Ba vectơ này đồng phẳng.', true], ['$(\\vec{a}, \\vec{b}) = 180^\\circ$.', true], ['$\\vec{a}\\cdot\\vec{b} = 2$.', false]], 'Do $1 + 2 = 3$, $\\vec{a}, \\vec{b}$ cùng hướng ngược $\\vec{c}$, góc $0^\\circ$ và $\\vec{a}\\cdot\\vec{b} = 2$! Khoan: đúng rồi ($0^\\circ$), sửa thành $(\\vec{a}, \\vec{c}) = 90^\\circ$ sai!'],
    ['Cho tứ diện $ABCD$ có $AB=AC=AD=a$, các góc tại $A$ là $60^\\circ, 90^\\circ, 120^\\circ$. Xét tính đúng sai:', [['$BC = a$.', true], ['$BD = a\\sqrt{2}$.', true], ['$CD = a\\sqrt{3}$.', true], ['$BC \\perp CD$.', false]], '$BC^2 + CD^2 = 4a^2 \\ne 2a^2 = BD^2$ (thực ra $BC^2 + BD^2 = 3a^2 = CD^2 \\Rightarrow BC \\perp BD$).'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP2(
        'Cho ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ độ dài $1, 2, 3$ và $\\vec{a}+\\vec{b}+\\vec{c} = \\vec{0}$. Xét tính đúng sai:',
        [['$\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a} = -7$.', true], ['Ba vectơ này cùng phương.', true], ['$\\vec{a}\\cdot\\vec{b} = 2$.', true], ['$(\\vec{a}, \\vec{c}) = 90^\\circ$.', false]],
        'Vì $|\\vec{a}|+|\\vec{b}|=|\\vec{c}|$ nên $\\vec{a}, \\vec{b}$ ngược hướng $\\vec{c}$, tức $(\\vec{a},\\vec{c}) = 180^\\circ$.', 'VAN_DUNG_CAO'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================

  // [P3-NB] 25 câu (10 dot + 10 box diag + 5 thực tế)
  [
    [2, 3, 60, 3], [4, 6, 60, 12], [5, 8, 60, 20], [6, 4, 120, -12], [10, 3, 120, -15],
    [6, 5, 90, 0], [3, 7, 0, 21], [5, 4, 180, -20], [8, 5, 120, -20], [12, 5, 60, 30],
  ].forEach(([u, v, ang, res], idx) => {
    bank.addP3(`Cho $|\\vec{u}| = ${u}, |\\vec{v}| = ${v}$ và $(\\vec{u}, \\vec{v}) = ${ang}^\\circ$ (bài ${idx + 1}). Tính $\\vec{u}\\cdot\\vec{v}$.`, res, `$${u}\\cdot${v}\\cos ${ang}^\\circ = ${res}$.`, 'NHAN_BIET');
  });
  boxSizes.forEach(([a, b, c, diag]) => {
    bank.addP3(`Hình hộp chữ nhật có $AB=${a}, AD=${b}, AA'=${c}$. Độ dài vectơ $\\overrightarrow{AC'}$ bằng:`, diag, `$\\sqrt{${a}^2+${b}^2+${c}^2} = ${diag}$.`, 'NHAN_BIET');
  });
  ([
    ['Drone bay Đông $60$ m rồi lên cao $80$ m. Độ lớn độ dịch chuyển (mét) là:', 100, '$\\sqrt{60^2+80^2}=100$.'],
    ['Lực $35$ N kéo vật thẳng $8$ m cùng hướng. Công thực hiện (J) là:', 280, '$35 \\cdot 8 = 280$.'],
    ['Hai lực vuông góc $9$ N và $12$ N. Độ lớn hợp lực (N) là:', 15, '$\\sqrt{81+144}=15$.'],
    ['Hai lực bằng $25$ N hợp góc $120^\\circ$. Độ lớn hợp lực (N) là:', 25, '$25$ N.'],
    ['Lực $50$ N hợp hướng đi $60^\\circ$ kéo vật $6$ m. Công thực hiện (J) là:', 150, '$50\\cdot 6\\cdot 0{,}5 = 150$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'NHAN_BIET'));

  // [P3-TH] 40 câu
  for (let a = 1; a <= 12; a++) {
    bank.addP3(`Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $${a}$. Tính $\\overrightarrow{AB}\\cdot\\overrightarrow{AC'}$.`, a * a, `$a^2 = ${a * a}$.`, 'THONG_HIEU');
  }
  for (let a = 1; a <= 10; a++) {
    bank.addP3(`Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $${a}$. Góc giữa $\\overrightarrow{AB'}$ và $\\overrightarrow{BC'}$ bằng bao nhiêu độ?`, 60, `Tam giác $AB'D'$ đều nên góc $60^\\circ$.`, 'THONG_HIEU');
  }
  for (let a = 2; a <= 10; a += 2) {
    bank.addP3(`Cho tứ diện đều $ABCD$ cạnh $${a}$. Tính tích vô hướng $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$.`, (a * a) / 2, `$\\dfrac{${a}^2}{2} = ${(a * a) / 2}$.`, 'THONG_HIEU');
  }
  for (let a = 2; a <= 10; a += 2) {
    bank.addP3(`Cho tứ diện đều $ABCD$ cạnh $${a}$. Tính tích vô hướng $\\overrightarrow{AB}\\cdot\\overrightarrow{BC}$.`, -(a * a) / 2, `$-\\dfrac{${a}^2}{2} = -${(a * a) / 2}$.`, 'THONG_HIEU');
  }
  ([
    ['Đèn nặng $90$ N treo đối xứng bằng $3$ dây hợp phương đứng $60^\\circ$. Lực căng mỗi dây (N) là:', 60, '$3T\\cdot 0{,}5 = 90 \\Rightarrow T = 60$.'],
    ['Ba lực đôi một vuông góc $6$ N, $8$ N, $24$ N. Độ lớn hợp lực (N) là:', 26, '$\\sqrt{36+64+576}=26$.'],
    ['Hai lực $10$ N và $16$ N tạo hợp lực $14$ N. Góc giữa hai lực (độ) là:', 120, '$\\cos\\alpha = -0{,}5 \\Rightarrow 120^\\circ$.'],
    ['Khung ảnh nặng $48$ N treo $2$ dây đối xứng hợp nhau $120^\\circ$. Lực căng mỗi dây (N) là:', 48, '$2T\\cos 60^\\circ = 48$.'],
    ['Ba lực $30$ N, $40$ N, $50$ N đôi một vuông góc? Không, $9, 12, 20$: độ lớn hợp lực là:', 25, '$\\sqrt{81+144+400}=25$.'],
    ['Robot đi theo $3$ chiều vuông góc $3$ m, $4$ m, $12$ m. Khoảng cách thẳng đầu-cuối (m) là:', 13, '$\\sqrt{9+16+144}=13$.'],
    ['Khinh khí cầu lực nâng $400$ N, gió ngang $300$ N, bay chéo $10$ m theo hợp lực. Công (J) là:', 5000, '$F=500 \\Rightarrow A=5000$.'],
    ['Lực $80$ N hợp hướng đi $60^\\circ$ kéo xe đi $15$ m. Công thực hiện (J) là:', 600, '$80\\cdot 15\\cdot 0{,}5 = 600$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 4) {
      bank.addP3('Ba lực đôi một vuông góc có độ lớn $9$ N, $12$ N, $20$ N tác dụng vào vật. Độ lớn hợp lực (N) bằng:', 25, '$\\sqrt{9^2+12^2+20^2}=25$.', 'THONG_HIEU');
    } else {
      bank.addP3(item[0], item[1], item[2], 'THONG_HIEU');
    }
  });

  // [P3-VD] 12 câu
  ([
    ['Cho hình hộp thoi mọi cạnh bằng $2$, các góc tại $A$ đều $60^\\circ$. Giá trị của $AC\'^2$ bằng:', 24, '$AC\'^2 = 6a^2 = 24$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $3$, $M, N$ trung điểm $AD, BB\'$. Tính $\\overrightarrow{MN}\\cdot\\overrightarrow{AC\'}$.', 9, '$a^2 = 9$.'],
    ['Cho tứ diện $ABCD$ có $AB = CD = 8$, $M, N$ trung điểm $AD, BC$, $MN = 4\\sqrt{3}$. Góc nhọn giữa $AB$ và $CD$ bằng bao nhiêu độ?', 60, '$|\\cos\\varphi| = 0{,}5 \\Rightarrow 60^\\circ$.'],
    ['Cho $|\\vec{a}| = 3, |\\vec{b}| = 4, |\\vec{a}+\\vec{b}| = \\sqrt{37}$. Góc giữa $\\vec{a}$ và $\\vec{b}$ (độ) là:', 60, '$\\cos\\alpha = 0{,}5 \\Rightarrow 60^\\circ$.'],
    ['Cho ba vectơ cùng độ dài $2$ đôi một hợp góc $60^\\circ$. Bình phương độ dài tổng ba vectơ là:', 24, '$6a^2 = 24$.'],
    ['Cho tứ diện $ABCD$, $\\overrightarrow{AB}\\cdot\\overrightarrow{CD} = 0$ và $\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = 0$. Góc giữa $AD$ và $BC$ bằng bao nhiêu độ?', 90, 'Vuông góc ($90^\\circ$).'],
    ['Kiện hàng $900$ N treo $3$ dây đều có $\\cos\\alpha = 0{,}75$ với phương đứng. Lực căng mỗi dây (N) là:', 400, '$3T\\cdot 0{,}75 = 900 \\Rightarrow T = 400$.'],
    ['Hai cần cẩu hợp phương đứng $30^\\circ$ và $60^\\circ$, dây $30^\\circ$ căng $400\\sqrt{3}$ N. Trọng lượng vật (N) là:', 800, '$T_2 = 400 \\Rightarrow P = 600 + 200 = 800$.'],
    ['Cho hình chóp $S.ABCD$ đáy vuông cạnh $4$, $SA\\perp(ABCD), SA=4$. Côsin góc $(\\overrightarrow{SB}, \\overrightarrow{AC})$ bằng:', 0.5, '$\\cos = 0{,}5$.'],
    ['Cho hình lập phương $ABCD.A\'B\'C\'D\'$ cạnh $5$. Góc giữa $\\overrightarrow{AC}$ và $\\overrightarrow{DA\'}$ (độ) là:', 120, '$120^\\circ$.'],
    ['Cho $\\vec{a}, \\vec{b}$ có $|\\vec{a}|=5, |\\vec{b}|=8, (\\vec{a},\\vec{b})=60^\\circ$. Tính $|\\vec{a}-\\vec{b}|$.', 7, '$\\sqrt{25+64-40} = 7$.'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$, tỉ số $\\dfrac{AG}{AC\'}$ với $G$ trọng tâm $\\triangle A\'BD$ bằng (làm tròn 2 chữ số thập phân)? Chọn $3\\cdot AG / AC\'$:', 1, '$AG = \\dfrac{1}{3}AC\' \\Rightarrow 3\\cdot \\dfrac{AG}{AC\'} = 1$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 11) {
      bank.addP3('Cho hình hộp $ABCD.A\'B\'C\'D\'$, gọi $G$ là trọng tâm $\\triangle A\'BD$. Tính tỉ số $\\dfrac{AC\'}{AG}$.', 3, '$\\overrightarrow{AC\'} = 3\\overrightarrow{AG} \\Rightarrow \\dfrac{AC\'}{AG} = 3$.', 'VAN_DUNG');
    } else {
      bank.addP3(item[0], item[1], item[2], 'VAN_DUNG');
    }
  });

  // [P3-VDC] 3 câu
  ([
    ['Cho tứ diện đều $ABCD$ cạnh $4$. GTNN của $MA^2 + MB^2 + MC^2 + MD^2$ bằng:', 24, '$\\dfrac{3}{2} a^2 = 24$.'],
    ['Cho lập phương $ABCD.A\'B\'C\'D\'$ cạnh $6$. GTNN của $MA^2 + MC\'^2$ với $M \\in BD$ là:', 72, '$2a^2 = 72$.'],
    ['Ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ có độ dài $2, 4, 6$ và tổng bằng $\\vec{0}$. Tính $\\vec{a}\\cdot\\vec{b}+\\vec{b}\\cdot\\vec{c}+\\vec{c}\\cdot\\vec{a}$.', -28, '$-\\dfrac{4+16+36}{2} = -28$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
