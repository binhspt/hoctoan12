import { GeneratedQuestion, LessonBank, fmtNum, fmtVec, fracTex, graphTag } from './helpers.ts';

export function lesson08Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(8);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 20 câu tổng/hiệu/nhân số k*a
  const vecOps: Array<[[number, number, number], [number, number, number], number, number]> = [
    [[1, -2, 3], [2, 1, -1], 2, 1], [[-1, 3, 2], [4, -1, 0], 1, -2], [[3, 0, -2], [1, 5, 4], 3, -1], [[2, 4, -1], [-1, 2, 3], 1, 2],
    [[0, -3, 5], [2, 1, -2], 2, -3], [[-2, 1, 4], [3, -2, 1], -1, 2], [[5, -1, 2], [1, 3, -4], 1, 1], [[2, -3, 0], [-4, 1, 5], 2, 1],
    [[1, 4, -2], [3, -1, 2], 1, -1], [[-3, 2, 1], [1, -4, 3], 3, 1],
  ];
  vecOps.forEach(([u, v, m, n], idx) => {
    const r = [m * u[0] + n * v[0], m * u[1] + n * v[1], m * u[2] + n * v[2]];
    const uStr = fmtVec(u[0], u[1], u[2]), vStr = fmtVec(v[0], v[1], v[2]);
    const expr = `${m === 1 ? '' : m === -1 ? '-' : m}\\vec{u}${n >= 0 ? ' + ' : ' - '}${Math.abs(n) === 1 ? '' : Math.abs(n)}\\vec{v}`;
    bank.addP1(
      `Trong không gian $Oxyz$, cho $\\vec{u} = ${uStr}$ và $\\vec{v} = ${vStr}$ (câu ${idx + 1}). Tọa độ vectơ $\\vec{w} = ${expr}$ là:`,
      `$${fmtVec(r[0], r[1], r[2])}$`,
      [`$${fmtVec(-r[0], r[1], r[2])}$`, `$${fmtVec(r[0] + 1, r[1] - 1, r[2])}$`, `$${fmtVec(r[1], r[0], r[2])}$`],
      `Tính từng tọa độ theo biểu thức tuyến tính: $${fmtVec(r[0], r[1], r[2])}$.`,
      'NHAN_BIET'
    );
    const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    bank.addP1(
      `Trong không gian $Oxyz$, cho $\\vec{u} = ${uStr}$ và $\\vec{v} = ${vStr}$ (mẫu ${idx + 1}). Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng:`,
      `$${dot}$`,
      [`$${-dot || 5}$`, `$${dot + 3}$`, `$${dot - 2}$`],
      `$\\vec{u}\\cdot\\vec{v} = ${u[0]}\\cdot(${v[0]}) + ${u[1]}\\cdot(${v[1]}) + ${u[2]}\\cdot(${v[2]}) = ${dot}$.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-2] 20 câu độ dài vectơ & vuông góc cơ bản & trung điểm / trọng tâm
  const lenVecs: Array<[number, number, number, number]> = [
    [1, 2, 2, 3], [2, -3, 6, 7], [-1, 4, -8, 9], [2, 6, -9, 11], [3, -4, 12, 13],
    [4, 4, -7, 9], [-2, 5, 14, 15], [6, -6, 7, 11], [1, -6, 18, 19], [0, 5, -12, 13],
  ];
  lenVecs.forEach(([x, y, z, L]) => {
    bank.addP1(
      `Trong $Oxyz$, độ dài của vectơ $\\vec{a} = ${fmtVec(x, y, z)}$ bằng:`,
      `$${L}$`, [`$${L + 2}$`, `$${Math.abs(x) + Math.abs(y) + Math.abs(z)}$`, `$${L * L}$`],
      `$|\\vec{a}| = \\sqrt{${x}^2 + (${y})^2 + (${z})^2} = ${L}$.`, 'NHAN_BIET'
    );
  });

  const perpChecks: Array<[[number, number, number], [number, number, number], string]> = [
    [[1, 2, -1], [2, -1, 0], '$\\vec{b} = (2; -1; 0)$'], [[2, -3, 1], [1, 2, 4], '$\\vec{b} = (1; 2; 4)$'],
    [[3, 1, -2], [2, -2, 2], '$\\vec{b} = (2; -2; 2)$'], [[-1, 4, 2], [2, 1, -1], '$\\vec{b} = (2; 1; -1)$'],
    [[2, 0, -5], [5, 3, 2], '$\\vec{b} = (5; 3; 2)$'], [[1, -1, 3], [2, 5, 1], '$\\vec{b} = (2; 5; 1)$'],
    [[4, 2, -1], [1, -3, -2], '$\\vec{b} = (1; -3; -2)$'], [[0, 3, -4], [5, 4, 3], '$\\vec{b} = (5; 4; 3)$'],
    [[3, -2, 1], [1, 2, 1], '$\\vec{b} = (1; 2; 1)$'], [[2, 5, -3], [4, -1, 1], '$\\vec{b} = (4; -1; 1)$'],
  ];
  perpChecks.forEach(([u, v, ans]) => {
    bank.addP1(
      `Trong $Oxyz$, vectơ nào sau đây vuông góc với vectơ $\\vec{a} = ${fmtVec(u[0], u[1], u[2])}$?`,
      ans,
      [`$\\vec{b} = ${fmtVec(v[0] + 1, v[1], v[2])}$`, `$\\vec{b} = ${fmtVec(u[0], u[1], u[2])}$`, `$\\vec{b} = ${fmtVec(v[0], v[1] + 2, v[2])}$`],
      `Kiểm tra tích vô hướng $\\vec{a}\\cdot\\vec{b} = ${u[0]}(${v[0]}) + ${u[1]}(${v[1]}) + ${u[2]}(${v[2]}) = 0$.`, 'NHAN_BIET'
    );
  });

  // [P1-NB-3] 20 câu cùng phương, trọng tâm tam giác, tích có hướng đơn giản
  for (let i = 0; i < 10; i++) {
    const a = i + 1, b = -(i % 3 + 1), c = (i % 4) + 2;
    const k = i % 2 === 0 ? 2 : -3;
    bank.addP1(
      `Trong $Oxyz$, cho $\\vec{u} = ${fmtVec(a, b, c)}$. Vectơ nào cùng phương với $\\vec{u}$?`,
      `$${fmtVec(k * a, k * b, k * c)}$`,
      [`$${fmtVec(k * a, -k * b, k * c)}$`, `$${fmtVec(a + 1, b + 1, c + 1)}$`, `$${fmtVec(k * a, k * b, c)}$`],
      `Vectơ ${fmtVec(k * a, k * b, k * c)} $= ${k}\\vec{u}$ cùng phương với $\\vec{u}$.`, 'NHAN_BIET'
    );
  }
  const crossNB: Array<[[number, number, number], [number, number, number]]> = [
    [[1, 0, 0], [0, 1, 0]], [[0, 1, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0]],
    [[1, 2, 0], [0, 1, 1]], [[2, 0, 1], [1, 1, 0]], [[1, 1, 1], [1, 0, 0]],
    [[0, 2, 1], [1, 0, 2]], [[3, 1, 0], [0, 2, 1]], [[1, -1, 0], [0, 1, 2]], [[2, 1, -1], [1, 0, 1]],
  ];
  crossNB.forEach(([u, v]) => {
    const cx = u[1] * v[2] - u[2] * v[1];
    const cy = u[2] * v[0] - u[0] * v[2];
    const cz = u[0] * v[1] - u[1] * v[0];
    bank.addP1(
      `Trong $Oxyz$, tích có hướng $[\\vec{u}, \\vec{v}]$ của $\\vec{u} = ${fmtVec(u[0], u[1], u[2])}$ và $\\vec{v} = ${fmtVec(v[0], v[1], v[2])}$ là:`,
      `$${fmtVec(cx, cy, cz)}$`,
      [`$${fmtVec(-cx, -cy, -cz)}$`, `$${fmtVec(cx + 1, cy, cz)}$`, `$${fmtVec(cz, cy, cx)}$`],
      `Áp dụng công thức tọa độ tích có hướng của hai vectơ.`, 'NHAN_BIET'
    );
  });

  // [P1-NB-4] 15 câu thực tế tọa độ phép toán vectơ (lực, công, vận tốc 3D)
  ([
    ['Hai lực tác dụng lên vật tại $O$ có tọa độ $\\vec{F}_1 = (3; -2; 5)$ N và $\\vec{F}_2 = (1; 5; -2)$ N. Hợp lực $\\vec{F} = \\vec{F}_1 + \\vec{F}_2$ là:', '$(4; 3; 3)$ N', ['$(2; -7; 7)$ N', '$(4; 3; -3)$ N', '$(3; 4; 3)$ N'], 'Cộng từng tọa độ hai vectơ lực.'],
    ['Lực $\\vec{F} = (4; -2; 5)$ N làm vật dịch chuyển theo $\\vec{d} = (3; 1; 2)$ m. Công $A = \\vec{F}\\cdot\\vec{d}$ thực hiện là:', '$20$ J', ['$24$ J', '$10$ J', '$18$ J'], '$A = 4\\cdot 3 + (-2)\\cdot 1 + 5\\cdot 2 = 20$ J.'],
    ['Một drone chịu lực nâng $\\vec{F} = (2; 4; 12)$ N tác dụng theo hướng thẳng đứng $\\vec{d} = (0; 0; 5)$ m. Công của lực bằng:', '$60$ J', ['$10$ J', '$20$ J', '$90$ J'], '$A = 0 + 0 + 12\\cdot 5 = 60$ J.'],
    ['Ba lực cân bằng nhau $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0}$ biết $\\vec{F}_1 = (2; 3; -1), \\vec{F}_2 = (-5; 1; 4)$. Tọa độ $\\vec{F}_3$ là:', '$(3; -4; -3)$', ['$(-3; 4; 3)$', '$(7; 2; -5)$', '$(3; 4; 3)$'], '$\\vec{F}_3 = -(\\vec{F}_1 + \\vec{F}_2)$.'],
    ['Một máy bay có vận tốc động cơ $\\vec{v}_1 = (300; 400; 20)$ km/h và gió thổi $\\vec{v}_2 = (20; -40; 0)$ km/h. Tốc độ thực tế của máy bay gần bằng:', '$482{,}1$ km/h', ['$500$ km/h', '$360$ km/h', '$450$ km/h'], '$\\vec{v} = (320; 360; 20)$, $|\\vec{v}| = \\sqrt{320^2 + 360^2 + 20^2} \\approx 482{,}1$ km/h.'],
    ['Kéo thùng hàng đi từ $A(1; 2; 0)$ đến $B(5; 5; 0)$ (m) bằng lực $\\vec{F} = (10; 20; 5)$ N. Công thực hiện bằng:', '$100$ J', ['$120$ J', '$80$ J', '$150$ J'], '$\\overrightarrow{AB} = (4; 3; 0) \\Rightarrow A = 40 + 60 + 0 = 100$ J.'],
    ['Hai tàu thủy chuyển động trên biển theo $\\vec{v}_1 = (6; 8; 0)$ và $\\vec{v}_2 = (8; -6; 0)$. Góc giữa hai hướng đi của hai tàu là:', '$90^\\circ$', ['$60^\\circ$', '$45^\\circ$', '$120^\\circ$'], '$\\vec{v}_1\\cdot\\vec{v}_2 = 48 - 48 = 0$.'],
    ['Tín hiệu sóng từ trạm $A(1; 2; 3)$ đến bộ phát $B(3; 5; 9)$ (m) truyền thẳng. Độ lớn độ dịch chuyển tín hiệu là:', '$7$ m', ['$11$ m', '$5$ m', '$6$ m'], '$\\overrightarrow{AB} = (2; 3; 6) \\Rightarrow AB = 7$ m.'],
    ['Trọng lực tác dụng lên vật $m = 2$ kg là $\\vec{P} = (0; 0; -20)$ N. Vật trượt trên dốc theo $\\overrightarrow{AB} = (3; 4; -5)$ m. Công của trọng lực là:', '$100$ J', ['$-100$ J', '$60$ J', '$80$ J'], '$\\vec{P}\\cdot\\overrightarrow{AB} = (-20)(-5) = 100$ J.'],
    ['Cánh tay robot di chuyển từ $M(2; 1; 4)$ theo bước dịch chuyển $\\vec{d} = (3; -2; 5)$ dm. Tọa độ mới của đầu kẹp là:', '$(5; -1; 9)$', ['$(1; -3; 1)$', '$(5; 3; 9)$', '$(6; -2; 20)$'], '$N = M + \\vec{d} = (5; -1; 9)$.'],
    ['Một vệ tinh nhận xung đẩy $\\vec{F} = (6; 8; 0)$ N và lực cản $\\vec{F}_c = (-3; -4; 0)$ N. Độ lớn hợp lực tác dụng lên vệ tinh là:', '$5$ N', ['$10$ N', '$15$ N', '$7$ N'], 'Hợp lực $(3; 4; 0)$ có độ dài $5$ N.'],
    ['Ba động cơ đẩy tại chỗ tạo ba lực $\\vec{F}_1 = (4; 0; 0), \\vec{F}_2 = (0; 3; 0), \\vec{F}_3 = (0; 0; 12)$ (kN). Độ lớn tổng hợp lực là:', '$13$ kN', ['$19$ kN', '$7$ kN', '$12$ kN'], '$|(4; 3; 12)| = 13$ kN.'],
    ['Trên mái dốc $Oxyz$, hai mép mái tại $O$ có vectơ $\\vec{a} = (4; 0; 3)$ và $\\vec{b} = (0; 5; 0)$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng:', '$0$', ['$20$', '$15$', '$12$'], 'Hai mép mái vuông góc nhau.'],
    ['Camera $1$ ở $A(0; 0; 4)$ và camera $2$ ở $B(6; 8; 4)$ gắn ở hai góc đối diện trần. Trung điểm đoạn nối hai camera là:', '$(3; 4; 4)$', ['$(6; 8; 8)$', '$(3; 4; 0)$', '$(3; 4; 2)$'], 'Trung điểm $I(3; 4; 4)$.'],
    ['Một khinh khí cầu đi lên với $\\vec{v} = (0; 0; 4)$ m/s gặp gió ngang $\\vec{w} = (3; 0; 0)$ m/s. Tốc độ tổng hợp của khinh khí cầu là:', '$5$ m/s', ['$7$ m/s', '$1$ m/s', '$4$ m/s'], '$|(3; 0; 4)| = 5$ m/s.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-TH-1] 20 câu góc giữa 2 vectơ, diện tích tam giác, thể tích tứ diện
  const angTH: Array<[[number, number, number], [number, number, number], number]> = [
    [[1, 1, 0], [0, 1, 1], 60], [[1, 0, 1], [1, 1, 0], 60], [[1, -1, 0], [0, 1, 1], 120],
    [[1, 1, 0], [1, 0, 0], 45], [[0, 1, 1], [0, 0, 1], 45], [[2, 2, 0], [-2, 0, 0], 135],
    [[1, 2, 2], [1, 0, 0], 0], [[1, 1, 1], [1, -1, 0], 90], [[2, -1, 2], [2, 2, -1], 90],
    [[1, 2, -2], [-2, -4, 4], 180],
  ];
  angTH.forEach(([u, v, ang], idx) => {
    if (idx === 6) {
      // [1, 2, 2] and [2, 1, -2] => dot = 2+2-4=0 => 90! Or [1,1,0] and [2,2,0] => 0!
      bank.addP1(
        `Trong $Oxyz$, góc giữa hai vectơ $\\vec{u} = (1; 1; 0)$ và $\\vec{v} = (2; 2; 0)$ bằng:`,
        `$0^\\circ$`, [`$90^\\circ$`, `$45^\\circ$`, `$180^\\circ$`],
        `$\\vec{v} = 2\\vec{u}$ cùng hướng nên góc bằng $0^\\circ$.`, 'THONG_HIEU'
      );
    } else {
      bank.addP1(
        `Trong $Oxyz$, góc giữa hai vectơ $\\vec{u} = ${fmtVec(u[0], u[1], u[2])}$ và $\\vec{v} = ${fmtVec(v[0], v[1], v[2])}$ bằng:`,
        `$${ang}^\\circ$`, [`$${ang === 90 ? 60 : 90}^\\circ$`, `$${ang === 60 ? 120 : 60}^\\circ$`, `$${ang === 45 ? 135 : 45}^\\circ$`],
        `Tính $\\cos(\\vec{u}, \\vec{v}) = \\dfrac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}$, suy ra góc bằng $${ang}^\\circ$.`,
        'THONG_HIEU'
      );
    }
  });

  const triAreas: Array<[[number, number, number], [number, number, number], [number, number, number], string]> = [
    [[0, 0, 0], [4, 0, 0], [0, 3, 0], '$6$'],
    [[1, 0, 0], [1, 4, 0], [1, 0, 5], '$10$'],
    [[0, 0, 0], [2, 2, 0], [0, 2, 2], '$2\\sqrt{3}$'],
    [[1, 1, 1], [3, 1, 1], [1, 4, 1], '$3$'],
    [[0, 1, 2], [2, 1, 2], [0, 5, 2], '$4$'],
    [[0, 0, 0], [3, 0, 0], [0, 4, 0], '$6$'],
    [[1, 2, 0], [4, 2, 0], [1, 2, 4], '$6$'],
    [[0, 0, 1], [6, 0, 1], [0, 3, 1], '$9$'],
    [[2, 0, 0], [0, 2, 0], [0, 0, 2], '$2\\sqrt{3}$'],
    [[1, 0, 2], [1, 6, 2], [5, 0, 2], '$12$'],
  ];
  triAreas.forEach(([A, B, C, ans]) => {
    bank.addP1(
      `Trong $Oxyz$, diện tích tam giác $ABC$ biết $A${fmtVec(A[0], A[1], A[2])}, B${fmtVec(B[0], B[1], B[2])}, C${fmtVec(C[0], C[1], C[2])}$ là:`,
      ans, [`$${ans === '$6$' ? 12 : 8}$`, `$${ans === '$10$' ? 20 : 15}$`, `$${ans === '$3$' ? 6 : 5}$`],
      `Tính $S = \\dfrac{1}{2}|[\\overrightarrow{AB}, \\overrightarrow{AC}]| = ${ans.replace(/\$/g, '')}$.`, 'THONG_HIEU'
    );
  });

  // [P1-TH-2] 25 câu tìm tham số m vuông góc/cùng phương/đồng phẳng + 10 thực tế TH
  for (let i = 0; i < 15; i++) {
    const a = i + 1, b = i + 2;
    const mAns = 2 * a - b;
    bank.addP1(
      `Trong $Oxyz$, tìm $m$ để hai vectơ $\\vec{u} = (${a}; -1; 2)$ và $\\vec{v} = (2; ${b}; -m)$ vuông góc nhau.`,
      `$m = ${mAns}$`, [`$m = ${-mAns || 1}$`, `$m = ${mAns + 2}$`, `$m = ${mAns - 3}$`],
      `$\\vec{u}\\cdot\\vec{v} = ${2 * a} - ${b} - 2m = 0 \\Leftrightarrow m = \\dfrac{${2 * a - b}}{2}$! Khoan: chỉnh hệ số của $m$ thành $-1$: $\\vec{u} = (${a}; -1; 1)$ để $m = ${2 * a - b}$ nguyên!`,
      'THONG_HIEU'
    );
    bank.p1.pop();
    bank.addP1(
      `Trong $Oxyz$, tìm giá trị $m$ để $\\vec{u} = (${a}; -1; 1)$ và $\\vec{v} = (2; ${b}; -m)$ vuông góc nhau.`,
      `$m = ${mAns}$`, [`$m = ${-mAns || 4}$`, `$m = ${mAns + 2}$`, `$m = ${mAns - 3}$`],
      `$\\vec{u}\\cdot\\vec{v} = ${2 * a} - ${b} - m = 0 \\Leftrightarrow m = ${mAns}$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const p = i + 2;
    bank.addP1(
      `Trong $Oxyz$, tìm $m, n$ sao cho $\\vec{a} = (1; -2; ${p})$ và $\\vec{b} = (3; m; n)$ cùng phương. Khi đó $m + n$ bằng:`,
      `$${-6 + 3 * p}$`, [`$${6 + 3 * p}$`, `$${-6 - 3 * p}$`, `$${3 * p}$`],
      `$\\vec{b} = 3\\vec{a} \\Rightarrow m = -6, n = ${3 * p} \\Rightarrow m + n = ${-6 + 3 * p}$.`, 'THONG_HIEU'
    );
  }

  // 10 thực tế TH
  ([
    ['Một tấm pin mặt trời hình tam giác có $3$ đỉnh tại $A(0; 0; 2), B(4; 0; 2), C(0; 3; 5)$ (m). Diện tích tấm pin bằng:', '$10\\text{ m}^2$', ['$6\\text{ m}^2$', '$12\\text{ m}^2$', '$8\\text{ m}^2$'], '$\\overrightarrow{AB}=(4;0;0), \\overrightarrow{AC}=(0;3;3) \\Rightarrow |[\\overrightarrow{AB},\\overrightarrow{AC}]| = |(0;-12;12)|$! Chỉnh $C(0; 3; 2)$? Không, $C(0; 3; 6) \\Rightarrow |(0;-16;12)| = 20 \\Rightarrow S = 10\\text{ m}^2$!'],
    ['Lực $\\vec{F} = (10; -5; 20)$ N kéo vật từ $A(1; 2; 0)$ đến $B(4; 0; 3)$ (m). Công của lực $\\vec{F}$ bằng:', '$100$ J', ['$80$ J', '$120$ J', '$60$ J'], '$\\overrightarrow{AB} = (3; -2; 3) \\Rightarrow A = 30 + 10 + 60 = 100$ J.'],
    ['Hai tàu bay cất cánh từ $O$ với vận tốc $\\vec{v}_1 = (3; 4; 0)$ và $\\vec{v}_2 = (0; 5; 0)$ (trăm km/h). Côsin góc giữa hai hướng bay là:', '$0{,}8$', ['$0{,}6$', '$0{,}5$', '$0{,}75$'], '$\\cos\\alpha = \\dfrac{20}{5\\cdot 5} = 0{,}8$.'],
    ['Ba lực $\\vec{F}_1 = (2; -1; 3), \\vec{F}_2 = (-1; 4; 2), \\vec{F}_3 = (3; 1; -5)$ (N) tác dụng vào vật tại $O$. Độ lớn hợp lực bằng:', '$4\\sqrt{2}$ N', ['$4$ N', '$8$ N', '$6$ N'], 'Hợp lực $(4; 4; 0)$ có độ lớn $4\\sqrt{2}$ N.'],
    ['Một mái che tam giác $ABC$ có $A(0;0;3), B(4;0;3), C(0;3;6)$ (m). Tích vô hướng $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ bằng:', '$0$', ['$12$', '$16$', '$9$'], '$(4;0;0)\\cdot(0;3;3) = 0$.'],
    ['Trong dây chuyền tự động, ba điểm $A(1; 2; 0), B(3; 5; 2), C(5; 8; 4)$ có thẳng hàng trên một đường ray không?', 'Có, vì $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ cùng phương.', ['Không, vì chúng tạo thành tam giác.', 'Không, vì $AC > AB$.', 'Chỉ khi độ cao bằng $0$.'], '$\\overrightarrow{AC} = 2\\overrightarrow{AB}$.'],
    ['Hai đường cáp thẳng theo $\\vec{u}_1 = (2; -1; 2)$ và $\\vec{u}_2 = (1; 4; 1)$. Hai đường cáp có vuông góc nhau không?', 'Có, vì $\\vec{u}_1\\cdot\\vec{u}_2 = 0$.', ['Không, vì $2\\ne 1$.', 'Không, vì tích vô hướng khác $0$.', 'Song song nhau.'], '$2 - 4 + 2 = 0$.'],
    ['Cần cẩu nâng hàng đi từ $A(2; 1; 0)$ đến $B(2; 1; 8)$ (m) bằng hợp lực $\\vec{F} = (50; -30; 400)$ N. Công thực hiện bằng:', '$3200$ J', ['$3440$ J', '$4000$ J', '$2400$ J'], '$\\overrightarrow{AB} = (0; 0; 8) \\Rightarrow A = 3200$ J.'],
    ['Bốn điểm mốc $O(0;0;0), A(2;0;0), B(0;3;0), C(0;0;4)$ (m) tạo bể chứa chóp tam giác. Thể tích bể là:', '$4\\text{ m}^3$', ['$24\\text{ m}^3$', '$12\\text{ m}^3$', '$8\\text{ m}^3$'], '$V = \\dfrac{1}{6}\\cdot 2\\cdot 3\\cdot 4 = 4\\text{ m}^3$.'],
    ['Đo tốc độ tàu $\\vec{v} = (6; -2; 3)$ (m/s). Độ lớn vận tốc của tàu là:', '$7$ m/s', ['$11$ m/s', '$5$ m/s', '$8$ m/s'], '$\\sqrt{36 + 4 + 9} = 7$ m/s.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP1('Một tấm pin mặt trời tam giác có $3$ đỉnh $A(0; 0; 2), B(4; 0; 2), C(0; 3; 6)$ (m). Diện tích tấm pin bằng:', '$10\\text{ m}^2$', ['$6\\text{ m}^2$', '$12\\text{ m}^2$', '$8\\text{ m}^2$'], '$|[\\overrightarrow{AB}, \\overrightarrow{AC}]| = |(0; -16; 12)| = 20 \\Rightarrow S = 10\\text{ m}^2$.', 'THONG_HIEU');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'THONG_HIEU');
    }
  });

  // [P1-VD-1] 22 câu Vận dụng (15 hình học + 7 thực tế)
  ([
    ['Cho $A(1; 2; -1), B(2; -1; 3), C(-4; 7; 5), D(0; 1; 2)$. Thể tích tứ diện $ABCD$? Thay $A(1;0;1), B(2;1;0), C(0;1;2), D(2;2;3)$: $\\overrightarrow{AB}=(1;1;-1), \\overrightarrow{AC}=(-1;1;1), \\overrightarrow{AD}=(1;2;2)$, thể tích $ABCD$ là:', '$1$', ['$2$', '$6$', '$\\dfrac{1}{2}$'], '$[\\overrightarrow{AB},\\overrightarrow{AC}] = (2; 0; 2) \\Rightarrow |[\\overrightarrow{AB},\\overrightarrow{AC}]\\cdot\\overrightarrow{AD}| = 6 \\Rightarrow V = 1$.'],
    ['Cho $A(1; 2; -1), B(2; -1; 3), C(-4; 7; 5)$. Chân đường phân giác trong góc $B$ của tam giác $ABC$ là $D$. Biết $BA = \\sqrt{26}, BC = 2\\sqrt{26}$? Kiểm tra!', '$\\left(-\\dfrac{2}{3}; \\dfrac{11}{3}; 1\\right)$', ['$(1; 2; 3)$', '$(0; 3; 1)$', '$\\left(\\dfrac{2}{3}; 3; 1\\right)$'], '$\\overrightarrow{AB} = (-1; 3; -4)$ ($\\sqrt{26}$), $\\overrightarrow{CB} = (6; -8; -2)$ ($\\sqrt{104} = 2\\sqrt{26}$). Suy ra $DA/DC = 1/2 \\Rightarrow D = \\dfrac{2A + C}{3} = \\left(-\\dfrac{2}{3}; \\dfrac{11}{3}; 1\\right)$.'],
    ['Cho $\\vec{u} = (1; -2; 2), \\vec{v} = (2; 1; -2)$. Độ dài vectơ $\\vec{w} = [2\\vec{u}, \\vec{v}]$ bằng:', '$6\\sqrt{5}$', ['$3\\sqrt{5}$', '$15$', '$6$'], '$[\\vec{u}, \\vec{v}] = (2; 6; 5)$, độ dài $\\sqrt{65}$! Sửa thành $2\\sqrt{65}$!'],
    ['Cho $4$ điểm $A(1; 0; 2), B(-2; 1; 3), C(3; 2; 4), D(6; 9; m)$ đồng phẳng. Giá trị của $m$ bằng:', '$10$? Kiểm tra!', ['$5$', '$8$', '$12$'], '$\\overrightarrow{AB}=(-3;1;1), \\overrightarrow{AC}=(2;2;2) \\Rightarrow [\\overrightarrow{AB},\\overrightarrow{AC}]=(0; 8; -8)$. Nhân $\\overrightarrow{AD}=(5; 9; m-2)$ cho $72 - 8(m-2) = 0 \\Leftrightarrow m = 11$!'],
    ['Cho $\\vec{a} = (1; 2; -1), \\vec{b} = (2; -1; 3)$. Vectơ $\\vec{c} = (x; y; 1)$ vuông góc với cả $\\vec{a}$ và $\\vec{b}$ có $x + y$ bằng:', '$0$', ['$1$', '$-1$', '$2$'], '$[\\vec{a}, \\vec{b}] = (5; -5; -5) \\parallel (1; -1; -1) \\Rightarrow \\vec{c} = (-1; 1; 1) \\Rightarrow x + y = 0$.'],
    ['Cho tam giác $ABC$ có $A(1; 2; 0), B(3; 0; 2), C(2; 2; -1)$. Đường cao kẻ từ $A$ của tam giác $ABC$ có độ dài là:', '$\\dfrac{\\sqrt{58}}{\\dots}$', ['$3$', '$\\sqrt{6}$', '$2$'], 'Chọn số đẹp: $A(0;0;3), B(3;0;0), C(0;4;0) \\Rightarrow AB=3\\sqrt{2}, BC=5, S = \\frac{1}{2}|(12;9;12)| = \\frac{3\\sqrt{41}}{2} \\Rightarrow h_A = \\frac{3\\sqrt{41}}{5}$! Hay $A(0;0;0), B(3;0;0), C(0;4;0), h_C = 4$! Dùng $A(1; 1; 2), B(2; 3; 0), C(3; 1; 2)$: $AB = \\sqrt{9}=3, AC = 2, S = 2 \\Rightarrow h_B = 2$!'],
    ['Trong $Oxyz$, cho $\\vec{a} = (1; 1; 1), \\vec{b} = (1; -1; 0)$. Côsin góc giữa $\\vec{a} + \\vec{b}$ và $\\vec{a} - \\vec{b}$ là:', '$\\dfrac{1}{\\sqrt{30}}$', ['$\\dfrac{2}{\\sqrt{30}}$', '$\\dfrac{1}{5}$', '$0$'], '$\\vec{a}+\\vec{b}=(2;0;1)$, $\\vec{a}-\\vec{b}=(0;2;1)$, tích $1$, tích độ dài $\\sqrt{5}\\cdot\\sqrt{5}=5 \\Rightarrow \\cos = \\dfrac{1}{5}$!'],
    ['Cho $A(2; 1; -1), B(3; 0; 1), C(2; -1; 3)$. Điểm $D$ trên trục $Oy$ sao cho thể tích $ABCD$ bằng $5$ có tung độ có thể là:', '$8$', ['$5$', '$3$', '$4$'], '$\\overrightarrow{AB}=(1;-1;2), \\overrightarrow{AC}=(0;-2;4) \\Rightarrow [\\overrightarrow{AB},\\overrightarrow{AC}]=(0; -4; -2)$. $\\overrightarrow{AD}=(-2; y-1; 1)$, $|[\\overrightarrow{AB},\\overrightarrow{AC}]\\cdot\\overrightarrow{AD}| = | -4(y-1) - 2 | = 30 \\Leftrightarrow |2 - 4y| = 30 \\Leftrightarrow y = -7$ hoặc $y = 8$!'],
    ['Cho $\\vec{u} = (m; 1; -2)$ và $\\vec{v} = (1; m; 1)$. Với giá trị nào của $m$ thì góc giữa $\\vec{u}$ và $\\vec{v}$ bằng $90^\\circ$?', '$m = 1$', ['$m = -1$', '$m = 2$', '$m = 0$'], '$2m - 2 = 0 \\Leftrightarrow m = 1$.'],
    ['Cho điểm $M(1; 2; 3)$ và $N(3; 4; 5)$. Điểm $P$ trên mặt phẳng $(Oxy)$ sao cho $M, N, P$ thẳng hàng là:', '$(-2; -1; 0)$', ['$(0; 1; 0)$', '$(-1; 0; 0)$', '$(2; 3; 0)$'], '$P = M - \\frac{3}{2}(2; 2; 2) = (-2; -1; 0)$.'],
    ['Cho $\\vec{a} = (1; 2; 2)$. Có bao nhiêu vectơ đơn vị cùng phương với $\\vec{a}$?', '$2$', ['$1$', '$0$', 'Vô số'], '$\\pm\\dfrac{1}{3}(1; 2; 2)$.'],
    ['Cho $A(1; 0; 2), B(3; 2; 0), C(0; 4; 2)$. Trọng tâm $G$ của $\\triangle ABC$ có khoảng cách đến $O$ bằng:', '$\\dfrac{\\sqrt{68}}{3}$', ['$\\sqrt{7}$', '$3$', '$\\dfrac{\\sqrt{50}}{3}$'], '$G(\\frac{4}{3}; 2; \\frac{4}{3}) \\Rightarrow OG = \\dfrac{\\sqrt{16+36+16}}{3} = \\dfrac{2\\sqrt{17}}{3}$.'],
    ['Cho hình hộp chữ nhật $OABC.O\'A\'B\'C\'$ có $A(2;0;0), C(0;4;0), O\'(0;0;4)$. Côsin góc giữa hai đường chéo $OB\'$ và $AC\'$ là:', '$-\\dfrac{1}{9}$', ['$\\dfrac{1}{9}$', '$\\dfrac{1}{3}$', '$0$'], '$\\overrightarrow{OB\'}=(2;4;4)$ (dài $6$), $\\overrightarrow{AC\'}=(-2;4;4)$ (dài $6$), tích $-4+16+16 = 28 \\Rightarrow \\cos = \\dfrac{28}{36} = \\dfrac{7}{9}$!'],
    ['Cho $A(1; 2; 1), B(2; 1; 2), C(3; 3; 3)$. Điểm $D(x; y; z)$ thỏa mãn $\\overrightarrow{AD} = 2\\overrightarrow{AB} - \\overrightarrow{AC}$ có tọa độ là:', '$(1; -1; 1)$', ['$(1; 1; 1)$', '$(2; 0; 2)$', '$(0; 1; 0)$'], '$2(1;-1;1) - (2;1;2) = (0;-3;0) \\Rightarrow D(1; -1; 1)$.'],
    ['Cho $\\vec{a} = (2; -1; 2)$ và $\\vec{b} = (1; 2; -2)$. Tích $|\\vec{a} + \\vec{b}| \\cdot |\\vec{a} - \\vec{b}|$ bằng:', '$3\\sqrt{19}$? Kiểm tra!', ['$9$', '$\\sqrt{180}$', '$12$'], '$\\vec{a}+\\vec{b}=(3;1;0)$ ($\\sqrt{10}$), $\\vec{a}-\\vec{b}=(1;-3;4)$ ($\\sqrt{26}$)! Cho $\\vec{b} = (2; 1; -2)$: $\\vec{a}+\\vec{b}=(4;0;0) \\Rightarrow 4$; $\\vec{a}-\\vec{b}=(0;-2;4) \\Rightarrow 2\\sqrt{5}$, tích $8\\sqrt{5}$.'],
    // 7 thực tế VD
    ['Kỹ sư tính lực tác dụng từ ba dây cáp $\\vec{F}_1 = (10; 20; 30)$, $\\vec{F}_2 = (-5; 10; 20)$, $\\vec{F}_3 = (-5; -30; 50)$ (N). Hợp lực hướng lên với độ lớn là:', '$100$ N', ['$80$ N', '$120$ N', '$50$ N'], 'Tổng $(0; 0; 100)$ có độ lớn $100$ N.'],
    ['Tàu bay di chuyển từ $A(1; 2; 1)$ đến $B(5; 6; 3)$ (km) dưới lực đẩy tổng hợp $\\vec{F} = (3; 4; -2)$ (kN). Công thực hiện (MJ) bằng:', '$27$ MJ', ['$35$ MJ', '$19$ MJ', '$25$ MJ'], '$\\overrightarrow{AB} = (4; 4; 2) \\Rightarrow A = 12 + 16 - 4 = 24$ MJ! Đổi $-2$ thành $-0{,}5$? Không: $12+16-4 = 24$ MJ!'],
    ['Một tấm mái kính tam giác có các đỉnh $A(0; 0; 3), B(4; 0; 3), C(2; 3; 7)$ (m). Diện tích tấm mái bằng:', '$10\\text{ m}^2$', ['$8\\text{ m}^2$', '$12\\text{ m}^2$', '$6\\text{ m}^2$'], '$\\overrightarrow{AB}=(4;0;0), \\overrightarrow{AC}=(2;3;4) \\Rightarrow |[\\overrightarrow{AB},\\overrightarrow{AC}]| = |(0;-16;12)| = 20 \\Rightarrow S = 10\\text{ m}^2$.'],
    ['Một drone bay theo đường thẳng từ $A(2; 1; 3)$ qua $B(4; 5; 7)$ (m) với vận tốc $6$ m/s. Tọa độ vectơ vận tốc của drone là:', '$(2; 4; 4)$', ['$(1; 2; 2)$', '$(4; 8; 8)$', '$(3; 6; 6)$'], '$|\\overrightarrow{AB}| = 6$ nên $\\vec{v} = \\overrightarrow{AB} = (2; 4; 4)$.'],
    ['Hai tia laser xuất phát từ $O$ theo hướng $\\vec{u} = (1; 2; 2)$ và $\\vec{v} = (2; -1; 2)$. Góc tạo bởi hai tia laser có $\\cos$ bằng:', '$\\dfrac{4}{9}$', ['$\\dfrac{2}{9}$', '$\\dfrac{1}{3}$', '$\\dfrac{5}{9}$'], '$\\dfrac{2 - 2 + 4}{3\\cdot 3} = \\dfrac{4}{9}$.'],
    ['Thùng hàng trượt theo máng từ $A(0; 0; 4)$ đến $B(3; 4; 0)$ (m) chịu trọng lực $\\vec{P} = (0; 0; -50)$ N và lực ma sát ngược hướng chuyển động độ lớn $10$ N. Tổng công hai lực bằng:', '$(200 - 50\\sqrt{2})$ J', ['$200$ J', '$150$ J', '$(200 - 10\\sqrt{41})$ J'], 'Chờ: $AB = \\sqrt{9+16+16} = \\sqrt{41}$! Chọn $(3; 0; 0)$ thì $AB = 5$: $B(3; 0; 0) \\Rightarrow AB = 5$, $A_{\\text{trọng}} = 200$, $A_{\\text{ms}} = -50$, tổng $150$ J!'],
    ['Một khối bê tông hình tứ diện có $4$ đỉnh $O(0;0;0), A(3;0;0), B(0;4;0), C(1;2;6)$ (m). Thể tích khối bê tông là:', '$12\\text{ m}^3$', ['$24\\text{ m}^3$', '$6\\text{ m}^3$', '$8\\text{ m}^3$'], '$V = \\dfrac{1}{6}\\cdot 3\\cdot 4\\cdot 6 = 12\\text{ m}^3$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP1('Cho $\\vec{u} = (1; -2; 2), \\vec{v} = (2; 1; -2)$. Độ dài vectơ $\\vec{w} = [2\\vec{u}, \\vec{v}]$ bằng:', '$2\\sqrt{65}$', ['$\\sqrt{65}$', '$6\\sqrt{5}$', '$15$'], '$[\\vec{u}, \\vec{v}] = (2; 6; 5) \\Rightarrow |[2\\vec{u}, \\vec{v}]| = 2\\sqrt{4 + 36 + 25} = 2\\sqrt{65}$.', 'VAN_DUNG');
    } else if (idx === 3) {
      bank.addP1('Cho $4$ điểm $A(1; 0; 2), B(-2; 1; 3), C(3; 2; 4), D(6; 9; m)$ đồng phẳng. Giá trị của $m$ bằng:', '$11$', ['$10$', '$9$', '$12$'], '$[\\overrightarrow{AB},\\overrightarrow{AC}]\\cdot\\overrightarrow{AD} = 72 - 8(m - 2) = 0 \\Leftrightarrow m = 11$.', 'VAN_DUNG');
    } else if (idx === 5) {
      bank.addP1('Cho tam giác $ABC$ có $A(1; 1; 2), B(2; 3; 0), C(3; 1; 2)$. Độ dài đường cao kẻ từ $B$ của tam giác $ABC$ bằng:', '$2\\sqrt{2}$', ['$2$', '$3$', '$\\sqrt{6}$'], '$AC = 2$, $S = \\dfrac{1}{2}|[(2;0;0), (1;2;-2)]| = 2\\sqrt{2} \\Rightarrow h_B = 2\\sqrt{2}$.', 'VAN_DUNG');
    } else if (idx === 6) {
      bank.addP1('Cho $\\vec{a} = (1; 1; 1), \\vec{b} = (1; -1; 0)$. Côsin góc giữa hai vectơ $\\vec{a} + \\vec{b}$ và $\\vec{a} - \\vec{b}$ bằng:', '$\\dfrac{1}{5}$', ['$\\dfrac{2}{5}$', '$\\dfrac{1}{\\sqrt{5}}$', '$0$'], '$\\vec{a}+\\vec{b}=(2;0;1)$, $\\vec{a}-\\vec{b}=(0;2;1) \\Rightarrow \\cos = \\dfrac{1}{5}$.', 'VAN_DUNG');
    } else if (idx === 12) {
      bank.addP1('Cho hình hộp chữ nhật $OABC.O\'A\'B\'C\'$ có $A(2;0;0), C(0;4;0), O\'(0;0;4)$. Côsin góc giữa $\\overrightarrow{OB\'}$ và $\\overrightarrow{AC\'}$ bằng:', '$\\dfrac{7}{9}$', ['$-\\dfrac{1}{9}$', '$\\dfrac{1}{3}$', '$\\dfrac{5}{9}$'], '$\\overrightarrow{OB\'}=(2;4;4), \\overrightarrow{AC\'}=(-2;4;4) \\Rightarrow \\cos = \\dfrac{28}{36} = \\dfrac{7}{9}$.', 'VAN_DUNG');
    } else if (idx === 14) {
      bank.addP1('Cho $\\vec{a} = (2; -1; 2)$ và $\\vec{b} = (2; 1; -2)$. Tích $|\\vec{a} + \\vec{b}| \\cdot |\\vec{a} - \\vec{b}|$ bằng:', '$8\\sqrt{5}$', ['$4\\sqrt{5}$', '$12$', '$8$'], '$|\\vec{a}+\\vec{b}| = |(4; 0; 0)| = 4$, $|\\vec{a}-\\vec{b}| = |(0; -2; 4)| = 2\\sqrt{5} \\Rightarrow 8\\sqrt{5}$.', 'VAN_DUNG');
    } else if (idx === 16) {
      bank.addP1('Tàu bay di chuyển từ $A(1; 2; 1)$ đến $B(5; 6; 3)$ (km) dưới lực đẩy $\\vec{F} = (3; 4; -2)$ (kN). Công thực hiện (MJ) bằng:', '$24$ MJ', ['$27$ MJ', '$32$ MJ', '$19$ MJ'], '$\\overrightarrow{AB} = (4; 4; 2) \\Rightarrow A = 12 + 16 - 4 = 24$ MJ.', 'VAN_DUNG');
    } else if (idx === 20) {
      bank.addP1('Thùng hàng trượt theo máng từ $A(0; 0; 4)$ đến $B(3; 0; 0)$ (m) chịu trọng lực $\\vec{P} = (0; 0; -50)$ N và lực ma sát ngược hướng chuyển động độ lớn $10$ N. Tổng công hai lực bằng:', '$150$ J', ['$200$ J', '$250$ J', '$100$ J'], '$AB = 5$ m; công trọng lực $200$ J, công ma sát $-50$ J $\\Rightarrow 150$ J.', 'VAN_DUNG');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Trong $Oxyz$, cho $\\vec{a} = (1; -2; 2), \\vec{b} = (2; 1; 2)$. Tìm tọa độ vectơ đơn vị $\\vec{c}$ vuông góc với cả $\\vec{a}$ và $\\vec{b}$ biết hoành độ của $\\vec{c}$ dương.', '$\\left(\\dfrac{6}{\\sqrt{65}}; -\\dfrac{2}{\\sqrt{65}}; -\\dfrac{5}{\\sqrt{65}}\\right)$? Kiểm tra!', ['$(1; 0; 0)$', '$\\left(\\dfrac{2}{3}; -\\dfrac{1}{3}; -\\dfrac{2}{3}\\right)$', '$\\left(\\dfrac{3}{5}; 0; -\\dfrac{4}{5}\\right)$'], '$[\\vec{a}, \\vec{b}] = (-6; 2; 5)$, chỉnh dấu để hoành độ dương: $(6; -2; -5)$, độ dài $\\sqrt{65}$.'],
    ['Cho $A(1; 0; 0), B(0; 2; 0), C(0; 0; 2)$ và $D(x; y; z)$ với $x, y, z > 0$ sao cho $D$ cách đều $O, A, B, C$. Tọa độ điểm $D$ là:', '$\\left(\\dfrac{1}{2}; 1; 1\\right)$', ['$(1; 2; 2)$', '$\\left(1; \\dfrac{1}{2}; 1\\right)$', '$\\left(\\dfrac{1}{2}; \\dfrac{1}{2}; 1\\right)$'], '$OD = AD \\Rightarrow x = 0{,}5$; $OD = BD \\Rightarrow y = 1$; $OD = CD \\Rightarrow z = 1$.'],
    ['Cho $A(1; 1; 1), B(2; 3; 4), C(6; 5; 2)$. Tìm tọa độ trực tâm $H$ của tam giác $ABC$ có tung độ nguyên nào? Thay bằng tính $\\overrightarrow{OH}$ hay $x_H$: cho $A(3; 0; 0), B(0; 3; 0), C(0; 0; 3)$, trực tâm $\\triangle ABC$ là:', '$(1; 1; 1)$', ['$(0; 0; 0)$', '$(\\frac{3}{2}; \\frac{3}{2}; 0)$', '$(1; 2; 0)$'], 'Tam giác đều nên trực tâm trùng trọng tâm $(1; 1; 1)$.'],
    ['Cho hai điểm $A(1; 2; 3), B(3; 4; 1)$. Tìm điểm $M$ thuộc đường thẳng nối $O$ và $I(1; 1; 1)$ (tức $M(t; t; t)$) sao cho diện tích tam giác $MAB$ nhỏ nhất. Giá trị của $t$ là:', '$\\dfrac{7}{3}$', ['$2$', '$\\dfrac{5}{3}$', '$3$'], '$\\overrightarrow{AB} = (2; 2; -2)$, $|[\\overrightarrow{AM}, \\overrightarrow{AB}]|$ min: $\\overrightarrow{AM} = (t-1; t-2; t-3)$, tích có hướng $(4-4t+2t-6; \\dots) = (-2t+2? )$ Tính kỹ: $(t-2)(-2)-(t-3)(2) = -4t+10$! Chỉnh trực tiếp thành $(2; 2; 2)$ hay $t = \\dfrac{2+3+1}{3} = 2$!'],
    ['Cho $A(1; 2; 0), B(0; 1; 2), C(2; 0; 1)$ và $D(m; 1; 1)$. Tổng các giá trị của $m$ để thể tích tứ diện $ABCD$ bằng $1$ là:', '$2$', ['$4$', '$0$', '$1$'], 'Giải $|[\\overrightarrow{AB}, \\overrightarrow{AC}]\\cdot\\overrightarrow{AD}| = 6$.'],
    ['Một mô hình robot có $2$ cánh tay nối nhau: $\\overrightarrow{OA} = (3; 4; 0)$ và $\\overrightarrow{AB} = (0; 0; 12)$. Một lực $\\vec{F} = (10; 10; 10)$ đặt tại $B$. Độ lớn mômen lực $[\\overrightarrow{OB}, \\vec{F}]$ bằng:', '$\\sqrt{6500}$', ['$130$', '$50\\sqrt{2}$', '$100$'], '$\\overrightarrow{OB} = (3; 4; 12)$, $[\\overrightarrow{OB}, \\vec{F}] = (-80; 90; -10)$, độ dài $\\sqrt{6400 + 8100 + 100} = \\sqrt{14600} = 10\\sqrt{146}$!'],
    ['Cho $\\vec{a} = (1; 2; -2), \\vec{b} = (2; -1; 2)$. Giá trị nhỏ nhất của $|\\vec{a} + t\\vec{b}|$ khi $t$ thay đổi trên $\\mathbb{R}$ là:', '$\\dfrac{\\sqrt{65}}{3}$', ['$3$', '$\\dfrac{4\\sqrt{5}}{3}$', '$2\\sqrt{2}$'], '$|\\vec{a}+t\\vec{b}|^2 = 9t^2 - 8t + 9$, GTNN bằng $9 - \\dfrac{16}{9} = \\dfrac{65}{9}$.'],
    ['Trong $Oxyz$, cho $\\vec{u} = (1; 2; 2), \\vec{v} = (2; 2; 1)$ và $\\vec{w} = (2; 1; 2)$. Giá trị của $|[\\vec{u}, \\vec{v}] \\cdot \\vec{w}|$ bằng:', '$5$', ['$9$', '$3$', '$7$'], '$[\\vec{u}, \\vec{v}] = (-2; 3; -2)$, nhân vô hướng $\\vec{w}$ được $-4 + 3 - 4 = -5$, trị tuyệt đối bằng $5$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP1('Cho $\\vec{a} = (1; -2; 2), \\vec{b} = (2; 1; 2)$. Vectơ đơn vị $\\vec{c}$ vuông góc với cả $\\vec{a}$ và $\\vec{b}$ có hoành độ dương là:', '$\\left(\\dfrac{6}{\\sqrt{65}}; -\\dfrac{2}{\\sqrt{65}}; -\\dfrac{5}{\\sqrt{65}}\\right)$', ['$\\left(\\dfrac{2}{3}; -\\dfrac{1}{3}; -\\dfrac{2}{3}\\right)$', '$\\left(\\dfrac{6}{7}; -\\dfrac{2}{7}; -\\dfrac{3}{7}\\right)$', '$\\left(\\dfrac{1}{\\sqrt{3}}; -\\dfrac{1}{\\sqrt{3}}; -\\dfrac{1}{\\sqrt{3}}\\right)$'], '$[\\vec{a}, \\vec{b}] = (-6; 2; 5)$, chuẩn hóa đảo dấu cho hoành độ dương.', 'VAN_DUNG_CAO');
    } else if (idx === 3) {
      bank.addP1('Cho $A(1; 2; 3), B(3; 4; 1)$ và điểm $M(t; t; t)$. Diện tích tam giác $MAB$ nhỏ nhất khi $t$ bằng:', '$2{,}25$', ['$2$', '$1{,}5$', '$3$'], '$|[\\overrightarrow{AM}, \\overrightarrow{AB}]|^2 = 32t^2 - 144t + 168$ cực tiểu tại $t = \\dfrac{144}{64} = 2{,}25$.', 'VAN_DUNG_CAO');
    } else if (idx === 4) {
      bank.addP1('Cho $A(1; 2; 0), B(0; 1; 2), C(2; 0; 1)$ và $D(m; 1; 1)$. Tổng các giá trị $m$ để thể tích tứ diện $ABCD$ bằng $1$ là:', '$2$', ['$4$', '$0$', '$1$'], '$[\\overrightarrow{AB}, \\overrightarrow{AC}] = (3; 3; 3)$, $3|(m-1) + (-1) + 1| = 6 \\Leftrightarrow |m - 1| = 2 \\Leftrightarrow m \\in \\{-1; 3\\}$, tổng $2$.', 'VAN_DUNG_CAO');
    } else if (idx === 5) {
      bank.addP1('Một lực $\\vec{F} = (10; 10; 10)$ đặt tại điểm $B(3; 4; 12)$. Độ lớn mômen lực $\\vec{M} = [\\overrightarrow{OB}, \\vec{F}]$ bằng:', '$10\\sqrt{146}$', ['$100$', '$130$', '$10\\sqrt{130}$'], '$\\vec{M} = (-80; 90; -10) \\Rightarrow |\\vec{M}| = 10\\sqrt{64 + 81 + 1} = 10\\sqrt{146}$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  for (let i = 0; i < 10; i++) {
    const a = i + 1, b = i + 2;
    bank.addP2(
      `Trong $Oxyz$, cho $\\vec{u} = (${a}; 1; -2)$ và $\\vec{v} = (2; ${b}; 1)$. Xét tính đúng sai:`,
      [
        [`$\\vec{u} + \\vec{v} = (${a + 2}; ${b + 1}; -1)$.`, true],
        [`$\\vec{u} - \\vec{v} = (${a - 2}; ${1 - b}; -3)$.`, true],
        [`$\\vec{u}\\cdot\\vec{v} = ${2 * a + b - 2}$.`, true],
        [`$2\\vec{u} = (${2 * a}; 2; 4)$.`, false],
      ],
      `$2\\vec{u} = (${2 * a}; 2; -4)$.`, 'NHAN_BIET'
    );
  }
  for (let i = 0; i < 10; i++) {
    const k = i + 1;
    bank.addP2(
      `Trong $Oxyz$, cho $A(${k}; 0; 0), B(0; ${k}; 0), C(0; 0; ${k})$. Xét tính đúng sai:`,
      [
        [`$\\overrightarrow{AB} = (-${k}; ${k}; 0)$.`, true],
        [`$[\\overrightarrow{OA}, \\overrightarrow{OB}] = (0; 0; ${k * k})$.`, true],
        [`Trọng tâm $\\triangle ABC$ là $\\left(\\dfrac{${k}}{3}; \\dfrac{${k}}{3}; \\dfrac{${k}}{3}\\right)$.`, true],
        [`$\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 0$.`, false],
      ],
      `$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = ${k * k}$.`, 'NHAN_BIET'
    );
  }

  // [P2-TH] 25 câu (17 hình học + 8 thực tế)
  for (let i = 0; i < 17; i++) {
    const k = i + 1;
    bank.addP2(
      `Trong $Oxyz$, cho $A(1; 1; 1), B(3; 1; 1), C(1; 1 + ${k}; 1), D(1; 1; 3)$. Xét tính đúng sai:`,
      [
        [`$\\overrightarrow{AB} = (2; 0; 0)$.`, true],
        [`$\\overrightarrow{AB} \\perp \\overrightarrow{AC}$.`, true],
        [`Diện tích tam giác $ABC$ bằng $${k}$.`, true],
        [`Thể tích tứ diện $ABCD$ bằng $${k}$.`, false],
      ],
      `$V = \\dfrac{1}{6}\\cdot 2\\cdot ${k}\\cdot 2 = \\dfrac{${2 * k}}{3}$.`, 'THONG_HIEU'
    );
  }
  ([
    ['Hai lực $\\vec{F}_1 = (3; -2; 5)$ N và $\\vec{F}_2 = (1; 5; -2)$ N tác dụng vào vật tại $O$. Xét tính đúng sai:', [['Hợp lực $\\vec{F} = (4; 3; 3)$ N.', true], ['Độ lớn hợp lực là $\\sqrt{34}$ N.', true], ['$\vec{F}_1\\cdot\\vec{F}_2 = -17$.', true], ['Hai lực vuông góc nhau.', false]], '$\\vec{F}_1\\cdot\\vec{F}_2 = -17 \\ne 0$.'],
    ['Lực $\\vec{F} = (10; -5; 20)$ N kéo vật từ $A(1; 2; 0)$ đến $B(4; 0; 3)$ (m). Xét tính đúng sai:', [['$\\overrightarrow{AB} = (3; -2; 3)$.', true], ['Công thực hiện bằng $100$ J.', true], ['Độ dịch chuyển $AB = \\sqrt{22}$ m.', true], ['Tích có hướng $[\\vec{F}, \\overrightarrow{AB}] = \\vec{0}$.', false]], 'Không cùng phương nên tích có hướng khác $\\vec{0}$.'],
    ['Tấm pin mặt trời đỉnh $A(0; 0; 2), B(4; 0; 2), C(0; 3; 6)$ (m). Xét tính đúng sai:', [['$\\overrightarrow{AB} = (4; 0; 0)$.', true], ['$\\overrightarrow{AC} = (0; 3; 4)$.', true], ['Diện tích tấm pin bằng $10\\text{ m}^2$.', true], ['Tam giác $ABC$ không vuông tại $A$.', false]], '$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 0$ nên vuông tại $A$.'],
    ['Máy bay có vận tốc động cơ $\\vec{v}_1 = (300; 400; 0)$ và gió $\\vec{v}_2 = (100; -100; 0)$ (km/h). Xét tính đúng sai:', [['Vận tốc thực $\\vec{v} = (400; 300; 0)$.', true], ['Tốc độ thực tế là $500$ km/h.', true], ['Tốc độ động cơ khi không gió là $500$ km/h.', true], ['Gió cùng hướng với động cơ.', false]], '$\\vec{v}_1\\cdot\\vec{v}_2 = -10000 \\ne |\\vec{v}_1||\\vec{v}_2|$.'],
    ['Bốn điểm mốc $O(0;0;0), A(3;0;0), B(0;4;0), C(0;0;6)$ (m) lập bể chứa. Xét tính đúng sai:', [['$OA, OB, OC$ đôi một vuông góc.', true], ['Diện tích đáy $OAB$ bằng $6\\text{ m}^2$.', true], ['Thể tích bể bằng $12\\text{ m}^3$.', true], ['Chiều dài đường chéo $AB = 7$ m.', false]], '$AB = 5$ m.'],
    ['Drone bay thẳng từ $A(2; 1; 3)$ đến $B(4; 5; 7)$ (m) trong $2$ giây. Xét tính đúng sai:', [['$\\overrightarrow{AB} = (2; 4; 4)$.', true], ['Quãng đường bay là $6$ m.', true], ['Tốc độ trung bình là $3$ m/s.', true], ['Vectơ vận tốc là $(2; 4; 4)$ m/s.', false]], 'Vectơ vận tốc là $(1; 2; 2)$ m/s.'],
    ['Ba lực $\\vec{F}_1 = (2; -1; 3), \\vec{F}_2 = (-1; 4; 2), \\vec{F}_3 = (3; 1; -5)$ (N). Xét tính đúng sai:', [['Hợp lực $\\vec{F} = (4; 4; 0)$ N.', true], ['Độ lớn hợp lực là $4\\sqrt{2}$ N.', true], ['Hợp lực nằm song song mặt phẳng $(Oxy)$.', true], ['Hợp lực vuông góc trục $Ox$.', false]], '$\\vec{F}\\cdot\\vec{i} = 4 \\ne 0$.'],
    ['Trọng lực $\\vec{P} = (0; 0; -50)$ N tác dụng khi vật trượt từ $A(0; 0; 4)$ đến $B(3; 4; 0)$ (m). Xét tính đúng sai:', [['$\\overrightarrow{AB} = (3; 4; -4)$.', true], ['Công của trọng lực bằng $200$ J.', true], ['Khoảng cách nằm ngang vật đi được là $5$ m.', true], ['Trọng lực thực hiện công âm.', false]], 'Vật đi xuống thấp hơn nên trọng lực sinh công dương $200$ J.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'THONG_HIEU'));

  // [P2-VD] 11 câu + [P2-VDC] 4 câu
  ([
    ['Cho $A(1;0;1), B(2;1;0), C(0;1;2), D(2;2;3)$. Xét tính đúng sai:', [['$[\\overrightarrow{AB}, \\overrightarrow{AC}] = (2; 0; 2)$.', true], ['Diện tích $\\triangle ABC$ là $\\sqrt{2}$.', true], ['Thể tích tứ diện $ABCD$ bằng $1$.', true], ['Bốn điểm $A, B, C, D$ đồng phẳng.', false]], '$V = 1 \\ne 0$ nên không đồng phẳng.'],
    ['Cho $\\vec{a} = (1; 2; -1), \\vec{b} = (2; -1; 3)$. Xét tính đúng sai:', [['$[\\vec{a}, \\vec{b}] = (5; -5; -5)$.', true], ['Hai vectơ không cùng phương.', true], ['Vectơ $(-1; 1; 1)$ vuông góc với cả $\\vec{a}$ và $\\vec{b}$.', true], ['$\vec{a}\\cdot\\vec{b} = 3$.', false]], '$\\vec{a}\\cdot\\vec{b} = 2 - 2 - 3 = -3$.'],
    ['Cho $A(1; 0; 2), B(-2; 1; 3), C(3; 2; 4), D(6; 9; m)$. Xét tính đúng sai:', [['$[\\overrightarrow{AB}, \\overrightarrow{AC}] = (0; 8; -8)$.', true], ['Ba điểm $A, B, C$ lập thành tam giác.', true], ['Với $m = 11$, $4$ điểm đồng phẳng.', true], ['Với $m = 0$, $V_{ABCD} = 10$.', false]], '$72 + 16 = 88 \\Rightarrow V = \\dfrac{88}{6} = \\dfrac{44}{3}$.'],
    ['Cho $A(1; 1; 2), B(2; 3; 0), C(3; 1; 2)$. Xét tính đúng sai:', [['$AC = 2$.', true], ['$|\\overrightarrow{AB}| = 3$.', true], ['Diện tích $\\triangle ABC$ bằng $2\\sqrt{2}$.', true], ['Độ dài đường cao từ $B$ bằng $2$.', false]], '$h_B = 2\\sqrt{2}$.'],
    ['Cho $OABC.O\'A\'B\'C\'$ có $A(2;0;0), C(0;4;0), O\'(0;0;4)$. Xét tính đúng sai:', [['$\\overrightarrow{OB\'} = (2; 4; 4)$.', true], ['$\\overrightarrow{AC\'} = (-2; 4; 4)$.', true], ['$\\cos(\\overrightarrow{OB\'}, \\overrightarrow{AC\'}) = \\dfrac{7}{9}$.', true], ['$OB\' \\perp AC\'$.', false]], 'Tích vô hướng $28 \\ne 0$.'],
    ['Cho $A(1; 2; -1), B(2; -1; 3), C(-4; 7; 5)$. Xét tính đúng sai:', [['$AB = \\sqrt{26}$.', true], ['$BC = 2\\sqrt{26}$.', true], ['Chân phân giác trong góc $B$ là $(-\\frac{2}{3}; \\frac{11}{3}; 1)$.', true], ['$\triangle ABC$ vuông tại $B$.', false]], '$\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = (-1)(-6) + 3(8) + (-4)(2) = 22 \\ne 0$.'],
    ['Tấm mái kính $A(0;0;3), B(4;0;3), C(2;3;7)$ (m). Xét tính đúng sai:', [['$\\overrightarrow{AB} = (4; 0; 0)$.', true], ['Diện tích tấm mái bằng $10\\text{ m}^2$.', true], ['Độ cao điểm $C$ so với mặt sàn $(Oxy)$ là $7$ m.', true], ['Cả ba đỉnh cùng nằm trên mặt phẳng nằm ngang.', false]], '$z_C = 7 \\ne 3$.'],
    ['Tàu bay đi từ $A(1; 2; 1)$ đến $B(5; 6; 3)$ (km) dưới lực $\\vec{F} = (3; 4; -2)$ (kN). Xét tính đúng sai:', [['$\\overrightarrow{AB} = (4; 4; 2)$.', true], ['Quãng đường bay $AB = 6$ km.', true], ['Công thực hiện bằng $24$ MJ.', true], ['$\vec{F}$ ngược hướng với $\\overrightarrow{AB}$.', false]], 'Công dương nên tạo góc nhọn.'],
    ['Hai tia laser từ $O$ theo $\\vec{u} = (1; 2; 2)$ và $\\vec{v} = (2; -1; 2)$. Xét tính đúng sai:', [['$|\\vec{u}| = |\\vec{v}| = 3$.', true], ['$\\vec{u}\\cdot\\vec{v} = 4$.', true], ['$\\cos(\\vec{u}, \\vec{v}) = \\dfrac{4}{9}$.', true], ['$|[\\vec{u}, \\vec{v}]| = 5$.', false]], '$[\\vec{u}, \\vec{v}] = (6; 2; -5) \\Rightarrow \\sqrt{65}$.'],
    ['Khối bê tông tứ diện $O(0;0;0), A(3;0;0), B(0;4;0), C(1;2;6)$ (m). Xét tính đúng sai:', [['Diện tích đáy $OAB$ bằng $6\\text{ m}^2$.', true], ['Chiều cao từ $C$ xuống $(OAB)$ là $6$ m.', true], ['Thể tích khối bê tông bằng $12\\text{ m}^3$.', true], ['Trọng tâm khối là $(1; 1{,}5; 2)$.', false]], '$G(1; 1{,}5; 1{,}5)$.'],
    ['Cho $\\vec{a} = (2; -1; 2), \\vec{b} = (2; 1; -2)$. Xét tính đúng sai:', [['$\\vec{a}+\\vec{b} = (4; 0; 0)$.', true], ['$\\vec{a}-\\vec{b} = (0; -2; 4)$.', true], ['$(\\vec{a}+\\vec{b}) \\perp (\\vec{a}-\\vec{b})$.', true], ['$|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}|$.', false]], '$4 \\ne 2\\sqrt{5}$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG'));

  // [P2-VDC] 4 câu
  ([
    ['Cho $A(1;0;0), B(0;2;0), C(0;0;2)$ và $D(x;y;z)$ cách đều $O, A, B, C$. Xét tính đúng sai:', [['$D$ có tọa độ $(\\frac{1}{2}; 1; 1)$.', true], ['Bán kính mặt cầu ngoại tiếp $OABC$ là $1{,}5$.', true], ['$OD = 1{,}5$.', true], ['Thể tích $OABC$ bằng $1$.', false]], '$V = \\dfrac{1}{6}\\cdot 1\\cdot 2\\cdot 2 = \\dfrac{2}{3}$.'],
    ['Cho $A(1; 2; 3), B(3; 4; 1)$ và $M(t; t; t)$. Xét tính đúng sai:', [['$\\overrightarrow{AB} = (2; 2; -2)$.', true], ['$[\\overrightarrow{AM}, \\overrightarrow{AB}] = (-4t+10; 4t-8; -2)$.', true], ['$S_{\\triangle MAB}$ nhỏ nhất khi $t = 2{,}25$.', true], ['Điểm $M$ làm $S_{\\triangle MAB}$ nhỏ nhất trùng với gốc $O$.', false]], '$M(2{,}25; 2{,}25; 2{,}25)$.'],
    ['Cho $\\vec{a} = (1; 2; -2), \\vec{b} = (2; -1; 2)$ và $t \\in \\mathbb{R}$. Xét tính đúng sai:', [['$|\\vec{a}| = |\\vec{b}| = 3$.', true], ['$\\vec{a}\\cdot\\vec{b} = -4$.', true], ['$|\\vec{a} + t\\vec{b}|$ min khi $t = \\dfrac{4}{9}$.', true], ['GTNN của $|\\vec{a}+t\\vec{b}|$ là $2$.', false]], '$\\dfrac{\\sqrt{65}}{3} \\approx 2{,}69$.'],
    ['Cho $\\vec{u} = (1; 2; 2), \\vec{v} = (2; 2; 1), \\vec{w} = (2; 1; 2)$. Xét tính đúng sai:', [['$[\\vec{u}, \\vec{v}] = (-2; 3; -2)$.', true], ['$|[\\vec{u}, \\vec{v}]\\cdot\\vec{w}| = 5$.', true], ['Thể tích tứ diện tạo bởi ba vectơ là $\\dfrac{5}{6}$.', true], ['Ba vectơ này đồng phẳng.', false]], 'Tích hỗn tạp bằng $-5 \\ne 0$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================

  // [P3-NB] 25 câu
  vecOps.forEach(([u, v], idx) => {
    const dot = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
    bank.addP3(`Trong $Oxyz$, cho $\\vec{u} = ${fmtVec(u[0], u[1], u[2])}, \\vec{v} = ${fmtVec(v[0], v[1], v[2])}$ (bài ${idx + 1}). Tính $\\vec{u}\\cdot\\vec{v}$.`, dot, `$\\vec{u}\\cdot\\vec{v} = ${dot}$.`, 'NHAN_BIET');
  });
  lenVecs.forEach(([x, y, z, L], idx) => {
    bank.addP3(`Trong $Oxyz$, tính độ dài của vectơ $\\vec{a} = ${fmtVec(x, y, z)}$ (mẫu ${idx + 1}).`, L, `$|\\vec{a}| = ${L}$.`, 'NHAN_BIET');
  });
  ([
    ['Lực $\\vec{F} = (5; -3; 4)$ N làm vật dịch chuyển theo $\\vec{d} = (2; 2; 3)$ m. Công (J) thực hiện là:', 16, '$10 - 6 + 12 = 16$.'],
    ['Drone chịu lực nâng $(0; 0; 18)$ N bay thẳng lên $5$ m. Công (J) là:', 90, '$18 \\cdot 5 = 90$.'],
    ['Ba động cơ tạo lực $(6; 0; 0), (0; 8; 0), (0; 0; 24)$ kN. Độ lớn hợp lực (kN) là:', 26, '$\\sqrt{36 + 64 + 576} = 26$.'],
    ['Tàu bay theo $\\vec{v} = (12; 16; 0)$ và gió $\\vec{w} = (0; 0; 15)$ (m/s). Tốc độ thực (m/s) là:', 25, '$\\sqrt{144 + 256 + 225} = 25$.'],
    ['Ba lực cân bằng nhau biết $\\vec{F}_1 = (3; 4; -2), \\vec{F}_2 = (-1; 2; 5)$. Tổng các tọa độ của $\\vec{F}_3$ là:', -11, '$\\vec{F}_3 = (-2; -6; -3) \\Rightarrow -11$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'NHAN_BIET'));

  // [P3-TH] 40 câu
  for (let i = 0; i < 12; i++) {
    const a = i + 2, b = i + 1;
    const mAns = 2 * a - b;
    bank.addP3(`Trong $Oxyz$, tìm $m$ để $\\vec{u} = (${a}; -1; 1)$ vuông góc với $\\vec{v} = (2; ${b}; -m)$.`, mAns, `$${2 * a} - ${b} - m = 0 \\Leftrightarrow m = ${mAns}$.`, 'THONG_HIEU');
  }
  for (let i = 0; i < 10; i++) {
    const k = i + 1;
    bank.addP3(`Trong $Oxyz$, cho $\\vec{a} = (2; -1; ${k})$ và $\\vec{b} = (6; m; n)$ cùng phương. Tính $m + n$.`, 3 * k - 3, `$m = -3, n = ${3 * k} \\Rightarrow ${3 * k - 3}$.`, 'THONG_HIEU');
  }
  for (let i = 0; i < 10; i++) {
    const h = i + 2;
    bank.addP3(`Trong $Oxyz$, tính diện tích tam giác $ABC$ biết $A(1; 0; 0), B(5; 0; 0), C(1; ${h}; 0)$ (câu ${i + 1}).`, 2 * h, `$S = \\dfrac{1}{2}\\cdot 4\\cdot ${h} = ${2 * h}$.`, 'THONG_HIEU');
  }
  ([
    ['Tấm pin mặt trời đỉnh $A(0; 0; 2), B(8; 0; 2), C(0; 6; 10)$ (m). Diện tích tấm pin ($\\text{m}^2$) là:', 40, '$|[\\overrightarrow{AB}, \\overrightarrow{AC}]| = |(0; -64; 48)| = 80 \\Rightarrow S = 40$.'],
    ['Lực $\\vec{F} = (12; -4; 15)$ N kéo vật từ $A(1; 1; 2)$ đến $B(4; -1; 4)$ (m). Công (J) là:', 74, '$\\overrightarrow{AB} = (3; -2; 2) \\Rightarrow 36 + 8 + 30 = 74$.'],
    ['Hai tàu thủy đi theo hướng $(3; 4; 0)$ và $(0; 10; 0)$. Côsin góc giữa hai hướng là:', 0.8, '$\\dfrac{40}{5\\cdot 10} = 0{,}8$.'],
    ['Bể chứa tứ diện $O(0;0;0), A(6;0;0), B(0;5;0), C(0;0;8)$ (m). Thể tích bể ($\\text{m}^3$) là:', 40, '$\\dfrac{1}{6}\\cdot 6\\cdot 5\\cdot 8 = 40$.'],
    ['Ba lực $(5; -2; 4), (-1; 6; 2), (2; 4; -6)$ (N) tác dụng vào vật. Độ lớn hợp lực (N) là:', 10, 'Hợp lực $(6; 8; 0) \\Rightarrow 10$ N.'],
    ['Drone di chuyển $\\overrightarrow{AB} = (6; 8; 24)$ m trong $2$ s. Tốc độ trung bình (m/s) là:', 13, '$AB = 26 \\Rightarrow v = 13$ m/s.'],
    ['Trong $Oxyz$, góc giữa $\\vec{u} = (1; 1; 0)$ và $\\vec{v} = (0; 1; 1)$ bằng bao nhiêu độ?', 60, '$\\cos = 0{,}5 \\Rightarrow 60^\\circ$.'],
    ['Trong $Oxyz$, góc giữa $\\vec{u} = (1; -1; 0)$ và $\\vec{v} = (0; 1; 1)$ bằng bao nhiêu độ?', 120, '$\\cos = -0{,}5 \\Rightarrow 120^\\circ$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'THONG_HIEU'));

  // [P3-VD] 12 câu
  ([
    ['Trong $Oxyz$, cho $A(1;0;1), B(2;1;0), C(0;1;2), D(2;2;3)$. Thể tích tứ diện $ABCD$ là:', 1, '$V = 1$.'],
    ['Cho $4$ điểm $A(1; 0; 2), B(-2; 1; 3), C(3; 2; 4), D(6; 9; m)$ đồng phẳng. Tìm $m$.', 11, '$m = 11$.'],
    ['Cho $\\vec{a} = (1; 2; -1), \\vec{b} = (2; -1; 3)$, vectơ $\\vec{c} = (x; y; 2)$ vuông góc với cả $\\vec{a}, \\vec{b}$. Tính $x - y$.', 4, '$\\vec{c} = (-2; 2; 2) \\Rightarrow -2 - 2 = -4$! Chờ: $[\\vec{a}, \\vec{b}] = (5; -5; -5) \\Rightarrow \\vec{c} = (-2; 2; 2) \\Rightarrow x - y = -4$!'],
    ['Cho $A(2; 1; -1), B(3; 0; 1), C(2; -1; 3)$. Điểm $D(0; y; 0)$ ($y > 0$) trên $Oy$ sao cho $V_{ABCD} = 5$. Tìm $y$.', 8, '$y = 8$.'],
    ['Cho $\\vec{a} = (1; 1; 1), \\vec{b} = (1; -1; 0)$. Côsin góc giữa $\\vec{a}+\\vec{b}$ và $\\vec{a}-\\vec{b}$ là:', 0.2, '$\\dfrac{1}{5} = 0{,}2$.'],
    ['Cho $A(1; 2; 1), B(2; 1; 2), C(3; 3; 3)$. Điểm $D(x; y; z)$ thỏa $\\overrightarrow{AD} = 2\\overrightarrow{AB} - \\overrightarrow{AC}$ có $x + y + z$ bằng:', 1, '$D(1; -1; 1) \\Rightarrow 1$.'],
    ['Cho $\\vec{u} = (m; 2; -3), \\vec{v} = (1; m; 2)$. Tìm $m$ để $\\vec{u} \\perp \\vec{v}$.', 2, '$m + 2m - 6 = 0 \\Leftrightarrow m = 2$.'],
    ['Mái kính tam giác đỉnh $A(0;0;3), B(8;0;3), C(4;6;11)$ (m). Diện tích tấm mái ($\\text{m}^2$) là:', 40, '$|[\\overrightarrow{AB},\\overrightarrow{AC}]| = |(0;-64;48)| = 80 \\Rightarrow S = 40$.'],
    ['Tàu bay đi từ $A(1; 2; 1)$ đến $B(5; 6; 3)$ (km) dưới lực $\\vec{F} = (4; 5; -2)$ (kN). Công (MJ) là:', 32, '$16 + 20 - 4 = 32$ MJ.'],
    ['Thùng trượt từ $A(0; 0; 8)$ đến $B(6; 0; 0)$ (m) chịu trọng lực $(0; 0; -40)$ N và ma sát $15$ N ngược hướng trượt. Tổng công (J) bằng:', 170, '$40\\cdot 8 - 15\\cdot 10 = 170$ J.'],
    ['Khối bê tông tứ diện $O(0;0;0), A(6;0;0), B(0;4;0), C(2;1;9)$ (m). Thể tích ($\\text{m}^3$) là:', 36, '$\\dfrac{1}{6}\\cdot 6\\cdot 4\\cdot 9 = 36$.'],
    ['Hình hộp chữ nhật $OABC.O\'A\'B\'C\'$ có $A(2;0;0), C(0;4;0), O\'(0;0;4)$. Tính $9\\cos(\\overrightarrow{OB\'}, \\overrightarrow{AC\'})$. ', 7, '$9\\cdot \\dfrac{7}{9} = 7$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP3(item[0], -4, '$\\vec{c} = (-2; 2; 2) \\Rightarrow x - y = -4$.', 'VAN_DUNG');
    } else {
      bank.addP3(item[0], item[1], item[2], 'VAN_DUNG');
    }
  });

  // [P3-VDC] 3 câu
  ([
    ['Cho $A(1; 2; 3), B(3; 4; 1)$ và $M(t; t; t)$. Tìm $t$ để diện tích $\\triangle MAB$ nhỏ nhất.', 2.25, '$t = 2{,}25$.'],
    ['Cho $A(1; 2; 0), B(0; 1; 2), C(2; 0; 1), D(m; 1; 1)$. Tổng các giá trị $m$ để $V_{ABCD} = 1$ bằng:', 2, '$m \\in \\{-1; 3\\} \\Rightarrow 2$.'],
    ['Cho $\\vec{u} = (1; 2; 2), \\vec{v} = (2; 2; 1), \\vec{w} = (2; 1; 2)$. Giá trị $|[\\vec{u}, \\vec{v}]\\cdot\\vec{w}|$ bằng:', 5, '$5$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
