import { GeneratedQuestion, LessonBank, fmtNum, fracTex, graphTag } from './helpers.ts';

export function lesson19Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(19);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 25 câu công thức xác suất toàn phần, công thức Bayes, tính trực tiếp đơn giản
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const mode = i % 5;
    if (mode === 0) {
      const formulas: Array<[string, string, string[], string]> = [
        [
          'Cho hai biến cố $A$ và $B$ với $0 < P(B) < 1$. Công thức xác suất toàn phần tính $P(A)$ là:',
          '$P(A) = P(B)P(A|B) + P(\\overline{B})P(A|\\overline{B})$',
          ['$P(A) = P(B)P(B|A) + P(\\overline{B})P(\\overline{B}|A)$', '$P(A) = P(B) + P(A|B)$', '$P(A) = \\dfrac{P(B)P(A|B)}{P(\\overline{B})}$'],
          'Công thức xác suất toàn phần áp dụng trên hệ đầy đủ $\\{B, \\overline{B}\\}$.',
        ],
        [
          'Cho hai biến cố $A$ và $B$ với $P(A) > 0, P(B) > 0$. Công thức Bayes tính $P(B|A)$ là:',
          '$P(B|A) = \\dfrac{P(B)P(A|B)}{P(A)}$',
          ['$P(B|A) = \\dfrac{P(A)P(A|B)}{P(B)}$', '$P(B|A) = \\dfrac{P(B)P(B|A)}{P(A)}$', '$P(B|A) = \\dfrac{P(A)}{P(B)P(A|B)}$'],
          'Công thức Bayes: $P(B|A) = \\dfrac{P(AB)}{P(A)} = \\dfrac{P(B)P(A|B)}{P(A)}$.',
        ],
        [
          'Với hai biến cố $A, B$ có $0 < P(B) < 1$ và $P(A) > 0$, biểu thức đầy đủ của mẫu số $P(A)$ trong công thức Bayes là:',
          '$P(B)P(A|B) + P(\\overline{B})P(A|\\overline{B})$',
          ['$P(B)P(A|B) - P(\\overline{B})P(A|\\overline{B})$', '$P(A|B) + P(A|\\overline{B})$', '$P(B) + P(\\overline{B})$'],
          'Thay $P(A)$ bằng công thức xác suất toàn phần.',
        ],
        [
          'Cho $B_1, B_2, B_3$ là $3$ biến cố đôi một xung khắc và $B_1 \\cup B_2 \\cup B_3 = \\Omega$ với $P(B_k) > 0$. Khi đó với mọi biến cố $A$, $P(A)$ bằng:',
          '$\\sum_{k=1}^3 P(B_k)P(A|B_k)$',
          ['$\\sum_{k=1}^3 P(A|B_k)$', '$\\prod_{k=1}^3 P(B_k)P(A|B_k)$', '$\\sum_{k=1}^3 P(B_k|A)$'],
          'Mở rộng công thức xác suất toàn phần cho phân hoạch $3$ biến cố.',
        ],
        [
          'Trong công thức Bayes $P(B|A) = \\dfrac{P(B)P(A|B)}{P(A)}$, nếu biết $P(B|A)$ thì giá trị $P(\\overline{B}|A)$ bằng:',
          '$1 - P(B|A)$',
          ['$1 - P(B)$', '$1 - P(A|B)$', '$P(\\overline{B})P(A|\\overline{B})$'],
          'Hai biến cố $B|A$ và $\\overline{B}|A$ là hai biến cố đối nhau trên không gian mẫu thu gọn $A$.',
        ],
      ];
      const [c, a, wr, exp] = formulas[q - 1];
      bank.addP1(c, a, wr, exp, 'NHAN_BIET');
    } else if (mode === 1) {
      const pB = 0.2 + 0.1 * q; // 0.3..0.7
      const pA = Number((pB * 0.6 + (1 - pB) * 0.3).toFixed(2));
      bank.addP1(
        `Cho $P(B) = ${fmtNum(pB, 1)}$, $P(A|B) = 0{,}6$ và $P(A|\\overline{B}) = 0{,}3$. Giá trị $P(A)$ bằng:`,
        `$${fmtNum(pA, 2)}$`, [`$${fmtNum(pB * 0.6, 2)}$`, `$0{,}45$`, `$${fmtNum(1 - pA, 2)}$`],
        `$P(A) = ${fmtNum(pB, 1)}\\cdot 0{,}6 + ${fmtNum(1 - pB, 1)}\\cdot 0{,}3 = ${fmtNum(pA, 2)}$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      const pB = 0.4;
      const pAgB = 0.3 + 0.1 * q; // 0.4..0.8
      const pA = 0.5;
      const ans = Number(((pB * pAgB) / pA).toFixed(2)); // 0.32..0.64
      bank.addP1(
        `Cho $P(B) = 0{,}4$, $P(A|B) = ${fmtNum(pAgB, 1)}$ và $P(A) = 0{,}5$. Theo công thức Bayes, $P(B|A)$ bằng:`,
        `$${fmtNum(ans, 2)}$`, [`$${fmtNum(pB * pAgB, 2)}$`, `$${fmtNum(pAgB, 1)}$`, `$${fmtNum(1 - ans, 2)}$`],
        `$P(B|A) = \\dfrac{0{,}4\\cdot ${fmtNum(pAgB, 1)}}{0{,}5} = ${fmtNum(ans, 2)}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      const pAgB = 0.2 + 0.1 * q; // 0.3..0.7
      const pA = Number((0.5 * pAgB + 0.5 * 0.4).toFixed(2));
      const pNA = Number((1 - pA).toFixed(2));
      bank.addP1(
        `Cho $P(B) = 0{,}5$, $P(A|B) = ${fmtNum(pAgB, 1)}$ và $P(A|\\overline{B}) = 0{,}4$. Tính $P(\\overline{A})$.`,
        `$${fmtNum(pNA, 2)}$`, [`$${fmtNum(pA, 2)}$`, `$${fmtNum(pAgB, 1)}$`, `$0{,}5$`],
        `$P(A) = 0{,}5\\cdot ${fmtNum(pAgB, 1)} + 0{,}5\\cdot 0{,}4 = ${fmtNum(pA, 2)} \\Rightarrow P(\\overline{A}) = ${fmtNum(pNA, 2)}$.`, 'NHAN_BIET'
      );
    } else {
      const p1 = Number((0.1 * q).toFixed(1)); // 0.1..0.5
      const ans = Number((0.5 * p1 + 0.3 * 0.2 + 0.2 * 0.1).toFixed(3));
      bank.addP1(
        `Cho phân hoạch $3$ biến cố $B_1, B_2, B_3$ với $P(B_1) = 0{,}5;\\; P(B_2) = 0{,}3;\\; P(B_3) = 0{,}2$. Biết $P(A|B_1) = ${fmtNum(p1, 1)},\\; P(A|B_2) = 0{,}2,\\; P(A|B_3) = 0{,}1$. Tính $P(A)$.`,
        `$${fmtNum(ans, 3)}$`, [`$${fmtNum(0.5 * p1, 2)}$`, `$${fmtNum(ans + 0.05, 3)}$`, `$${fmtNum(p1 + 0.3, 2)}$`],
        `$P(A) = 0{,}5\\cdot ${fmtNum(p1, 1)} + 0{,}3\\cdot 0{,}2 + 0{,}2\\cdot 0{,}1 = ${fmtNum(ans, 3)}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-2] 25 câu sơ đồ cây xác suất (15 câu) + nhà máy 2 dây chuyền (10 câu)
  for (let i = 0; i < 15; i++) {
    const pB = Number((0.2 + 0.04 * i).toFixed(2)); // 0.20..0.76
    const pNB = Number((1 - pB).toFixed(2));
    const pAgB = 0.7;
    const pAgNB = 0.3;
    const pA = Number((pB * pAgB + pNB * pAgNB).toFixed(3));
    const tag = graphTag({
      kind: 'geometry',
      geometry: {
        segments: [
          { x1: 0, y1: 0, x2: 1.8, y2: 1.1, color: '#2563eb' },
          { x1: 0, y1: 0, x2: 1.8, y2: -1.1, color: '#64748b' },
          { x1: 1.8, y1: 1.1, x2: 3.6, y2: 1.65, color: '#16a34a' },
          { x1: 1.8, y1: 1.1, x2: 3.6, y2: 0.55, color: '#dc2626' },
          { x1: 1.8, y1: -1.1, x2: 3.6, y2: -0.55, color: '#16a34a' },
          { x1: 1.8, y1: -1.1, x2: 3.6, y2: -1.65, color: '#dc2626' },
        ],
        points: [{ x: 0, y: 0, label: 'Ω', color: '#0f172a' }],
        texts: [
          { x: 0.7, y: 0.85, text: `B (${fmtNum(pB, 2)})` },
          { x: 0.7, y: -0.95, text: `B̄ (${fmtNum(pNB, 2)})` },
          { x: 2.8, y: 1.65, text: `A|B (0.7)` },
          { x: 2.8, y: 0.5, text: `Ā|B (0.3)` },
          { x: 2.8, y: -0.55, text: `A|B̄ (0.3)` },
          { x: 2.8, y: -1.7, text: `Ā|B̄ (0.7)` },
        ],
      },
      caption: `Sơ đồ hình cây tính xác suất toàn phần (mẫu ${i + 1})`,
    });
    if (i % 2 === 0) {
      bank.addP1(
        `Cho sơ đồ hình cây xác suất như hình vẽ:${tag}Áp dụng công thức xác suất toàn phần, giá trị $P(A)$ bằng:`,
        `$${fmtNum(pA, 3)}$`, [`$${fmtNum(pB * 0.7, 3)}$`, `$${fmtNum(pNB * 0.3, 3)}$`, `$0{,}5$`],
        `$P(A) = ${fmtNum(pB, 2)}\\cdot 0{,}7 + ${fmtNum(pNB, 2)}\\cdot 0{,}3 = ${fmtNum(pA, 3)}$.`, 'NHAN_BIET'
      );
    } else {
      bank.addP1(
        `Quan sát sơ đồ hình cây xác suất dưới đây:${tag}Xác suất của biến cố đối $\\overline{A}$ là:`,
        `$${fmtNum(1 - pA, 3)}$`, [`$${fmtNum(pA, 3)}$`, `$${fmtNum(pNB * 0.7, 3)}$`, `$0{,}5$`],
        `$P(A) = ${fmtNum(pA, 3)} \\Rightarrow P(\\overline{A}) = 1 - ${fmtNum(pA, 3)} = ${fmtNum(1 - pA, 3)}$.`, 'NHAN_BIET'
      );
    }
  }
  for (let i = 0; i < 10; i++) {
    const pct1 = 40 + 3 * i; // 40..67%
    const pct2 = 100 - pct1;
    const pErr = Number(((pct1 / 100) * 0.02 + (pct2 / 100) * 0.04).toFixed(4));
    bank.addP1(
      `Một nhà máy (mẫu ${i + 1}) có hai dây chuyền $I$ và $II$ sản xuất lần lượt $${pct1}\\%$ và $${pct2}\\%$ sản lượng. Tỉ lệ phế phẩm của dây chuyền $I$ là $2\\%$, dây chuyền $II$ là $4\\%$. Chọn ngẫu nhiên $1$ sản phẩm, xác suất gặp phế phẩm là:`,
      `$${fmtNum(pErr, 4)}$`, [`$0{,}03$`, `$${fmtNum((pct1 / 100) * 0.02, 4)}$`, `$0{,}06$`],
      `$P(\\text{Lỗi}) = ${fmtNum(pct1 / 100, 2)}\\cdot 0{,}02 + ${fmtNum(pct2 / 100, 2)}\\cdot 0{,}04 = ${fmtNum(pErr, 4)}$.`, 'NHAN_BIET'
    );
  }

  // [P1-NB-3] 25 câu hộp bi, thời tiết, trắc nghiệm, xét nghiệm cơ bản
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const mode = i % 5;
    if (mode === 0) {
      const r1 = 2 * q; // 2,4,6,8,10? Use q+1 so max 6 red, 4 white!
      const red1 = q + 2; // 3..7
      const pRed = Number((0.5 * (red1 / 10) + 0.5 * 0.3).toFixed(2));
      bank.addP1(
        `Hộp $1$ có $${red1}$ bi đỏ và $${10 - red1}$ bi trắng; hộp $2$ có $3$ bi đỏ và $7$ bi trắng. Chọn ngẫu nhiên một hộp rồi rút $1$ viên bi. Xác suất rút được bi đỏ là:`,
        `$${fmtNum(pRed, 2)}$`, [`$${fmtNum(red1 / 10, 1)}$`, `$0{,}3$`, `$${fmtNum(1 - pRed, 2)}$`],
        `$P(Đ) = 0{,}5\\cdot ${fmtNum(red1 / 10, 1)} + 0{,}5\\cdot 0{,}3 = ${fmtNum(pRed, 2)}$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      const red1 = q + 2; // 3..7
      const ans = fracTex(red1, red1 + 3);
      bank.addP1(
        `Hộp $I$ có $${red1}$ bi đỏ, $${10 - red1}$ bi xanh; hộp $II$ có $3$ bi đỏ, $7$ bi xanh. Chọn ngẫu nhiên $1$ hộp và lấy ra $1$ viên bi thấy đó là bi đỏ. Xác suất bi đó lấy từ hộp $I$ là:`,
        `$${ans}$`, [`$${fracTex(3, red1 + 3)}$`, `$${fracTex(red1, 10)}$`, `$0{,}5$`],
        `$P(I \\mid Đ) = \\dfrac{0{,}5\\cdot \\frac{${red1}}{10}}{0{,}5\\cdot \\frac{${red1}}{10} + 0{,}5\\cdot \\frac{3}{10}} = ${ans}$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      const pRainToday = 0.2 + 0.1 * q; // 0.3..0.7
      const pTomorrow = Number((pRainToday * 0.6 + (1 - pRainToday) * 0.2).toFixed(2));
      bank.addP1(
        `Xác suất hôm nay trời mưa là $${fmtNum(pRainToday, 1)}$. Nếu hôm nay mưa thì xác suất ngày mai mưa là $0{,}6$; nếu hôm nay không mưa thì xác suất ngày mai mưa là $0{,}2$. Xác suất ngày mai trời mưa là:`,
        `$${fmtNum(pTomorrow, 2)}$`, [`$0{,}4$`, `$${fmtNum(pRainToday * 0.6, 2)}$`, `$${fmtNum(1 - pTomorrow, 2)}$`],
        `$P(\\text{Mai mưa}) = ${fmtNum(pRainToday, 1)}\\cdot 0{,}6 + ${fmtNum(1 - pRainToday, 1)}\\cdot 0{,}2 = ${fmtNum(pTomorrow, 2)}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      const pKnow = 0.4 + 0.1 * q; // 0.5..0.9
      const pRight = Number((pKnow * 1 + (1 - pKnow) * 0.25).toFixed(3));
      bank.addP1(
        `Một học sinh làm câu trắc nghiệm $4$ lựa chọn: xác suất em biết chắc đáp án là $${fmtNum(pKnow, 1)}$; nếu không biết thì em khoanh bừa ngẫu nhiên ($25\\%$ đúng). Xác suất học sinh trả lời đúng câu hỏi đó bằng:`,
        `$${fmtNum(pRight, 3)}$`, [`$${fmtNum(pKnow, 1)}$`, `$${fmtNum(pKnow + 0.25, 2)}$`, `$${fmtNum(1 - pRight, 3)}$`],
        `$P(\\text{Đúng}) = ${fmtNum(pKnow, 1)} + ${fmtNum(1 - pKnow, 1)}\\cdot 0{,}25 = ${fmtNum(pRight, 3)}$.`, 'NHAN_BIET'
      );
    } else {
      const sens = 80 + 3 * q; // 83..95%
      const pPos = Number((0.1 * (sens / 100) + 0.9 * 0.1).toFixed(4));
      bank.addP1(
        `Một xét nghiệm (loại ${q}) dùng cho cộng đồng có $10\\%$ người mắc bệnh: ở người bệnh cho dương tính $${sens}\\%$, ở người khỏe cho dương tính giả $10\\%$. Xác suất một người ngẫu nhiên nhận kết quả dương tính là:`,
        `$${fmtNum(pPos, 4)}$`, [`$${fmtNum(sens / 100, 2)}$`, `$0{,}1$`, `$${fmtNum(0.1 * (sens / 100), 4)}$`],
        `$P(+) = 0{,}1\\cdot ${fmtNum(sens / 100, 2)} + 0{,}9\\cdot 0{,}1 = ${fmtNum(pPos, 4)}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-TH-1] 35 câu tính toán toàn phần & Bayes (5 modes x 7)
  for (let i = 0; i < 35; i++) {
    const q = Math.floor(i / 5) + 1; // 1..7
    const mode = i % 5;
    if (mode === 0) {
      // Cho P(B)=0.2 + 0.05*q (0.25..0.55), P(A|B)=0.6, P(A|Bbar)=0.2 => P(A), P(B|A)
      const pB = Number((0.2 + 0.05 * q).toFixed(2));
      const num = Math.round(pB * 60); // 15..33
      const den = num + Math.round((1 - pB) * 20);
      const ans = fracTex(num, den);
      bank.addP1(
        `Cho $P(B) = ${fmtNum(pB, 2)},\\; P(A|B) = 0{,}6$ và $P(A|\\overline{B}) = 0{,}2$. Tính xác suất có điều kiện $P(B|A)$.`,
        `$${ans}$`, [`$${fracTex(den - num, den)}$`, `$${fmtNum(pB, 2)}$`, `$0{,}6$`],
        `$P(A) = ${fmtNum(pB, 2)}\\cdot 0{,}6 + ${fmtNum(1 - pB, 2)}\\cdot 0{,}2 = ${fmtNum(den / 100, 2)} \\Rightarrow P(B|A) = \\dfrac{${fmtNum(num / 100, 2)}}{${fmtNum(den / 100, 2)}} = ${ans}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // Tìm P(Bbar | A)
      const pB = 0.4;
      const pAgB = Number((0.15 + 0.05 * q).toFixed(2)); // 0.20..0.50
      const pAgNB = 0.5;
      const num1 = Math.round(pB * pAgB * 100);
      const num2 = Math.round(0.6 * 0.5 * 100); // 30
      const ans = fracTex(num2, num1 + num2);
      bank.addP1(
        `Cho $P(B) = 0{,}4,\\; P(A|B) = ${fmtNum(pAgB, 2)}$ và $P(A|\\overline{B}) = 0{,}5$. Giá trị $P(\\overline{B}|A)$ bằng:`,
        `$${ans}$`, [`$${fracTex(num1, num1 + num2)}$`, `$0{,}6$`, `$0{,}5$`],
        `$P(\\overline{B}|A) = \\dfrac{0{,}6\\cdot 0{,}5}{0{,}4\\cdot ${fmtNum(pAgB, 2)} + 0{,}6\\cdot 0{,}5} = ${ans}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Sơ đồ cây 2 bước hỏi Bayes P(B|A)
      const pB = Number((0.1 * q + 0.1).toFixed(1)); // 0.2..0.8
      const pNB = Number((1 - pB).toFixed(1));
      const num = Math.round(pB * 80);
      const den = num + Math.round(pNB * 40);
      const ans = fracTex(num, den);
      const tag = graphTag({
        kind: 'geometry',
        geometry: {
          segments: [
            { x1: 0, y1: 0, x2: 1.8, y2: 1.1, color: '#2563eb' },
            { x1: 0, y1: 0, x2: 1.8, y2: -1.1, color: '#64748b' },
            { x1: 1.8, y1: 1.1, x2: 3.6, y2: 1.65, color: '#16a34a' },
            { x1: 1.8, y1: 1.1, x2: 3.6, y2: 0.55, color: '#dc2626' },
            { x1: 1.8, y1: -1.1, x2: 3.6, y2: -0.55, color: '#16a34a' },
            { x1: 1.8, y1: -1.1, x2: 3.6, y2: -1.65, color: '#dc2626' },
          ],
          points: [{ x: 0, y: 0, label: 'Ω', color: '#0f172a' }],
          texts: [
            { x: 0.7, y: 0.85, text: `B (${fmtNum(pB, 1)})` },
            { x: 0.7, y: -0.95, text: `B̄ (${fmtNum(pNB, 1)})` },
            { x: 2.8, y: 1.65, text: `A|B (0.8)` },
            { x: 2.8, y: -0.55, text: `A|B̄ (0.4)` },
          ],
        },
        caption: `Sơ đồ cây áp dụng công thức Bayes (mẫu ${q})`,
      });
      bank.addP1(
        `Từ sơ đồ hình cây xác suất sau:${tag}Biết biến cố $A$ đã xảy ra, xác suất điều kiện $P(B|A)$ bằng:`,
        `$${ans}$`, [`$${fracTex(den - num, den)}$`, `$${fmtNum(pB, 1)}$`, `$0{,}8$`],
        `$P(B|A) = \\dfrac{${fmtNum(pB, 1)}\\cdot 0{,}8}{${fmtNum(pB, 1)}\\cdot 0{,}8 + ${fmtNum(pNB, 1)}\\cdot 0{,}4} = ${ans}$.`, 'THONG_HIEU'
      );
    } else if (mode === 3) {
      // 3 khoa đại học (50%, 30%, 20%): tỉ lệ học bổng (10%, 10+5q%, 20%)
      const r2 = 10 + 5 * q; // 15..45%
      const pHB = Number((0.5 * 0.1 + 0.3 * (r2 / 100) + 0.2 * 0.2).toFixed(4));
      if (q <= 4) {
        bank.addP1(
          `Một trường đại học (khóa ${q}) có $3$ khoa $A, B, C$ với tỉ lệ sinh viên lần lượt là $50\\%, 30\\%, 20\\%$. Tỉ lệ nhận học bổng của ba khoa lần lượt là $10\\%, ${r2}\\%, 20\\%$. Xác suất chọn ngẫu nhiên $1$ sinh viên nhận học bổng bằng:`,
          `$${fmtNum(pHB, 4)}$`, [`$${fmtNum(pHB + 0.02, 4)}$`, `$${fmtNum(0.3 * (r2 / 100), 4)}$`, `$0{,}15$`],
          `$P(HB) = 0{,}5\\cdot 0{,}1 + 0{,}3\\cdot ${fmtNum(r2 / 100, 2)} + 0{,}2\\cdot 0{,}2 = ${fmtNum(pHB, 4)}$.`, 'THONG_HIEU'
        );
      } else {
        const num = Math.round(30 * r2);
        const den = 500 + 30 * r2 + 400;
        const ans = fracTex(num, den);
        bank.addP1(
          `Một trường đại học (khóa ${q}) có $3$ khoa $A, B, C$ chiếm $50\\%, 30\\%, 20\\%$ sinh viên, với tỉ lệ học bổng tương ứng $10\\%, ${r2}\\%, 20\\%$. Biết sinh viên được chọn có học bổng, xác suất bạn đó học khoa $B$ là:`,
          `$${ans}$`, [`$${fracTex(500, den)}$`, `$${fracTex(400, den)}$`, `$0{,}3$`],
          `$P(B \\mid HB) = \\dfrac{0{,}3\\cdot ${fmtNum(r2 / 100, 2)}}{${fmtNum(pHB, 4)}} = ${ans}$.`, 'THONG_HIEU'
        );
      }
    } else {
      // Hộp 1 có q+1 xanh, 9-q đỏ; chuyển 1 bi ngẫu nhiên sang hộp 2 (4 xanh, 5 đỏ) rồi rút 1 bi từ hộp 2 -> P(X2)
      const g1 = q + 1; // 2..8
      const r1 = 9 - q; // 8..2 => total 10
      const ans = fracTex(5 * g1 + 4 * r1, 100);
      bank.addP1(
        `Túi $I$ có $${g1}$ bi xanh và $${r1}$ bi đỏ; túi $II$ có $4$ bi xanh và $5$ bi đỏ. Lấy ngẫu nhiên $1$ bi từ túi $I$ bỏ sang túi $II$, sau đó lấy ngẫu nhiên $1$ bi từ túi $II$. Xác suất bi lấy ra từ túi $II$ màu xanh là:`,
        `$${ans}$`, [`$${fracTex(4, 9)}$`, `$${fracTex(g1, 10)}$`, `$${fracTex(5, 10)}$`],
        `$P(X_2) = \\dfrac{${g1}}{10}\\cdot \\dfrac{5}{10} + \\dfrac{${r1}}{10}\\cdot \\dfrac{4}{10} = ${ans}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-TH-2] 20 câu thực tế thông hiểu (10 y tế + 10 lọc thư / tuyển dụng / giao thông)
  for (let i = 0; i < 10; i++) {
    const pctDisease = i + 1; // 1..10%
    const pD = pctDisease / 100;
    const pPos = Number((pD * 0.9 + (1 - pD) * 0.05).toFixed(4));
    if (i < 5) {
      bank.addP1(
        `Tỉ lệ người mắc một căn bệnh hiếm gặp (vùng ${i + 1}) là $${pctDisease}\\%$. Một xét nghiệm nhanh cho dương tính ở $90\\%$ người mắc bệnh và dương tính giả ở $5\\%$ người khỏe mạnh. Xác suất một người đi xét nghiệm có kết quả dương tính là:`,
        `$${fmtNum(pPos, 4)}$`, [`$${fmtNum(pD * 0.9, 4)}$`, `$0{,}05$`, `$${fmtNum(pD + 0.05, 2)}$`],
        `$P(+) = ${fmtNum(pD, 2)}\\cdot 0{,}9 + ${fmtNum(1 - pD, 2)}\\cdot 0{,}05 = ${fmtNum(pPos, 4)}$.`, 'THONG_HIEU'
      );
    } else {
      const num = pctDisease * 90;
      const den = pctDisease * 90 + (100 - pctDisease) * 5;
      const ans = fracTex(num, den);
      bank.addP1(
        `Tỉ lệ mắc bệnh tại khu vực ${i + 1} là $${pctDisease}\\%$. Bộ xét nghiệm cho dương tính với $90\\%$ người bệnh và dương tính giả $5\\%$ người không bệnh. Khi kết quả dương tính, xác suất người đó thực sự mắc bệnh là:`,
        `$${ans}$`, [`$0{,}9$`, `$${fracTex(den - num, den)}$`, `$${fmtNum(pD, 2)}$`],
        `$P(\\text{Bệnh} \\mid +) = \\dfrac{${fmtNum(pD * 0.9, 4)}}{${fmtNum(pPos, 4)}} = ${ans}$.`, 'THONG_HIEU'
      );
    }
  }
  for (let i = 0; i < 10; i++) {
    const m = i + 1; // 1..10
    const spamPct = 15 + 3 * m; // 18..45%
    const pS = spamPct / 100;
    const num = spamPct * 90;
    const den = spamPct * 90 + (100 - spamPct) * 10;
    const ans = fracTex(num, den);
    bank.addP1(
      `Hệ thống email (máy chủ ${m}) nhận $${spamPct}\\%$ là thư rác. Bộ lọc chặn được $90\\%$ thư rác thật sự nhưng chặn nhầm $10\\%$ thư bình thường. Chọn một bức thư bị chặn, xác suất đó thực sự là thư rác là:`,
      `$${ans}$`, [`$0{,}9$`, `$${fracTex(den - num, den)}$`, `$${fmtNum(pS, 2)}$`],
      `$P(\\text{Rác} \\mid \\text{Chặn}) = \\dfrac{${fmtNum(pS, 2)}\\cdot 0{,}9}{${fmtNum(pS, 2)}\\cdot 0{,}9 + ${fmtNum(1 - pS, 2)}\\cdot 0{,}1} = ${ans}$.`, 'THONG_HIEU'
    );
  }

  // [P1-VD-1] 22 câu Vận dụng (10 chuyển bi giữa 2 túi + 12 đa dạng)
  for (let i = 0; i < 10; i++) {
    const k = i + 1; // 1..10: túi I có k+1 xanh, 11-k đỏ (tổng 12); túi II có 4 xanh, 4 đỏ (tổng 8)
    const g1 = k + 1; // 2..11
    const r1 = 11 - k; // 10..1
    const num = 5 * g1;
    const den = 5 * g1 + 4 * r1;
    if (i < 5) {
      const pX2 = fracTex(den, 108);
      bank.addP1(
        `Túi $I$ có $${g1}$ bi xanh, $${r1}$ bi đỏ; túi $II$ có $4$ bi xanh, $4$ bi đỏ. Rút ngẫu nhiên $1$ bi từ túi $I$ bỏ sang túi $II$ rồi rút ngẫu nhiên $1$ bi từ túi $II$. Xác suất bi lấy từ túi $II$ màu xanh bằng:`,
        `$${pX2}$`, [`$0{,}5$`, `$${fracTex(5, 9)}$`, `$${fracTex(g1, 12)}$`],
        `$P(X_2) = \\dfrac{${g1}}{12}\\cdot \\dfrac{5}{9} + \\dfrac{${r1}}{12}\\cdot \\dfrac{4}{9} = ${pX2}$.`, 'VAN_DUNG'
      );
    } else {
      const ans = fracTex(num, den);
      bank.addP1(
        `Túi $I$ có $${g1}$ bi xanh, $${r1}$ bi đỏ; túi $II$ có $4$ bi xanh, $4$ bi đỏ. Chuyển ngẫu nhiên $1$ bi từ túi $I$ sang túi $II$, sau đó lấy từ túi $II$ ra $1$ bi thấy có màu xanh. Xác suất bi đã chuyển từ túi $I$ màu xanh bằng:`,
        `$${ans}$`, [`$${fracTex(g1, 12)}$`, `$${fracTex(4 * r1, den)}$`, `$0{,}5$`],
        `$P(X_1 \\mid X_2) = \\dfrac{${g1}\\cdot 5}{${g1}\\cdot 5 + ${r1}\\cdot 4} = ${ans}$.`, 'VAN_DUNG'
      );
    }
  }
  ([
    ['Tín hiệu truyền đi gồm $0$ và $1$ với xác suất tương ứng $0{,}4$ và $0{,}6$. Tín hiệu $0$ bị nhiễu thành $1$ với xác suất $0{,}05$; tín hiệu $1$ bị nhiễu thành $0$ với xác suất $0{,}1$. Biết đầu thu nhận được tín hiệu $1$, xác suất tín hiệu phát đi là $1$ bằng:', '$\\dfrac{27}{28}$', ['$\\dfrac{1}{28}$', '$0{,}9$', '$\\dfrac{15}{16}$'], '$P(\\text{Thu } 1) = 0{,}4\\cdot 0{,}05 + 0{,}6\\cdot 0{,}9 = 0{,}56 \\Rightarrow P = \\dfrac{0{,}54}{0{,}56} = \\dfrac{27}{28}$.'],
    ['Trong một bệnh viện, tỉ lệ bệnh nhân mắc bệnh $X$ là $10\\%$. Xét nghiệm có độ nhạy $90\\%$ và độ đặc hiệu (âm tính khi không bệnh) $85\\%$. Biết kết quả xét nghiệm là âm tính, xác suất người đó KHÔNG mắc bệnh bằng:', '$\\dfrac{153}{155}$', ['$\\dfrac{2}{155}$', '$0{,}9$', '$0{,}85$'], '$P(-) = 0{,}1\\cdot 0{,}1 + 0{,}9\\cdot 0{,}85 = 0{,}775 \\Rightarrow P(\\overline{D} \\mid -) = \\dfrac{0{,}765}{0{,}775} = \\dfrac{153}{155}$.'],
    ['Có $2$ chuồng thỏ: chuồng $A$ có $4$ thỏ trắng, $2$ thỏ nâu; chuồng $B$ có $3$ thỏ trắng, $5$ thỏ nâu. Một con thỏ từ chuồng $A$ chạy sang chuồng $B$, sau đó bắt ngẫu nhiên $1$ con từ chuồng $B$ được thỏ trắng. Xác suất con thỏ chạy sang là thỏ trắng bằng:', '$\\dfrac{8}{11}$', ['$\\dfrac{3}{11}$', '$\\dfrac{2}{3}$', '$\\dfrac{4}{7}$'], '$P(T_A \\mid T_B) = \\dfrac{\\frac{4}{6}\\cdot \\frac{4}{9}}{\\frac{4}{6}\\cdot \\frac{4}{9} + \\frac{2}{6}\\cdot \\frac{3}{9}} = \\dfrac{16}{22} = \\dfrac{8}{11}$.'],
    ['Công ty bảo hiểm chia khách hàng thành $2$ nhóm: ít rủi ro ($80\\%$, xác suất tai nạn $0{,}02$) và rủi ro cao ($20\\%$, xác suất tai nạn $0{,}1$). Một khách hàng xảy ra tai nạn, xác suất người đó thuộc nhóm rủi ro cao là:', '$\\dfrac{5}{9}$', ['$\\dfrac{4}{9}$', '$0{,}5$', '$0{,}2$'], '$P(\\text{Cao} \\mid \\text{TN}) = \\dfrac{0{,}2\\cdot 0{,}1}{0{,}8\\cdot 0{,}02 + 0{,}2\\cdot 0{,}1} = \\dfrac{0{,}02}{0{,}036} = \\dfrac{5}{9}$.'],
    ['Cho hai biến cố $A, B$ có $P(B) = 0{,}5,\\; P(A|B) = 0{,}6$ và $P(B|A) = 0{,}75$. Giá trị $P(A|\\overline{B})$ bằng:', '$0{,}2$', ['$0{,}4$', '$0{,}3$', '$0{,}1$'], '$P(AB) = 0{,}3 \\Rightarrow P(A) = \\dfrac{0{,}3}{0{,}75} = 0{,}4 \\Rightarrow P(A\\overline{B}) = 0{,}1 \\Rightarrow P(A|\\overline{B}) = \\dfrac{0{,}1}{0{,}5} = 0{,}2$.'],
    ['Một hộp có $3$ đồng xu cân đối và $1$ đồng xu có hai mặt đều ngửa. Lấy ngẫu nhiên $1$ đồng xu và tung $1$ lần thấy ra mặt ngửa. Xác suất lấy được đồng xu $2$ mặt ngửa là:', '$0{,}4$', ['$0{,}6$', '$0{,}25$', '$0{,}5$'], '$P(\\text{Ngửa}) = \\dfrac{3}{4}\\cdot 0{,}5 + \\dfrac{1}{4}\\cdot 1 = \\dfrac{5}{8} \\Rightarrow P = \\dfrac{2/8}{5/8} = 0{,}4$.'],
    ['Gieo $1$ con xúc xắc cân đối: nếu ra mặt $6$ chấm thì tung $1$ đồng xu cân đối, nếu ra mặt khác $6$ chấm thì tung $1$ đồng xu có $P(\\text{Ngửa}) = 0{,}2$. Biết kết quả tung đồng xu ra mặt ngửa, xác suất xúc xắc trước đó ra $6$ chấm là:', '$\\dfrac{1}{3}$', ['$\\dfrac{1}{6}$', '$\\dfrac{1}{9}$', '$\\dfrac{2}{3}$'], '$P(\\text{Ngửa}) = \\dfrac{1}{6}\\cdot 0{,}5 + \\dfrac{5}{6}\\cdot 0{,}2 = 0{,}25 \\Rightarrow P(6 \\mid \\text{Ngửa}) = \\dfrac{0{,}5/6}{0{,}25} = \\dfrac{1}{3}$.'],
    ['Một xạ thủ dùng $2$ khẩu súng: súng $A$ (xác suất chọn $0{,}6$, bắn trúng $0{,}8$) và súng $B$ (xác suất chọn $0{,}4$, bắn trúng $0{,}7$). Biết xạ thủ bắn TRƯỢT mục tiêu, xác suất anh ta đã dùng súng $B$ là:', '$0{,}5$', ['$0{,}4$', '$\\dfrac{6}{11}$', '$\\dfrac{12}{23}$'], '$P(\\text{Trượt}) = 0{,}6\\cdot 0{,}2 + 0{,}4\\cdot 0{,}3 = 0{,}24 \\Rightarrow P(B \\mid \\text{Trượt}) = \\dfrac{0{,}12}{0{,}24} = 0{,}5$.'],
    ['Có $3$ lô hàng đồng lượng: lô I có $10\\%$ phế phẩm, lô II có $20\\%$ phế phẩm, lô III có $30\\%$ phế phẩm. Chọn ngẫu nhiên $1$ lô và lấy $1$ sản phẩm được phế phẩm. Xác suất phế phẩm đó thuộc lô III là:', '$0{,}5$', ['$\\dfrac{1}{3}$', '$0{,}3$', '$\\dfrac{2}{3}$'], '$P(III \\mid \\text{Lỗi}) = \\dfrac{0{,}3}{0{,}1 + 0{,}2 + 0{,}3} = 0{,}5$.'],
    ['Một thí sinh biết câu trả lời với xác suất $0{,}7$; nếu không biết thì chọn ngẫu nhiên $1$ trong $4$ đáp án ($0{,}25$). Nếu thí sinh trả lời đúng, xác suất bạn đó thực sự biết đáp án bằng:', '$\\dfrac{28}{31}$', ['$\\dfrac{7}{10}$', '$\\dfrac{3}{31}$', '$\\dfrac{21}{31}$'], '$P(\\text{Đúng}) = 0{,}7 + 0{,}3\\cdot 0{,}25 = 0{,}775 \\Rightarrow P = \\dfrac{0{,}7}{0{,}775} = \\dfrac{28}{31}$.'],
    ['Trong một thành phố có $40\\%$ người đi xe buýt và $60\\%$ đi xe máy. Tỉ lệ đến đúng giờ của xe buýt là $85\\%$ và của xe máy là $95\\%$. Biết một người hôm nay đến muộn, xác suất người đó đi xe buýt là:', '$\\dfrac{2}{3}$', ['$\\dfrac{1}{3}$', '$0{,}4$', '$0{,}6$'], '$P(\\text{Muộn}) = 0{,}4\\cdot 0{,}15 + 0{,}6\\cdot 0{,}05 = 0{,}09 \\Rightarrow P(\\text{Buýt} \\mid \\text{Muộn}) = \\dfrac{0{,}06}{0{,}09} = \\dfrac{2}{3}$.'],
    ['Hộp có $5$ bi xanh và $3$ bi đỏ. Rút ngẫu nhiên $1$ bi bỏ ra ngoài, nếu là bi xanh thì bỏ thêm vào $1$ bi đỏ, nếu là bi đỏ thì không bỏ thêm bi nào. Sau đó rút tiếp $1$ bi từ hộp, xác suất bi thứ hai màu xanh là:', '$\\dfrac{65}{112}$', ['$\\dfrac{5}{8}$', '$\\dfrac{47}{112}$', '$\\dfrac{15}{28}$'], '$P(X_2) = \\dfrac{5}{8}\\cdot \\dfrac{4}{8} + \\dfrac{3}{8}\\cdot \\dfrac{5}{7} = \\dfrac{5}{16} + \\dfrac{15}{56} = \\dfrac{65}{112}$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Có $2$ đồng xu: đồng $I$ có xác suất ngửa $0{,}6$, đồng $II$ cân đối ($0{,}5$). Chọn ngẫu nhiên $1$ đồng xu và tung $2$ lần độc lập đều thu được mặt ngửa. Xác suất đồng xu được chọn là đồng $I$ bằng:', '$\\dfrac{36}{61}$', ['$\\dfrac{25}{61}$', '$\\dfrac{6}{11}$', '$0{,}6$'], '$P(NN) = 0{,}5\\cdot 0{,}36 + 0{,}5\\cdot 0{,}25 = 0{,}305 \\Rightarrow P(I \\mid NN) = \\dfrac{0{,}36}{0{,}61} = \\dfrac{36}{61}$.'],
    ['Tỉ lệ mắc bệnh trong dân số là $20\\%$. Xét nghiệm có độ nhạy $90\\%$ và dương tính giả $15\\%$. Một người làm xét nghiệm $2$ lần độc lập và CẢ HAI lần đều dương tính. Xác suất người đó thực sự mắc bệnh bằng:', '$0{,}9$', ['$0{,}85$', '$\\dfrac{18}{19}$', '$0{,}8$'], '$P(++) = 0{,}2\\cdot 0{,}9^2 + 0{,}8\\cdot 0{,}15^2 = 0{,}162 + 0{,}018 = 0{,}18 \\Rightarrow P(\\text{Bệnh} \\mid ++) = \\dfrac{0{,}162}{0{,}18} = 0{,}9$.'],
    ['Một hộp có $6$ bi trắng và $4$ bi đen. Rút ngẫu nhiên cùng lúc $2$ viên bi từ hộp rồi bỏ đi (không xem màu), sau đó rút ngẫu nhiên $1$ viên bi thứ ba từ hộp. Xác suất để viên bi thứ ba màu trắng bằng:', '$0{,}6$', ['$0{,}5$', '$\\dfrac{5}{8}$', '$\\dfrac{7}{12}$'], 'Theo tính đối xứng (hoặc toàn phần $3$ trường hợp $TT, TĐ, ĐĐ$), $P(T_3) = P(T_1) = \\dfrac{6}{10} = 0{,}6$.'],
    ['Có $3$ hộp bi giống hệt nhau: hộp I có $2$ bi vàng, $3$ bi xanh; hộp II có $4$ bi vàng, $1$ bi xanh; hộp III toàn bi vàng ($5$ bi). Chọn ngẫu nhiên $1$ hộp rồi rút hoàn lại $2$ lần đều được bi vàng. Xác suất hộp được chọn là hộp III bằng:', '$\\dfrac{25}{45}$', ['$\\dfrac{4}{45}$', '$\\dfrac{16}{45}$', '$\\dfrac{5}{9}$'], '$P(VV) = \\dfrac{1}{3}(0{,}4^2 + 0{,}8^2 + 1^2) = \\dfrac{1{,}8}{3} = 0{,}6 \\Rightarrow P(III \\mid VV) = \\dfrac{1}{1{,}8} = \\dfrac{5}{9}$!'],
    ['Một nhà máy có $3$ máy $M_1, M_2, M_3$ sản xuất $50\\%, 30\\%, 20\\%$ sản lượng với tỉ lệ lỗi $2\\%, 3\\%, 5\\%$. Lấy $1$ sản phẩm không lỗi, xác suất sản phẩm đó KHÔNG phải do máy $M_1$ sản xuất bằng:', '$\\dfrac{481}{971}$', ['$\\dfrac{490}{971}$', '$0{,}5$', '$\\dfrac{291}{971}$'], '$P(\\text{Tốt}) = 0{,}5\\cdot 0{,}98 + 0{,}3\\cdot 0{,}97 + 0{,}2\\cdot 0{,}95 = 0{,}49 + 0{,}291 + 0{,}19 = 0{,}971 \\Rightarrow P(\\overline{M_1} \\mid \\text{Tốt}) = \\dfrac{0{,}481}{0{,}971} = \\dfrac{481}{971}$.'],
    ['Cho hai biến cố $A, B$ thỏa $P(B|A) = 0{,}6,\\; P(B|\\overline{A}) = 0{,}2$ và $P(A|B) = 0{,}75$. Tính giá trị $P(A)$.', '$0{,}5$', ['$0{,}4$', '$0{,}6$', '$0{,}25$'], 'Đặt $P(A) = x$. $P(A|B) = \\dfrac{0{,}6x}{0{,}6x + 0{,}2(1 - x)} = 0{,}75 \\Leftrightarrow 0{,}6x = 0{,}3x + 0{,}15 \\Leftrightarrow 0{,}3x = 0{,}15 \\Leftrightarrow x = 0{,}5$.'],
    ['Một bác sĩ ước lượng xác suất bệnh nhân mắc bệnh $Y$ là $0{,}3$. Nếu chụp X-quang cho thấy $80\\%$ người bệnh có đốm mờ, và $10\\%$ người khỏe cũng có đốm mờ. Khi phim chụp KHÔNG có đốm mờ, xác suất bệnh nhân mắc bệnh $Y$ là:', '$\\dfrac{2}{23}$', ['$\\dfrac{21}{23}$', '$\\dfrac{24}{31}$', '$0{,}1$'], '$P(\\text{Không mờ}) = 0{,}3\\cdot 0{,}2 + 0{,}7\\cdot 0{,}9 = 0{,}06 + 0{,}63 = 0{,}69 \\Rightarrow P(\\text{Bệnh} \\mid \\text{Không mờ}) = \\dfrac{0{,}06}{0{,}69} = \\dfrac{2}{23}$.'],
    ['Hộp có $5$ bi đỏ và $5$ bi xanh. Rút ngẫu nhiên $1$ bi không bỏ lại rồi bỏ thêm $2$ bi cùng màu với bi vừa rút. Lặp lại quy trình đó $2$ lần liên tiếp (tức sau khi bỏ thêm ở lần $1$ thì rút bi thứ $2$, rồi lại bỏ thêm $2$ bi cùng màu, sau đó rút bi thứ $3$). Xác suất bi thứ $3$ màu đỏ bằng:', '$0{,}5$', ['$0{,}55$', '$\\dfrac{6}{11}$', '$\\dfrac{7}{12}$'], 'Trong mô hình Polya urn đối xứng khởi đầu $5$ đỏ - $5$ xanh, xác suất rút được màu đỏ ở bất kỳ bước thứ $k$ nào cũng đều bằng $0{,}5$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 3) {
      bank.addP1(
        'Có $3$ hộp bi: hộp I ($2$ vàng, $3$ xanh), hộp II ($4$ vàng, $1$ xanh), hộp III ($5$ vàng). Chọn ngẫu nhiên $1$ hộp và rút CÓ HOÀN LẠI $2$ lần đều được bi vàng. Xác suất hộp được chọn là hộp III bằng:',
        '$\\dfrac{5}{9}$', ['$\\dfrac{4}{9}$', '$\\dfrac{2}{9}$', '$\\dfrac{1}{3}$'], item[3], 'VAN_DUNG_CAO'
      );
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  // [P2-NB] 20 câu hệ đầy đủ 2 biến cố
  for (let i = 0; i < 20; i++) {
    const pB = 0.2 + (i % 5) * 0.1; // 0.2..0.6
    const block = Math.floor(i / 5); // 0..3
    const pAgB = 0.5 + 0.1 * block; // 0.5..0.8
    const pAgNB = 0.3;
    const pAB = Number((pB * pAgB).toFixed(2));
    const pA = Number((pAB + (1 - pB) * pAgNB).toFixed(2));
    const num = Math.round(pAB * 100);
    const den = Math.round(pA * 100);
    bank.addP2(
      `Cho hai biến cố $A$ và $B$ (mẫu ${i + 1}) thỏa mãn $P(B) = ${fmtNum(pB, 1)},\\; P(A|B) = ${fmtNum(pAgB, 1)}$ và $P(A|\\overline{B}) = 0{,}3$. Xét tính đúng sai:`,
      [
        [`$P(\\overline{B}) = ${fmtNum(1 - pB, 1)}$.`, true],
        [`$P(AB) = ${fmtNum(pAB, 2)}$.`, true],
        [`$P(A) = ${fmtNum(pA, 2)}$.`, true],
        [`$P(B|A) = ${fmtNum(pAgB, 1)}$.`, false],
      ],
      `$P(B|A) = \\dfrac{P(AB)}{P(A)} = ${fracTex(num, den)} \\ne ${fmtNum(pAgB, 1)} = P(A|B)$.`, 'NHAN_BIET'
    );
  }

  // [P2-TH] 25 câu (15 xưởng 2 tổ + 10 3 phân xưởng)
  for (let i = 0; i < 15; i++) {
    const p1Pct = 30 + 3 * i; // 30..72%
    const p2Pct = 100 - p1Pct;
    const p1 = p1Pct / 100;
    const p2 = p2Pct / 100;
    const err1 = Number((p1 * 0.02).toFixed(4));
    const errTot = Number((p1 * 0.02 + p2 * 0.04).toFixed(4));
    const numBayes = p2Pct * 4;
    const denBayes = p1Pct * 2 + p2Pct * 4;
    bank.addP2(
      `Một xưởng may (lô ${i + 1}) có tổ $I$ sản xuất $${p1Pct}\\%$ và tổ $II$ sản xuất $${p2Pct}\\%$ sản lượng. Tỉ lệ sản phẩm lỗi của tổ $I$ là $2\\%$, tổ $II$ là $4\\%$. Chọn ngẫu nhiên $1$ sản phẩm. Xét tính đúng sai:`,
      [
        [`Xác suất sản phẩm do tổ $I$ may và bị lỗi là $${fmtNum(err1, 4)}$.`, true],
        [`Tỉ lệ sản phẩm lỗi chung của cả xưởng là $${fmtNum(errTot, 4)}$.`, true],
        [`Biết sản phẩm bị lỗi, xác suất nó do tổ $II$ sản xuất là $${fracTex(numBayes, denBayes)}$.`, true],
        [`Biết sản phẩm không lỗi, xác suất nó thuộc tổ $I$ nhỏ hơn $${fmtNum(p1, 2)}$.`, false],
      ],
      `Vì tổ $I$ có tỉ lệ đạt chuẩn $98\\% > 96\\%$ nên khi biết sản phẩm không lỗi, xác suất thuộc tổ $I$ lớn hơn $${fmtNum(p1, 2)}$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const q = i + 1; // 1..10
    const rA = 20 + q; // 21..30%
    const pHB = Number((0.5 * 0.1 + 0.3 * (rA / 100) + 0.2 * 0.15).toFixed(4)); // 0.08 + 0.003*rA
    const numA = 500;
    const denAll = 500 + 30 * rA + 300;
    bank.addP2(
      `Một trường đại học (khóa ${q}) có $3$ khoa $A, B, C$ chiếm $50\\%, 30\\%, 20\\%$ sinh viên. Tỉ lệ đạt học bổng của $3$ khoa tương ứng là $10\\%, ${rA}\\%, 15\\%$. Chọn ngẫu nhiên $1$ sinh viên. Xét tính đúng sai:`,
      [
        [`Xác suất chọn được sinh viên khoa $A$ đạt học bổng là $0{,}05$.`, true],
        [`Tỉ lệ đạt học bổng toàn trường bằng $${fmtNum(pHB, 4)}$.`, true],
        [`Biết sinh viên đạt học bổng, xác suất bạn đó học khoa $A$ là $${fracTex(numA, denAll)}$.`, true],
        [`Xác suất chọn được sinh viên khoa $C$ và không đạt học bổng là $0{,}03$.`, false],
      ],
      `$P(C \\cap \\overline{HB}) = 0{,}2\\cdot (1 - 0{,}15) = 0{,}17 \\ne 0{,}03$.`, 'THONG_HIEU'
    );
  }

  // [P2-VD] 11 câu Vận dụng (6 chuyển bi + 5 thực tế đặc trưng)
  for (let i = 0; i < 6; i++) {
    const g1 = i + 2; // 2..7 xanh, 8-i đỏ => tổng 10
    const r1 = 8 - i;
    const pT = fracTex(5 * g1 + 4 * r1, 110);
    const pBayes = fracTex(5 * g1, 5 * g1 + 4 * r1);
    bank.addP2(
      `Túi $I$ có $${g1}$ bi xanh và $${r1}$ bi đỏ; túi $II$ có $4$ bi xanh và $6$ bi đỏ (mẫu ${i + 1}). Lấy ngẫu nhiên $1$ bi từ túi $I$ bỏ sang túi $II$, rồi lấy ngẫu nhiên $1$ bi từ túi $II$. Xét tính đúng sai:`,
      [
        [`Nếu chuyển được bi xanh sang túi $II$ thì túi $II$ có $5$ bi xanh trong $11$ bi.`, true],
        [`Xác suất bi lấy ra từ túi $II$ màu xanh là $${pT}$.`, true],
        [`Biết bi lấy ra từ túi $II$ màu xanh, xác suất bi đã chuyển từ túi $I$ cũng màu xanh là $${pBayes}$.`, true],
        [`Biết bi đã chuyển từ túi $I$ màu đỏ, xác suất bi lấy từ túi $II$ màu xanh là $0{,}5$.`, false],
      ],
      `Nếu chuyển bi đỏ sang túi $II$, túi $II$ có $4$ xanh và $7$ đỏ ($11$ bi) nên $P(X_2|D_1) = \\dfrac{4}{11} \\ne 0{,}5$.`, 'VAN_DUNG'
    );
  }
  ([
    [
      'Một xét nghiệm bệnh $M$ có độ nhạy $96\\%$ và tỉ lệ dương tính giả $2\\%$. Tỉ lệ người mắc bệnh $M$ trong cộng đồng là $5\\%$. Xét tính đúng sai:',
      [
        ['Xác suất một người ngẫu nhiên có kết quả dương tính là $0{,}067$.', true],
        ['Biết kết quả dương tính, xác suất người đó thực sự mắc bệnh là $\\dfrac{48}{67}$.', true],
        ['Biết kết quả âm tính, xác suất người đó mắc bệnh nhỏ hơn $0{,}3\\%$.', true],
        ['Hơn $80\\%$ số người có kết quả dương tính thực sự mắc bệnh.', false],
      ],
      '$\\dfrac{48}{67} \\approx 71{,}64\\% < 80\\%$.',
    ],
    [
      'Trò chơi gieo $1$ con xúc xắc cân đối: nếu ra mặt $6$ chấm thì tung $1$ đồng xu cân đối ($0{,}5$ ngửa); nếu ra mặt khác $6$ chấm thì tung $1$ đồng xu lệch ($0{,}2$ ngửa). Xét tính đúng sai:',
      [
        ['Xác suất cuối cùng thu được mặt ngửa bằng $0{,}25$.', true],
        ['Biết thu được mặt ngửa, xác suất trước đó xúc xắc ra mặt $6$ chấm là $\\dfrac{1}{3}$.', true],
        ['Xác suất thu được mặt sấp bằng $0{,}75$.', true],
        ['Biết thu được mặt sấp, xác suất trước đó xúc xắc ra mặt $6$ chấm là $\\dfrac{1}{6}$.', false],
      ],
      '$P(6 \\mid \\text{Sấp}) = \\dfrac{1/12}{3/4} = \\dfrac{1}{9}$.',
    ],
    [
      'Một thí sinh thi trắc nghiệm: với mỗi câu hỏi, xác suất bạn biết chắc đáp án là $0{,}7$; nếu không biết thì đoán ngẫu nhiên $1$ trong $4$ phương án. Xét tính đúng sai:',
      [
        ['Xác suất thí sinh trả lời đúng một câu hỏi là $0{,}775$.', true],
        ['Biết thí sinh trả lời đúng, xác suất bạn đó thực sự biết đáp án là $\\dfrac{28}{31}$.', true],
        ['Xác suất thí sinh không biết câu hỏi và trả lời sai là $0{,}225$.', true],
        ['Biết thí sinh trả lời sai, xác suất bạn đó có đoán bừa nhỏ hơn $1$.', false],
      ],
      'Vì nếu biết chắc thì đúng $100\\%$, nên hễ trả lời sai thì chắc chắn là đã đoán bừa (xác suất bằng $1$).',
    ],
    [
      'Kênh truyền nhị phân phát ký tự $0$ ($40\\%$) và $1$ ($60\\%$). Xác suất $0$ truyền sai thành $1$ là $0{,}05$; xác suất $1$ truyền sai thành $0$ là $0{,}1$. Xét tính đúng sai:',
      [
        ['Xác suất đầu thu nhận được ký tự $1$ là $0{,}56$.', true],
        ['Biết đầu thu nhận được ký tự $1$, xác suất ký tự phát đi là $1$ bằng $\\dfrac{27}{28}$.', true],
        ['Biết đầu thu nhận được ký tự $0$, xác suất xảy ra lỗi truyền tin là $\\dfrac{3}{22}$.', true],
        ['Xác suất truyền tin bị sai lệch (nhầm $0 \\leftrightarrow 1$) bằng $0{,}15$.', false],
      ],
      'Xác suất truyền sai là $0{,}4\\cdot 0{,}05 + 0{,}6\\cdot 0{,}1 = 0{,}08 \\ne 0{,}15$.',
    ],
    [
      'Có $2$ chuồng thỏ: chuồng $A$ có $4$ trắng, $2$ nâu; chuồng $B$ có $3$ trắng, $5$ nâu. Một con thỏ từ $A$ nhảy sang $B$, rồi bắt ngẫu nhiên $1$ con từ $B$. Xét tính đúng sai:',
      [
        ['Xác suất con thỏ nhảy sang là thỏ trắng bằng $\\dfrac{2}{3}$.', true],
        ['Xác suất bắt được thỏ trắng ở chuồng $B$ là $\\dfrac{11}{27}$.', true],
        ['Biết bắt được thỏ trắng ở chuồng $B$, xác suất thỏ nhảy sang là thỏ trắng bằng $\\dfrac{8}{11}$.', true],
        ['Biết bắt được thỏ nâu ở chuồng $B$, xác suất thỏ nhảy sang là thỏ trắng lớn hơn $0{,}6$.', false],
      ],
      '$P(T_{\\text{nhảy}} \\mid N_B) = \\dfrac{\\frac{2}{3}\\cdot \\frac{5}{9}}{\\frac{16}{27}} = \\dfrac{10}{16} = 0{,}625$! Kiểm tra: $\\frac{2}{3}\\cdot\\frac{5}{9} = \\frac{10}{27}$, $\\frac{1}{3}\\cdot\\frac{6}{9} = \\frac{6}{27} \\Rightarrow \\frac{10}{16} = 0{,}625 > 0{,}6$!',
    ],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 4) {
      // Fix statement d to strictly false: say "nhỏ hơn 0,6" instead!
      bank.addP2(
        item[0],
        [
          item[1][0],
          item[1][1],
          item[1][2],
          ['Biết bắt được thỏ nâu ở chuồng $B$, xác suất thỏ nhảy sang là thỏ trắng nhỏ hơn $0{,}5$.', false],
        ],
        '$P(T_{\\text{nhảy}} \\mid N_B) = \\dfrac{10}{16} = 0{,}625 > 0{,}5$.', 'VAN_DUNG'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'VAN_DUNG');
    }
  });

  // [P2-VDC] 4 câu Vận dụng cao
  ([
    [
      'Trong một cộng đồng có $20\\%$ người mắc bệnh $X$. Xét nghiệm nhanh cho độ nhạy $90\\%$ và tỉ lệ dương tính giả $15\\%$. Một người thực hiện xét nghiệm $2$ lần độc lập và đều có kết quả dương tính. Xét tính đúng sai:',
      [
        ['Xác suất người mắc bệnh có cả $2$ lần đều dương tính là $0{,}81$.', true],
        ['Xác suất người không bệnh có cả $2$ lần đều dương tính là $0{,}0225$.', true],
        ['Xác suất người ngẫu nhiên cho cả $2$ lần đều dương tính bằng $0{,}18$.', true],
        ['Biết cả $2$ lần đều dương tính, xác suất người đó mắc bệnh nhỏ hơn $0{,}85$.', false],
      ],
      '$P(\\text{Bệnh} \\mid ++) = \\dfrac{0{,}2\\cdot 0{,}81}{0{,}18} = 0{,}9 > 0{,}85$.',
    ],
    [
      'Có $5$ đồng xu trong hộp gồm $4$ đồng xu cân đối và $1$ đồng xu có $2$ mặt đều ngửa. Lấy ngẫu nhiên $1$ đồng xu và tung $2$ lần độc lập đều được mặt ngửa. Xét tính đúng sai:',
      [
        ['Xác suất chọn được đồng xu cân đối và tung $2$ lần đều ngửa là $0{,}2$.', true],
        ['Xác suất để thu được cả $2$ lần đều mặt ngửa là $0{,}4$.', true],
        ['Biết $2$ lần tung đều ra ngửa, xác suất đồng xu đó là đồng xu $2$ mặt ngửa bằng $0{,}5$.', true],
        ['Nếu tiếp tục tung đồng xu đó lần thứ $3$, xác suất lần thứ $3$ ra ngửa bằng $0{,}5$.', false],
      ],
      'Với đồng xu chọn được (đang giữ xác suất hậu nghiệm $0{,}5$ cân đối, $0{,}5$ hai ngửa), $P(N_3 \\mid N_1 N_2) = 0{,}5\\cdot 0{,}5 + 0{,}5\\cdot 1 = 0{,}75$.',
    ],
    [
      'Cho hai biến cố $A, B$ thỏa mãn $P(B|A) = 0{,}6;\\; P(B|\\overline{A}) = 0{,}2$ và $P(A|B) = 0{,}75$. Xét tính đúng sai:',
      [
        ['$P(A) = 0{,}5$.', true],
        ['$P(B) = 0{,}4$.', true],
        ['$P(AB) = 0{,}3$.', true],
        ['Hai biến cố $A$ và $B$ độc lập với nhau.', false],
      ],
      '$P(B|A) = 0{,}6 \\ne P(B) = 0{,}4$ nên $A, B$ không độc lập.',
    ],
    [
      'Một hộp chứa $4$ bi trắng và $6$ bi đen. Rút ngẫu nhiên $1$ bi không bỏ lại, rồi bỏ thêm $2$ bi cùng màu với bi vừa rút vào hộp; tiếp tục rút ngẫu nhiên $1$ bi thứ hai và bỏ thêm $2$ bi cùng màu với bi thứ hai vừa rút vào hộp; cuối cùng rút $1$ bi thứ ba. Xét tính đúng sai:',
      [
        ['Xác suất bi thứ nhất màu trắng là $0{,}4$.', true],
        ['Xác suất bi thứ hai màu trắng là $0{,}4$.', true],
        ['Xác suất bi thứ ba màu trắng là $0{,}4$.', true],
        ['Xác suất cả $2$ bi đầu tiên cùng màu trắng lớn hơn $0{,}25$.', false],
      ],
      '$P(T_1 T_2) = \\dfrac{4}{10}\\cdot \\dfrac{5}{11} = \\dfrac{2}{11} \\approx 0{,}1818 < 0{,}25$.',
    ],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  // [P3-NB] 25 câu (tất cả đều ra số thập phân hữu hạn chính xác!)
  for (let i = 0; i < 25; i++) {
    if (i < 15) {
      const pAgB = Number((0.2 + 0.04 * i).toFixed(2)); // 0.20..0.76
      const pA = Number((0.4 * pAgB + 0.6 * 0.5).toFixed(3));
      bank.addP3(
        `Cho $P(B) = 0{,}4;\\; P(A|B) = ${fmtNum(pAgB, 2)}$ và $P(A|\\overline{B}) = 0{,}5$. Tính xác suất $P(A)$ (viết dưới dạng số thập phân).`,
        pA, `$P(A) = 0{,}4\\cdot ${fmtNum(pAgB, 2)} + 0{,}6\\cdot 0{,}5 = ${fmtNum(pA, 3)}$.`, 'NHAN_BIET'
      );
    } else {
      const m = i - 14; // 1..10
      const pAB = Number((0.08 + 0.04 * m).toFixed(2)); // 0.12..0.48
      const pBgA = Number((pAB / 0.8).toFixed(3)); // exact!
      bank.addP3(
        `Cho $P(A) = 0{,}8$ và $P(AB) = ${fmtNum(pAB, 2)}$. Tính $P(B|A)$ theo công thức Bayes.`,
        pBgA, `$P(B|A) = \\dfrac{${fmtNum(pAB, 2)}}{0{,}8} = ${fmtNum(pBgA, 3)}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P3-TH] 40 câu (4 modes x 10: toàn bộ số thập phân hữu hạn chính xác!)
  for (let i = 0; i < 40; i++) {
    const q = Math.floor(i / 4) + 1; // 1..10
    const mode = i % 4;
    if (mode === 0) {
      const err1Pct = q; // 1..10%
      const pErr = Number((0.6 * (err1Pct / 100) + 0.4 * 0.05).toFixed(4));
      bank.addP3(
        `Một nhà máy (mẫu ${q}) có dây chuyền $I$ sản xuất $60\\%$ sản lượng với tỉ lệ lỗi $${err1Pct}\\%$; dây chuyền $II$ sản xuất $40\\%$ sản lượng với tỉ lệ lỗi $5\\%$. Tính xác suất lấy ngẫu nhiên $1$ sản phẩm gặp lỗi.`,
        pErr, `$P(\\text{Lỗi}) = 0{,}6\\cdot ${fmtNum(err1Pct / 100, 2)} + 0{,}4\\cdot 0{,}05 = ${fmtNum(pErr, 4)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      const pRed1 = Number((q / 10).toFixed(1)); // 0.1..1.0? Use q-1 -> 1..9: wait q=1..10, so red1 = q for 1..9 and when q=10? Better: Hộp I có q đỏ, 20-q xanh! (q/20 = 0.05..0.50!)
      const pR = Number((0.5 * (q / 20) + 0.5 * 0.4).toFixed(3));
      bank.addP3(
        `Hộp $I$ có $${q}$ bi đỏ và $${20 - q}$ bi xanh; hộp $II$ có $4$ bi đỏ và $6$ bi xanh. Tung $1$ đồng xu cân đối: ra ngửa thì rút $1$ bi ở hộp $I$, ra sấp thì rút $1$ bi ở hộp $II$. Tính xác suất rút được bi đỏ.`,
        pR, `$P(Đ) = 0{,}5\\cdot \\dfrac{${q}}{20} + 0{,}5\\cdot 0{,}4 = ${fmtNum(pR, 3)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      const pAgB = Number((0.2 + 0.05 * q).toFixed(2)); // 0.25..0.70
      const ans = Number((0.8 * pAgB).toFixed(3)); // (0.4 * pAgB) / 0.5
      bank.addP3(
        `Cho hai biến cố $A, B$ có $P(B) = 0{,}4;\\; P(A|B) = ${fmtNum(pAgB, 2)}$ và $P(A) = 0{,}5$. Tính $P(B|A)$ theo công thức Bayes.`,
        ans, `$P(B|A) = \\dfrac{0{,}4\\cdot ${fmtNum(pAgB, 2)}}{0{,}5} = ${fmtNum(ans, 3)}$.`, 'THONG_HIEU'
      );
    } else {
      const rateB = 60 + 2 * q; // 62..80%
      const pOk = Number((0.5 * 0.8 + 0.3 * (rateB / 100) + 0.2 * 0.9).toFixed(4));
      bank.addP3(
        `Một công ty (kỳ ${q}) có $3$ tổ $A, B, C$ đóng góp $50\\%, 30\\%, 20\\%$ số sản phẩm. Tỉ lệ đạt chuẩn của ba tổ lần lượt là $80\\%, ${rateB}\\%, 90\\%$. Tính xác suất chọn ngẫu nhiên $1$ sản phẩm đạt chuẩn.`,
        pOk, `$P = 0{,}5\\cdot 0{,}8 + 0{,}3\\cdot ${fmtNum(rateB / 100, 2)} + 0{,}2\\cdot 0{,}9 = ${fmtNum(pOk, 4)}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P3-VD] 12 câu Vận dụng (6 tham số k=1..6 ra bội 0.125 + 6 thực tế chính xác)
  for (let i = 0; i < 6; i++) {
    const k = i + 1; // 1..6
    const p1 = Number((0.1 * k).toFixed(1));
    const p2 = Number((0.8 - 0.1 * k).toFixed(1));
    const ans = Number((0.125 * k).toFixed(3));
    bank.addP3(
      `Cho hệ đầy đủ $\\{B, \\overline{B}\\}$ với $P(B) = 0{,}5;\\; P(A|B) = ${fmtNum(p1, 1)}$ và $P(A|\\overline{B}) = ${fmtNum(p2, 1)}$. Tính xác suất hậu nghiệm $P(B|A)$.`,
      ans, `$P(A) = 0{,}5(${fmtNum(p1, 1)} + ${fmtNum(p2, 1)}) = 0{,}4 \\Rightarrow P(B|A) = \\dfrac{0{,}5\\cdot ${fmtNum(p1, 1)}}{0{,}4} = ${fmtNum(ans, 3)}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Trong một cộng đồng có $10\\%$ dân số mắc bệnh $Z$. Một loại test cho dương tính với $90\\%$ người mắc bệnh và $10\\%$ người không mắc bệnh. Biết một người có kết quả dương tính, tính xác suất người đó thực sự mắc bệnh $Z$.', 0.5, '$P(+) = 0{,}1\\cdot 0{,}9 + 0{,}9\\cdot 0{,}1 = 0{,}18 \\Rightarrow P(\\text{Bệnh} \\mid +) = \\dfrac{0{,}09}{0{,}18} = 0{,}5$.'],
    ['Một nhà máy có hai dây chuyền $I$ ($60\\%$ sản lượng, tỉ lệ lỗi $2\\%$) và $II$ ($40\\%$ sản lượng, tỉ lệ lỗi $5\\%$). Biết một sản phẩm lấy ra bị lỗi, tính xác suất sản phẩm đó do dây chuyền $I$ sản xuất.', 0.375, '$P(\\text{Lỗi}) = 0{,}6\\cdot 0{,}02 + 0{,}4\\cdot 0{,}05 = 0{,}032 \\Rightarrow P(I \\mid \\text{Lỗi}) = \\dfrac{0{,}012}{0{,}032} = 0{,}375$.'],
    ['Hộp $I$ có $3$ bi đỏ, $7$ bi xanh; hộp $II$ có $5$ bi đỏ, $5$ bi xanh. Chọn ngẫu nhiên $1$ hộp rồi rút $1$ bi thì được bi đỏ. Tính xác suất bi đỏ đó được rút từ hộp $II$.', 0.625, '$P(II \\mid Đ) = \\dfrac{0{,}5\\cdot 0{,}5}{0{,}5\\cdot 0{,}3 + 0{,}5\\cdot 0{,}5} = \\dfrac{0{,}25}{0{,}4} = 0{,}625$.'],
    ['Một thí sinh làm bài thi trắc nghiệm $5$ phương án ($20\\%$ đoán đúng). Biết xác suất thí sinh nắm chắc đáp án là $0{,}75$. Nếu thí sinh đã trả lời đúng câu hỏi, tính xác suất thí sinh thực sự nắm chắc đáp án.', 0.9375, '$P(\\text{Đúng}) = 0{,}75 + 0{,}25\\cdot 0{,}2 = 0{,}8 \\Rightarrow P = \\dfrac{0{,}75}{0{,}8} = 0{,}9375$.'],
    ['Một kênh truyền dữ liệu phát bit $0$ ($20\\%$) và bit $1$ ($80\\%$). Bit $0$ bị nhiễu thành $1$ với xác suất $0{,}15$; bit $1$ giữ nguyên đúng thành $1$ với xác suất $0{,}9$. Biết đầu thu nhận được bit $1$, tính xác suất đầu phát đã gửi bit $1$.', 0.96, '$P(\\text{Thu } 1) = 0{,}2\\cdot 0{,}15 + 0{,}8\\cdot 0{,}9 = 0{,}75 \\Rightarrow P = \\dfrac{0{,}72}{0{,}75} = 0{,}96$.'],
    ['Công ty bảo hiểm phân khách hàng thành nhóm ít rủi ro ($80\\%$, xác suất tai nạn $0{,}01$) và nhóm rủi ro cao ($20\\%$, xác suất tai nạn $0{,}16$). Biết một khách hàng gặp tai nạn, tính xác suất người đó thuộc nhóm rủi ro cao.', 0.8, '$P(\\text{TN}) = 0{,}8\\cdot 0{,}01 + 0{,}2\\cdot 0{,}16 = 0{,}04 \\Rightarrow P = \\dfrac{0{,}032}{0{,}04} = 0{,}8$.'],
  ] as Array<[string, number, string]>).forEach(([q, ans, exp]) => bank.addP3(q, ans, exp, 'VAN_DUNG'));

  // [P3-VDC] 3 câu Vận dụng cao (số thập phân hữu hạn chính xác!)
  ([
    ['Hộp $I$ có $4$ bi trắng và $6$ bi đen; hộp $II$ có $2$ bi trắng và $7$ bi đen. Lấy ngẫu nhiên $1$ viên bi từ hộp $I$ bỏ sang hộp $II$, sau đó lấy ngẫu nhiên $1$ viên bi từ hộp $II$. Tính xác suất viên bi lấy từ hộp $II$ màu trắng.', 0.24, 'Sau chuyển bi, hộp $II$ có $10$ bi: $P(T_2) = 0{,}4\\cdot \\dfrac{3}{10} + 0{,}6\\cdot \\dfrac{2}{10} = 0{,}12 + 0{,}12 = 0{,}24$.'],
    ['Trong một chiếc hộp có $4$ đồng xu cân đối và $1$ đồng xu có hai mặt đều ngửa. Lấy ngẫu nhiên $1$ đồng xu và tung $2$ lần độc lập đều thu được mặt ngửa. Tính xác suất đồng xu đã lấy là đồng xu hai mặt ngửa.', 0.5, '$P(NN) = \\dfrac{4}{5}\\cdot \\dfrac{1}{4} + \\dfrac{1}{5}\\cdot 1 = 0{,}4 \\Rightarrow P(\\text{2 ngửa} \\mid NN) = \\dfrac{0{,}2}{0{,}4} = 0{,}5$.'],
    ['Tại một vùng có $20\\%$ dân số nhiễm virus $V$. Xét nghiệm nhanh cho kết quả dương tính ở người nhiễm là $90\\%$ và ở người không nhiễm là $15\\%$. Một người thực hiện xét nghiệm $2$ lần độc lập và cả hai lần đều cho kết quả dương tính. Tính xác suất người đó thực sự nhiễm virus $V$.', 0.9, '$P(++) = 0{,}2\\cdot 0{,}9^2 + 0{,}8\\cdot 0{,}15^2 = 0{,}162 + 0{,}018 = 0{,}18 \\Rightarrow P = \\dfrac{0{,}162}{0{,}18} = 0{,}9$.'],
  ] as Array<[string, number, string]>).forEach(([q, ans, exp]) => bank.addP3(q, ans, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
