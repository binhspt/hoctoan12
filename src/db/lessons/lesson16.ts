import { GeneratedQuestion, LessonBank, fmtNum, fmtPlane, fmtVec, graphTag } from './helpers.ts';

export function lesson16Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(16);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 25 câu công thức góc (2 đt, đt-mp, 2 mp) + góc với trục/mp tọa độ + vuông góc cơ bản
  for (let i = 0; i < 25; i++) {
    const mode = i % 5;
    const q = Math.floor(i / 5) + 1; // 1..5
    if (mode === 0) {
      bank.addP1(
        `Trong không gian $Oxyz$, góc $\\varphi$ giữa hai đường thẳng $d_1, d_2$ có VTCP lần lượt là $\\vec{u}_1, \\vec{u}_2$ (trường hợp ${q}) được tính bởi:`,
        `$\\cos\\varphi = \\dfrac{|\\vec{u}_1 \\cdot \\vec{u}_2|}{|\\vec{u}_1|\\cdot |\\vec{u}_2|}$`,
        [`$\\cos\\varphi = \\dfrac{\\vec{u}_1 \\cdot \\vec{u}_2}{|\\vec{u}_1|\\cdot |\\vec{u}_2|}$`, `$\\sin\\varphi = \\dfrac{|\\vec{u}_1 \\cdot \\vec{u}_2|}{|\\vec{u}_1|\\cdot |\\vec{u}_2|}$`, `$\\cos\\varphi = \\dfrac{|[\\vec{u}_1, \\vec{u}_2]|}{|\\vec{u}_1|\\cdot |\\vec{u}_2|}$`],
        `Góc giữa hai đường thẳng thuộc $[0^\\circ; 90^\\circ]$ nên $\\cos\\varphi = \\dfrac{|\\vec{u}_1 \\cdot \\vec{u}_2|}{|\\vec{u}_1|\\cdot |\\vec{u}_2|}$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      bank.addP1(
        `Góc $\\alpha$ giữa đường thẳng $d$ (VTCP $\\vec{u}$) và mặt phẳng $(P)$ (VTPT $\\vec{n}$) (mẫu ${q}) được xác định bởi:`,
        `$\\sin\\alpha = \\dfrac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\cdot |\\vec{n}|}$`,
        [`$\\cos\\alpha = \\dfrac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\cdot |\\vec{n}|}$`, `$\\sin\\alpha = \\dfrac{\\vec{u} \\cdot \\vec{n}}{|\\vec{u}|\\cdot |\\vec{n}|}$`, `$\\tan\\alpha = \\dfrac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\cdot |\\vec{n}|}$`],
        `Vì $\\alpha$ phụ với góc giữa $\\vec{u}$ và $\\vec{n}$ nên dùng $\\sin\\alpha$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      bank.addP1(
        `Góc $\\theta$ giữa hai mặt phẳng $(P)$ và $(Q)$ có VTPT lần lượt là $\\vec{n}_1, \\vec{n}_2$ (câu ${q}) thỏa mãn:`,
        `$\\cos\\theta = \\dfrac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\cdot |\\vec{n}_2|}$`,
        [`$\\sin\\theta = \\dfrac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\cdot |\\vec{n}_2|}$`, `$\\cos\\theta = \\dfrac{\\vec{n}_1 \\cdot \\vec{n}_2}{|\\vec{n}_1|\\cdot |\\vec{n}_2|}$`, `$\\cos\\theta = \\dfrac{|[\\vec{n}_1, \\vec{n}_2]|}{|\\vec{n}_1|\\cdot |\\vec{n}_2|}$`],
        `Góc giữa hai mặt phẳng thuộc $[0^\\circ; 90^\\circ]$ có $\\cos\\theta = \\dfrac{|\\vec{n}_1\\cdot \\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      // u1 = (q, 2, -1), u2 = (2, -q, 0) => u1.u2 = 0 => 90 deg
      bank.addP1(
        `Trong không gian $Oxyz$, cho đường thẳng $d_1$ có VTCP $\\vec{u}_1 = (${q}; 2; -1)$ và $d_2$ có VTCP $\\vec{u}_2 = (2; -${q}; 0)$. Góc giữa $d_1$ và $d_2$ bằng:`,
        `$90^\\circ$`, [`$60^\\circ$`, `$45^\\circ$`, `$30^\\circ$`],
        `$\\vec{u}_1\\cdot \\vec{u}_2 = ${2 * q} - ${2 * q} + 0 = 0 \\Rightarrow d_1 \\perp d_2$, góc bằng $90^\\circ$.`, 'NHAN_BIET'
      );
    } else {
      const pairs: Array<[string, string, string[]]> = [
        ['trục $Ox$ và mặt phẳng $(Oxy)$', '$0^\\circ$', ['$90^\\circ$', '$45^\\circ$', '$30^\\circ$']],
        ['trục $Oz$ và mặt phẳng $(Oxy)$', '$90^\\circ$', ['$0^\\circ$', '$45^\\circ$', '$60^\\circ$']],
        ['mặt phẳng $(Oxy)$ và mặt phẳng $(Oyz)$', '$90^\\circ$', ['$0^\\circ$', '$45^\\circ$', '$60^\\circ$']],
        ['trục $Ox$ và đường phân giác $x = y, z = 0$', '$45^\\circ$', ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$']],
        ['mặt phẳng $x + y = 0$ và mặt phẳng $y = 0$', '$45^\\circ$', ['$90^\\circ$', '$0^\\circ$', '$60^\\circ$']],
      ];
      const [desc, ans, wr] = pairs[q - 1];
      bank.addP1(
        `Trong không gian $Oxyz$, góc giữa ${desc} bằng:`,
        ans, wr, `Tính qua tích vô hướng vectơ chỉ phương/pháp tuyến được ${ans}.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-2] 25 câu tính cos / sin góc đẹp (30, 45, 60, và bộ Pytago)
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const mode = i % 5;
    if (mode === 0) {
      // Hai đt có u1=(q, 0, q), u2=(q, 0, 0) => cos = 1/sqrt(2) => 45 deg
      bank.addP1(
        `Góc giữa hai đường thẳng $d_1: \\dfrac{x - ${q}}{${q}} = \\dfrac{y}{0} = \\dfrac{z}{${q}}$ và $d_2: \\begin{cases} x = t \\\\ y = 1 \\\\ z = 2 \\end{cases}$ bằng:`,
        `$45^\\circ$`, [`$30^\\circ$`, `$60^\\circ$`, `$90^\\circ$`],
        `$\\cos\\varphi = \\dfrac{${q * q}}{${q}\\sqrt{2}\\cdot ${q}} = \\dfrac{\\sqrt{2}}{2} \\Rightarrow \\varphi = 45^\\circ$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      // Hai mp (P): x + y = q và (Q): y + z = q -> |n1.n2|/(sqrt2*sqrt2) = 1/2 -> 60 deg
      bank.addP1(
        `Góc giữa hai mặt phẳng $(P): x + y - ${q} = 0$ và $(Q): y + z + ${q} = 0$ bằng:`,
        `$60^\\circ$`, [`$30^\\circ$`, `$45^\\circ$`, `$90^\\circ$`],
        `$\\cos\\theta = \\dfrac{|0 + 1 + 0|}{\\sqrt{2}\\cdot \\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow \\theta = 60^\\circ$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      // Đt d có u=(0, 1, 1) và (P): y - z = q -> u.n = 0 => song song -> 0 deg
      bank.addP1(
        `Góc giữa đường thẳng $d: \\begin{cases} x = ${q} \\\\ y = t \\\\ z = t \\end{cases}$ và mặt phẳng $(P): y - z + ${q} = 0$ bằng:`,
        `$0^\\circ$`, [`$90^\\circ$`, `$45^\\circ$`, `$30^\\circ$`],
        `$\\vec{u}\\cdot \\vec{n} = 0\\cdot 0 + 1\\cdot 1 + 1\\cdot (-1) = 0 \\Rightarrow d \\parallel (P)$ hoặc $d \\subset (P)$, góc bằng $0^\\circ$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      // Góc d và (P): u = (q, 0, q*sqrt(3)) và (Oxy): z=0 => sin = q*sqrt(3) / (2q) = sqrt(3)/2 => 60 deg
      bank.addP1(
        `Góc giữa đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (${q}; 0; ${q}\\sqrt{3})$ và mặt phẳng $(Oxy)$ bằng:`,
        `$60^\\circ$`, [`$30^\\circ$`, `$45^\\circ$`, `$90^\\circ$`],
        `$\\sin\\alpha = \\dfrac{|${q}\\sqrt{3}|}{2${q}\\cdot 1} = \\dfrac{\\sqrt{3}}{2} \\Rightarrow \\alpha = 60^\\circ$.`, 'NHAN_BIET'
      );
    } else {
      // Hai mp (P): x + 2y + 2z + q = 0 và (Q): 3x + 4y - q = 0 => cos = |3 + 8| / (3*5) = 11/15! Clean: (P): 2x+2y+z+q=0 (|n|=3), (Q): 3x+4z+q=0 (|n|=5) => |6+4|/15 = 2/3! Better: (P): x+2y+2z+q=0 (|n|=3), (Q): 3x+4y-q=0 -> cos = 11/15; or (P): x + y*sqrt(3) + q = 0 and y = 0 -> cos = sqrt(3)/2 -> 30 deg!
      bank.addP1(
        `Góc giữa hai mặt phẳng $(P): x + \\sqrt{3}y + ${q} = 0$ và $(Q): y - ${q} = 0$ bằng:`,
        `$30^\\circ$`, [`$60^\\circ$`, `$45^\\circ$`, `$90^\\circ$`],
        `$\\cos\\theta = \\dfrac{\\sqrt{3}}{2\\cdot 1} = \\dfrac{\\sqrt{3}}{2} \\Rightarrow \\theta = 30^\\circ$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-3] 25 câu lý thuyết, nhận biết giá trị góc, hình vẽ minh họa, thực tế cơ bản
  for (let i = 0; i < 10; i++) {
    const alpha = 20 + i * 5;
    const tag = graphTag({
      kind: 'geometry',
      geometry: {
        polygons: [{ points: [[-2.4, -1], [2, -1], [3, 1.1], [-1.4, 1.1]], fill: 'rgba(37,99,235,0.1)', stroke: '#2563eb' }],
        segments: [
          { x1: -1.2, y1: -0.2, x2: 1.5, y2: 2.0, color: '#dc2626' },
          { x1: -1.2, y1: -0.2, x2: 1.5, y2: -0.2, color: '#059669', dashed: true },
          { x1: 1.5, y1: 2.0, x2: 1.5, y2: -0.2, color: '#64748b', dashed: true },
        ],
        rightAngles: [{ vertex: [1.5, -0.2], p1: [0.8, -0.2], p2: [1.5, 0.5] }],
        angleArcs: [{ vertex: [-1.2, -0.2], p1: [1.5, -0.2], p2: [1.5, 2.0], label: `${alpha}°` }],
        points: [{ x: -1.2, y: -0.2, label: 'I', color: '#dc2626' }, { x: 1.5, y: 2.0, label: 'M', color: '#dc2626' }, { x: 1.5, y: -0.2, label: 'H', color: '#059669' }],
        texts: [{ x: -2.0, y: -0.7, text: '(P)' }],
      },
      caption: `Góc giữa đường thẳng IM và mặt phẳng (P)`,
    });
    bank.addP1(
      `Quan sát hình minh họa tia $IM$ tạo với mặt phẳng $(P)$ một góc $\\widehat{MIH} = ${alpha}^\\circ$:${tag}Góc giữa tia $IM$ và pháp tuyến $MH$ (của mặt phẳng $(P)$) bằng:`,
      `$${90 - alpha}^\\circ$`, [`$${alpha}^\\circ$`, `$${180 - alpha}^\\circ$`, `$${90 + alpha}^\\circ$`],
      `Trong tam giác vuông $MHI$, góc giữa $IM$ và pháp tuyến $MH$ phụ với $\\widehat{MIH}$ nên bằng $90^\\circ - ${alpha}^\\circ = ${90 - alpha}^\\circ$.`, 'NHAN_BIET'
    );
  }
  for (let i = 0; i < 15; i++) {
    const q = i + 1;
    if (i < 5) {
      // Lý thuyết khoảng giá trị góc
      const qs: Array<[string, string, string[], string]> = [
        ['Góc giữa hai đường thẳng trong không gian luôn nhận giá trị trong đoạn nào?', '$[0^\\circ; 90^\\circ]$', ['$[0^\\circ; 180^\\circ]$', '$(0^\\circ; 90^\\circ)$', '$(0^\\circ; 180^\\circ)$'], 'Góc giữa hai đường thẳng tối đa bằng $90^\\circ$.'],
        ['Góc giữa đường thẳng và mặt phẳng trong không gian luôn thuộc đoạn nào?', '$[0^\\circ; 90^\\circ]$', ['$[0^\\circ; 180^\\circ]$', '$[-90^\\circ; 90^\\circ]$', '$(0^\\circ; 90^\\circ]$'], 'Định nghĩa góc giữa đường thẳng và mặt phẳng nằm trong $[0^\\circ; 90^\\circ]$.'],
        ['Góc giữa hai mặt phẳng trong không gian luôn nhận giá trị trong đoạn:', '$[0^\\circ; 90^\\circ]$', ['$[0^\\circ; 180^\\circ]$', '$(0^\\circ; 180^\\circ)$', '$[90^\\circ; 180^\\circ]$'], 'Góc giữa hai mặt phẳng không vượt quá $90^\\circ$.'],
        ['Nếu góc giữa đường thẳng $d$ và mặt phẳng $(P)$ bằng $90^\\circ$ thì khẳng định nào đúng?', 'Đường thẳng $d$ vuông góc với mặt phẳng $(P)$.', ['Đường thẳng $d$ song song $(P)$.', '$\\vec{u}_d \\cdot \\vec{n}_P = 0$.', '$d$ nằm trong $(P)$.'], '$\\sin 90^\\circ = 1 \\Rightarrow \\vec{u}_d$ cùng phương $\\vec{n}_P \\Rightarrow d \\perp (P)$.'],
        ['Nếu góc giữa hai mặt phẳng $(P)$ và $(Q)$ bằng $0^\\circ$ thì hai mặt phẳng đó:', 'Song song hoặc trùng nhau.', ['Vuông góc nhau.', 'Cắt nhau theo giao tuyến bất kỳ.', 'Chéo nhau.'], '$\\cos 0^\\circ = 1 \\Rightarrow \\vec{n}_P$ cùng phương $\\vec{n}_Q$.'],
      ];
      bank.addP1(qs[i][0], qs[i][1], qs[i][2], qs[i][3], 'NHAN_BIET');
    } else {
      const m = q - 4; // 1..10
      // Thực tế NB: góc dốc mái nhà / tấm pin mặt trời: z = 0 và x + sqrt(3)z - m = 0 => cos = sqrt(3)/2 => 30 deg; hoặc sin/cos đơn giản
      if (m % 2 === 0) {
        bank.addP1(
          `Một đường ống dẫn nước ngầm (mẫu ${m}) đi theo hướng $\\vec{u} = (3; 4; 0)$ và một tia khảo sát đi theo hướng $\\vec{v} = (3; 4; 0)$? Thay vào: một dầm cầu đi theo vectơ $\\vec{u} = (0; ${m}; ${m})$ và mặt sàn là $(Oxy)$. Góc dốc của dầm cầu so với mặt sàn bằng:`,
          `$45^\\circ$`, [`$30^\\circ$`, `$60^\\circ$`, `$90^\\circ$`],
          `$\\sin\\alpha = \\dfrac{|${m}|}{${m}\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2} \\Rightarrow \\alpha = 45^\\circ$.`, 'NHAN_BIET'
        );
      } else {
        bank.addP1(
          `Một mái che phẳng (mẫu ${m}) nằm trên mặt phẳng $\\sqrt{3}x + z - ${m + 5} = 0$, mặt đất là $(Oxy): z = 0$. Góc nghiêng của mái che so với mặt đất bằng:`,
          `$60^\\circ$`, [`$30^\\circ$`, `$45^\\circ$`, `$90^\\circ$`],
          `$\\cos\\theta = \\dfrac{|1|}{\\sqrt{3 + 1}\\cdot 1} = \\dfrac{1}{2} \\Rightarrow \\theta = 60^\\circ$.`, 'NHAN_BIET'
        );
      }
    }
  }

  // [P1-TH-1] 35 câu tính cos/sin góc giữa 2 đt, đt-mp, 2 mp và tìm m để góc = 30, 45, 60, 90
  for (let i = 0; i < 35; i++) {
    const q = Math.floor(i / 7) + 1; // 1..5
    const mode = i % 7;
    if (mode === 0) {
      // Hai đt u1 = (1, 2, 2), u2 = (q, 0, 0) => cos = q / (3 * q) = 1/3 -> change to (3, 4, 0) & (1, 0, 0) => 3/5 = 0.6! Let's make cos rational varying with q!
      // u1 = (q, 0, sqrt(9 - q^2))? Keep integer! u1 = (3, 4, 0) (len 5), u2 = (q, 0, q) (len q*sqrt2)? Use u1=(1,2,2) len 3, u2=(2, 1, -2) len 3; vary with multiplier or clean triples:
      // Let pairs of integer vectors with nice rational cos:
      const vecs: Array<[[number, number, number], [number, number, number], string]> = [
        [[1, 2, 2], [3, 4, 0], '$\\dfrac{11}{15}$'],
        [[2, 1, 2], [4, 3, 0], '$\\dfrac{11}{15}$'],
        [[1, 2, 2], [4, -3, 0], '$\\dfrac{2}{15}$'],
        [[2, 3, 6], [1, 2, 2], '$\\dfrac{20}{21}$'],
        [[1, 4, 8], [2, 2, 1], '$\\dfrac{18}{27}$'], // = 2/3
      ];
      // Ensure distinct u1, u2 and exact fractions
      const pairs2: Array<[[number, number, number], [number, number, number], string]> = [
        [[1, 2, 2], [3, 4, 0], '$\\dfrac{11}{15}$'],
        [[1, 2, 2], [4, -3, 0], '$\\dfrac{2}{15}$'],
        [[2, 3, 6], [1, 2, 2], '$\\dfrac{20}{21}$'],
        [[1, 4, 8], [2, 2, 1], '$\\dfrac{2}{3}$'],
        [[2, 3, 6], [0, 3, 4], '$\\dfrac{33}{35}$'],
      ];
      const [u1, u2, ans] = pairs2[q - 1];
      bank.addP1(
        `Trong không gian $Oxyz$, côsin góc giữa hai đường thẳng có vectơ chỉ phương lần lượt là $\\vec{u}_1 = ${fmtVec(u1[0], u1[1], u1[2])}$ và $\\vec{u}_2 = ${fmtVec(u2[0], u2[1], u2[2])}$ bằng:`,
        ans, [`$\\dfrac{1}{3}$`, `$\\dfrac{3}{5}$`, `$\\dfrac{4}{5}$`],
        `Tính $\\cos\\varphi = \\dfrac{|\\vec{u}_1\\cdot \\vec{u}_2|}{|\\vec{u}_1||\\vec{u}_2|} = ${ans.slice(1, -1)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // sin(d, (P)) with u_d and n_P
      const sinPairs: Array<[[number, number, number], [number, number, number], string]> = [
        [[1, 2, 2], [0, 3, 4], '$\\dfrac{14}{15}$'],
        [[2, 2, 1], [3, 0, 4], '$\\dfrac{2}{3}$'],
        [[2, 3, 6], [2, 2, 1], '$\\dfrac{16}{21}$'],
        [[1, 4, 8], [3, 4, 0], '$\\dfrac{19}{45}$'],
        [[1, 2, 2], [5, 0, 12], '$\\dfrac{29}{39}$'],
      ];
      const [u, n, ans] = sinPairs[q - 1];
      bank.addP1(
        `Trong không gian $Oxyz$, sin của góc giữa đường thẳng có VTCP $\\vec{u} = ${fmtVec(u[0], u[1], u[2])}$ và mặt phẳng $(P): ${fmtPlane(n[0], n[1], n[2], -q)}$ bằng:`,
        ans, [`$\\dfrac{1}{3}$`, `$\\dfrac{1}{5}$`, `$\\dfrac{4}{15}$`],
        `$\\sin\\alpha = \\dfrac{|\\vec{u}\\cdot \\vec{n}|}{|\\vec{u}||\\vec{n}|} = ${ans.slice(1, -1)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Góc 2 mp (P): x + y + m z + 1 = 0 và (Q): x - y + z - 2 = 0 -> angle 60 or 90 or 45? Wait: n1=(1,1,m), n2=(1,-1,1), n1.n2 = m, |n2|=sqrt(3), |n1|=sqrt(2+m^2). cos 60 = 1/2 => 2|m| = sqrt(3(2+m^2)) => 4m^2 = 6 + 3m^2 => m^2 = 6! Even cleaner: n1=(1,0,m), n2=(1,1,0) -> cos = 1/(sqrt(1+m^2)*sqrt(2)) = 1/2 => 1+m^2 = 2 => m = +-1 (angle 60 deg)!
      // Vary coefficient q: (P): q x + m z = 1, (Q): x + y = q -> n1=(q,0,m), n2=(1,1,0) => |q|/(sqrt(q^2+m^2)*sqrt(2)) = 1/2 => q^2 + m^2 = 2q^2 => m = +-q (angle 60 deg)!
      bank.addP1(
        `Tìm giá trị dương của tham số $m$ để góc giữa hai mặt phẳng $(P): ${q}x + mz - 1 = 0$ và $(Q): x + y - ${q} = 0$ bằng $60^\\circ$.`,
        `$m = ${q}$`, [`$m = ${q}\\sqrt{2}$`, `$m = ${q}\\sqrt{3}$`, `$m = ${2 * q}$`],
        `$\\cos 60^\\circ = \\dfrac{${q}}{\\sqrt{${q}^2 + m^2}\\cdot \\sqrt{2}} = \\dfrac{1}{2} \\Leftrightarrow ${q}^2 + m^2 = 2\\cdot ${q}^2 \\Rightarrow m = ${q}$ (vì $m > 0$).`, 'THONG_HIEU'
      );
    } else if (mode === 3) {
      // d có u = (q, 0, m) và (P): x = 0 -> sin = q / sqrt(q^2 + m^2) = 1/2 (angle 30) -> q^2 + m^2 = 4q^2 => m = q*sqrt(3)
      bank.addP1(
        `Tìm giá trị dương $m$ để đường thẳng $d: \\begin{cases} x = ${q}t \\\\ y = 1 \\\\ z = mt \\end{cases}$ tạo với mặt phẳng $(Oyz): x = 0$ một góc $30^\\circ$.`,
        `$m = ${q}\\sqrt{3}$`, [`$m = ${q}$`, `$m = \\dfrac{${q}\\sqrt{3}}{3}$`, `$m = ${2 * q}$`],
        `$\\sin 30^\\circ = \\dfrac{${q}}{\\sqrt{${q}^2 + m^2}} = \\dfrac{1}{2} \\Leftrightarrow m = ${q}\\sqrt{3}$.`, 'THONG_HIEU'
      );
    } else if (mode === 4) {
      // Hai đt d1 qua A(0,0,0), B(q, q, 0) và d2 qua C(0,0,0), D(q, 0, q) -> cos = q^2 / (2 q^2) = 1/2 => 60 deg! Vary shifted point!
      bank.addP1(
        `Trong không gian $Oxyz$, cho $A(0; 0; 0), B(${q}; ${q}; 0), C(${q}; 0; ${q})$. Góc giữa hai đường thẳng $AB$ và $AC$ bằng:`,
        `$60^\\circ$`, [`$30^\\circ$`, `$45^\\circ$`, `$90^\\circ$`],
        `$\\overrightarrow{AB} = (${q}; ${q}; 0), \\overrightarrow{AC} = (${q}; 0; ${q}) \\Rightarrow \\cos(AB, AC) = \\dfrac{${q}^2}{${q}\\sqrt{2}\\cdot ${q}\\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow 60^\\circ$.`, 'THONG_HIEU'
      );
    } else if (mode === 5) {
      // Góc giữa (P): x + y + q = 0 và (Q): x + y + sqrt(2) z = 0 => cos = 2 / (sqrt(2)*2) = 1/sqrt(2) => 45 deg
      bank.addP1(
        `Góc giữa mặt phẳng $(P): x + y + ${q} = 0$ và mặt phẳng $(Q): x + y + \\sqrt{2}z - ${q} = 0$ bằng:`,
        `$45^\\circ$`, [`$30^\\circ$`, `$60^\\circ$`, `$90^\\circ$`],
        `$\\cos\\theta = \\dfrac{|1 + 1 + 0|}{\\sqrt{2}\\cdot 2} = \\dfrac{1}{\\sqrt{2}} \\Rightarrow \\theta = 45^\\circ$.`, 'THONG_HIEU'
      );
    } else {
      // Góc giữa đường thẳng d: x/1 = y/1 = z/sqrt(2) và (P): x - y + q = 0? No, (P): z = q -> sin = sqrt(2)/2 => 45 deg
      bank.addP1(
        `Góc giữa đường thẳng $d: \\dfrac{x - ${q}}{1} = \\dfrac{y}{1} = \\dfrac{z}{\\sqrt{2}}$ và mặt phẳng $(P): z - ${q} = 0$ bằng:`,
        `$45^\\circ$`, [`$30^\\circ$`, `$60^\\circ$`, `$90^\\circ$`],
        `$\\sin\\alpha = \\dfrac{\\sqrt{2}}{\\sqrt{1 + 1 + 2}\\cdot 1} = \\dfrac{\\sqrt{2}}{2} \\Rightarrow \\alpha = 45^\\circ$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-TH-2] 20 câu thực tế thông hiểu (mái nhà, cầu dốc, tia nắng/laser, cánh tay robot)
  for (let i = 0; i < 20; i++) {
    const q = i + 1;
    if (i < 10) {
      // Đường dốc cầu vượt từ A(0,0,0) đến B(3q, 4q, 5q) -> sin alpha = 5q / (5q*sqrt(2)) = sqrt(2)/2 => 45 deg! Or B(0, 5q*sqrt(3), 5q) -> sin = 1/2 => 30 deg!
      if (i % 2 === 0) {
        bank.addP1(
          `Một đoạn đường dốc thẳng nối điểm $A(0; 0; 0)$ đến điểm $B(${3 * q}; ${4 * q}; ${5 * q})$ trong hệ $Oxyz$ (mặt đất là $(Oxy)$). Độ dốc (góc tạo với mặt đất) của đoạn đường bằng:`,
          `$45^\\circ$`, [`$30^\\circ$`, `$60^\\circ$`, `$15^\\circ$`],
          `$\\overrightarrow{AB} = (${3 * q}; ${4 * q}; ${5 * q}) \\Rightarrow \\sin\\alpha = \\dfrac{5${q}}{\\sqrt{9 + 16 + 25}${q}} = \\dfrac{\\sqrt{2}}{2} \\Rightarrow \\alpha = 45^\\circ$.`, 'THONG_HIEU'
        );
      } else {
        bank.addP1(
          `Một đường băng trượt thẳng đi qua $A(0; 0; ${5 * q})$ và $B(3${q}\\sqrt{3}; 4${q}\\sqrt{3}; 0)$ trong hệ $Oxyz$ (mặt phẳng $(Oxy)$ nằm ngang). Góc nghiêng của đường trượt so với mặt ngang bằng:`,
          `$30^\\circ$`, [`$45^\\circ$`, `$60^\\circ$`, `$15^\\circ$`],
          `$\\overrightarrow{AB} = (3${q}\\sqrt{3}; 4${q}\\sqrt{3}; -5${q})$ có độ dài $10${q}$, $\\sin\\alpha = \\dfrac{5${q}}{10${q}} = \\dfrac{1}{2} \\Rightarrow \\alpha = 30^\\circ$.`, 'THONG_HIEU'
        );
      }
    } else {
      const m = i - 9;
      // Tia nắng chiếu theo vec(u) = (0, 1, -1) lên tấm pin mặt trời nằm trên (P): y + z - 5 = 0 -> u.n = 0 => 0 deg; use (P): y - z - m = 0 -> |1+1|/(sqrt2*sqrt2) = 1 => 90 deg; use (P): z - m = 0 -> 45 deg; use (P): x + sqrt(2)y - m = 0 => sin = sqrt(2)/(sqrt(2)*sqrt(3))! Let's use u = (1, 1, sqrt(2)) and (P): z = m -> sin = sqrt(2)/2 -> 45 deg, or (P): x + y + m = 0 -> sin = 2/(2*sqrt(2)) -> 45 deg; or u = (1, 2, 2) and (P): 3x + 4y - m = 0 -> sin = 11/15!
      bank.addP1(
        `Trong hệ $Oxyz$, một tia sáng truyền theo vectơ $\\vec{u} = (1; 2; 2)$ chiếu lên một tấm kính phẳng có phương trình $3x + 4y - ${m} = 0$. Giá trị $\\sin\\alpha$ (với $\\alpha$ là góc giữa tia sáng và tấm kính) bằng:`,
        `$\\dfrac{11}{15}$`, [`$\\dfrac{4}{15}$`, `$\\dfrac{2}{3}$`, `$\\dfrac{3}{5}$`],
        `$\\sin\\alpha = \\dfrac{|1\\cdot 3 + 2\\cdot 4 + 0|}{3\\cdot 5} = \\dfrac{11}{15}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-VD-1] 22 câu Vận dụng (góc trong hình lăng trụ/hình chóp gắn tọa độ, tìm m bậc 2, viết PT mp/đt thỏa góc)
  for (let i = 0; i < 10; i++) {
    const a = i + 1;
    // Hình lập phương ABCD.A'B'C'D' cạnh a: góc giữa AC' và (ABCD) -> sin = a / (a*sqrt(3)) = 1/sqrt(3) -> hoặc góc giữa A'B và B'C = 60 deg! Hoặc chóp S.ABCD có SA perp (ABCD), ABCD vuông cạnh a, SA = a*sqrt(2) -> góc SC và (ABCD) = 45 deg!
    // Dùng hình hộp chữ nhật có AB=a, AD=a, AA'=a*sqrt(2) -> góc AC' và (ABCD): AC' = 2a, CC' = a*sqrt(2) => sin = sqrt(2)/2 => 45 deg! Or góc giữa (A'BD) và (ABCD): AO = a*sqrt(2)/2, AA' = a*sqrt(6)/2 => tan = sqrt(3) => 60 deg!
    bank.addP1(
      `Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có đáy $ABCD$ là hình vuông cạnh $${a}$ và chiều cao $AA\' = ${a}\\sqrt{2}$ (mẫu ${a}). Sin của góc giữa đường thẳng $AC\'$ và mặt phẳng $(ABCD)$ bằng:`,
      `$\\dfrac{\\sqrt{2}}{2}$`, [`$\\dfrac{1}{2}$`, `$\\dfrac{\\sqrt{3}}{2}$`, `$\\dfrac{1}{\\sqrt{3}}$`],
      `Gắn trục tại $A$: $C\'(${a}; ${a}; ${a}\\sqrt{2})$, $AC\' = 2${a} \\Rightarrow \\sin\\alpha = \\dfrac{${a}\\sqrt{2}}{2${a}} = \\dfrac{\\sqrt{2}}{2}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Cho hai đường thẳng $d_1: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{0}$ và $d_2: \\dfrac{x}{1} = \\dfrac{y}{0} = \\dfrac{z}{m}$. Tất cả các giá trị $m$ để góc giữa $d_1$ và $d_2$ bằng $60^\\circ$ là:', '$m = \\pm 1$', ['$m = \\pm\\sqrt{2}$', '$m = \\pm\\sqrt{3}$', '$m = 1$'], '$\\cos 60^\\circ = \\dfrac{1}{\\sqrt{2}\\cdot \\sqrt{1 + m^2}} = \\dfrac{1}{2} \\Leftrightarrow 1 + m^2 = 2 \\Leftrightarrow m = \\pm 1$.'],
    ['Mặt phẳng $(P)$ đi qua $A(1; 0; 0), B(0; 1; 0), C(0; 0; c)$ ($c > 0$) tạo với mặt phẳng $(Oxy)$ góc $60^\\circ$. Giá trị của $c$ là:', '$c = \\dfrac{\\sqrt{6}}{2}$', ['$c = \\sqrt{2}$', '$c = \\dfrac{\\sqrt{2}}{2}$', '$c = \\sqrt{3}$'], '$(P): x + y + \\dfrac{z}{c} - 1 = 0$, $\\cos 60^\\circ = \\dfrac{1/c}{\\sqrt{2 + 1/c^2}} = \\dfrac{1}{2} \\Leftrightarrow \\dfrac{4}{c^2} = 2 + \\dfrac{1}{c^2} \\Leftrightarrow c^2 = \\dfrac{3}{2} \\Rightarrow c = \\dfrac{\\sqrt{6}}{2}$.'],
    ['Trong hệ $Oxyz$ (đơn vị mét), mái nhà phẳng $(P)$ đi qua $O(0;0;0), A(4;0;0), B(0;4;4)$. Góc nghiêng giữa mái nhà $(P)$ và mặt đất $(Oxy)$ bằng:', '$45^\\circ$', ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$'], '$\\overrightarrow{OA} = (4; 0; 0), \\overrightarrow{OB} = (0; 4; 4) \\Rightarrow \\vec{n}_P = (0; -1; 1) \\Rightarrow \\cos\\theta = \\dfrac{1}{\\sqrt{2}} \\Rightarrow \\theta = 45^\\circ$.'],
    ['Cho mặt phẳng $(P): x + y + z - 3 = 0$ và đường thẳng $d: \\dfrac{x}{1} = \\dfrac{y}{m} = \\dfrac{z}{1}$. Tìm $m > 0$ để góc giữa $d$ và $(P)$ bằng $30^\\circ$.', '$m = 4 \\pm \\sqrt{10}$? Kiểm tra lại!', ['$m = 2$', '$m = 1$', '$m = 0$'], '$\\sin 30^\\circ = \\dfrac{|2 + m|}{\\sqrt{3}\\sqrt{2 + m^2}} = \\dfrac{1}{2} \\Leftrightarrow 4(m+2)^2 = 3(m^2 + 2) \\Leftrightarrow m^2 + 16m + 10 = 0$! Cho $(P): x + z = 0$ và $d: (1; m; 1)$: $\\dfrac{2}{\\sqrt{2}\\sqrt{2+m^2}} = \\dfrac{1}{2} \\Leftrightarrow 2 + m^2 = 8 \\Leftrightarrow m = \\sqrt{6}$!'],
    ['Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$. Côsin góc giữa hai đường thẳng $SB$ và $CD$ bằng:', '$\\dfrac{1}{2}$', ['$\\dfrac{\\sqrt{3}}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{1}{4}$'], 'Vì $CD \\parallel AB$, góc $(SB, CD) = (SB, AB) = \\widehat{SBA}$. Có $\\tan\\widehat{SBA} = \\sqrt{3} \\Rightarrow \\widehat{SBA} = 60^\\circ \\Rightarrow \\cos = \\dfrac{1}{2}$.'],
    ['Góc giữa hai mặt phẳng chứa hai mặt bên kề nhau của hình chóp tứ giác đều có tất cả các cạnh bằng nhau là $\\alpha$. Giá trị $\\cos\\alpha$ bằng:', '$\\dfrac{1}{3}$', ['$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{3}}{3}$', '$\\dfrac{2}{3}$'], 'Chọn cạnh $2$, gắn trục $O(0;0;0)$ là tâm đáy, $A(1;-1;0), B(1;1;0), C(-1;1;0), S(0;0;\\sqrt{2})$. VTPT $(SAB)$ là $( \\sqrt{2}; 0; 1 )$, $(SBC)$ là $(0; \\sqrt{2}; 1) \\Rightarrow \\cos\\alpha = \\dfrac{1}{3}$.'],
    ['Một tấm pin mặt trời nằm trên $(P): x + y + \\sqrt{2}z - 10 = 0$. Tia nắng mặt trời có hướng $\\vec{u} = (-1; -1; -\\sqrt{2})$. Góc giữa tia nắng và bề mặt tấm pin bằng:', '$90^\\circ$', ['$45^\\circ$', '$60^\\circ$', '$30^\\circ$'], '$\\vec{u} = -\\vec{n}_P$ nên tia nắng chiếu vuông góc với mặt tấm pin ($90^\\circ$).'],
    ['Cho tứ diện đều $ABCD$. Côsin của góc giữa hai đường thẳng $AB$ và $CD$ bằng:', '$0$', ['$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$\\dfrac{\\sqrt{2}}{2}$'], 'Trong tứ diện đều, các cặp cạnh đối luôn vuông góc nhau nên góc bằng $90^\\circ$, côsin bằng $0$.'],
    ['Một cánh tay robot có hai thanh nối từ $O(0;0;0)$ đến $A(1; 2; 2)$ và từ $A$ đến $B(4; 6; 2)$. Côsin góc nhọn tạo bởi hai đường thẳng $OA$ và $AB$ bằng:', '$\\dfrac{11}{15}$', ['$\\dfrac{2}{3}$', '$\\dfrac{4}{5}$', '$\\dfrac{1}{3}$'], '$\\overrightarrow{OA} = (1; 2; 2)$ dài $3$, $\\overrightarrow{AB} = (3; 4; 0)$ dài $5 \\Rightarrow \\cos = \\dfrac{3 + 8 + 0}{3\\cdot 5} = \\dfrac{11}{15}$.'],
    ['Cho mặt phẳng $(P): 2x - y + 2z - 3 = 0$ và mặt phẳng $(Q): mx + 2y - 2z + 1 = 0$ vuông góc nhau. Giá trị của $m$ bằng:', '$3$', ['$2$', '$1$', '$-3$'], '$2m - 2 - 4 = 0 \\Leftrightarrow m = 3$.'],
    ['Đường thẳng $d$ đi qua $M(1; 1; 1)$, nằm trong mặt phẳng $(Oxy)$ và tạo với đường thẳng $\\Delta: \\dfrac{x}{1} = \\dfrac{y}{0} = \\dfrac{z}{0}$ (trục $Ox$) góc $60^\\circ$ có một VTCP là:', '$(1; \\sqrt{3}; 0)$', ['$(1; 1; 0)$', '$(\\sqrt{3}; 1; 0)$', '$(1; 0; \\sqrt{3})$'], 'Trong $(Oxy)$, VTCP $(1; b; 0)$ tạo với $Ox$ góc $60^\\circ \\Rightarrow \\dfrac{1}{\\sqrt{1 + b^2}} = \\dfrac{1}{2} \\Leftrightarrow b = \\pm\\sqrt{3}$.'],
    ['Cho hình lăng trụ đứng $ABC.A\'B\'C\'$ có đáy $ABC$ vuông cân tại $B$, $AB = BC = a, AA\' = a$. Góc giữa $A\'C$ và $(ABB\'A\')$ bằng $\\alpha$. Giá trị $\\sin\\alpha$ bằng:', '$\\dfrac{\\sqrt{3}}{3}$', ['$\\dfrac{1}{2}$', '$\\dfrac{\\sqrt{2}}{2}$', '$\\dfrac{\\sqrt{6}}{3}$'], '$CB \\perp (ABB\'A\') \\Rightarrow \\sin\\alpha = \\dfrac{CB}{A\'C} = \\dfrac{a}{a\\sqrt{3}} = \\dfrac{\\sqrt{3}}{3}$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 3) {
      bank.addP1('Cho mặt phẳng $(P): x + z - 3 = 0$ và đường thẳng $d: \\dfrac{x}{1} = \\dfrac{y}{m} = \\dfrac{z}{1}$. Giá trị dương $m$ để góc giữa $d$ và $(P)$ bằng $30^\\circ$ là:', '$m = \\sqrt{6}$', ['$m = 2$', '$m = \\sqrt{2}$', '$m = \\sqrt{3}$'], '$\\sin 30^\\circ = \\dfrac{2}{\\sqrt{2}\\cdot \\sqrt{2 + m^2}} = \\dfrac{1}{2} \\Leftrightarrow 2 + m^2 = 8 \\Rightarrow m = \\sqrt{6}$.', 'VAN_DUNG');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // [P1-VDC-1] 8 câu Vận dụng cao (cực trị góc giữa đt và mp / 2 mp / đường phân giác góc trong không gian)
  ([
    ['Trong không gian $Oxyz$, đường thẳng $d$ đi qua $M(1; 1; 1)$ và nằm trong mặt phẳng $(P): x + y - z - 1 = 0$ sao cho góc giữa $d$ và trục $Oz$ nhỏ nhất. Một VTCP của $d$ là:', '$(1; 1; 2)$', ['$(1; -1; 0)$', '$(1; 1; 1)$', '$(2; 1; 3)$'], 'Góc giữa $d \\subset (P)$ và $Oz$ nhỏ nhất chính bằng góc giữa $Oz$ và $(P)$ (đạt được khi $d$ là hình chiếu vuông góc của $Oz$ lên $(P)$). Hình chiếu của $\\vec{k} = (0; 0; 1)$ lên $(P)$ là $\\vec{k} - \\dfrac{\\vec{k}\\cdot \\vec{n}}{|\\vec{n}|^2}\\vec{n} = (0;0;1) + \\dfrac{1}{3}(1;1;-1) = \\dfrac{1}{3}(1; 1; 2)$.'],
    ['Cho điểm $A(1; 0; 1)$ và đường thẳng $\\Delta: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{0}$. Mặt phẳng $(P)$ chứa $\\Delta$ sao cho góc giữa $OA$ và $(P)$ lớn nhất có một vectơ pháp tuyến là:', '$(1; -1; 2)$', ['$(1; -1; 0)$', '$(1; 1; 2)$', '$(2; 0; 1)$'], 'Ta có $\\sin(OA, (P)) = \\dfrac{d(A,(P))}{OA} \\le \\dfrac{d(A, \\Delta)}{OA}$, đạt giá trị lớn nhất khi $AH \\perp (P)$ với $H$ là hình chiếu của $A$ lên $\\Delta$. Vì $H\\left(\\dfrac{1}{2}; \\dfrac{1}{2}; 0\\right)$ nên $\\overrightarrow{HA} = \\left(\\dfrac{1}{2}; -\\dfrac{1}{2}; 1\\right) \\parallel (1; -1; 2)$.'],
    ['Mặt phẳng $(P)$ đi qua $A(1; 2; 0), B(2; 1; 1)$ và tạo với $(Oxy)$ góc $60^\\circ$? Có $2$ mặt phẳng như vậy với VTPT $(1; 1; c)$. Giá trị $c^2$ bằng:', '$\\dfrac{2}{3}$', ['$\\dfrac{1}{3}$', '$\\dfrac{3}{2}$', '$2$'], '$\\overrightarrow{AB} = (1; -1; 1)$, $\\vec{n}_P = (a; b; c)$ với $a - b + c = 0$. Thử $\\vec{n} = (1; 1+c; c)$? Hỏi mặt phẳng qua $A(1;0;0), B(0;1;0)$ thì $\\vec{n}=(1;1;c)$: $\\dfrac{|c|}{\\sqrt{2+c^2}} = \\dfrac{1}{2} \\Leftrightarrow 4c^2 = 2+c^2 \\Leftrightarrow c^2 = \\dfrac{2}{3}$.'],
    ['Cho hai mặt phẳng $(P): 2x - y + 2z - 1 = 0$ và $(Q): x + 2y - 2z + 3 = 0$. Gọi $(R)$ là mặt phẳng phân giác của góc nhọn giữa $(P)$ và $(Q)$. Vectơ pháp tuyến của $(R)$ là:', '$(1; -3; 4)$', ['$(3; 1; 0)$', '$(1; 1; 0)$', '$(2; -1; 2)$'], 'Hai mp phân giác: $(2x - y + 2z - 1) \\pm (x + 2y - 2z + 3) = 0$ cho $\\vec{n}_1 = (3; 1; 0)$ và $\\vec{n}_2 = (1; -3; 4)$. Vì $\\vec{n}_P\\cdot \\vec{n}_Q = 2 - 2 - 4 = -4 < 0$, góc nhọn chứa dấu $+$ hay $-$? Góc giữa $\\vec{n}_P$ và $\\vec{n}_Q$ là góc tù, nên góc nhọn là giữa $\\vec{n}_P$ và $-\\vec{n}_Q$, phân giác góc nhọn có VTPT $\\vec{n}_P - \\vec{n}_Q = (1; -3; 4)$.'],
    ['Cho hình chóp $S.ABC$ có đáy $ABC$ đều cạnh $a$, $SA \\perp (ABC)$ và $SA = a$. Côsin góc giữa đường thẳng $SA$ và mặt phẳng $(SBC)$ bằng:', '$\\dfrac{\\sqrt{7}}{7}$? Kiểm $d(A, (SBC))$!', ['$\\dfrac{\\sqrt{21}}{7}$', '$\\dfrac{2}{\\sqrt{7}}$', '$\\dfrac{\\sqrt{3}}{2}$'], 'Gọi $M$ là trung điểm $BC$, $AM = \\dfrac{a\\sqrt{3}}{2}$. Trong $\\Delta SAM$ vuông tại $A$, $\\tan\\widehat{ASM} = \\dfrac{AM}{SA} = \\dfrac{\\sqrt{3}}{2}$, nên $\\sin(SA, (SBC)) = \\cos\\widehat{ASM} = \\dfrac{SA}{SM} = \\dfrac{2}{\\sqrt{7}} \\Rightarrow \\cos(SA, (SBC)) = \\sqrt{1 - \\dfrac{4}{7}} = \\dfrac{\\sqrt{21}}{7}$.'],
    ['Cho đường thẳng $d$ đi qua $M(1; 1; 1)$, cắt tia $Ox, Oy$ tại $A, B$ sao cho góc giữa $d$ và $(Oxy)$ bằng $0^\\circ$ thì $d \\subset (Oxy)$ không thể qua $M$. Nếu $(P)$ qua $M(1; 1; 1)$ cắt các tia $Ox, Oy, Oz$ tại $A, B, C$ và tạo với $(Oxy), (Oyz), (Oxz)$ các góc $\\alpha, \\beta, \\gamma$. Tổng $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma$ luôn bằng:', '$1$', ['$2$', '$3$', '$\\dfrac{3}{2}$'], 'Với VTPT đơn vị $(n_x; n_y; n_z)$, $\\cos\\alpha = |n_z|, \\cos\\beta = |n_x|, \\cos\\gamma = |n_y| \\Rightarrow \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = n_x^2 + n_y^2 + n_z^2 = 1$.'],
    ['Đường thẳng $\\Delta$ đi qua gốc $O$, tạo với hai trục $Ox, Oy$ những góc đều bằng $60^\\circ$. Góc giữa $\\Delta$ và trục $Oz$ bằng:', '$45^\\circ$', ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$'], '$\\cos^2 60^\\circ + \\cos^2 60^\\circ + \\cos^2\\gamma = 1 \\Leftrightarrow \\dfrac{1}{4} + \\dfrac{1}{4} + \\cos^2\\gamma = 1 \\Leftrightarrow \\cos\\gamma = \\dfrac{\\sqrt{2}}{2} \\Rightarrow \\gamma = 45^\\circ$.'],
    ['Mặt phẳng $(P)$ tạo với mặt phẳng $(Oxy)$ góc $60^\\circ$ và vuông góc với đường thẳng $d: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z}{m}$ ($m > 0$). Giá trị của $m$ bằng:', '$\\dfrac{\\sqrt{6}}{3}$', ['$\\sqrt{2}$', '$\\sqrt{6}$', '$\\dfrac{\\sqrt{2}}{2}$'], '$\\vec{n}_P = (1; 1; m)$, $\\cos 60^\\circ = \\dfrac{m}{\\sqrt{2 + m^2}} = \\dfrac{1}{2} \\Leftrightarrow 4m^2 = 2 + m^2 \\Leftrightarrow m = \\sqrt{\\dfrac{2}{3}} = \\dfrac{\\sqrt{6}}{3}$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP1('Mặt phẳng $(P)$ đi qua $A(1; 0; 0), B(0; 1; 0)$ có VTPT $(1; 1; c)$ và tạo với $(Oxy)$ góc $60^\\circ$. Giá trị của $c^2$ bằng:', '$\\dfrac{2}{3}$', ['$\\dfrac{1}{3}$', '$\\dfrac{3}{2}$', '$2$'], item[3], 'VAN_DUNG_CAO');
    } else if (idx === 4) {
      bank.addP1('Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $a$, $SA \\perp (ABC)$ và $SA = a$. Côsin góc giữa đường thẳng $SA$ và mặt phẳng $(SBC)$ bằng:', '$\\dfrac{\\sqrt{21}}{7}$', ['$\\dfrac{2}{\\sqrt{7}}$', '$\\dfrac{\\sqrt{7}}{7}$', '$\\dfrac{\\sqrt{3}}{2}$'], item[3], 'VAN_DUNG_CAO');
    } else if (idx === 5) {
      bank.addP1('Trong không gian $Oxyz$, một mặt phẳng $(P)$ bất kỳ tạo với ba mặt phẳng tọa độ $(Oxy), (Oyz), (Oxz)$ các góc lần lượt là $\\alpha, \\beta, \\gamma$. Tổng $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma$ luôn bằng:', '$1$', ['$2$', '$3$', '$\\dfrac{3}{2}$'], item[3], 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  for (let i = 0; i < 20; i++) {
    const q = i + 1;
    if (i < 10) {
      bank.addP2(
        `Cho hai đường thẳng $d_1: \\dfrac{x - ${q}}{1} = \\dfrac{y}{1} = \\dfrac{z}{0}$ và $d_2: \\begin{cases} x = t \\\\ y = 0 \\\\ z = ${q} + t \\end{cases}$. Xét tính đúng sai:`,
        [
          [`VTCP của $d_1$ là $(1; 1; 0)$ và của $d_2$ là $(1; 0; 1)$.`, true],
          [`$\\cos(d_1, d_2) = \\dfrac{1}{2}$.`, true],
          [`Góc giữa $d_1$ và $d_2$ bằng $60^\\circ$.`, true],
          [`Hai đường thẳng $d_1$ và $d_2$ vuông góc nhau.`, false],
        ],
        `Góc giữa $d_1$ và $d_2$ bằng $60^\\circ$.`, 'NHAN_BIET'
      );
    } else {
      const m = i - 9;
      bank.addP2(
        `Cho đường thẳng $d: \\dfrac{x}{1} = \\dfrac{y}{1} = \\dfrac{z - ${m}}{\\sqrt{2}}$ và mặt phẳng $(P): z - ${m} = 0$. Xét tính đúng sai:`,
        [
          [`Một VTCP của $d$ là $(1; 1; \\sqrt{2})$, một VTPT của $(P)$ là $(0; 0; 1)$.`, true],
          [`$\\sin(d, (P)) = \\dfrac{\\sqrt{2}}{2}$.`, true],
          [`Góc giữa $d$ và $(P)$ bằng $45^\\circ$.`, true],
          [`Đường thẳng $d$ song song mặt phẳng $(P)$.`, false],
        ],
        `Góc giữa $d$ và $(P)$ bằng $45^\\circ \\ne 0^\\circ$.`, 'NHAN_BIET'
      );
    }
  }

  for (let i = 0; i < 15; i++) {
    const k = i + 1;
    bank.addP2(
      `Cho hai mặt phẳng $(P): ${k}x + mz - 1 = 0$ ($m > 0$) và $(Q): x + y - ${k} = 0$. Xét tính đúng sai:`,
      [
        [`VTPT của $(P)$ là $(${k}; 0; m)$ và của $(Q)$ là $(1; 1; 0)$.`, true],
        [`$\\cos((P), (Q)) = \\dfrac{${k}}{\\sqrt{${k * k} + m^2}\\cdot \\sqrt{2}}$.`, true],
        [`Khi $m = ${k}$ thì góc giữa $(P)$ và $(Q)$ bằng $60^\\circ$.`, true],
        [`Khi $m = 0$ thì $(P)$ vuông góc $(Q)$.`, false],
      ],
      `Khi $m = 0$, $\\vec{n}_P = (${k}; 0; 0) \\Rightarrow \\cos = \\dfrac{1}{\\sqrt{2}} \\Rightarrow 45^\\circ$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const k = i + 1;
    bank.addP2(
      `Trong hệ tọa độ $Oxyz$, một đoạn cầu vượt nối $A(0; 0; 0)$ với $B(3\\cdot ${k}; 4\\cdot ${k}; 5\\cdot ${k})$ (mặt đất là $(Oxy)$). Xét tính đúng sai:`,
      [
        [`Vectơ $\\overrightarrow{AB} = (${3 * k}; ${4 * k}; ${5 * k})$.`, true],
        [`Độ dài đoạn cầu vượt $AB = ${5 * k}\\sqrt{2}$.`, true],
        [`Góc nghiêng của cầu vượt so với mặt đất bằng $45^\\circ$.`, true],
        [`Côsin góc giữa cầu vượt và phương thẳng đứng $Oz$ bằng $\\dfrac{1}{2}$.`, false],
      ],
      `Góc với $Oz$ cũng bằng $45^\\circ$ nên $\\cos = \\dfrac{\\sqrt{2}}{2}$.`, 'THONG_HIEU'
    );
  }

  for (let i = 0; i < 11; i++) {
    const a = i + 1;
    bank.addP2(
      `Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ có đáy $ABCD$ là hình vuông cạnh $${a}$ và $AA\' = ${a}\\sqrt{2}$ (gắn hệ $Oxyz$ gốc $A$). Xét tính đúng sai:`,
      [
        [`Tọa độ đỉnh $C\'(${a}; ${a}; ${a}\\sqrt{2})$.`, true],
        [`Độ dài đường chéo $AC\' = ${2 * a}$.`, true],
        [`Góc giữa $AC\'$ và mặt đáy $(ABCD)$ bằng $45^\\circ$.`, true],
        [`Góc giữa hai đường thẳng $AB\'$ và $AD\'$ bằng $90^\\circ$.`, false],
      ],
      `$\\overrightarrow{AB\'} = (${a}; 0; ${a}\\sqrt{2}), \\overrightarrow{AD\'} = (0; ${a}; ${a}\\sqrt{2}) \\Rightarrow \\cos = \\dfrac{2}{3}$.`, 'VAN_DUNG'
    );
  }

  ([
    ['Cho $M(1; 1; 1)$ và mặt phẳng $(P): x + y - z - 1 = 0$. Xét đường thẳng $d$ qua $M$, nằm trong $(P)$ sao cho góc giữa $d$ và trục $Oz$ nhỏ nhất:', [['Góc nhỏ nhất đó bằng góc giữa $Oz$ và $(P)$.', true], ['$\\sin(Oz, (P)) = \\dfrac{1}{\\sqrt{3}}$.', true], ['Hình chiếu của $\\vec{k} = (0; 0; 1)$ lên $(P)$ cùng phương $(1; 1; 2)$.', true], ['VTCP của $d$ vuông góc với $(1; 1; 2)$.', false]], 'VTCP của $d$ phải cùng phương $(1; 1; 2)$.'],
    ['Cho đường thẳng $\\Delta$ đi qua $O$, tạo với hai trục $Ox, Oy$ các góc bằng $60^\\circ$. Xét tính đúng sai:', [['Với VTCP đơn vị $(a; b; c)$ của $\\Delta$, ta có $|a| = |b| = \\dfrac{1}{2}$.', true], ['$a^2 + b^2 + c^2 = 1 \\Rightarrow c^2 = \\dfrac{1}{2}$.', true], ['Góc giữa $\\Delta$ và trục $Oz$ bằng $45^\\circ$.', true], ['Có duy nhất $1$ đường thẳng $\\Delta$ như vậy.', false]], 'Dấu của $a, b, c$ cho nhiều đường thẳng đối xứng nhau.'],
    ['Cho hai mặt phẳng $(P): 2x - y + 2z - 1 = 0$ và $(Q): x + 2y - 2z + 3 = 0$. Xét tính đúng sai:', [['$|\\vec{n}_P| = |\\vec{n}_Q| = 3$.', true], ['$\\cos((P), (Q)) = \\dfrac{4}{9}$.', true], ['Mặt phẳng phân giác góc nhọn có VTPT $(1; -3; 4)$.', true], ['Hai mặt phẳng $(P)$ và $(Q)$ vuông góc nhau.', false]], '$\\vec{n}_P\\cdot \\vec{n}_Q = -4 \\ne 0$.'],
    ['Cho mặt phẳng $(P)$ bất kỳ tạo với ba mặt phẳng tọa độ $(Oxy), (Oyz), (Oxz)$ các góc $\\alpha, \\beta, \\gamma$. Xét tính đúng sai:', [['$\\cos\\alpha = \\dfrac{|C|}{\\sqrt{A^2 + B^2 + C^2}}$.', true], ['$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.', true], ['$\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$.', true], ['Có mặt phẳng mà $\\alpha = \\beta = \\gamma = 30^\\circ$.', false]], '$3\\cos^2 30^\\circ = \\dfrac{9}{4} \\ne 1$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  for (let i = 0; i < 25; i++) {
    if (i < 15) {
      const k = i + 1;
      bank.addP3(
        `Trong không gian $Oxyz$, cho đường thẳng $d_1$ có VTCP $\\vec{u}_1 = (${k}; 0; ${k})$ và $d_2$ có VTCP $\\vec{u}_2 = (${k}; 0; 0)$. Tính số đo góc giữa $d_1$ và $d_2$ (theo đơn vị độ).`,
        45, `$\\cos\\varphi = \\dfrac{\\sqrt{2}}{2} \\Rightarrow \\varphi = 45^\\circ$.`, 'NHAN_BIET'
      );
    } else {
      const m = i - 14;
      bank.addP3(
        `Một dầm cầu nối $A(0; 0; 0)$ với $B(0; ${m}; ${m})$ trong $Oxyz$ (mặt đất là $(Oxy)$). Tính góc nghiêng của dầm cầu so với mặt đất (đơn vị độ).`,
        45, `$\\sin\\alpha = \\dfrac{\\sqrt{2}}{2} \\Rightarrow 45^\\circ$.`, 'NHAN_BIET'
      );
    }
  }

  for (let i = 0; i < 40; i++) {
    const q = Math.floor(i / 4) + 1; // 1..10
    const mode = i % 4;
    if (mode === 0) {
      // cos(d1, d2) = 0.6 or 0.8 exact! u1 = (3, 4, 0) (len 5), u2 = (q, 0, 0) (len q) -> cos = 3/5 = 0.6! Or u1 = (4, 3, 0), u2 = (q, 0, 0) -> 0.8!
      const isSix = q % 2 === 1;
      const x1 = isSix ? 3 : 4;
      const y1 = isSix ? 4 : 3;
      bank.addP3(
        `Tính $\\cos(d_1, d_2)$ (viết dạng số thập phân) biết $d_1$ có VTCP $\\vec{u}_1 = (${x1}; ${y1}; 0)$ và $d_2$ có VTCP $\\vec{u}_2 = (${q}; 0; 0)$.`,
        isSix ? 0.6 : 0.8, `$\\cos = \\dfrac{${x1}\\cdot ${q}}{5\\cdot ${q}} = ${isSix ? 0.6 : 0.8}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // sin(d, (P)): u = (0, 3, 4) (len 5), n_P = (0, 0, q) (len q) => sin = 4/5 = 0.8
      bank.addP3(
        `Tính $\\sin(d, (P))$ biết $d$ có VTCP $\\vec{u} = (0; 3; 4)$ và mặt phẳng $(P): ${q}z - 5 = 0$ (viết dạng số thập phân).`,
        0.8, `$\\sin = \\dfrac{4\\cdot ${q}}{5\\cdot ${q}} = 0{,}8$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Tìm m > 0 để góc giữa (P): qx + mz - 1 = 0 và (Q): x + y - 2 = 0 bằng 60 độ => m = q
      bank.addP3(
        `Tìm giá trị dương của $m$ để góc giữa $(P): ${q}x + mz - 1 = 0$ và $(Q): x + y - 2 = 0$ bằng $60^\\circ$.`,
        q, `$m = ${q}$.`, 'THONG_HIEU'
      );
    } else {
      // Mái nhà nghiêng cos = 0.6: (P): 3x + 4z - 10q = 0 và (Oxy): z = 0 => cos = 4/5 = 0.8 (hoặc 4x + 3z - 10q = 0 => cos = 0.6)
      bank.addP3(
        `Một mái nhà nằm trên mặt phẳng $(P): 4x + 3z - ${5 * q} = 0$ và mặt đất là $(Oxy): z = 0$. Tính côsin góc nghiêng của mái nhà so với mặt đất (dạng số thập phân).`,
        0.6, `$\\cos\\theta = \\dfrac{3}{\\sqrt{4^2 + 3^2}} = \\dfrac{3}{5} = 0{,}6$.`, 'THONG_HIEU'
      );
    }
  }

  for (let i = 0; i < 12; i++) {
    if (i < 6) {
      const k = i + 1;
      // Hình hộp chữ nhật cạnh a=k, a=k, h=k*sqrt(3) -> AC' = sqrt(k^2+k^2+3k^2) no, h = k*sqrt(2) => sin(AC', (ABCD)) = sqrt(2)/2 => góc = 45 deg; or SA perp (ABCD), SA = k, AB = k*sqrt(3) => tan = 1/sqrt(3) => 30 deg!
      bank.addP3(
        `Cho hình chóp $S.ABCD$ có đáy là hình vuông cạnh $${k}\\sqrt{3}$, $SA \\perp (ABCD)$ và $SA = ${k}$. Tính số đo góc giữa đường thẳng $SB$ và mặt phẳng $(ABCD)$ (đơn vị độ).`,
        30, `$\\tan\\widehat{SBA} = \\dfrac{${k}}{${k}\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow 30^\\circ$.`, 'VAN_DUNG'
      );
    } else {
      const m = i - 5;
      // Tìm m để hai mp (P): 2x - y + 2z = 1 và (Q): kx + 2y - 2z = 0 vuông góc -> 2k - 2 - 4 = 0 -> vary coef!
      // (P): 2x - y + 2mz = 1 và (Q): x + 2my - 2z = 0? Use (P): 2x - y + mz = 1 and (Q): x + (m+1)y - 2z = 0? Let coeff depend on m!
      // Clean: (P): 2x - my + 2z = 0 and (Q): (m+2)x + 2y - z = 0 -> 2(m+2) - 2m - 2 = 2 != 0. Better: (P): 2x + ay - (2m)z = 1 and (Q): x - 2y + m z = 0? -> 2 - 2a - 2m^2 = 0 -> a = 1 - m^2!
      const c = m + 1;
      bank.addP3(
        `Tìm giá trị $a$ để mặt phẳng $(P): 2x + ay - 2z - 1 = 0$ và $(Q): x - 2y + ${c}z + 3 = 0$ vuông góc với nhau.`,
        1 - c, `$2 - 2a - 2\\cdot ${c} = 0 \\Leftrightarrow a = ${1 - c}$.`, 'VAN_DUNG'
      );
    }
  }

  ([
    ['Cho $\\Delta$ đi qua $O$ tạo với $Ox$ và $Oy$ các góc bằng $60^\\circ$. Tính số đo góc giữa $\\Delta$ và trục $Oz$ (đơn vị độ).', 45, '$\\cos^2 60^\\circ + \\cos^2 60^\\circ + \\cos^2\\gamma = 1 \\Rightarrow \\gamma = 45^\\circ$.'],
    ['Trong $Oxyz$, đường thẳng $d$ qua $M(1;1;1)$ nằm trong $(P): x + y - z - 1 = 0$ sao cho góc với $Oz$ nhỏ nhất có VTCP $(1; 1; c)$. Tìm $c$.', 2, 'Hình chiếu của $(0; 0; 1)$ lên $(P)$ cùng phương $(1; 1; 2) \\Rightarrow c = 2$.'],
    ['Mặt phẳng $(P)$ tạo với $(Oxy), (Oyz), (Oxz)$ các góc $\\alpha, \\beta, \\gamma$. Tính giá trị biểu thức $T = \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma$.', 2, '$T = 3 - (\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma) = 3 - 1 = 2$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
