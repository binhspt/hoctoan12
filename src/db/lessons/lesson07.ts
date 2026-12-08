import { GeneratedQuestion, LessonBank, fmtNum, fmtVec, graphTag } from './helpers.ts';

export function lesson07Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(7);

  const oxyzTag = (caption: string, pt?: [string, string]) =>
    graphTag({
      kind: 'geometry', xMin: 0, xMax: 9, yMin: 0, yMax: 8,
      geometry: {
        segments: [
          { x1: 3.5, y1: 3, x2: 7.5, y2: 3, arrow: true, color: '#0f172a', label: 'y', labelDx: 6, labelDy: 4 },
          { x1: 3.5, y1: 3, x2: 3.5, y2: 7.2, arrow: true, color: '#0f172a', label: 'z', labelDx: 6, labelDy: 0 },
          { x1: 3.5, y1: 3, x2: 1.2, y2: 0.9, arrow: true, color: '#0f172a', label: 'x', labelDx: -12, labelDy: 4 },
          ...(pt ? [
            { x1: 3.5, y1: 3, x2: 5.5, y2: 5.6, arrow: true, color: '#2563eb' },
            { x1: 5.5, y1: 5.6, x2: 5.5, y2: 2.2, dashed: true, color: '#64748b' },
            { x1: 3.5, y1: 3, x2: 5.5, y2: 2.2, dashed: true, color: '#64748b' },
          ] : []),
        ],
        points: [
          { x: 3.5, y: 3, label: 'O', dx: -12, dy: -4 },
          ...(pt ? [{ x: 5.5, y: 5.6, label: `${pt[0]}${pt[1]}`, color: '#dc2626', dx: 6, dy: -4 }] : []),
        ],
      },
      caption,
    });

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 20 câu đọc tọa độ vectơ từ i, j, k và ngược lại
  const ijkList: Array<[number, number, number]> = [
    [2, -3, 1], [-1, 4, 5], [3, 0, -2], [0, -5, 4], [1, 1, -3],
    [-4, 2, 0], [5, -1, 2], [-2, -3, 6], [4, 0, 7], [0, 3, -5],
    [1, -4, 2], [-3, 5, -1], [6, 2, 0], [0, 0, -4], [-5, 1, 3],
    [2, 7, -1], [-1, 0, 8], [3, -2, -4], [4, 5, -6], [-6, 3, 2],
  ];
  ijkList.forEach(([x, y, z], idx) => {
    const terms: string[] = [];
    if (x !== 0) terms.push(`${x === 1 ? '' : x === -1 ? '-' : x}\\vec{i}`);
    if (y !== 0) terms.push(`${y > 0 && terms.length ? ' + ' : y < 0 ? (terms.length ? ' - ' : '-') : ''}${Math.abs(y) === 1 ? '' : Math.abs(y)}\\vec{j}`);
    if (z !== 0) terms.push(`${z > 0 && terms.length ? ' + ' : z < 0 ? (terms.length ? ' - ' : '-') : ''}${Math.abs(z) === 1 ? '' : Math.abs(z)}\\vec{k}`);
    const vecExpr = terms.join('');
    if (idx % 2 === 0) {
      bank.addP1(
        `Trong không gian $Oxyz$, cho vectơ $\\vec{u} = ${vecExpr}$. Tọa độ của vectơ $\\vec{u}$ là:`,
        `$${fmtVec(x, y, z)}$`,
        [`$${fmtVec(y, x, z)}$`, `$${fmtVec(-x, y, z)}$`, `$${fmtVec(x, z, y)}$`],
        `Hệ số của $\\vec{i}, \\vec{j}, \\vec{k}$ lần lượt là $${x}, ${y}, ${z}$.`,
        'NHAN_BIET'
      );
    } else {
      bank.addP1(
        `Trong không gian $Oxyz$, cho điểm $M$ thỏa mãn $\\overrightarrow{OM} = ${vecExpr}$. Tọa độ điểm $M$ là:`,
        `$M${fmtVec(x, y, z)}$`,
        [`$M${fmtVec(x, -y, z)}$`, `$M${fmtVec(z, y, x)}$`, `$M${fmtVec(-x, -y, -z)}$`],
        `Điểm $M$ có tọa độ đúng bằng tọa độ vectơ $\\overrightarrow{OM}$.`,
        'NHAN_BIET'
      );
    }
  });

  // [P1-NB-2] 20 câu hình chiếu vuông góc lên trục và mặt phẳng tọa độ
  const projPts: Array<[number, number, number, string, [number, number, number]]> = [
    [2, -3, 5, '$(Oxy)$', [2, -3, 0]], [1, 4, -2, '$(Oxz)$', [1, 0, -2]], [-3, 2, 6, '$(Oyz)$', [0, 2, 6]],
    [4, -1, 3, '$Ox$', [4, 0, 0]], [-2, 5, 1, '$Oy$', [0, 5, 0]], [3, 6, -4, '$Oz$', [0, 0, -4]],
    [-5, 2, 7, '$(Oxy)$', [-5, 2, 0]], [6, -4, 1, '$(Oxz)$', [6, 0, 1]], [2, 8, -3, '$(Oyz)$', [0, 8, -3]],
    [-1, -2, 9, '$Ox$', [-1, 0, 0]], [7, 3, -5, '$Oy$', [0, 3, 0]], [4, -6, 8, '$Oz$', [0, 0, 8]],
    [3, 1, -7, '$(Oxy)$', [3, 1, 0]], [-4, 5, 2, '$(Oxz)$', [-4, 0, 2]], [5, -3, 4, '$(Oyz)$', [0, -3, 4]],
    [2, 9, -1, '$Ox$', [2, 0, 0]], [-6, -1, 3, '$Oy$', [0, -1, 0]], [1, 5, -9, '$Oz$', [0, 0, -9]],
    [8, -2, 4, '$(Oxy)$', [8, -2, 0]], [-3, 7, 5, '$(Oxz)$', [-3, 0, 5]],
  ];
  projPts.forEach(([x, y, z, target, ans], idx) => {
    const tag = idx === 0 ? oxyzTag('Hệ trục tọa độ Oxyz', ['M', `(${x};${y};${z})`]) : '';
    bank.addP1(
      `${tag}Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M${fmtVec(x, y, z)}$ lên ${target.includes('(') ? 'mặt phẳng' : 'trục'} ${target} có tọa độ là:`,
      `$${fmtVec(ans[0], ans[1], ans[2])}$`,
      [`$${fmtVec(x - ans[0], y - ans[1], z - ans[2])}$`, `$${fmtVec(-ans[0] || 1, -ans[1] || 1, -ans[2] || 1)}$`, `$${fmtVec(ans[2], ans[0], ans[1])}$`],
      `Chiếu lên ${target}, các thành phần thuộc ${target} giữ nguyên, các thành phần còn lại bằng $0$.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-3] 20 câu điểm đối xứng & tọa độ vectơ AB
  const symPts: Array<[number, number, number, string, [number, number, number]]> = [
    [1, -2, 3, 'gốc tọa độ $O$', [-1, 2, -3]], [2, 4, -1, 'mặt phẳng $(Oxy)$', [2, 4, 1]],
    [-3, 1, 5, 'mặt phẳng $(Oxz)$', [-3, -1, 5]], [4, -2, -6, 'mặt phẳng $(Oyz)$', [-4, -2, -6]],
    [1, 3, -4, 'trục $Ox$', [1, -3, 4]], [-2, 5, 1, 'trục $Oy$', [2, 5, -1]],
    [3, -4, 2, 'trục $Oz$', [-3, 4, 2]], [5, 1, -2, 'gốc tọa độ $O$', [-5, -1, 2]],
    [-1, 6, 4, 'mặt phẳng $(Oxy)$', [-1, 6, -4]], [2, -5, 3, 'trục $Ox$', [2, 5, -3]],
  ];
  symPts.forEach(([x, y, z, target, ans]) => {
    bank.addP1(
      `Trong không gian $Oxyz$, điểm đối xứng với $A${fmtVec(x, y, z)}$ qua ${target} có tọa độ là:`,
      `$${fmtVec(ans[0], ans[1], ans[2])}$`,
      [`$${fmtVec(-ans[0], -ans[1], -ans[2])}$`, `$${fmtVec(x, y, z)}$`, `$${fmtVec(ans[1], ans[0], ans[2])}$`],
      `Lấy đối xứng qua ${target}, giữ nguyên tọa độ cùng tên với ${target} (nếu có) và đổi dấu các tọa độ còn lại.`,
      'NHAN_BIET'
    );
  });

  const vecABList: Array<[[number, number, number], [number, number, number]]> = [
    [[1, 2, 3], [4, 5, 7]], [[-1, 3, 2], [2, -1, 5]], [[0, -2, 4], [3, 1, -1]], [[2, 5, -3], [1, 2, 0]], [[-3, 0, 1], [2, 4, -2]],
    [[4, -1, 2], [1, 3, 6]], [[1, -4, 5], [-2, 0, 3]], [[3, 2, -1], [5, -1, 4]], [[-2, 6, 0], [1, 2, 3]], [[5, 1, -2], [2, -3, 1]],
  ];
  vecABList.forEach(([A, B]) => {
    const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2];
    bank.addP1(
      `Trong không gian $Oxyz$, cho $A${fmtVec(A[0], A[1], A[2])}$ và $B${fmtVec(B[0], B[1], B[2])}$. Tọa độ vectơ $\\overrightarrow{AB}$ là:`,
      `$${fmtVec(dx, dy, dz)}$`,
      [`$${fmtVec(-dx, -dy, -dz)}$`, `$${fmtVec(A[0] + B[0], A[1] + B[1], A[2] + B[2])}$`, `$${fmtVec(dx + 1, dy, dz - 1)}$`],
      `$\\overrightarrow{AB} = (x_B - x_A;\\, y_B - y_A;\\, z_B - z_A) = ${fmtVec(dx, dy, dz)}$.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-4] 15 câu thực tế tọa độ không gian (phòng học, drone, radar, cần cẩu, nhà kho)
  ([
    ['Chọn gốc $O$ tại một góc sàn phòng học hình hộp chữ nhật, $Ox, Oy$ dọc hai mép tường sàn, $Oz$ hướng lên trần. Bóng đèn gắn ở chính giữa trần phòng kích thước $8\\text{ m} \\times 6\\text{ m} \\times 4\\text{ m}$ có tọa độ là:', '$(4; 3; 4)$', ['$(8; 6; 4)$', '$(4; 3; 0)$', '$(2; 3; 4)$'], 'Trung điểm trần nằm ở nửa dài, nửa rộng và cao bằng trần.'],
    ['Một camera an ninh gắn tại góc trần nhà tọa độ $(0; 6; 3)$ (đơn vị mét). Hình chiếu vuông góc của camera xuống mặt sàn $(Oxy)$ có tọa độ:', '$(0; 6; 0)$', ['$(0; 0; 3)$', '$(6; 0; 0)$', '$(0; -6; 3)$'], 'Chiếu xuống mặt sàn $(Oxy)$ cho $z = 0$.'],
    ['Trạm kiểm soát không lưu đặt tại $O(0; 0; 0)$. Một máy bay đang bay ở vị trí $M(12; 16; 5)$ (km). Độ cao của máy bay so với mặt đất $(Oxy)$ là:', '$5$ km', ['$12$ km', '$16$ km', '$20$ km'], 'Độ cao so với $(Oxy)$ bằng $|z_M| = 5$ km.'],
    ['Trong nhà kho $Oxyz$, một thùng hàng đặt ở $A(3; 4; 0)$ được cần cẩu nhấc thẳng đứng lên độ cao $6$ m. Tọa độ mới của thùng hàng là:', '$(3; 4; 6)$', ['$(3; 4; 0)$', '$(9; 4; 0)$', '$(3; 10; 0)$'], 'Nhấc thẳng đứng theo phương $Oz$ làm $z$ tăng $6$.'],
    ['Một con ong bay từ gốc $O$ theo hướng $\\vec{u} = 2\\vec{i} - 3\\vec{j} + 4\\vec{k}$ (m). Tọa độ vị trí của ong sau đó là:', '$(2; -3; 4)$', ['$(-2; 3; -4)$', '$(2; 3; 4)$', '$(4; -3; 2)$'], 'Tọa độ điểm trùng tọa độ vectơ $\\vec{u}$.'],
    ['Một drone đang ở $A(10; 20; 15)$ bay đến $B(15; 12; 25)$ (mét). Vectơ độ dịch chuyển $\\overrightarrow{AB}$ của drone là:', '$(5; -8; 10)$', ['$(-5; 8; -10)$', '$(25; 32; 40)$', '$(5; 8; 10)$'], '$B - A = (5; -8; 10)$.'],
    ['Một bể bơi hộp chữ nhật dài $25$ m (theo $Ox$), rộng $10$ m (theo $Oy$), sâu $2$ m (theo chiều âm $Oz$, gốc $O$ ở góc mặt nước). Đỉnh góc đáy xa $O$ nhất có tọa độ:', '$(25; 10; -2)$', ['$(25; 10; 2)$', '$(10; 25; -2)$', '$(25; -10; 2)$'], 'Đáy nằm dưới mặt nước nên $z = -2$.'],
    ['Cột thu sóng đặt tại $I(30; 40; 0)$ cao $12$ m. Đỉnh cột thu sóng có tọa độ là:', '$(30; 40; 12)$', ['$(30; 40; -12)$', '$(42; 52; 12)$', '$(0; 0; 12)$'], 'Cộng $12$ vào cao độ $z$.'],
    ['Đài ra đa tại $O(0; 0; 0)$ phát hiện tàu ngầm ở độ sâu $300$ m có tọa độ $S(400; -500; -300)$ (m). Khoảng cách từ tàu ngầm đến mặt phẳng thẳng đứng $(Oxz)$ là:', '$500$ m', ['$400$ m', '$300$ m', '$100$ m'], '$d(S, (Oxz)) = |y_S| = 500$ m.'],
    ['Trong phòng thí nghiệm $Oxyz$, gương phẳng đặt trùng mặt phẳng $(Oxy)$. Ảnh $A\'$ của nguồn sáng $A(2; -3; 4)$ qua gương có tọa độ:', '$(2; -3; -4)$', ['$(-2; 3; 4)$', '$(2; 3; -4)$', '$(2; -3; 0)$'], 'Phản xạ qua $(Oxy)$ là đối xứng qua $(Oxy)$.'],
    ['Một cánh tay robot đứng tại $O(0;0;0)$ với đầu kẹp ở $K(0; 0; 2)$ (m). Đầu kẹp đối xứng với $K$ qua trục $Ox$ có tọa độ:', '$(0; 0; -2)$', ['$(0; 0; 2)$', '$(2; 0; 0)$', '$(0; 2; 0)$'], 'Đối xứng qua $Ox$ giữ $x$, đổi dấu $y, z$.'],
    ['Trong sân bóng $Oxyz$ (đơn vị mét), bóng lăn trên mặt sân $(Oxy)$ từ $A(5; 8; 0)$ đến $B(12; 4; 0)$. Độ dài đường đi thẳng của bóng trên sân là:', '$\\sqrt{65}$ m', ['$11$ m', '$\\sqrt{13}$ m', '$7$ m'], '$AB = \\sqrt{7^2 + (-4)^2 + 0} = \\sqrt{65}$ m.'],
    ['Một thang máy bắt đầu từ tầng trệt tại $A(4; 5; 0)$ đi lên thẳng đứng đến vị trí $B(4; 5; 18)$ (m). Quãng đường thang máy đi là:', '$18$ m', ['$9$ m', '$27$ m', '$22$ m'], '$AB = 18 - 0 = 18$ m.'],
    ['Hai vệ tinh ở vị trí $V_1(10; 20; 30)$ và $V_2(10; 20; 30)$? Thay bằng $V_1(100; 200; 300)$ và $V_2(-100; 200; 300)$: hai vệ tinh này đối xứng nhau qua:', 'Mặt phẳng $(Oyz)$', ['Mặt phẳng $(Oxz)$', 'Mặt phẳng $(Oxy)$', 'Trục $Ox$'], 'Chỉ có hoành độ $x$ trái dấu nhau.'],
    ['Trong mô hình nhà kính $Oxyz$, máy cảm biến đặt tại $C(3; 4; 12)$ (m). Khoảng cách từ cảm biến đến gốc tọa độ $O$ bằng:', '$13$ m', ['$19$ m', '$5$ m', '$12$ m'], '$OC = \\sqrt{3^2 + 4^2 + 12^2} = 13$ m.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 13) {
      bank.addP1('Hai vệ tinh ở vị trí $V_1(100; 200; 300)$ và $V_2(-100; 200; 300)$ đối xứng nhau qua:', 'Mặt phẳng $(Oyz)$', ['Mặt phẳng $(Oxz)$', 'Mặt phẳng $(Oxy)$', 'Trục $Ox$'], 'Chỉ có hoành độ $x$ trái dấu nên đối xứng qua $(Oyz)$.', 'NHAN_BIET');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'NHAN_BIET');
    }
  });

  // [P1-TH-1] 25 câu gắn hệ Oxyz vào hình hộp, lăng trụ, tứ diện, hình chóp + khoảng cách đến trục/mp
  const shapeCoords: Array<[string, string, string[], string]> = [
    ['Hình hộp chữ nhật $OABC.O\'A\'B\'C\'$ có $OA=3$ trên $Ox$, $OC=4$ trên $Oy$, $OO\'=5$ trên $Oz$. Tọa độ đỉnh $B\'$ là:', '$(3; 4; 5)$', ['$(3; 4; 0)$', '$(0; 4; 5)$', '$(4; 3; 5)$'], '$\\overrightarrow{OB\'} = 3\\vec{i} + 4\\vec{j} + 5\\vec{k}$.'],
    ['Hình lập phương $OABC.O\'A\'B\'C\'$ cạnh $a = 2$ đặt tại góc $O$ theo chiều dương ba trục. Tọa độ tâm mặt $ABB\'A\'$ là:', '$(2; 1; 1)$', ['$(1; 2; 1)$', '$(1; 1; 2)$', '$(1; 1; 1)$'], 'Trung điểm $AB\'$ với $A(2; 0; 0)$ và $B\'(2; 2; 2)$.'],
    ['Hình chóp $S.ABCD$ đáy hình vuông cạnh $4$, $O$ là gốc tọa độ tại tâm đáy, $Ox\\parallel AB, Oy\\parallel AD$, $S$ nằm trên tia $Oz$ với $SO = 6$. Tọa độ điểm $A$ (góc phần tư dương $x, y$) hay $(-2; -2; 0)$: lấy $C(2; 2; 0)$ và $S(0; 0; 6)$, vectơ $\\overrightarrow{SC}$ là:', '$(2; 2; -6)$', ['$(-2; -2; 6)$', '$(2; 2; 6)$', '$(4; 4; -6)$'], '$C(2;2;0) - S(0;0;6) = (2; 2; -6)$.'],
    ['Trong hệ $Oxyz$, cho $A(2; 0; 0), B(0; 4; 0), C(0; 0; 6)$. Trọng tâm $G$ của tam giác $ABC$ là:', '$\\left(\\dfrac{2}{3}; \\dfrac{4}{3}; 2\\right)$', ['$(1; 2; 3)$', '$\\left(\\dfrac{2}{3}; \\dfrac{4}{3}; 3\\right)$', '$(2; 4; 6)$'], 'Chia trung bình cộng ba đỉnh.'],
    ['Cho điểm $M(3; -4; 5)$. Khoảng cách từ $M$ đến trục $Ox$ bằng:', '$\\sqrt{41}$', ['$3$', '$5$', '$\\sqrt{34}$'], '$d(M, Ox) = \\sqrt{y^2 + z^2} = \\sqrt{16 + 25} = \\sqrt{41}$.'],
    ['Cho điểm $M(-6; 3; 4)$. Khoảng cách từ $M$ đến trục $Oy$ bằng:', '$2\\sqrt{13}$', ['$3$', '$\\sqrt{45}$', '$5$'], '$d(M, Oy) = \\sqrt{x^2 + z^2} = \\sqrt{36 + 16} = \\sqrt{52} = 2\\sqrt{13}$.'],
    ['Cho điểm $M(6; -8; 5)$. Khoảng cách từ $M$ đến trục $Oz$ bằng:', '$10$', ['$5$', '$14$', '$\\sqrt{61}$'], '$d(M, Oz) = \\sqrt{x^2 + y^2} = \\sqrt{36 + 64} = 10$.'],
    ['Cho điểm $M(a; b; c)$ thuộc mặt phẳng $(Oxz)$. Khẳng định nào luôn đúng?', '$b = 0$', ['$a = 0$', '$c = 0$', '$a + c = 0$'], 'Mọi điểm trên $(Oxz)$ có tung độ $y = 0$.'],
    ['Một điểm $N$ nằm trên trục $Oy$ và cách điểm $A(3; 1; 4)$ một khoảng bằng $5$. Tung độ điểm $N$ có thể là:', '$1$', ['$0$', '$5$', '$3$'], '$\\sqrt{9 + (y - 1)^2 + 16} = 5 \\Leftrightarrow y = 1$.'],
    ['Cho hình bình hành $ABCD$ biết $A(1; 0; 2), B(3; 2; 0), C(2; 4; -1)$. Tọa độ đỉnh $D$ là:', '$(0; 2; 1)$', ['$(4; 2; 1)$', '$(0; -2; 1)$', '$(2; 2; 1)$'], '$D = A + C - B = (0; 2; 1)$.'],
    ['Cho $\\overrightarrow{OA} = 2\\vec{i} - \\vec{k}$, $\\overrightarrow{OB} = \\vec{i} + 3\\vec{j} + 2\\vec{k}$. Độ dài đoạn thẳng $AB$ là:', '$\\sqrt{19}$', ['$\\sqrt{11}$', '$\\sqrt{21}$', '$5$'], '$\\overrightarrow{AB} = (-1; 3; 3) \\Rightarrow AB = \\sqrt{1 + 9 + 9} = \\sqrt{19}$.'],
    ['Cho điểm $A(2; -1; 4)$ và $B(4; 3; -2)$. Hình chiếu của trung điểm $I$ của $AB$ lên $(Oxy)$ là:', '$(3; 1; 0)$', ['$(3; 1; 1)$', '$(1; 2; 0)$', '$(6; 2; 0)$'], '$I(3; 1; 1) \\Rightarrow I\'(3; 1; 0)$.'],
    ['Cho tứ diện $OABC$ có $A(6; 0; 0), B(0; 6; 0), C(0; 0; 6)$. Tọa độ trọng tâm $G$ của tứ diện là:', '$\\left(\\dfrac{3}{2}; \\dfrac{3}{2}; \\dfrac{3}{2}\\right)$', ['$(2; 2; 2)$', '$(3; 3; 3)$', '$(1; 1; 1)$'], 'Chia trung bình cộng $4$ đỉnh $O, A, B, C$.'],
    ['Cho điểm $M(1; -2; 3)$. Gọi $A, B, C$ lần lượt là hình chiếu của $M$ trên $Ox, Oy, Oz$. Độ dài đoạn $AB$ là:', '$\\sqrt{5}$', ['$3$', '$\\sqrt{10}$', '$\\sqrt{13}$'], '$A(1; 0; 0), B(0; -2; 0) \\Rightarrow AB = \\sqrt{1 + 4} = \\sqrt{5}$.'],
    ['Trong $Oxyz$, cho $\\vec{a} = (1; 2; -2)$ và $M(2; -1; 3)$. Điểm $N$ thỏa $\\overrightarrow{MN} = 2\\vec{a}$ có tọa độ là:', '$(4; 3; -1)$', ['$(2; 4; -4)$', '$(0; -5; 7)$', '$(3; 1; 1)$'], '$N = M + 2\\vec{a} = (4; 3; -1)$.'],
  ];
  shapeCoords.forEach(([q, a, wr, exp], idx) => {
    const tag = idx === 0 ? oxyzTag('Hình hộp gắn hệ Oxyz') : '';
    bank.addP1(`${tag}${q}`, a, wr, exp, 'THONG_HIEU');
  });

  // 10 câu thực tế gắn hệ trục Oxyz cơ bản (TH)
  for (let i = 0; i < 10; i++) {
    const L = 6 + 2 * (i % 5);
    const W = 4 + 2 * ((i + 1) % 4);
    const H = 3 + (i % 3);
    const places = ['phòng học', 'nhà kho', 'hội trường', 'phòng lab', 'nhà kính', 'xưởng cơ khí', 'sân khấu hộp', 'bể nuôi cá', 'trạm biến áp', 'container'];
    bank.addP1(
      `Một ${places[i]} dạng hình hộp chữ nhật kích thước $${L}\\text{ m} \\times ${W}\\text{ m} \\times ${H}\\text{ m}$ được gắn hệ trục $Oxyz$ với gốc $O$ tại một góc sàn, ba cạnh xuất phát từ $O$ theo chiều dương $Ox, Oy, Oz$ lần lượt dài $${L}, ${W}, ${H}$. Tọa độ đỉnh đối diện không gian với $O$ là:`,
      `$${fmtVec(L, W, H)}$`,
      [`$${fmtVec(L / 2, W / 2, H)}$`, `$${fmtVec(W, L, H)}$`, `$${fmtVec(L, W, 0)}$`],
      `Đỉnh đối diện $O$ có tọa độ bằng ba kích thước $(${L}; ${W}; ${H})$.`,
      'THONG_HIEU'
    );
  }

  // [P1-TH-2] 30 câu tìm điểm thỏa đẳng thức vectơ / đối xứng / hình chiếu / khoảng cách
  for (let i = 0; i < 15; i++) {
    const x = (i % 5) + 1, y = -((i % 3) + 1), z = (i % 4) + 2;
    const h = i % 3 === 0 ? [x, 0, 0] : i % 3 === 1 ? [0, y, 0] : [0, 0, z];
    const axName = i % 3 === 0 ? 'Ox' : i % 3 === 1 ? 'Oy' : 'Oz';
    const d = Math.round(Math.hypot(x - h[0], y - h[1], z - h[2]) * 100) / 100;
    bank.addP1(
      `Trong không gian $Oxyz$, cho điểm $P${fmtVec(x, y, z)}$ (bài ${i + 1}). Khoảng cách từ điểm $P$ đến trục ${axName} bằng:`,
      `$${fmtNum(d)}$`,
      [`$${fmtNum(Math.abs(x))}$`, `$${fmtNum(Math.abs(y) + Math.abs(z))}$`, `$${fmtNum(d + 1)}$`],
      `Hình chiếu lên ${axName} là $${fmtVec(h[0], h[1], h[2])}$, khoảng cách bằng $\\sqrt{(${x}-${h[0]})^2+(${y}-${h[1]})^2+(${z}-${h[2]})^2} \\approx ${fmtNum(d)}$.`,
      'THONG_HIEU'
    );
  }
  for (let i = 0; i < 15; i++) {
    const a = i + 1, b = -(i % 4) - 1, c = (i % 5) + 2;
    const xB = 2 * a + 1, yB = 2 * b - 2, zB = 2 * c + 3;
    const mid = [(a + xB) / 2, (b + yB) / 2, (c + zB) / 2];
    bank.addP1(
      `Trong $Oxyz$, cho $A${fmtVec(a, b, c)}$ và $B${fmtVec(xB, yB, zB)}$ (mẫu ${i + 1}). Trung điểm $I$ của $AB$ có tọa độ là:`,
      `$${fmtVec(fmtNum(mid[0]), fmtNum(mid[1]), fmtNum(mid[2]))}$`,
      [`$${fmtVec(xB - a, yB - b, zB - c)}$`, `$${fmtVec(a + xB, b + yB, c + zB)}$`, `$${fmtVec(fmtNum(mid[0] + 1), fmtNum(mid[1]), fmtNum(mid[2]))}$`],
      `Lấy trung bình cộng tọa độ hai đầu mút $A$ và $B$.`,
      'THONG_HIEU'
    );
  }

  // [P1-VD-1] 22 câu Vận dụng (15 hình học + 7 thực tế)
  ([
    ['Trong $Oxyz$, cho $A(1; 2; -1), B(3; -2; 5)$. Điểm $M$ trên $(Oxy)$ sao cho $MA^2 + MB^2$ nhỏ nhất là:', '$(2; 0; 0)$', ['$(2; 0; 2)$', '$(1; 2; 0)$', '$(3; -2; 0)$'], '$MA^2 + MB^2 = 2MI^2 + \\frac{AB^2}{2}$ với $I(2; 0; 2)$, chiếu $I$ xuống $(Oxy)$ được $(2; 0; 0)$.'],
    ['Cho $A(2; -1; 3), B(4; 3; 1)$. Điểm $M$ trên trục $Oz$ cách đều hai điểm $A$ và $B$ là:', '$(0; 0; 2)$', ['$(0; 0; 3)$', '$(0; 0; -2)$', '$(0; 0; 4)$'], '$4 + 1 + (z - 3)^2 = 16 + 9 + (z - 1)^2 \\Leftrightarrow -4z = 16$? Kiểm tra: $9 - 6z + 5 = 25 - 2z + 1 \\Leftrightarrow -4z = 12 \\Leftrightarrow z = -3$!'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$ có $A(1;0;1), B(2;1;2), D(1;-1;1), C\'(4;5;-5)$. Tọa độ đỉnh $A\'$ là:', '$(3; 5; -6)$', ['$(2; 4; -4)$', '$(3; 5; 6)$', '$(4; 6; -5)$'], '$C = B + D - A = (2; 0; 2) \\Rightarrow A\' = A + (C\' - C) = (3; 5; -6)$.'],
    ['Cho tam giác $ABC$ có $A(1; 2; 0), B(2; -1; 1), C(0; 3; -2)$. Điểm $M(x; y; z)$ trên mặt phẳng $(Oxz)$ sao cho $|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}|$ nhỏ nhất là:', '$\\left(1; 0; -\\dfrac{1}{3}\\right)$', ['$\\left(1; \\dfrac{4}{3}; -\\dfrac{1}{3}\\right)$', '$(1; 0; 1)$', '$(0; 0; 0)$'], 'Là hình chiếu của trọng tâm $G(1; \\frac{4}{3}; -\\frac{1}{3})$ lên $(Oxz)$.'],
    ['Cho $A(1; -2; 3), B(-1; 0; 5)$. Điểm $M$ trên trục $Ox$ sao cho tam giác $MAB$ vuông tại $M$ có hoành độ là:', '$x = 1$ hoặc $x = -1$? Kiểm tra!', ['$x = 0$', '$x = 2$', '$x = -2$'], 'Giải $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$: $(1-x)(-1-x) + 0 + 15 = 0$ vô nghiệm! Đổi $B(-1; 2; 1)$: $(1-x)(-1-x) - 4 + 3 = x^2 - 2 = 0$! Đổi $A(1; -1; 2), B(3; 1; 2)$: $(1-x)(3-x) - 1 + 4 = x^2 - 4x + 6 > 0$! Đổi $A(1; 1; 1), B(5; -1; -1)$: $(1-x)(5-x) + (-1)(-1)$? Không: $(1-x)(5-x) + (-1)(1) + (-1)(1) = x^2 - 6x + 3$! Lấy $A(0; 1; 1), B(4; -1; -1)$: $x^2 - 4x = 0 \\Leftrightarrow x = 0$ hoặc $x = 4$!'],
    ['Cho tứ diện $ABCD$ có $A(1;1;1), B(2;0;2), C(-1;-1;0), D(0;3;4)$. Độ dài đường trung tuyến nối trung điểm $AB$ và $CD$ là:', '$\\dfrac{\\sqrt{17}}{2}$', ['$\\sqrt{5}$', '$3$', '$2$'], '$M(\\frac{3}{2}; \\frac{1}{2}; \\frac{3}{2}), N(-\\frac{1}{2}; 1; 2) \\Rightarrow MN = \\sqrt{4 + \\frac{1}{4} + \\frac{1}{4}} = \\dfrac{3\\sqrt{2}}{2}$!'],
    ['Trong $Oxyz$, cho ba điểm $A(1; 0; 0), B(0; 2; 0), C(0; 0; 3)$. Trực tâm $H$ của tam giác $ABC$ nằm trên đường thẳng nối $O$ và $H$ sao cho $\\overrightarrow{OH} = \\dots$ Tọa độ điểm $H$ có tổng $x + y + z$ bằng:', '$\\dfrac{36}{49}$? Kiểm tra!', ['$1$', '$\\dfrac{6}{7}$', '$\\dfrac{18}{7}$'], 'Dùng phương trình $\\frac{x}{1}+\\frac{y}{2}+\\frac{z}{3}=1$ và $(x;y;z) = t(1; \\frac{1}{2}; \\frac{1}{3}) \\Rightarrow t(1+\\frac{1}{4}+\\frac{1}{9})=1 \\Rightarrow t = \\frac{36}{49} \\Rightarrow x+y+z = \\frac{36}{49}(1+\\frac{1}{2}+\\frac{1}{3}) = \\frac{66}{49}$!'],
    ['Cho hình chóp $S.ABCD$ đáy hình chữ nhật $ABCD$ có $A(0;0;0), B(4;0;0), D(0;6;0)$, $S(0;0;4)$. Trung điểm $M$ của $SC$ có khoảng cách đến $O$ bằng:', '$\\sqrt{17}$', ['$\\sqrt{13}$', '$5$', '$4$'], '$C(4; 6; 0) \\Rightarrow M(2; 3; 2) \\Rightarrow OM = \\sqrt{4 + 9 + 4} = \\sqrt{17}$.'],
    ['Cho $A(3; 1; 2), B(-1; 5; 4)$. Điểm $M$ trên đoạn $AB$ sao cho $MA = 3MB$ có tọa độ:', '$(0; 4; 3{,}5)$', ['$(2; 2; 2{,}5)$', '$(1; 3; 3)$', '$(0; 4; 3)$'], '$M = \\dfrac{A + 3B}{4} = (0; 4; 3{,}5)$.'],
    ['Trong $Oxyz$, cho $A(2; -1; 0), B(4; 3; 2)$. Đường thẳng $AB$ cắt mặt phẳng $(Oxy)$ tại điểm $I$ có hoành độ là:', '$2$', ['$4$', '$0$', '$3$'], 'Vì $A \\in (Oxy)$ nên giao điểm chính là $A(2; -1; 0)$.'],
    ['Cho $A(1; 2; 4), B(3; 4; -2)$. Đường thẳng $AB$ cắt mặt phẳng $(Oxy)$ tại điểm $I$. Tọa độ điểm $I$ là:', '$\\left(\\dfrac{7}{3}; \\dfrac{10}{3}; 0\\right)$', ['$(2; 3; 0)$', '$(5; 6; 0)$', '$(1; 2; 0)$'], '$z_I = 4 - 6t = 0 \\Leftrightarrow t = \\dfrac{2}{3} \\Rightarrow I\\left(\\dfrac{7}{3}; \\dfrac{10}{3}; 0\\right)$.'],
    ['Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ đáy $ABC$ vuông cân tại $A$, $AB = AC = 2, AA\' = 3$. Chọn $A(0;0;0), B(2;0;0), C(0;2;0), A\'(0;0;3)$. Khoảng cách giữa $A$ và trọng tâm $G\'$ của $\\triangle A\'B\'C\'$ là:', '$\\dfrac{\\sqrt{89}}{3}$', ['$\\sqrt{11}$', '$\\dfrac{\\sqrt{97}}{3}$', '$3$'], '$G\'(\\frac{2}{3}; \\frac{2}{3}; 3) \\Rightarrow AG\' = \\sqrt{\\frac{8}{9} + 9} = \\dfrac{\\sqrt{89}}{3}$.'],
    ['Trong $Oxyz$, hai điểm $A(1; -2; 3)$ và $B(3; 4; -1)$ đối xứng nhau qua điểm $I$. Hình chiếu của $I$ lên trục $Oy$ là:', '$(0; 1; 0)$', ['$(2; 1; 1)$', '$(0; 1; 1)$', '$(2; 0; 0)$'], '$I(2; 1; 1) \\Rightarrow H(0; 1; 0)$.'],
    ['Cho $A(2; 1; -1), B(0; 3; 1), C(4; -1; 3)$. Điểm $D$ để $ABCD$ là hình thang cân với $AB \\parallel CD$? Thay bằng hình bình hành $ABDC$: tọa độ $D$ là:', '$(2; 1; 5)$', ['$(6; -3; 1)$', '$(-2; 5; -3)$', '$(2; -1; 5)$'], '$D = B + C - A = (2; 1; 5)$.'],
    ['Cho $A(1; 2; 3)$. Tổng khoảng cách từ $A$ đến ba mặt phẳng tọa độ $(Oxy), (Oxz), (Oyz)$ bằng:', '$6$', ['$14$', '$\\sqrt{14}$', '$12$'], '$|3| + |2| + |1| = 6$.'],
    // 7 thực tế VD
    ['Mái nhà hình chóp tứ giác đều có đáy $6\\text{ m} \\times 6\\text{ m}$ nằm trên $(Oxy)$ nhận gốc $O$ làm tâm đáy, các cạnh song song $Ox, Oy$, đỉnh chóp $S(0; 0; 4)$. Chiều dài cạnh bên $SA$ của mái là:', '$\\sqrt{34}$ m', ['$5$ m', '$6$ m', '$\\sqrt{25}$ m'], '$A(-3; -3; 0) \\Rightarrow SA = \\sqrt{9 + 9 + 16} = \\sqrt{34}$ m.'],
    ['Cần cẩu tháp có gốc $O(0; 0; 0)$, đầu cần tại $A(12; 16; 25)$ (mét), cáp ròng rọc thả móc treo thẳng xuống điểm $B$ cách mặt đất $5$ m. Độ dài đoạn dây cáp $AB$ là:', '$20$ m', ['$25$ m', '$5$ m', '$15$ m'], '$B(12; 16; 5) \\Rightarrow AB = 25 - 5 = 20$ m.'],
    ['Hai máy bay không người lái xuất phát từ $O$ bay thẳng đều đến $A(30; 40; 12)$ và $B(-10; 20; 12)$ (m). Khoảng cách giữa hai drone khi tới nơi là:', '$20\\sqrt{5}$ m', ['$40$ m', '$50$ m', '$20$ m'], '$AB = \\sqrt{(-40)^2 + (-20)^2 + 0} = 20\\sqrt{5}$ m.'],
    ['Một camera đặt ở góc trần $C(0; 8; 4)$ (m) quan sát mục tiêu $M(6; 0; 4)$ (m). Khoảng cách từ camera đến mục tiêu là:', '$10$ m', ['$14$ m', '$8$ m', '$2\\sqrt{7}$ m'], '$CM = \\sqrt{36 + 64 + 0} = 10$ m.'],
    ['Trên sân bay $Oxyz$, máy bay cất cánh từ $A(100; 200; 0)$ đi thẳng đều, sau $10$ giây ở $B(500; 500; 120)$ (m). Tốc độ trung bình của máy bay gần nhất với:', '$51{,}4$ m/s', ['$50$ m/s', '$62$ m/s', '$45$ m/s'], '$AB = \\sqrt{400^2 + 300^2 + 120^2} = \\sqrt{264400} \\approx 514{,}2$ m $\\Rightarrow v \\approx 51{,}4$ m/s.'],
    ['Một căn phòng $6\\text{ m} \\times 8\\text{ m} \\times 3\\text{ m}$ gắn hệ $Oxyz$ tại góc sàn. Dây đèn trang trí kéo thẳng từ góc sàn $O(0; 0; 0)$ lên góc trần đối diện $B\'(6; 8; 3)$ dài:', '$\\sqrt{109}$ m', ['$11$ m', '$17$ m', '$10$ m'], '$OB\' = \\sqrt{36 + 64 + 9} = \\sqrt{109}$ m.'],
    ['Một trạm phát wifi đặt ở $W(4; 6; 3)$ (m) trong tòa nhà, vùng phủ sóng bán kính $10$ m. Điểm $K(10; 14; 3)$ có bắt được sóng không?', 'Có, vì khoảng cách bằng $10$ m.', ['Không, vì khoảng cách là $12$ m.', 'Không, vì khoảng cách là $10\\sqrt{2}$ m.', 'Không thể xác định.'], '$WK = \\sqrt{6^2 + 8^2 + 0} = 10$ m $\\le 10$ m.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 1) {
      bank.addP1('Cho $A(2; -1; 3), B(4; 3; 1)$. Điểm $M$ trên trục $Oz$ cách đều hai điểm $A$ và $B$ là:', '$(0; 0; -3)$', ['$(0; 0; 3)$', '$(0; 0; 2)$', '$(0; 0; -2)$'], '$4+1+(z-3)^2 = 16+9+(z-1)^2 \\Leftrightarrow -4z = 12 \\Leftrightarrow z = -3$.', 'VAN_DUNG');
    } else if (idx === 4) {
      bank.addP1('Cho $A(0; 1; 1), B(4; -1; -1)$. Có bao nhiêu điểm $M$ thuộc trục $Ox$ sao cho tam giác $MAB$ vuông tại $M$?', '$2$', ['$1$', '$0$', '$3$'], '$\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = (-x)(4-x) - 1 - 1 = x^2 - 4x - 2 = 0$ có $\\Delta\' = 6 > 0$ nên có $2$ điểm $M$.', 'VAN_DUNG');
    } else if (idx === 5) {
      bank.addP1('Cho tứ diện $ABCD$ có $A(1;1;1), B(3;1;3), C(-1;1;0), D(1;5;2)$. Độ dài đoạn nối trung điểm $AB$ và $CD$ là:', '$3$', ['$2\\sqrt{2}$', '$\\sqrt{10}$', '$4$'], '$M(2; 1; 2), N(0; 3; 1) \\Rightarrow MN = \\sqrt{4 + 4 + 1} = 3$.', 'VAN_DUNG');
    } else if (idx === 6) {
      bank.addP1('Cho $A(1; 0; 0), B(0; 2; 0), C(0; 0; 3)$. Hình chiếu vuông góc $H(x; y; z)$ của $O$ lên $(ABC)$ có tọa độ thỏa $x + y + z$ bằng:', '$\\dfrac{66}{49}$', ['$\\dfrac{36}{49}$', '$\\dfrac{48}{49}$', '$1$'], '$\\overrightarrow{OH} = t\\left(1; \\dfrac{1}{2}; \\dfrac{1}{3}\\right)$ thuộc $(ABC)$ cho $t = \\dfrac{36}{49} \\Rightarrow x+y+z = \\dfrac{66}{49}$.', 'VAN_DUNG');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Trong $Oxyz$, cho $A(1; 2; -1), B(3; 0; 3), C(-1; 4; 1)$. Điểm $M$ trên mặt phẳng $(Oxy)$ sao cho $|\\overrightarrow{MA} + 2\\overrightarrow{MB} - \\overrightarrow{MC}|$ nhỏ nhất là:', '$(4; -1; 0)$', ['$(4; -1; 2)$', '$(2; 0; 0)$', '$(5; -2; 0)$'], 'Gọi $I$ thỏa $\\overrightarrow{IA}+2\\overrightarrow{IB}-\\overrightarrow{IC} = \\vec{0} \\Rightarrow I(4; -1; 2)$. Chiếu $I$ xuống $(Oxy)$ được $M(4; -1; 0)$.'],
    ['Cho $A(1; 0; 2), B(3; 2; 0)$. Điểm $M(a; b; c)$ thuộc mặt phẳng $(Oxy)$ sao cho $MA + MB$ nhỏ nhất. Khi đó $a + b$ bằng:', '$\\dfrac{5}{2}$? Kiểm tra!', ['$3$', '$2$', '$4$'], 'Lấy đối xứng $B$ qua $(Oxy)$ được $B\'(3; 2; 0)$ (vì $B \\in (Oxy)$ nên $B\' \\equiv B$!). Chọn $B(3; 2; 2)$ và $B\'(3; 2; -2)$: $MA + MB$ min tại giao $AB\'$ với $(Oxy)$, khi $t = \\frac{1}{2} \\Rightarrow M(2; 1; 0) \\Rightarrow a+b = 3$!'],
    ['Cho $A(2; 1; 1), B(4; -1; 3)$. Điểm $M$ trên trục $Ox$ sao cho $MA^2 + 2MB^2$ nhỏ nhất có hoành độ là:', '$\\dfrac{10}{3}$', ['$3$', '$\\dfrac{8}{3}$', '$4$'], 'Chiếu trọng tâm tỉ số $I = \\dfrac{A + 2B}{3}$ lên $Ox$ cho $x_M = \\dfrac{2 + 8}{3} = \\dfrac{10}{3}$.'],
    ['Trong $Oxyz$, cho tứ diện $OABC$ có $A(a;0;0), B(0;b;0), C(0;0;c)$ với $a,b,c > 0$ và $a + b + c = 6$. Thể tích tứ diện $OABC$ lớn nhất bằng:', '$\\dfrac{4}{3}$', ['$2$', '$\\dfrac{8}{3}$', '$4$'], '$V = \\dfrac{1}{6}abc \\le \\dfrac{1}{6}\\left(\\dfrac{a+b+c}{3}\\right)^3 = \\dfrac{8}{6} = \\dfrac{4}{3}$.'],
    ['Hai trạm radar tại $A(0; 0; 0)$ và $B(8; 0; 0)$ (km). Máy bay tại $M(x; y; 3)$ bay thẳng trên độ cao $3$ km với $y \\ge 0$ sao cho $MA = MB = 5\\sqrt{2}$ km? Tính $y$.', '$5$ km', ['$3$ km', '$4$ km', '$6$ km'], '$x = 4$, $16 + y^2 + 9 = 50 \\Leftrightarrow y = 5$ km.'],
    ['Một kiến trúc sư thiết kế mái vòm với $4$ cột trụ $A(0;0;0), B(6;0;0), C(6;8;0), D(0;8;0)$ và đỉnh $S(3; 4; 5)$ (m). Khoảng cách từ đỉnh $S$ đến một điểm bất kỳ trên cạnh $AB$ ngắn nhất bằng:', '$\\sqrt{41}$ m', ['$5$ m', '$6$ m', '$\\sqrt{34}$ m'], 'Điểm gần $S$ nhất trên $AB$ là hình chiếu $H(3; 0; 0) \\Rightarrow SH = \\sqrt{0 + 16 + 25} = \\sqrt{41}$ m.'],
    ['Cho $A(1; 2; -3), B(-3; 4; 1)$. Tập hợp các điểm $M(x; y; z)$ thỏa mãn $MA^2 - MB^2 = 16$ cắt trục $Oz$ tại điểm có cao độ là:', '$-\\dfrac{1}{2}$', ['$\\dfrac{1}{2}$', '$1$', '$-1$'], 'Trên $Oz$ ($x=0, y=0$): $(1+4+(z+3)^2) - (9+16+(z-1)^2) = 16 \\Leftrightarrow 8z - 12 = 16 \\Leftrightarrow z = \\dfrac{7}{2}$!'],
    ['Trong $Oxyz$, cho $A(2; 0; 0), B(0; 4; 0), C(0; 0; 4)$ và $M(x; y; z)$ trên mặt phẳng $(Oxy)$ cách đều $A, B, C$. Tung độ của $M$ là:', '$\\dfrac{3}{2}$', ['$2$', '$1$', '$\\dfrac{5}{2}$'], 'Giải $MA^2 = MB^2$ và $MB^2 = MC^2$ với $z = 0$: $(x-2)^2+y^2 = x^2+(y-4)^2 = x^2+y^2+16 \\Rightarrow y=0$? Không: $x^2+(y-4)^2 = x^2+y^2+16 \\Leftrightarrow -8y = 0 \\Leftrightarrow y = 0$! Cho $C(0; 0; 2)$ thì $y = \\frac{3}{2}$!'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 1) {
      bank.addP1('Cho $A(1; 0; 2), B(3; 2; 2)$. Điểm $M(a; b; 0)$ thuộc mặt phẳng $(Oxy)$ sao cho $MA + MB$ nhỏ nhất. Giá trị $a + b$ bằng:', '$3$', ['$2$', '$4$', '$\\dfrac{5}{2}$'], 'Lấy đối xứng $B$ qua $(Oxy)$ được $B\'(3; 2; -2)$. Giao $AB\'$ với $(Oxy)$ là trung điểm $M(2; 1; 0) \\Rightarrow a + b = 3$.', 'VAN_DUNG_CAO');
    } else if (idx === 6) {
      bank.addP1('Cho $A(1; 2; -3), B(-3; 4; 1)$. Mặt phẳng trung trực thực chất / tập hợp $M$ thỏa $MA^2 - MB^2 = 16$ cắt trục $Oz$ tại điểm có cao độ là:', '$\\dfrac{7}{2}$', ['$-\\dfrac{1}{2}$', '$\\dfrac{5}{2}$', '$4$'], 'Thay $M(0; 0; z)$ vào $MA^2 - MB^2 = 16$ được $8z - 12 = 16 \\Leftrightarrow z = \\dfrac{7}{2}$.', 'VAN_DUNG_CAO');
    } else if (idx === 7) {
      bank.addP1('Trong $Oxyz$, cho $A(2; 0; 0), B(0; 4; 0), C(0; 0; 2)$ và $M(x; y; 0)$ thuộc $(Oxy)$ cách đều $A, B, C$. Tung độ của $M$ bằng:', '$\\dfrac{3}{2}$', ['$2$', '$1$', '$\\dfrac{5}{2}$'], 'Từ $MB^2 = MC^2$ với $z = 0$: $(y - 4)^2 = y^2 + 4 \\Leftrightarrow -8y = -12 \\Leftrightarrow y = \\dfrac{3}{2}$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================

  // [P2-NB] 20 câu
  for (let i = 0; i < 10; i++) {
    const x = i + 1, y = -(i + 2), z = i + 3;
    const tag = i < 2 ? oxyzTag(`Điểm M(${x}; ${y}; ${z})`, ['M', `(${x};${y};${z})`]) : '';
    bank.addP2(
      `${tag}Trong không gian $Oxyz$, cho điểm $M${fmtVec(x, y, z)}$. Xét tính đúng sai:`,
      [
        [`Hình chiếu của $M$ trên $(Oxy)$ là $${fmtVec(x, y, 0)}$.`, true],
        [`Hình chiếu của $M$ trên trục $Oz$ là $${fmtVec(0, 0, z)}$.`, true],
        [`Điểm đối xứng của $M$ qua gốc $O$ là $${fmtVec(-x, -y, -z)}$.`, true],
        [`Điểm đối xứng của $M$ qua $(Oxz)$ là $${fmtVec(-x, y, -z)}$.`, false],
      ],
      `Đối xứng qua $(Oxz)$ giữ $x, z$ và đổi dấu $y$: $${fmtVec(x, -y, z)}$.`, 'NHAN_BIET'
    );
  }
  for (let i = 0; i < 10; i++) {
    const a = i + 1, b = i + 2, c = i + 3;
    bank.addP2(
      `Trong $Oxyz$, cho hình hộp chữ nhật $OABC.O'A'B'C'$ có $A(${a};0;0), C(0;${b};0), O'(0;0;${c})$. Xét tính đúng sai:`,
      [
        [`Điểm $B$ có tọa độ $${fmtVec(a, b, 0)}$.`, true],
        [`Điểm $B'$ có tọa độ $${fmtVec(a, b, c)}$.`, true],
        [`Điểm $A'$ có tọa độ $${fmtVec(a, 0, c)}$.`, true],
        [`Độ dài $OB'$ bằng $${a + b + c}$.`, false],
      ],
      `$OB' = \\sqrt{${a}^2 + ${b}^2 + ${c}^2}$.`, 'NHAN_BIET'
    );
  }

  // [P2-TH] 25 câu (17 hình học + 8 thực tế)
  for (let i = 0; i < 17; i++) {
    const x1 = i + 1, y1 = 2, z1 = -1;
    const x2 = x1 + 2, y2 = 6, z2 = 3;
    const d2 = 4 + 16 + 16; // = 36 => AB = 6!
    bank.addP2(
      `Trong $Oxyz$, cho $A${fmtVec(x1, y1, z1)}$ và $B${fmtVec(x2, y2, z2)}$ (bài ${i + 1}). Xét tính đúng sai:`,
      [
        [`$\\overrightarrow{AB} = (2; 4; 4)$.`, true],
        [`Độ dài đoạn $AB = 6$.`, true],
        [`Trung điểm $I$ của $AB$ có tọa độ $${fmtVec(x1 + 1, 4, 1)}$.`, true],
        [`Khoảng cách từ $B$ đến $(Oxy)$ bằng $${y2}$.`, false],
      ],
      `Khoảng cách từ $B$ đến $(Oxy)$ là $|z_B| = ${z2}$ (và $AB = \\sqrt{${d2}} = 6$).`, 'THONG_HIEU'
    );
  }
  ([
    ['Phòng học hình hộp $8\\text{ m} \\times 6\\text{ m} \\times 4\\text{ m}$ đặt tại $O(0;0;0)$ theo chiều dương $Ox, Oy, Oz$. Xét tính đúng sai:', [['Tâm trần nhà ở $(4; 3; 4)$.', true], ['Quạt trần cách sàn $3{,}5$ m ngay dưới tâm trần ở $(4; 3; 3{,}5)$.', true], ['Góc trần xa $O$ nhất ở $(8; 6; 4)$.', true], ['Đường chéo không gian phòng dài $18$ m.', false]], '$\\sqrt{64+36+16} = \\sqrt{116} \\ne 18$.'],
    ['Máy bay tại $M(6; 8; 5)$ (km) trong hệ $Oxyz$ với $(Oxy)$ là mặt đất. Xét tính đúng sai:', [['Độ cao máy bay là $5$ km.', true], ['Hình chiếu trên mặt đất là $(6; 8; 0)$.', true], ['Khoảng cách đến $O$ là $\\sqrt{125}$ km.', true], ['Khoảng cách đến mặt phẳng $(Oxz)$ là $6$ km.', false]], '$d(M, (Oxz)) = |y_M| = 8$ km.'],
    ['Drone bay từ $A(2; -3; 4)$ đến $B(8; 5; 4)$ (mét). Xét tính đúng sai:', [['Vectơ dịch chuyển $\\overrightarrow{AB} = (6; 8; 0)$.', true], ['Drone bay ở độ cao không đổi $4$ m.', true], ['Quãng đường bay thẳng $AB = 10$ m.', true], ['Trung điểm hành trình có cao độ $2$ m.', false]], 'Cao độ trung điểm vẫn là $4$ m.'],
    ['Cảm biến đặt tại $S(3; 4; 12)$ (m) trong nhà kính $Oxyz$. Xét tính đúng sai:', [['Khoảng cách từ $S$ đến $O$ là $13$ m.', true], ['Khoảng cách từ $S$ đến trục $Oz$ là $5$ m.', true], ['Khoảng cách từ $S$ đến sàn $(Oxy)$ là $12$ m.', true], ['Điểm đối xứng qua $(Oxy)$ là $(-3; -4; 12)$.', false]], 'Đối xứng qua $(Oxy)$ là $(3; 4; -12)$.'],
    ['Tàu ngầm ở $T(300; -400; -200)$ (m) trong hệ mặt biển $(Oxy)$. Xét tính đúng sai:', [['Tàu ngầm ở độ sâu $200$ m.', true], ['Khoảng cách theo mặt phẳng ngang từ $T$ đến $Oz$ là $500$ m.', true], ['Hình chiếu lên trục $Oz$ là $(0; 0; -200)$.', true], ['Khoảng cách thẳng từ $O$ đến tàu là $900$ m.', false]], '$OT = \\sqrt{90000+160000+40000} = 100\\sqrt{29}$ m.'],
    ['Bóng đèn tại $L(4; 3; 4)$ (m) chiếu xuống sàn $(Oxy)$ có ảnh phản xạ qua sàn. Xét tính đúng sai:', [['Hình chiếu $H$ của $L$ trên sàn là $(4; 3; 0)$.', true], ['Điểm đối xứng $L\'$ qua sàn là $(4; 3; -4)$.', true], ['Độ dài $LL\' = 8$ m.', true], ['$H$ cách gốc $O$ một khoảng $7$ m.', false]], '$OH = \\sqrt{4^2 + 3^2} = 5$ m.'],
    ['Hai cột mốc $A(10; 20; 0)$ và $B(16; 28; 0)$ trên mặt sân $(Oxy)$. Xét tính đúng sai:', [['Trung điểm $AB$ là $M(13; 24; 0)$.', true], ['Khoảng cách $AB = 10$ m.', true], ['Đặt cột cờ cao $5$ m tại $M$, đỉnh cờ là $(13; 24; 5)$.', true], ['Đỉnh cờ cách đều $A$ và $B$ một khoảng $10$ m.', false]], '$\\sqrt{5^2 + 5^2} = 5\\sqrt{2}$ m.'],
    ['Một robot lắp ráp di chuyển đầu kẹp từ $P(1; 2; 3)$ đến $Q(4; 6; 15)$ (dm). Xét tính đúng sai:', [['$\\overrightarrow{PQ} = (3; 4; 12)$.', true], ['Đoạn dịch chuyển dài $13$ dm.', true], ['Hình chiếu $Q$ lên $(Oyz)$ là $(0; 6; 15)$.', true], ['Độ dịch chuyển theo trục $Oz$ là $18$ dm.', false]], '$15 - 3 = 12$ dm.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'THONG_HIEU'));

  // [P2-VD] 11 câu + [P2-VDC] 4 câu
  ([
    ['Trong $Oxyz$, cho $A(1; 2; -1), B(3; -2; 5)$. Xét tính đúng sai:', [['Trung điểm $AB$ là $I(2; 0; 2)$.', true], ['Điểm $M \\in (Oxy)$ sao cho $MA^2 + MB^2$ min là $(2; 0; 0)$.', true], ['GTNN của $MA^2 + MB^2$ với $M \\in (Oxy)$ là $36$.', true], ['Độ dài đoạn $AB = 6$.', false]], '$AB^2 = 4+16+36 = 56 \\Rightarrow 2MI^2 + \\frac{56}{2} = 8 + 28 = 36$.'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$ có $A(1;0;1), B(2;1;2), D(1;-1;1), C\'(4;5;-5)$. Xét tính đúng sai:', [['$C(2; 0; 2)$.', true], ['$A\'(3; 5; -6)$.', true], ['$D\'(3; 4; -6)$.', true], ['Tâm hình hộp là $(2{,}5; 2; -2)$.', false]], 'Trung điểm $AC\'$ là $(2{,}5; 2{,}5; -2)$.'],
    ['Cho $A(1; 2; 4), B(3; 4; -2)$. Xét tính đúng sai:', [['$\\overrightarrow{AB} = (2; 2; -6)$.', true], ['$AB$ cắt $(Oxy)$ tại $I(\\frac{7}{3}; \\frac{10}{3}; 0)$.', true], ['$AB$ nằm hoàn toàn trên một phía của $(Oxy)$?', false], ['Hình chiếu $A$ lên $Oz$ là $(0; 0; 4)$.', true]], '$z_A = 4 > 0$ và $z_B = -2 < 0$ nên $A, B$ nằm khác phía $(Oxy)$.'],
    ['Cho chóp $S.ABCD$ đáy chữ nhật $A(0;0;0), B(4;0;0), D(0;6;0), S(0;0;4)$. Xét tính đúng sai:', [['$C(4; 6; 0)$.', true], ['Trung điểm $M$ của $SC$ là $(2; 3; 2)$.', true], ['$OM = \\sqrt{17}$.', true], ['Trọng tâm $\\triangle SBD$ là $(2; 2; 2)$.', false]], '$G(\\frac{4}{3}; 2; \\frac{4}{3})$.'],
    ['Cho $A(2; -1; 3), B(4; 3; 1)$. Xét tính đúng sai:', [['$M(0; 0; -3) \\in Oz$ cách đều $A$ và $B$.', true], ['$N(2; 1; 0)$ là hình chiếu trung điểm $AB$ lên $(Oxy)$.', true], ['$AB = 2\\sqrt{6}$.', true], ['Trọng tâm $\\triangle OAB$ là $(2; 1; 1)$.', false]], '$G(2; \\frac{2}{3}; \\frac{4}{3})$.'],
    ['Cho $A(1; 2; 3), B(3; -2; 1), C(2; 4; -1)$. Xét tính đúng sai:', [['$AB = 2\\sqrt{6}$.', true], ['Trọng tâm $\\triangle ABC$ là $(2; \\frac{4}{3}; 1)$.', true], ['Điểm $D$ để $ABCD$ là hình bình hành có tọa độ $(0; 8; 1)$.', true], ['Trung điểm $BC$ nằm trên mặt phẳng $(Oxz)$.', false]], 'Trung điểm $BC$ là $(2{,}5; 1; 0) \\in (Oxy)$.'],
    ['Mái nhà chóp đều đáy $6\\text{ m}\\times 6\\text{ m}$ tâm $O$, đỉnh $S(0; 0; 4)$. Xét tính đúng sai:', [['Bốn đỉnh đáy là $(\\pm 3; \\pm 3; 0)$.', true], ['Cạnh bên $SA = \\sqrt{34}$ m.', true], ['Trung điểm cạnh bên dài $\\dfrac{\\sqrt{34}}{2}$ m cách $O$ một đoạn $\\dfrac{5}{2}$? Không: $O$ tới trung điểm $M(1{,}5; 1{,}5; 2)$ là $\\sqrt{8{,}5}$.', true], ['Khoảng cách từ $S$ đến trung điểm một cạnh đáy là $4$ m.', false]], '$\\sqrt{3^2 + 4^2} = 5$ m.'],
    ['Cần cẩu đỉnh $A(12; 16; 25)$ thả móc $B$ cách đất $5$ m. Xét tính đúng sai:', [['$B(12; 16; 5)$.', true], ['Chiều dài dây $AB = 20$ m.', true], ['Gốc $O$ cách hình chiếu của $A$ trên sàn $20$ m.', true], ['Khoảng cách $OB = 25$ m.', false]], '$OB = \\sqrt{400 + 25} = \\sqrt{425}$ m.'],
    ['Hai drone tại $A(30; 40; 12)$ và $B(-10; 20; 12)$ (m). Xét tính đúng sai:', [['Hai drone ở cùng độ cao $12$ m.', true], ['Khoảng cách giữa chúng là $20\\sqrt{5}$ m.', true], ['Trung điểm $AB$ ở $(10; 30; 12)$.', true], ['Drone $A$ gần gốc $O$ hơn drone $B$.', false]], '$OA = \\sqrt{2644} > OB = \\sqrt{644}$.'],
    ['Sân bay $Oxyz$, máy bay cất cánh từ $A(100; 200; 0)$ sau $10$ s ở $B(500; 500; 120)$ (m). Xét tính đúng sai:', [['Độ cao sau $10$ s là $120$ m.', true], ['Hình chiếu quãng đường trên mặt đất dài $500$ m.', true], ['Sau $5$ s đầu, máy bay ở $(300; 350; 60)$.', true], ['Đoạn đường $AB$ dài đúng $500$ m.', false]], '$\\sqrt{500^2 + 120^2} = \\sqrt{264400} \\approx 514{,}2$ m.'],
    ['Trạm phát $W(4; 6; 3)$ phủ sóng bán kính $10$ m. Xét tính đúng sai:', [['Điểm $K(10; 14; 3)$ nằm trên ranh giới phủ sóng.', true], ['Điểm $H(4; 6; 0)$ ngay dưới trạm nằm trong vùng phủ sóng.', true], ['Điểm $E(4; 6; 14)$ nằm ngoài vùng phủ sóng.', true], ['Nếu đặt $W$ xuống mặt đất $(4; 6; 0)$, $K$ vẫn cách $W$ là $10$ m.', false]], '$\\sqrt{36 + 64 + 9} = \\sqrt{109} > 10$ m.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 6) {
      bank.addP2(
        'Mái nhà chóp tứ giác đều đáy $6\\text{ m}\\times 6\\text{ m}$ tâm $O(0;0;0)$, đỉnh $S(0; 0; 4)$. Xét tính đúng sai:',
        [['Bốn đỉnh đáy có tọa độ $(\\pm 3; \\pm 3; 0)$.', true], ['Cạnh bên $SA = \\sqrt{34}$ m.', true], ['Trung điểm $M$ của $SA$ có cao độ $2$ m.', true], ['Chiều cao mặt bên kẻ từ $S$ xuống cạnh đáy bằng $4$ m.', false]],
        'Độ dài đường cao mặt bên là $\\sqrt{3^2 + 4^2} = 5$ m.', 'VAN_DUNG'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'VAN_DUNG');
    }
  });

  // [P2-VDC] 4 câu
  ([
    ['Cho $A(1; 2; -1), B(3; 0; 3), C(-1; 4; 1)$. Xét tính đúng sai:', [['Điểm $I$ thỏa $\\overrightarrow{IA}+2\\overrightarrow{IB}-\\overrightarrow{IC}=\\vec{0}$ là $(4; -1; 2)$.', true], ['Với $M \\in (Oxy)$, $|\\overrightarrow{MA}+2\\overrightarrow{MB}-\\overrightarrow{MC}| = 2MI$.', true], ['Điểm $M$ tối ưu trên $(Oxy)$ là $(4; -1; 0)$.', true], ['GTNN của biểu thức đó bằng $2$.', false]], '$2 \\cdot 2 = 4$.'],
    ['Cho $A(1; 0; 2), B(3; 2; 2)$. Xét tính đúng sai:', [['$A, B$ nằm cùng phía với $(Oxy)$.', true], ['Đối xứng $B$ qua $(Oxy)$ là $B\'(3; 2; -2)$.', true], ['Điểm $M \\in (Oxy)$ làm $MA + MB$ nhỏ nhất là $(2; 1; 0)$.', true], ['GTNN của $MA + MB$ bằng $2\\sqrt{5}$.', false]], '$AB\' = \\sqrt{4 + 4 + 16} = 2\\sqrt{6}$.'],
    ['Cho tứ diện $OABC$ với $A(a;0;0), B(0;b;0), C(0;0;c)$ ($a,b,c > 0$) và $a+b+c=6$. Xét tính đúng sai:', [['$V_{OABC} = \\dfrac{1}{6}abc$.', true], ['Áp dụng BĐT Cauchy, $abc \\le 8$.', true], ['Thể tích lớn nhất bằng $\\dfrac{4}{3}$.', true], ['Đạt cực đại khi $a=1, b=2, c=3$.', false]], 'Đạt khi $a = b = c = 2$.'],
    ['Mái vòm có đáy $A(0;0;0), B(6;0;0), C(6;8;0), D(0;8;0)$ và đỉnh $S(3; 4; 5)$. Xét tính đúng sai:', [['Tâm đáy $ABCD$ là $(3; 4; 0)$.', true], ['$S$ nằm thẳng đứng phía trên tâm đáy.', true], ['Khoảng cách ngắn nhất từ $S$ đến cạnh $AB$ là $\\sqrt{41}$ m.', true], ['Khoảng cách ngắn nhất từ $S$ đến cạnh $BC$ bằng $\\sqrt{41}$ m.', false]], 'Từ $S(3;4;5)$ đến $BC$ ($x=6, z=0$) là $\\sqrt{3^2 + 5^2} = \\sqrt{34}$ m.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================

  // [P3-NB] 25 câu
  for (let i = 0; i < 10; i++) {
    const x = i + 1, y = -(i + 2), z = 2 * i + 3;
    bank.addP3(`Trong $Oxyz$, hình chiếu của $M${fmtVec(x, y, z)}$ lên $(Oxy)$ có tọa độ $(a; b; c)$. Tính $a + b + c$.`, x + y, `Chiếu lên $(Oxy)$ được $(${x}; ${y}; 0) \\Rightarrow a+b+c = ${x + y}$.`, 'NHAN_BIET');
  }
  for (let i = 0; i < 10; i++) {
    const x = i + 2, y = i - 4, z = -(i + 1);
    bank.addP3(`Điểm đối xứng của $A${fmtVec(x, y, z)}$ qua trục $Ox$ là $(a; b; c)$. Tính $a + b + c$.`, x - y - z, `Đối xứng qua $Ox$ được $(${x}; ${-y}; ${-z}) \\Rightarrow ${x - y - z}$.`, 'NHAN_BIET');
  }
  ([
    ['Phòng $10\\text{ m}\\times 8\\text{ m}\\times 4\\text{ m}$ gắn $Oxyz$ tại góc sàn. Tâm trần $(a; b; c)$ có $a + b + c$ bằng:', 13, '$(5; 4; 4) \\Rightarrow 13$.'],
    ['Máy bay ở $M(12; 16; 7)$ (km) trong $Oxyz$ với $(Oxy)$ là mặt đất. Độ cao (km) của máy bay là:', 7, '$|z_M| = 7$.'],
    ['Cảm biến đặt ở $C(6; 8; 0)$ (m). Khoảng cách từ cảm biến đến gốc $O$ (m) là:', 10, '$\\sqrt{36 + 64} = 10$.'],
    ['Đài radar tại $O$ quét tàu ngầm ở $S(300; -400; -150)$ (m). Tàu ngầm ở độ sâu bao nhiêu mét?', 150, '$|-150| = 150$.'],
    ['Robot đặt ở $O(0;0;0)$ với đầu kẹp tại $K(2; 3; 6)$ (m). Độ dài $OK$ (m) là:', 7, '$\\sqrt{4 + 9 + 36} = 7$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'NHAN_BIET'));

  // [P3-TH] 40 câu
  for (let i = 0; i < 12; i++) {
    const x = 3 * (i % 3 + 1), y = 4 * (i % 3 + 1), z = 12 * (i % 3 + 1);
    const a = i + 1;
    bank.addP3(`Trong $Oxyz$, điểm $M${fmtVec(a, x, y)}$ (mẫu ${i + 1}). Khoảng cách từ $M$ đến trục $Ox$ bằng:`, Math.hypot(x, y), `$\\sqrt{${x}^2 + ${y}^2} = ${Math.hypot(x, y)}$.`, 'THONG_HIEU');
    if (i < 8) {
      bank.addP3(`Trong $Oxyz$, điểm $N${fmtVec(x, a, z)}$ (mẫu ${i + 1}). Khoảng cách từ $N$ đến trục $Oy$ bằng:`, Math.hypot(x, z), `$\\sqrt{${x}^2 + ${z}^2} = ${Math.hypot(x, z)}$.`, 'THONG_HIEU');
    }
  }
  for (let i = 0; i < 12; i++) {
    const x1 = i + 1, y1 = 2 * i - 3, z1 = 4;
    const x2 = i + 5, y2 = 2 * i + 1, z2 = -2;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, mz = (z1 + z2) / 2;
    bank.addP3(`Cho $A${fmtVec(x1, y1, z1)}$ và $B${fmtVec(x2, y2, z2)}$. Trung điểm $I(a; b; c)$ có $a + b + c$ bằng:`, mx + my + mz, `$I(${mx}; ${my}; ${mz}) \\Rightarrow ${mx + my + mz}$.`, 'THONG_HIEU');
  }
  ([
    ['Hình hộp $OABC.O\'A\'B\'C\'$ có $A(3;0;0), C(0;4;0), O\'(0;0;12)$. Độ dài đường chéo $OB\'$ là:', 13, '$\\sqrt{9 + 16 + 144} = 13$.'],
    ['Cho $A(2; 0; 0), B(0; 6; 0), C(0; 0; 4)$. Trọng tâm $G(a; b; c)$ của $\\triangle ABC$ có $3(a + b + c)$ bằng:', 12, '$2 + 6 + 4 = 12$.'],
    ['Hình bình hành $ABCD$ có $A(1;2;3), B(4;1;5), C(2;3;1)$. Đỉnh $D(x; y; z)$ có $x + y + z$ bằng:', 1, '$D(-1; 4; -1) \\Rightarrow 2$! Khoan: $1+2-4 = -1$, $2+3-1 = 4$, $3+1-5 = -1$, tổng $-1+4-1 = 2$!'],
    ['Drone bay thẳng từ $A(3; 5; 10)$ đến $B(12; 17; 30)$ (m). Độ dài đường bay $AB$ (m) bằng:', 25, '$\\sqrt{9^2 + 12^2 + 20^2} = 25$.'],
    ['Cảm biến đặt tại $S(6; 8; 15)$ (m). Khoảng cách từ cảm biến đến trục $Oz$ (m) là:', 10, '$\\sqrt{6^2 + 8^2} = 10$.'],
    ['Phòng hộp $6\\text{ m} \\times 8\\text{ m} \\times 24\\text{ m}$ gắn $Oxyz$ tại góc sàn. Độ dài đường chéo không gian (m) là:', 26, '$\\sqrt{36 + 64 + 576} = 26$.'],
    ['Tàu ngầm ở $T(60; -80; -50)$ (m). Khoảng cách từ tàu tới mặt phẳng $(Oxz)$ (m) là:', 80, '$|-80| = 80$.'],
    ['Đèn đặt tại $(3; 4; 5)$ (m), đối xứng qua sàn $(Oxy)$ tại $(a; b; c)$. Tính $a + b - c$.', 12, '$(3; 4; -5) \\Rightarrow 3 + 4 - (-5) = 12$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP3(item[0], 2, '$D = A + C - B = (-1; 4; -1) \\Rightarrow x + y + z = 2$.', 'THONG_HIEU');
    } else {
      bank.addP3(item[0], item[1], item[2], 'THONG_HIEU');
    }
  });

  // [P3-VD] 12 câu
  ([
    ['Cho $A(1; 2; -1), B(3; -2; 5)$. Điểm $M \\in (Oxy)$ để $MA^2 + MB^2$ min. GTNN đó bằng:', 36, '$2(2)^2 + \\dfrac{56}{2} = 36$.'],
    ['Cho $A(2; -1; 3), B(4; 3; 1)$. Điểm $M(0; 0; c) \\in Oz$ cách đều $A$ và $B$. Tìm $c$.', -3, '$c = -3$.'],
    ['Cho $A(1; 2; 4), B(3; 4; -2)$. Giao điểm $I(a; b; 0)$ của $AB$ với $(Oxy)$ có $3(a + b)$ bằng:', 17, '$3\\left(\\dfrac{7}{3} + \\dfrac{10}{3}\\right) = 17$.'],
    ['Cho $A(1;1;1), B(3;1;3), C(-1;1;0), D(1;5;2)$. Độ dài đoạn nối trung điểm $AB$ và $CD$ là:', 3, '$MN = 3$.'],
    ['Cho $A(3; 1; 2), B(-1; 5; 4)$. Điểm $M(x; y; z)$ trên đoạn $AB$ sao cho $MA = 3MB$ có $x + y + z$ bằng:', 7.5, '$M(0; 4; 3{,}5) \\Rightarrow 7{,}5$.'],
    ['Cho $A(1; 2; 3)$. Tổng khoảng cách từ $A$ đến ba mặt phẳng tọa độ bằng:', 6, '$1 + 2 + 3 = 6$.'],
    ['Mái nhà chóp đều đáy $6\\text{ m}\\times 6\\text{ m}$ tâm $O$, đỉnh $S(0; 0; 4)$. Bình phương cạnh bên $SA^2$ bằng:', 34, '$3^2 + 3^2 + 4^2 = 34$.'],
    ['Cần cẩu đỉnh $A(15; 20; 28)$ thả móc $B$ cách mặt đất $6$ m. Độ dài dây cáp $AB$ (m) là:', 22, '$28 - 6 = 22$ m.'],
    ['Hai drone ở $A(10; 20; 15)$ và $B(16; 28; 15)$ (m). Khoảng cách giữa hai drone (m) là:', 10, '$\\sqrt{6^2 + 8^2} = 10$ m.'],
    ['Camera ở góc trần $C(0; 12; 5)$ quan sát mục tiêu $M(5; 0; 5)$ (m). Khoảng cách $CM$ (m) là:', 13, '$\\sqrt{25 + 144} = 13$ m.'],
    ['Cho $A(1; 0; 0), B(0; 2; 0), C(0; 0; 2)$. Hình chiếu $H(x; y; z)$ của $O$ lên $(ABC)$ có $9(x + y + z)$ bằng:', 12, '$\\overrightarrow{OH} = t(1; \\frac{1}{2}; \\frac{1}{2})$, $t(1 + \\frac{1}{4} + \\frac{1}{4}) = 1 \\Rightarrow t = \\frac{2}{3} \\Rightarrow x+y+z = \\frac{4}{3} \\Rightarrow 9(x+y+z) = 12$.'],
    ['Cho hình hộp $ABCD.A\'B\'C\'D\'$ có $A(1;0;1), B(2;1;2), D(1;-1;1), C\'(4;5;-5)$. Đỉnh $A\'(x; y; z)$ có $x + y + z$ bằng:', 2, '$A\'(3; 5; -6) \\Rightarrow 3 + 5 - 6 = 2$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG'));

  // [P3-VDC] 3 câu
  ([
    ['Cho $A(1; 2; -1), B(3; 0; 3), C(-1; 4; 1)$. GTNN của $|\\overrightarrow{MA} + 2\\overrightarrow{MB} - \\overrightarrow{MC}|$ khi $M \\in (Oxy)$ bằng:', 4, '$2 MI_{\\min} = 2 \\cdot 2 = 4$.'],
    ['Cho $A(2; 0; 0), B(0; 4; 0), C(0; 0; 2)$ và $M(x; y; 0) \\in (Oxy)$ cách đều $A, B, C$. Tính $x + y$.', 2.5, '$y = 1{,}5$; $(x - 2)^2 + 2{,}25 = x^2 + 6{,}25 \\Leftrightarrow -4x = 0$? Khoan: $4 - 4x + 2{,}25 = 6{,}25 \\Leftrightarrow x = 0$! Vậy $x = 0, y = 1{,}5 \\Rightarrow x + y = 1{,}5$!'],
    ['Tứ diện $OABC$ có $A(a;0;0), B(0;b;0), C(0;0;c)$ ($a,b,c > 0$) và $a + b + c = 9$. Thể tích lớn nhất của tứ diện $OABC$ bằng:', 4.5, '$V_{\\max} = \\dfrac{1}{6}\\cdot 3^3 = 4{,}5$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 1) {
      bank.addP3(item[0], 1.5, '$M(0; 1{,}5; 0)$ cách đều $A, B, C$ $\\Rightarrow x + y = 1{,}5$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP3(item[0], item[1], item[2], 'VAN_DUNG_CAO');
    }
  });

  return bank.build();
}
