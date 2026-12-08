import { GeneratedQuestion, LessonBank, fmtNum, fracTex, graphTag } from './helpers.ts';

export function lesson18Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(18);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 25 câu công thức P(A|B), quy tắc nhân xác suất, biến cố độc lập
  for (let i = 0; i < 25; i++) {
    const mode = i % 5;
    const q = Math.floor(i / 5) + 1; // 1..5
    if (mode === 0) {
      bank.addP1(
        `Cho hai biến cố $A$ và $B$ với $P(B) > 0$ (mẫu ${q}). Công thức tính xác suất có điều kiện $P(A|B)$ là:`,
        `$P(A|B) = \\dfrac{P(AB)}{P(B)}$`,
        [`$P(A|B) = \\dfrac{P(AB)}{P(A)}$`, `$P(A|B) = \\dfrac{P(A)}{P(B)}$`, `$P(A|B) = P(A)\\cdot P(B)$`],
        `Theo định nghĩa xác suất có điều kiện: $P(A|B) = \\dfrac{P(AB)}{P(B)}$.`, 'NHAN_BIET'
      );
    } else if (mode === 1) {
      const pAB = 0.05 * q + 0.05; // 0.1, 0.15, 0.2, 0.25, 0.3
      const pB = 0.5;
      const ans = pAB / pB; // 0.2..0.6
      bank.addP1(
        `Cho $P(B) = 0{,}5$ và $P(AB) = ${fmtNum(pAB, 2)}$. Xác suất có điều kiện $P(A|B)$ bằng:`,
        `$${fmtNum(ans, 2)}$`, [`$${fmtNum(pAB, 2)}$`, `$${fmtNum(ans + 0.1, 2)}$`, `$${fmtNum(pB - pAB, 2)}$`],
        `$P(A|B) = \\dfrac{${fmtNum(pAB, 2)}}{0{,}5} = ${fmtNum(ans, 2)}$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      const pB = 0.2 + 0.1 * q; // 0.3..0.7
      const pAgB = 0.4;
      const pAB = pB * pAgB;
      bank.addP1(
        `Cho $P(B) = ${fmtNum(pB, 1)}$ và $P(A|B) = 0{,}4$. Xác suất $P(AB)$ bằng:`,
        `$${fmtNum(pAB, 2)}$`, [`$${fmtNum(pB + pAgB, 2)}$`, `$${fmtNum(pAgB / pB, 2)}$`, `$${fmtNum(pAB + 0.2, 2)}$`],
        `Theo công thức nhân xác suất: $P(AB) = P(B)\\cdot P(A|B) = ${fmtNum(pB, 1)}\\cdot 0{,}4 = ${fmtNum(pAB, 2)}$.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      const pA = 0.3 + 0.1 * (q - 1); // 0.3..0.7
      const pB = 0.5;
      bank.addP1(
        `Cho hai biến cố độc lập $A$ và $B$ với $P(A) = ${fmtNum(pA, 1)}$ và $P(B) = 0{,}5$. Giá trị $P(A|B)$ bằng:`,
        `$${fmtNum(pA, 1)}$`, [`$0{,}5$`, `$${fmtNum(pA * pB, 2)}$`, `$${fmtNum(1 - pA, 1)}$`],
        `Vì $A$ và $B$ độc lập nên $P(A|B) = P(A) = ${fmtNum(pA, 1)}$.`, 'NHAN_BIET'
      );
    } else {
      const pAgB = 0.15 * q; // 0.15..0.75
      bank.addP1(
        `Nếu biết $P(A|B) = ${fmtNum(pAgB, 2)}$ (với $P(B) > 0$), giá trị của $P(\\overline{A}|B)$ bằng:`,
        `$${fmtNum(1 - pAgB, 2)}$`, [`$${fmtNum(pAgB, 2)}$`, `$${fmtNum(1 + pAgB, 2)}$`, `$${fmtNum(pAgB / 2, 3)}$`],
        `$P(\\overline{A}|B) = 1 - P(A|B) = 1 - ${fmtNum(pAgB, 2)} = ${fmtNum(1 - pAgB, 2)}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-2] 25 câu đọc bảng chéo 2x2 và biểu đồ Venn (học sinh CLB, giới tính, kiểm định)
  for (let i = 0; i < 15; i++) {
    const a = 10 + i * 2;
    const b = 20;
    const c = 15;
    const d = 15;
    const tot = a + b + c + d;
    if (i % 3 === 0) {
      // Cho bảng 2x2: Nam đạt a, Nam trượt b, Nữ đạt c, Nữ trượt d => chọn được Nam, XS Đạt
      bank.addP1(
        `Thống kê kết quả kiểm tra của lớp (bảng ${i + 1}): có $${a}$ nam đạt, $${b}$ nam chưa đạt, $${c}$ nữ đạt, $${d}$ nữ chưa đạt. Chọn ngẫu nhiên một học sinh, biết người đó là nam. Xác suất học sinh đó đạt yêu cầu là:`,
        `$${fracTex(a, a + b)}$`, [`$${fracTex(a, tot)}$`, `$${fracTex(a, a + c)}$`, `$${fracTex(b, a + b)}$`],
        `$P(\\text{Đạt} \\mid \\text{Nam}) = \\dfrac{${a}}{${a} + ${b}} = ${fracTex(a, a + b).replace(/^\$|\$$/g, '')}$.`, 'NHAN_BIET'
      );
    } else if (i % 3 === 1) {
      // Biết Đạt, XS là Nữ
      bank.addP1(
        `Thống kê lớp học (mẫu ${i + 1}): $${a}$ nam đạt, $${b}$ nam chưa đạt, $${c}$ nữ đạt, $${d}$ nữ chưa đạt. Chọn một học sinh đạt yêu cầu, xác suất người đó là nữ bằng:`,
        `$${fracTex(c, a + c)}$`, [`$${fracTex(c, c + d)}$`, `$${fracTex(c, tot)}$`, `$${fracTex(a, a + c)}$`],
        `$P(\\text{Nữ} \\mid \\text{Đạt}) = \\dfrac{${c}}{${a} + ${c}} = ${fracTex(c, a + c)}$.`, 'NHAN_BIET'
      );
    } else {
      // Venn diagram: onlyA, AB, onlyB, outside
      const onlyA = 12 + i;
      const AB = 8;
      const onlyB = 10;
      const out = 10;
      const tag = graphTag({
        kind: 'venn',
        venn: {
          universeLabel: `n(Ω)=${onlyA + AB + onlyB + out}`,
          sets: [{ label: 'Toán', color: '#2563eb' }, { label: 'Lý', color: '#16a34a' }],
          regions: { onlyA, AB, onlyB, outside: out },
        },
        caption: `Sơ đồ Venn học sinh thích Toán và Lý`,
      });
      bank.addP1(
        `Quan sát sơ đồ Venn thống kê học sinh thích Toán ($A$) và Lý ($B$):${tag}Chọn ngẫu nhiên một học sinh thích Toán. Xác suất học sinh đó cũng thích Lý là:`,
        `$${fracTex(AB, onlyA + AB)}$`, [`$${fracTex(AB, onlyA + AB + onlyB + out)}$`, `$${fracTex(AB, onlyB + AB)}$`, `$${fracTex(onlyA, onlyA + AB)}$`],
        `Số học sinh thích Toán là $${onlyA} + ${AB} = ${onlyA + AB}$, trong đó $${AB}$ bạn thích cả Lý.`, 'NHAN_BIET'
      );
    }
  }
  for (let i = 0; i < 10; i++) {
    const nA = 4 + i;
    const nB = 6;
    const total = nA + nB;
    // Bốc 2 bi không hoàn lại: lần 1 xanh (nA), xác suất lần 2 xanh
    bank.addP1(
      `Một hộp có $${nA}$ viên bi xanh và $${nB}$ viên bi đỏ (lô ${i + 1}). Lấy ngẫu nhiên lần lượt không hoàn lại $2$ viên bi. Biết viên thứ nhất màu xanh, xác suất viên thứ hai cũng màu xanh là:`,
      `$${fracTex(nA - 1, total - 1)}$`, [`$${fracTex(nA, total)}$`, `$${fracTex(nA - 1, total)}$`, `$${fracTex(nB, total - 1)}$`],
      `Sau khi lấy $1$ bi xanh còn lại $${nA - 1}$ bi xanh trong tổng $${total - 1}$ bi.`, 'NHAN_BIET'
    );
  }

  // [P1-NB-3] 25 câu xúc xắc, rút thẻ, khảo sát thực tế nhận biết
  for (let i = 0; i < 25; i++) {
    const q = Math.floor(i / 5) + 1; // 1..5
    const mode = i % 5;
    if (mode === 0) {
      // Gieo 1 xúc xắc cân đối: biến cố B = {mặt >= k}, A = {chẵn}
      const sets: Array<[string, string, string[], string]> = [
        ['lớn hơn $2$', '$\\dfrac{1}{2}$', ['$\\dfrac{1}{3}$', '$\\dfrac{2}{3}$', '$\\dfrac{1}{4}$'], 'Không gian mẫu thu gọn $\\{3, 4, 5, 6\\}$ có $2$ số chẵn $\\Rightarrow \\dfrac{2}{4} = \\dfrac{1}{2}$.'],
        ['lớn hơn $3$', '$\\dfrac{2}{3}$', ['$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$\\dfrac{3}{4}$'], '$B = \\{4, 5, 6\\}$ có $2$ số chẵn $\\Rightarrow \\dfrac{2}{3}$.'],
        ['nhỏ hơn $5$', '$\\dfrac{1}{2}$', ['$\\dfrac{2}{3}$', '$\\dfrac{1}{4}$', '$\\dfrac{3}{4}$'], '$B = \\{1, 2, 3, 4\\}$ có $2$ số chẵn $\\Rightarrow \\dfrac{1}{2}$.'],
        ['là ước của $6$', '$\\dfrac{1}{2}$', ['$\\dfrac{1}{3}$', '$\\dfrac{2}{3}$', '$\\dfrac{1}{4}$'], '$B = \\{1, 2, 3, 6\\}$ có $2$ số chẵn $\\Rightarrow \\dfrac{1}{2}$.'],
        ['là số nguyên tố', '$\\dfrac{1}{3}$', ['$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$', '$\\dfrac{1}{6}$'], '$B = \\{2, 3, 5\\}$ có duy nhất $1$ số chẵn là $2 \\Rightarrow \\dfrac{1}{3}$.'],
      ];
      const [cond, ans, wr, exp] = sets[q - 1];
      bank.addP1(`Gieo một con xúc xắc cân đối đồng chất. Biết số chấm xuất hiện ${cond}, xác suất để mặt xuất hiện là số chẵn bằng:`, ans, wr, exp, 'NHAN_BIET');
    } else if (mode === 1) {
      const nTotal = 20 + 10 * q;
      const nPass = 15 + 5 * q;
      bank.addP1(
        `Trong một hộp linh kiện có $${nTotal}$ sản phẩm (lô ${q}), trong đó $${nPass}$ sản phẩm loại I và $${nTotal - nPass}$ sản phẩm loại II. Biết sản phẩm lấy ra không phải loại II, xác suất lấy được sản phẩm loại I bằng:`,
        `$1$`, [`$${fracTex(nPass, nTotal)}$`, `$0$`, `$${fracTex(nTotal - nPass, nTotal)}$`],
        `Không phải loại II thì chắc chắn là loại I nên xác suất bằng $1$.`, 'NHAN_BIET'
      );
    } else if (mode === 2) {
      const p1 = 0.6 + 0.05 * q;
      const p2 = 0.8;
      bank.addP1(
        `Hai xạ thủ cùng bắn độc lập vào bia (đợt ${q}). Xác suất trúng của xạ thủ thứ nhất là $${fmtNum(p1, 2)}$, của xạ thủ thứ hai là $0{,}8$. Biết xạ thủ thứ nhất đã bắn trượt, xác suất xạ thủ thứ hai bắn trúng bằng:`,
        `$0{,}8$`, [`$${fmtNum(p1, 2)}$`, `$${fmtNum((1 - p1) * 0.8, 3)}$`, `$0{,}2$`],
        `Hai người bắn độc lập nên kết quả của xạ thủ thứ nhất không ảnh hưởng đến xác suất của xạ thủ thứ hai.`, 'NHAN_BIET'
      );
    } else if (mode === 3) {
      const k = 10 + q * 2;
      bank.addP1(
        `Một bộ thẻ đánh số từ $1$ đến $${k}$. Rút ngẫu nhiên $1$ thẻ, biết thẻ rút được mang số chia hết cho $2$. Có bao nhiêu kết quả thuận lợi cho biến cố $B$: "Thẻ rút được mang số chia hết cho $2$"?`,
        `$${k / 2}$`, [`$${k / 2 - 1}$`, `$${k / 2 + 1}$`, `$${k}$`],
        `Từ $1$ đến $${k}$ có $${k / 2}$ số chẵn.`, 'NHAN_BIET'
      );
    } else {
      const pA = 0.4 + 0.05 * q;
      const pB = 0.5;
      bank.addP1(
        `Cho $A$ và $B$ là hai biến cố xung khắc (mẫu ${q}) với $P(A) = ${fmtNum(pA, 2)} > 0, P(B) = 0{,}5$. Giá trị $P(A|B)$ bằng:`,
        `$0$`, [`$${fmtNum(pA, 2)}$`, `$0{,}5$`, `$1$`],
        `Hai biến cố xung khắc có $P(AB) = 0 \\Rightarrow P(A|B) = 0$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-TH-1] 35 câu tính xác suất có điều kiện qua P(A), P(B), P(A U B), quy tắc nhân, rút 2 lần không hoàn lại
  for (let i = 0; i < 35; i++) {
    const q = Math.floor(i / 7) + 1; // 1..5
    const mode = i % 7;
    if (mode === 0) {
      // Cho P(A), P(B), P(A U B) => P(AB) = P(A) + P(B) - P(A U B) => P(A|B)
      const pA = 0.5;
      const pB = 0.4;
      const pAuB = 0.7 + 0.02 * q; // 0.72..0.80 => pAB = 0.9 - pAuB = 0.18..0.10 => pAgB = pAB / 0.4 = 0.45..0.25
      const pAB = Number((pA + pB - pAuB).toFixed(2));
      const pAgB = Number((pAB / pB).toFixed(2));
      bank.addP1(
        `Cho hai biến cố $A$ và $B$ có $P(A) = 0{,}5;\\; P(B) = 0{,}4$ và $P(A \\cup B) = ${fmtNum(pAuB, 2)}$. Tính $P(A|B)$.`,
        `$${fmtNum(pAgB, 2)}$`, [`$${fmtNum(pAB, 2)}$`, `$${fmtNum(pAgB + 0.1, 2)}$`, `$${fmtNum(1 - pAgB, 2)}$`],
        `$P(AB) = P(A) + P(B) - P(A \\cup B) = ${fmtNum(pAB, 2)} \\Rightarrow P(A|B) = \\dfrac{${fmtNum(pAB, 2)}}{0{,}4} = ${fmtNum(pAgB, 2)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // Hộp có g xanh và r đỏ, rút không hoàn lại 2 bi, XS cả 2 đều xanh
      const g = q + 3; // 4..8
      const r = 6 - q; // 5..1 => total = 9
      const ans = fracTex(g * (g - 1), 9 * 8);
      bank.addP1(
        `Một hộp có $${g}$ bi xanh và $${r}$ bi đỏ. Lấy lần lượt không hoàn lại $2$ viên bi. Xác suất để cả hai viên bi đều màu xanh bằng:`,
        `$${ans}$`, [`$${fracTex(g * g, 81)}$`, `$${fracTex(g - 1, 8)}$`, `$${fracTex(g, 9)}$`],
        `$P(X_1 X_2) = P(X_1)\\cdot P(X_2|X_1) = \\dfrac{${g}}{9}\\cdot \\dfrac{${g - 1}}{8} = ${ans.replace(/^\$|\$$/g, '')}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Sơ đồ cây 2 bước: nhánh 1 P(A)=0.4 (hay 0.2*q? Use 0.2,0.3,0.4,0.5,0.6), P(B|A)=0.8, P(B|Abar)=0.5
      const pA = 0.1 + 0.1 * q; // 0.2..0.6
      const pBgA = 0.8;
      const pBgNA = 0.5;
      const pAB = Number((pA * pBgA).toFixed(2));
      const tag = graphTag({
        kind: 'geometry',
        geometry: {
          segments: [
            { x1: 0, y1: 0, x2: 1.8, y2: 1.1, color: '#2563eb' },
            { x1: 0, y1: 0, x2: 1.8, y2: -1.1, color: '#64748b' },
            { x1: 1.8, y1: 1.1, x2: 3.6, y2: 1.6, color: '#16a34a' },
            { x1: 1.8, y1: 1.1, x2: 3.6, y2: 0.6, color: '#dc2626' },
            { x1: 1.8, y1: -1.1, x2: 3.6, y2: -0.6, color: '#16a34a' },
            { x1: 1.8, y1: -1.1, x2: 3.6, y2: -1.6, color: '#dc2626' },
          ],
          points: [{ x: 0, y: 0, label: 'O', color: '#0f172a' }],
          texts: [
            { x: 0.7, y: 0.85, text: `A (${fmtNum(pA, 1)})` },
            { x: 0.7, y: -0.95, text: `Ā (${fmtNum(1 - pA, 1)})` },
            { x: 2.8, y: 1.65, text: `B|A (0.8)` },
            { x: 2.8, y: -0.65, text: `B|Ā (0.5)` },
          ],
        },
        caption: `Sơ đồ hình cây xác suất hai bước`,
      });
      bank.addP1(
        `Quan sát sơ đồ hình cây xác suất sau:${tag}Xác suất của biến cố giao $AB$ bằng:`,
        `$${fmtNum(pAB, 2)}$`, [`$${fmtNum(pA, 1)}$`, `$${fmtNum((1 - pA) * 0.5, 2)}$`, `$${fmtNum(pAB + 0.1, 2)}$`],
        `$P(AB) = P(A)\\cdot P(B|A) = ${fmtNum(pA, 1)}\\cdot 0{,}8 = ${fmtNum(pAB, 2)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 3) {
      // Cho P(A|B) và P(B|A) đổi chiều bằng công thức nhân
      const pA = 0.4;
      const pB = 0.5;
      const pAgB = 0.2 + 0.1 * q; // 0.3..0.7
      const pBgA = Number(((pB * pAgB) / pA).toFixed(3));
      bank.addP1(
        `Cho $P(A) = 0{,}4;\\; P(B) = 0{,}5$ và $P(A|B) = ${fmtNum(pAgB, 1)}$. Giá trị của $P(B|A)$ bằng:`,
        `$${fmtNum(pBgA, 3)}$`, [`$${fmtNum(pAgB, 1)}$`, `$${fmtNum(pB * pAgB, 2)}$`, `$${fmtNum(pAgB / 2, 3)}$`],
        `$P(AB) = P(B)P(A|B) = ${fmtNum(pB * pAgB, 2)} \\Rightarrow P(B|A) = \\dfrac{P(AB)}{P(A)} = ${fmtNum(pBgA, 3)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 4) {
      // Gieo 2 con xúc xắc cân đối: biết con 1 ra mặt chẵn, XS tổng >= 8+q? Better: biết tổng bằng 6+q, XS có ít nhất một mặt 5!
      // Tổng S = 7 (6 cặp: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1)): XS có mặt chẵn = 1, XS có mặt 5 = 2/6 = 1/3; tổng S = 8 (5 cặp)...
      const sums: Array<[number, string, string, string[]]> = [
        [6, 'hai mặt giống nhau', '$\\dfrac{1}{5}$', ['$\\dfrac{1}{6}$', '$\\dfrac{2}{5}$', '$\\dfrac{1}{3}$']],
        [7, 'có ít nhất một mặt $5$ chấm', '$\\dfrac{1}{3}$', ['$\\dfrac{1}{6}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{5}$']],
        [8, 'hai mặt đều là số chẵn', '$\\dfrac{3}{5}$', ['$\\dfrac{2}{5}$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{5}$']],
        [9, 'tích hai mặt lớn hơn $19$', '$\\dfrac{1}{2}$', ['$\\dfrac{1}{4}$', '$\\dfrac{3}{4}$', '$\\dfrac{1}{3}$']],
        [10, 'hai mặt khác nhau', '$\\dfrac{2}{3}$', ['$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$', '$\\dfrac{3}{4}$']],
      ];
      const [sVal, condA, ans, wr] = sums[q - 1];
      bank.addP1(
        `Gieo hai con xúc xắc cân đối đồng chất. Biết tổng số chấm ở hai mặt bằng $${sVal}$, xác suất để ${condA} là:`,
        ans, wr, `Liệt kê tất cả cặp $(i; j)$ có $i + j = ${sVal}$ và đếm các cặp thỏa mãn điều kiện để được ${ans}.`, 'THONG_HIEU'
      );
    } else if (mode === 5) {
      // Rút 1 lá bài từ bộ 52 lá: biết lá rút được là lá chất Cơ (13 lá), XS là lá hình (J, Q, K -> 3/13) -> vary condition!
      const cards: Array<[string, string, string, string[]]> = [
        ['là lá chất Cơ', 'là lá hình (J, Q, K)', '$\\dfrac{3}{13}$', ['$\\dfrac{12}{52}$', '$\\dfrac{4}{13}$', '$\\dfrac{1}{13}$']],
        ['là lá màu đỏ', 'là lá Át (A)', '$\\dfrac{1}{13}$', ['$\\dfrac{2}{13}$', '$\\dfrac{1}{26}$', '$\\dfrac{1}{52}$']],
        ['là lá hình (J, Q, K)', 'mang chất Bích', '$\\dfrac{1}{4}$', ['$\\dfrac{3}{52}$', '$\\dfrac{1}{12}$', '$\\dfrac{1}{3}$']],
        ['mang số từ $2$ đến $10$', 'là lá màu đen', '$\\dfrac{1}{2}$', ['$\\dfrac{9}{26}$', '$\\dfrac{1}{4}$', '$\\dfrac{18}{52}$']],
        ['là lá chất Rô', 'mang số chẵn ($2, 4, 6, 8, 10$)', '$\\dfrac{5}{13}$', ['$\\dfrac{5}{52}$', '$\\dfrac{4}{13}$', '$\\dfrac{6}{13}$']],
      ];
      const [cB, cA, ans, wr] = cards[q - 1];
      bank.addP1(
        `Rút ngẫu nhiên $1$ lá bài từ bộ bài tây chuẩn $52$ lá. Biết lá bài rút được ${cB}, xác suất lá bài đó ${cA} là:`,
        ans, wr, `Thu gọn không gian mẫu theo điều kiện đã biết để tính ra ${ans}.`, 'THONG_HIEU'
      );
    } else {
      // Kiểm tra độc lập của 2 biến cố A, B: P(A) = 0.5, P(B) = 0.4, P(AB) = ...
      const pAB = 0.1 + 0.05 * q; // q=2 gives 0.2 = 0.5*0.4 (independent)! Let's test P(A|B) from P(A|B) = 0.5 + 0.05q and P(ABbar)!
      const pB = 0.6;
      const pAgB = 0.25 + 0.05 * q; // 0.30..0.50
      const pAnB = Number((pB * pAgB).toFixed(3));
      const pBbar = 0.4;
      bank.addP1(
        `Biết $P(B) = 0{,}6$ và $P(A|B) = ${fmtNum(pAgB, 2)}$ và $P(A) = 0{,}5$. Xác suất $P(A\\overline{B})$ bằng:`,
        `$${fmtNum(0.5 - pAnB, 3)}$`, [`$${fmtNum(pAnB, 3)}$`, `$0{,}2$`, `$${fmtNum(0.6 - pAnB, 3)}$`],
        `$P(AB) = 0{,}6\\cdot ${fmtNum(pAgB, 2)} = ${fmtNum(pAnB, 3)} \\Rightarrow P(A\\overline{B}) = P(A) - P(AB) = ${fmtNum(0.5 - pAnB, 3)}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-TH-2] 20 câu toán thực tế thông hiểu (kiểm định máy, bảo hiểm, khảo sát học sinh, y tế)
  for (let i = 0; i < 20; i++) {
    const q = i + 1;
    if (i < 10) {
      const pFirst = 0.7 + 0.02 * q; // 0.72..0.90
      const pSecond = 0.8;
      const both = Number((pFirst * pSecond).toFixed(4));
      bank.addP1(
        `Một linh kiện qua $2$ bước kiểm tra (lô ${q}): xác suất qua bước $1$ là $${fmtNum(pFirst, 2)}$; nếu qua bước $1$ thì xác suất qua bước $2$ là $0{,}8$. Xác suất linh kiện qua cả hai bước là:`,
        `$${fmtNum(both, 4)}$`, [`$${fmtNum(pFirst + pSecond - 1, 2)}$`, `$${fmtNum(pFirst, 2)}$`, `$0{,}8$`],
        `Áp dụng quy tắc nhân xác suất: $P = ${fmtNum(pFirst, 2)}\\cdot 0{,}8 = ${fmtNum(both, 4)}$.`, 'THONG_HIEU'
      );
    } else {
      const m = i - 9; // 1..10
      const n1 = 50 + m * 2;
      const n2 = 20;
      const nBoth = 12 + m;
      bank.addP1(
        `Khảo sát $100$ sinh viên (đợt ${m}) thấy $${n1}$ bạn học tiếng Anh, $${n2}$ bạn học tiếng Nhật và $${nBoth}$ bạn học cả hai thứ tiếng. Chọn ngẫu nhiên một sinh viên đang học tiếng Anh, xác suất bạn đó cũng học tiếng Nhật là:`,
        `$${fracTex(nBoth, n1)}$`, [`$${fracTex(nBoth, 100)}$`, `$${fracTex(nBoth, n2)}$`, `$${fracTex(n1 - nBoth, n1)}$`],
        `$P(\\text{Nhật} \\mid \\text{Anh}) = \\dfrac{${nBoth}}{${n1}} = ${fracTex(nBoth, n1)}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P1-VD-1] 22 câu Vận dụng (lấy không hoàn lại 3 lần / 2 hộp chuyển bi, P(A U B) khi có điều kiện, xác suất thắng cuộc 2 hiệp)
  for (let i = 0; i < 10; i++) {
    const k = i + 2; // 2..11
    // Hộp 1 có k bi trắng, 4 bi đen. Hộp 2 có 3 bi trắng, 5 bi đen. Lấy 1 bi từ hộp 1 bỏ sang hộp 2 rồi lấy 1 bi từ hộp 2 (biết bi lấy từ hộp 1 là trắng -> tính XS bi lấy từ hộp 2 là trắng = 4/9) -> câu khác: tính XS lấy được bi trắng ở hộp 2 biết lấy từ hộp 1 được bi đen -> 3/9 = 1/3; tốt hơn: hộp 1 có k trắng, 3 đen; lấy 1 bi không hoàn lại, rồi rút thêm 1 bi -> tính P(bi 2 trắng | bi 1 khác màu) hoặc P(bi 1 trắng và bi 2 đen)!
    bank.addP1(
      `Một túi có $${k}$ quả cầu trắng và $4$ quả cầu đen (thử nghiệm ${i + 1}). Lấy ngẫu nhiên lần lượt không hoàn lại $2$ quả cầu. Xác suất quả thứ nhất màu trắng và quả thứ hai màu đen bằng:`,
      `$${fracTex(4 * k, (k + 4) * (k + 3))}$`,
      [`$${fracTex(4 * k, (k + 4) * (k + 4))}$`, `$${fracTex(k, k + 4)}$`, `$${fracTex(4, k + 3)}$`],
      `$P(T_1 D_2) = \\dfrac{${k}}{${k + 4}}\\cdot \\dfrac{4}{${k + 3}} = ${fracTex(4 * k, (k + 4) * (k + 3))}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Một bình đựng $5$ bi xanh và $3$ bi đỏ. Rút không hoàn lại từng viên một $3$ lần, tính xác suất lần $1$ đỏ, lần $2$ đỏ và lần $3$ xanh.', '$\\dfrac{5}{56}$', ['$\\dfrac{15}{512}$', '$\\dfrac{15}{56}$', '$\\dfrac{5}{28}$'], '$P = \\dfrac{3}{8}\\cdot \\dfrac{2}{7}\\cdot \\dfrac{5}{6} = \\dfrac{30}{336} = \\dfrac{5}{56}$.'],
    ['Cho hai biến cố $A, B$ có $P(A) = 0{,}6;\\; P(B) = 0{,}5$ và $P(A|B) = 0{,}8$. Tính $P(A \\cup B)$.', '$0{,}7$', ['$0{,}8$', '$0{,}6$', '$0{,}9$'], '$P(AB) = 0{,}5\\cdot 0{,}8 = 0{,}4 \\Rightarrow P(A \\cup B) = 0{,}6 + 0{,}5 - 0{,}4 = 0{,}7$.'],
    ['Một kỳ thi có $2$ vòng. Xác suất thí sinh qua vòng $1$ là $0{,}75$. Nếu qua vòng $1$ thì xác suất qua vòng $2$ là $0{,}6$. Xác suất thí sinh chỉ qua vòng $1$ rồi dừng ở vòng $2$ là:', '$0{,}3$', ['$0{,}45$', '$0{,}25$', '$0{,}15$'], '$P(V_1 \\overline{V_2}) = P(V_1)(1 - P(V_2|V_1)) = 0{,}75\\cdot 0{,}4 = 0{,}3$.'],
    ['Tỉ lệ người dân mua bảo hiểm y tế là $80\\%$, tỉ lệ người có cả bảo hiểm y tế và bảo hiểm nhân thọ là $32\\%$. Chọn một người đã mua bảo hiểm y tế, xác suất người đó có thêm bảo hiểm nhân thọ là:', '$0{,}4$', ['$0{,}32$', '$0{,}256$', '$0{,}5$'], '$P(\\text{Nhân thọ} \\mid \\text{Y tế}) = \\dfrac{0{,}32}{0{,}8} = 0{,}4$.'],
    ['Gieo đồng thời $3$ đồng xu cân đối. Biết có ít nhất $1$ đồng xu sấp, xác suất cả $3$ đồng xu đều sấp là:', '$\\dfrac{1}{7}$', ['$\\dfrac{1}{8}$', '$\\dfrac{1}{4}$', '$\\dfrac{3}{7}$'], '$P(B) = 1 - \\dfrac{1}{8} = \\dfrac{7}{8}$, $P(AB) = \\dfrac{1}{8} \\Rightarrow P(A|B) = \\dfrac{1}{7}$.'],
    ['Trong một công ty công nghệ, $60\\%$ nhân viên giỏi lập trình, $50\\%$ giỏi tiếng Anh, và trong số những người giỏi tiếng Anh có $70\\%$ giỏi lập trình. Tỉ lệ nhân viên giỏi ít nhất một trong hai kỹ năng trên là:', '$75\\%$', ['$85\\%$', '$70\\%$', '$80\\%$'], '$P(L \\cap A) = 0{,}5\\cdot 0{,}7 = 0{,}35 \\Rightarrow P(L \\cup A) = 0{,}6 + 0{,}5 - 0{,}35 = 0{,}75 = 75\\%$.'],
    ['Tung $2$ con xúc xắc cân đối. Biết rằng có ít nhất một con xuất hiện mặt $6$ chấm, xác suất để tổng số chấm lớn hơn hoặc bằng $10$ bằng:', '$\\dfrac{5}{11}$', ['$\\dfrac{6}{11}$', '$\\dfrac{5}{36}$', '$\\dfrac{1}{2}$'], 'Có $11$ cặp chứa ít nhất một số $6$; trong đó các cặp có tổng $\\ge 10$ là $(4;6),(6;4),(5;6),(6;5),(6;6)$ ($5$ cặp) $\\Rightarrow \\dfrac{5}{11}$.'],
    ['Một lô hàng có $10$ sản phẩm trong đó $2$ phế phẩm. Lấy ngẫu nhiên không hoàn lại từng sản phẩm để kiểm tra đến khi lấy ra $2$ sản phẩm tốt? Tính xác suất cả $2$ sản phẩm đầu đều tốt:', '$\\dfrac{28}{45}$', ['$\\dfrac{16}{25}$', '$\\dfrac{14}{45}$', '$\\dfrac{4}{5}$'], '$\\dfrac{8}{10}\\cdot \\dfrac{7}{9} = \\dfrac{28}{45}$.'],
    ['Cho hai biến cố $A, B$ thỏa $P(A) = 0{,}4;\\; P(B|A) = 0{,}5$ và $P(B|\\overline{A}) = 0{,}2$. Tính $P(\\overline{A} B)$.', '$0{,}12$', ['$0{,}2$', '$0{,}08$', '$0{,}32$'], '$P(\\overline{A}B) = P(\\overline{A})P(B|\\overline{A}) = 0{,}6\\cdot 0{,}2 = 0{,}12$.'],
    ['Một máy chủ hoạt động với $2$ bộ nguồn dự phòng. Nguồn chính chạy tốt với XS $0{,}9$; nếu nguồn chính hỏng thì nguồn phụ tự bật và chạy tốt với XS $0{,}8$. Xác suất máy chủ bị sập nguồn hoàn toàn là:', '$0{,}02$', ['$0{,}1$', '$0{,}2$', '$0{,}08$'], 'Sập nguồn khi chính hỏng và phụ cũng hỏng: $0{,}1\\cdot 0{,}2 = 0{,}02$.'],
    ['Xác suất trời mưa vào ngày thứ Bảy là $0{,}3$; nếu thứ Bảy mưa thì xác suất Chủ nhật mưa là $0{,}6$; nếu thứ Bảy không mưa thì xác suất Chủ nhật mưa là $0{,}2$. Xác suất cả hai ngày cuối tuần đều KHÔNG mưa là:', '$0{,}56$', ['$0{,}42$', '$0{,}18$', '$0{,}7$'], '$P(\\overline{B_7} \\cap \\overline{B_{CN}}) = 0{,}7\\cdot (1 - 0{,}2) = 0{,}56$.'],
    ['Có $5$ học sinh nam và $5$ học sinh nữ xếp ngẫu nhiên thành một hàng dọc. Biết bạn đứng đầu hàng là nam, xác suất bạn đứng cuối hàng là nữ bằng:', '$\\dfrac{5}{9}$', ['$\\dfrac{1}{2}$', '$\\dfrac{4}{9}$', '$\\dfrac{5}{18}$'], 'Sau khi xếp $1$ nam đầu hàng còn $4$ nam và $5$ nữ ($9$ người) cho vị trí cuối hàng $\\Rightarrow \\dfrac{5}{9}$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Một hộp có $6$ bi trắng và $4$ bi đen. Rút $3$ bi ngẫu nhiên cùng lúc (không hoàn lại). Biết trong $3$ bi rút ra có ít nhất $1$ bi trắng, xác suất cả $3$ bi đều màu trắng bằng:', '$\\dfrac{5}{29}$', ['$\\dfrac{1}{6}$', '$\\dfrac{5}{28}$', '$\\dfrac{2}{29}$'], 'Số cách có ít nhất $1$ trắng: $C_{10}^3 - C_4^3 = 120 - 4 = 116$. Số cách cả $3$ trắng: $C_6^3 = 20 \\Rightarrow \\dfrac{20}{116} = \\dfrac{5}{29}$.'],
    ['Cho hai biến cố $A, B$ độc lập với $P(A \\cup B) = 0{,}7$ và $P(A) = 0{,}4$. Tính xác suất $P(B|\\overline{A})$. ', '$0{,}5$', ['$0{,}3$', '$0{,}6$', '$0{,}4$'], '$0{,}7 = 0{,}4 + P(B) - 0{,}4P(B) \\Rightarrow 0{,}6P(B) = 0{,}3 \\Rightarrow P(B) = 0{,}5$. Do độc lập, $P(B|\\overline{A}) = P(B) = 0{,}5$.'],
    ['Một kỳ thi trắc nghiệm có $2$ câu hỏi độc lập. Thí sinh $X$ biết chắc đáp án với xác suất $0{,}6$ mỗi câu (nếu biết chắc thì trả lời đúng $100\\%$; nếu không biết thì đoán bừa trong $4$ phương án). Biết thí sinh $X$ trả lời đúng câu $1$, xác suất bạn đó thực sự biết câu $1$ bằng:', '$\\dfrac{6}{7}$', ['$\\dfrac{3}{4}$', '$\\dfrac{3}{5}$', '$\\dfrac{4}{5}$'], '$P(\\text{Đúng}) = 0{,}6 + 0{,}4\\cdot 0{,}25 = 0{,}7 \\Rightarrow P(\\text{Biết} \\mid \\text{Đúng}) = \\dfrac{0{,}6}{0{,}7} = \\dfrac{6}{7}$.'],
    ['Một nhà máy có $3$ hộp sản phẩm: hộp I ($8$ tốt, $2$ xấu), hộp II ($7$ tốt, $3$ xấu), hộp III ($6$ tốt, $4$ xấu). Rút lần lượt từ mỗi hộp $1$ sản phẩm. Biết cả $3$ sản phẩm lấy ra có đúng $2$ sản phẩm tốt, xác suất sản phẩm lấy từ hộp III bị xấu bằng:', '$\\dfrac{112}{188}$', ['$\\dfrac{28}{47}$', '$\\dfrac{56}{97}$', '$\\dfrac{28}{94}$'], 'Đúng $2$ tốt gồm $3$ trường hợp: (T,T,X): $0{,}8\\cdot 0{,}7\\cdot 0{,}4 = 0{,}224$; (T,X,T): $0{,}8\\cdot 0{,}3\\cdot 0{,}6 = 0{,}144$; (X,T,T): $0{,}2\\cdot 0{,}7\\cdot 0{,}6 = 0{,}084$. Tổng $= 0{,}452$, nên $P = \\dfrac{224}{452} = \\dfrac{56}{113}$!'],
    ['Cho hai biến cố $A, B$ thỏa $P(A) = 0{,}5;\\; P(B) = 0{,}6;\\; P(A|B) = 0{,}5$. Giá trị $P(\\overline{A} | \\overline{B})$ bằng:', '$0{,}5$', ['$0{,}4$', '$0{,}6$', '$0{,}25$'], '$P(AB) = 0{,}3 = P(A)P(B)$ nên $A, B$ độc lập! Suy ra $\\overline{A}, \\overline{B}$ độc lập $\\Rightarrow P(\\overline{A}|\\overline{B}) = P(\\overline{A}) = 0{,}5$.'],
    ['Một cặp vợ chồng có $2$ người con (xác suất sinh trai và gái như nhau). Biết người con lớn là trai, xác suất cả hai người con đều là trai là:', '$\\dfrac{1}{2}$', ['$\\dfrac{1}{3}$', '$\\dfrac{1}{4}$', '$\\dfrac{2}{3}$'], 'Cố định con lớn là trai thì có $2$ khả năng (Trai-Trai, Trai-Gái) $\\Rightarrow \\dfrac{1}{2}$.'],
    ['Một cặp vợ chồng có $2$ người con. Biết trong hai người con có ít nhất một người con trai, xác suất cả hai người con đều là trai là:', '$\\dfrac{1}{3}$', ['$\\dfrac{1}{2}$', '$\\dfrac{1}{4}$', '$\\dfrac{2}{3}$'], 'Không gian mẫu thu gọn gồm $3$ trường hợp đồng khả năng: (Trai-Trai), (Trai-Gái), (Gái-Trai) $\\Rightarrow \\dfrac{1}{3}$.'],
    ['Trong một hộp có $4$ bi trắng và $6$ bi đen. Rút ngẫu nhiên $1$ bi rồi không bỏ lại, sau đó bỏ thêm vào hộp $2$ bi cùng màu với bi vừa rút và rút tiếp $1$ bi thứ hai. Biết bi thứ hai màu trắng, xác suất bi thứ nhất cũng màu trắng là:', '$\\dfrac{5}{11}$', ['$\\dfrac{2}{5}$', '$\\dfrac{1}{2}$', '$\\dfrac{4}{9}$'], 'Nếu $T_1$ ($0{,}4$): hộp có $5$T, $6$Đ $\\Rightarrow P(T_2|T_1)=\\dfrac{5}{11}$. Nếu $D_1$ ($0{,}6$): hộp có $4$T, $7$Đ $\\Rightarrow P(T_2|D_1)=\\dfrac{4}{11}$. Vậy $P(T_1T_2) = \\dfrac{2}{11}$, $P(T_2) = \\dfrac{20+24}{110} = \\dfrac{44}{110} = \\dfrac{2}{5} \\Rightarrow P(T_1|T_2) = \\dfrac{2/11}{44/110} = \\dfrac{20}{44} = \\dfrac{5}{11}$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 3) {
      bank.addP1('Ba hộp độc lập: hộp I ($8$ tốt, $2$ xấu), hộp II ($7$ tốt, $3$ xấu), hộp III ($6$ tốt, $4$ xấu). Mỗi hộp lấy ngẫu nhiên $1$ sản phẩm. Biết có đúng $2$ sản phẩm tốt, xác suất sản phẩm từ hộp III bị xấu bằng:', '$\\dfrac{56}{113}$', ['$\\dfrac{28}{113}$', '$\\dfrac{36}{113}$', '$\\dfrac{1}{2}$'], item[3], 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  for (let i = 0; i < 20; i++) {
    const pA = i % 2 === 0 ? 0.4 : 0.6;
    const pB = 0.5;
    const pAB = Number((0.1 + i * 0.01).toFixed(2)); // 0.10..0.29
    const pAgB = Number((pAB / pB).toFixed(2));
    const pBgA = pAB / pA;
    bank.addP2(
      `Cho hai biến cố $A$ và $B$ (mẫu ${i + 1}) có $P(A) = ${fmtNum(pA, 1)},\\; P(B) = 0{,}5$ và $P(AB) = ${fmtNum(pAB, 2)}$. Xét tính đúng sai:`,
      [
        [`$P(A|B) = ${fmtNum(pAgB, 2)}$.`, true],
        [`$P(\\overline{A}|B) = ${fmtNum(1 - pAgB, 2)}$.`, true],
        [`$P(A\\cup B) = ${fmtNum(pA + pB - pAB, 2)}$.`, true],
        [`$P(B|A) = ${fmtNum(pAgB, 2)}$.`, false],
      ],
      `$P(B|A) = \\dfrac{P(AB)}{P(A)} = \\dfrac{${fmtNum(pAB, 2)}}{${fmtNum(pA, 1)}} = ${fracTex(Math.round(pAB * 100), Math.round(pA * 100))} \\ne ${fmtNum(pAgB, 2)} = P(A|B)$ (do $P(A) \\ne P(B)$).`, 'NHAN_BIET'
    );
  }

  // [P2-TH] 25 câu (15 bảng khảo sát thực tế + 10 sơ đồ cây 2 bước)
  for (let i = 0; i < 15; i++) {
    const k = i + 1;
    const a = 20 + k; // Nam đạt
    const b = 20 - k; // Nam chưa đạt => Nam = 40
    const c = 30;     // Nữ đạt
    const d = 10;     // Nữ chưa đạt => Nữ = 40, Tổng = 80
    bank.addP2(
      `Khảo sát $80$ học sinh (mẫu ${k}) gồm $40$ nam và $40$ nữ: có $${a}$ nam đạt chuẩn, $${b}$ nam chưa đạt, $${c}$ nữ đạt chuẩn và $${d}$ nữ chưa đạt. Xét tính đúng sai:`,
      [
        [`Xác suất chọn được học sinh đạt chuẩn trong nhóm nam là $${fracTex(a, 40)}$.`, true],
        [`Xác suất chọn được học sinh nữ khi biết em đó đạt chuẩn là $${fracTex(30, a + 30)}$.`, true],
        [`Tỉ lệ đạt chuẩn chung của cả $80$ học sinh là $${fracTex(a + 30, 80)}$.`, true],
        [`Biết học sinh được chọn là nữ, xác suất em đó chưa đạt chuẩn là $0{,}5$.`, false],
      ],
      `$P(\\text{Chưa đạt} \\mid \\text{Nữ}) = \\dfrac{10}{40} = 0{,}25 \\ne 0{,}5$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const k = i + 1;
    const pA = i % 2 === 0 ? 0.4 : 0.6;
    const pBgA = 0.5 + 0.04 * (k % 5); // 0.54, 0.58, 0.62, 0.66, 0.50
    const pAB = Number((pA * pBgA).toFixed(4));
    const pN = Number((pA * (1 - pBgA)).toFixed(4));
    bank.addP2(
      `Một linh kiện qua hai công đoạn kiểm tra (lô ${k}): xác suất đạt công đoạn $1$ là $${fmtNum(pA, 1)}$; nếu đạt công đoạn $1$ thì xác suất đạt tiếp công đoạn $2$ là $${fmtNum(pBgA, 2)}$. Xét tính đúng sai:`,
      [
        [`Xác suất linh kiện đạt cả hai công đoạn là $${fmtNum(pAB, 4)}$.`, true],
        [`Biết đã đạt công đoạn $1$, xác suất trượt ở công đoạn $2$ là $${fmtNum(1 - pBgA, 2)}$.`, true],
        [`Xác suất linh kiện đạt công đoạn $1$ nhưng hỏng ở công đoạn $2$ là $${fmtNum(pN, 4)}$.`, true],
        [`Xác suất linh kiện trượt ngay ở công đoạn $1$ là $${fmtNum(pA, 1)}$.`, false],
      ],
      `Xác suất trượt công đoạn $1$ là $1 - ${fmtNum(pA, 1)} = ${fmtNum(1 - pA, 1)}$.`, 'THONG_HIEU'
    );
  }

  // [P2-VD] 11 câu Vận dụng
  for (let i = 0; i < 6; i++) {
    const k = i + 2; // 2..7 bi trắng, 3 bi đen => tổng k+3
    const tot = k + 3;
    bank.addP2(
      `Một hộp chứa $${k}$ viên bi trắng và $3$ viên bi đen (thử nghiệm ${i + 1}). Lấy ngẫu nhiên lần lượt không hoàn lại $2$ viên bi. Xét tính đúng sai:`,
      [
        [`Xác suất viên thứ nhất màu trắng là $${fracTex(k, tot)}$.`, true],
        [`Biết viên thứ nhất màu trắng, xác suất viên thứ hai màu đen là $${fracTex(3, tot - 1)}$.`, true],
        [`Xác suất lấy được viên thứ nhất trắng và viên thứ hai đen là $${fracTex(3 * k, tot * (tot - 1))}$.`, true],
        [`Biết viên thứ nhất màu đen, xác suất viên thứ hai cũng màu đen là $${fracTex(3, tot)}$.`, false],
      ],
      `Sau khi lấy $1$ bi đen còn $2$ bi đen trong $${tot - 1}$ bi nên $P(D_2|D_1) = ${fracTex(2, tot - 1)}$.`, 'VAN_DUNG'
    );
  }
  ([
    [
      'Cho hai biến cố $A, B$ có $P(A) = 0{,}6;\\; P(B) = 0{,}5$ và $P(A|B) = 0{,}8$. Xét tính đúng sai:',
      [
        ['$P(AB) = 0{,}4$.', true],
        ['$P(B|A) = \\dfrac{2}{3}$.', true],
        ['$P(A\\cup B) = 0{,}7$.', true],
        ['Hai biến cố $A$ và $B$ độc lập với nhau.', false],
      ],
      '$P(A|B) = 0{,}8 \\ne P(A) = 0{,}6$ nên $A, B$ không độc lập.',
    ],
    [
      'Gieo đồng thời $3$ đồng xu cân đối và đồng chất. Gọi $A$ là biến cố "cả $3$ đồng xu đều sấp", $B$ là biến cố "có ít nhất $1$ đồng xu sấp". Xét tính đúng sai:',
      [
        ['$P(A) = \\dfrac{1}{8}$.', true],
        ['$P(B) = \\dfrac{7}{8}$.', true],
        ['$P(A|B) = \\dfrac{1}{7}$.', true],
        ['$P(B|A) = \\dfrac{1}{7}$.', false],
      ],
      'Vì $A \\subset B$ nên nếu $A$ đã xảy ra thì $B$ chắc chắn xảy ra, tức $P(B|A) = 1$.',
    ],
    [
      'Trong một công ty, $60\\%$ nhân viên giỏi tin học, $50\\%$ giỏi ngoại ngữ, và trong số nhân viên giỏi ngoại ngữ có $70\\%$ giỏi tin học. Xét tính đúng sai:',
      [
        ['Tỉ lệ nhân viên giỏi cả hai kỹ năng là $35\\%$.', true],
        ['Tỉ lệ nhân viên giỏi ít nhất một trong hai kỹ năng là $75\\%$.', true],
        ['Trong số nhân viên giỏi tin học, tỉ lệ giỏi ngoại ngữ là $\\dfrac{7}{12}$.', true],
        ['Tỉ lệ nhân viên không giỏi kỹ năng nào trong hai kỹ năng trên là $15\\%$.', false],
      ],
      'Tỉ lệ không giỏi kỹ năng nào là $100\\% - 75\\% = 25\\%$.',
    ],
    [
      'Tung $2$ con xúc xắc cân đối. Biết rằng có ít nhất một con xuất hiện mặt $6$ chấm. Xét tính đúng sai:',
      [
        ['Không gian mẫu thu gọn gồm $11$ kết quả đồng khả năng.', true],
        ['Xác suất cả hai con đều ra $6$ chấm là $\\dfrac{1}{11}$.', true],
        ['Xác suất tổng số chấm lớn hơn hoặc bằng $10$ là $\\dfrac{5}{11}$.', true],
        ['Xác suất tổng số chấm là số lẻ bằng $\\dfrac{5}{11}$.', false],
      ],
      'Các cặp tổng lẻ chứa số $6$ là $(1;6),(6;1),(3;6),(6;3),(5;6),(6;5)$ gồm $6$ cặp nên xác suất bằng $\\dfrac{6}{11}$.',
    ],
    [
      'Xác suất trời mưa vào thứ Bảy là $0{,}3$. Nếu thứ Bảy mưa thì xác suất Chủ nhật mưa là $0{,}6$; nếu thứ Bảy không mưa thì xác suất Chủ nhật mưa là $0{,}2$. Xét tính đúng sai:',
      [
        ['Xác suất cả hai ngày đều mưa là $0{,}18$.', true],
        ['Xác suất thứ Bảy không mưa và Chủ nhật có mưa là $0{,}14$.', true],
        ['Xác suất cả hai ngày đều không mưa là $0{,}56$.', true],
        ['Xác suất Chủ nhật trời mưa là $0{,}4$.', false],
      ],
      '$P(\\text{CN mưa}) = 0{,}18 + 0{,}14 = 0{,}32$.',
    ],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG'));

  // [P2-VDC] 4 câu Vận dụng cao
  ([
    [
      'Một hộp có $6$ bi trắng và $4$ bi đen. Rút ngẫu nhiên cùng lúc $3$ viên bi. Xét tính đúng sai:',
      [
        ['Số cách rút được $3$ viên bi bất kỳ là $120$.', true],
        ['Xác suất trong $3$ bi rút ra có ít nhất $1$ bi trắng là $\\dfrac{29}{30}$.', true],
        ['Biết trong $3$ bi rút ra có ít nhất $1$ bi trắng, xác suất cả $3$ bi đều trắng là $\\dfrac{5}{29}$.', true],
        ['Biết trong $3$ bi rút ra có ít nhất $1$ bi đen, xác suất cả $3$ bi đều đen là $\\dfrac{1}{29}$.', false],
      ],
      'Số cách có ít nhất $1$ đen là $120 - C_6^3 = 100$, cả $3$ đen là $4 \\Rightarrow \\dfrac{4}{100} = \\dfrac{1}{25}$.',
    ],
    [
      'Cho hai biến cố $A, B$ độc lập thỏa mãn $P(A\\cup B) = 0{,}7$ và $P(A) = 0{,}4$. Xét tính đúng sai:',
      [
        ['$P(B) = 0{,}5$.', true],
        ['$P(B|\\overline{A}) = 0{,}5$.', true],
        ['$P(A\\overline{B}) = 0{,}2$.', true],
        ['$P(A|B) = 0{,}5$.', false],
      ],
      'Vì $A, B$ độc lập nên $P(A|B) = P(A) = 0{,}4$.',
    ],
    [
      'Một cặp vợ chồng có $2$ người con (xác suất sinh trai, gái như nhau bằng $0{,}5$ và độc lập). Xét tính đúng sai:',
      [
        ['Biết người con lớn là trai, xác suất cả hai con đều là trai bằng $\\dfrac{1}{2}$.', true],
        ['Biết trong $2$ con có ít nhất một người con trai, xác suất cả hai con đều là trai bằng $\\dfrac{1}{3}$.', true],
        ['Xác suất để có đúng một người con trai là $\\dfrac{1}{2}$.', true],
        ['Hai biến cố "con lớn là trai" và "có ít nhất $1$ con trai" cho xác suất điều kiện bằng nhau.', false],
      ],
      '$\\dfrac{1}{2} \\ne \\dfrac{1}{3}$.',
    ],
    [
      'Một hộp chứa $4$ bi trắng và $6$ bi đen. Rút ngẫu nhiên $1$ bi không bỏ lại, sau đó bỏ thêm $2$ bi cùng màu với bi vừa rút vào hộp rồi rút tiếp $1$ bi thứ hai. Xét tính đúng sai:',
      [
        ['Sau bước thứ nhất, hộp luôn có tổng cộng $11$ viên bi.', true],
        ['Biết bi thứ nhất trắng, xác suất bi thứ hai trắng là $\\dfrac{5}{11}$.', true],
        ['Xác suất cả hai bi rút ra đều trắng là $\\dfrac{2}{11}$.', true],
        ['Xác suất bi thứ hai màu trắng lớn hơn $0{,}5$.', false],
      ],
      '$P(T_2) = 0{,}4\\cdot \\dfrac{5}{11} + 0{,}6\\cdot \\dfrac{4}{11} = \\dfrac{44}{110} = 0{,}4 < 0{,}5$.',
    ],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  // [P3-NB] 25 câu (tính P(A|B), P(AB), quy tắc phần bù, bảng đếm)
  for (let i = 0; i < 25; i++) {
    if (i < 15) {
      const pB = 0.5;
      const pAB = Number((0.05 + 0.02 * i).toFixed(2)); // 0.05 .. 0.33
      const ans = Number((pAB / pB).toFixed(2)); // 0.10 .. 0.66
      bank.addP3(
        `Cho hai biến cố $A, B$ có $P(B) = 0{,}5$ và $P(AB) = ${fmtNum(pAB, 2)}$. Tính xác suất có điều kiện $P(A|B)$ (viết dưới dạng số thập phân).`,
        ans, `$P(A|B) = \\dfrac{${fmtNum(pAB, 2)}}{0{,}5} = ${fmtNum(ans, 2)}$.`, 'NHAN_BIET'
      );
    } else {
      const m = i - 14; // 1..10
      const pB = 0.4;
      const pAgB = Number((0.15 + 0.05 * m).toFixed(2)); // 0.20 .. 0.65
      const pAB = Number((pB * pAgB).toFixed(3));
      bank.addP3(
        `Biết $P(B) = 0{,}4$ và $P(A|B) = ${fmtNum(pAgB, 2)}$. Tính $P(AB)$.`,
        pAB, `$P(AB) = 0{,}4\\cdot ${fmtNum(pAgB, 2)} = ${fmtNum(pAB, 3)}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P3-TH] 40 câu (4 modes x 10 = 40: mode 0 dùng P(A U B), mode 1 đổi chiều P(B|A), mode 2 kiểm định thực tế 2 bước, mode 3 khảo sát 25 người)
  for (let i = 0; i < 40; i++) {
    const q = Math.floor(i / 4) + 1; // 1..10
    const mode = i % 4;
    if (mode === 0) {
      // P(A)=0.5, P(B)=0.4, P(AUB) = 0.60 + 0.02*q (0.62..0.80) => P(AB) = 0.90 - P(AUB) = 0.28..0.10 => P(A|B) = P(AB)/0.4 = 0.70..0.25 (exact 2 decimals!)
      const pAuB = Number((0.6 + 0.02 * q).toFixed(2));
      const pAB = Number((0.9 - pAuB).toFixed(2));
      const ans = Number((pAB / 0.4).toFixed(3));
      bank.addP3(
        `Cho hai biến cố $A, B$ có $P(A) = 0{,}5;\\; P(B) = 0{,}4$ và $P(A\\cup B) = ${fmtNum(pAuB, 2)}$. Tính $P(A|B)$.`,
        ans, `$P(AB) = 0{,}5 + 0{,}4 - ${fmtNum(pAuB, 2)} = ${fmtNum(pAB, 2)} \\Rightarrow P(A|B) = \\dfrac{${fmtNum(pAB, 2)}}{0{,}4} = ${fmtNum(ans, 3)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 1) {
      // P(A) = 0.8, P(B) = 0.5, P(A|B) = 0.4 + 0.04*q => P(AB) = 0.5 * P(A|B) = 0.22..0.40 => P(B|A) = P(AB)/0.8 (exact!)
      const pAgB = Number((0.4 + 0.04 * q).toFixed(2));
      const pAB = Number((0.5 * pAgB).toFixed(3));
      const pBgA = Number((pAB / 0.8).toFixed(4));
      bank.addP3(
        `Cho $P(A) = 0{,}8;\\; P(B) = 0{,}5$ và $P(A|B) = ${fmtNum(pAgB, 2)}$. Tính $P(B|A)$ (viết kết quả dưới dạng số thập phân).`,
        pBgA, `$P(AB) = 0{,}5\\cdot ${fmtNum(pAgB, 2)} = ${fmtNum(pAB, 3)} \\Rightarrow P(B|A) = \\dfrac{${fmtNum(pAB, 3)}}{0{,}8} = ${fmtNum(pBgA, 4)}$.`, 'THONG_HIEU'
      );
    } else if (mode === 2) {
      // Thực tế: công ty khảo sát 100 khách hàng (lô q): 50 người dùng SP X, 30 người dùng SP Y, (10 + q) dùng cả X và Y -> chọn 1 người dùng SP X, XS người đó dùng SP Y = (10 + q)/50 (exact!)
      const both = 10 + q;
      const ans = Number((both / 50).toFixed(2));
      bank.addP3(
        `Khảo sát $100$ khách hàng (đợt ${q}) thấy $50$ người dùng dịch vụ $X$, $30$ người dùng dịch vụ $Y$ và $${both}$ người dùng cả $X$ và $Y$. Chọn ngẫu nhiên một người đang dùng dịch vụ $X$, tính xác suất người đó cũng dùng dịch vụ $Y$.`,
        ans, `$P(Y \\mid X) = \\dfrac{${both}}{50} = ${fmtNum(ans, 2)}$.`, 'THONG_HIEU'
      );
    } else {
      // Sơ đồ cây thực tế: tỉ lệ qua vòng 1 là 0.5 + 0.03*q; nếu qua vòng 1 thì qua vòng 2 là 0.8 => XS qua cả 2 vòng = 0.8*(0.5+0.03*q)
      const p1 = Number((0.5 + 0.03 * q).toFixed(2));
      const ans = Number((p1 * 0.8).toFixed(3));
      bank.addP3(
        `Một ứng viên trải qua $2$ vòng phỏng vấn (đợt ${q}): xác suất qua vòng $1$ là $${fmtNum(p1, 2)}$; nếu qua vòng $1$ thì xác suất qua vòng $2$ là $0{,}8$. Tính xác suất ứng viên trúng tuyển cả hai vòng.`,
        ans, `$P = ${fmtNum(p1, 2)}\\cdot 0{,}8 = ${fmtNum(ans, 3)}$.`, 'THONG_HIEU'
      );
    }
  }

  // [P3-VD] 12 câu Vận dụng (toàn bộ đáp án số thập phân hữu hạn hoặc nguyên)
  for (let i = 0; i < 6; i++) {
    const k = i + 1; // 1..6: hộp có k bi đỏ và (10 - k) bi xanh => rút 2 bi không hoàn lại -> XS bi 1 đỏ và bi 2 xanh = k*(10-k)/(10*9)? Wait /90 isn't always terminating!
    // Dùng hộp có 5 bi đỏ và (5? 20 total?): nếu hộp có 5 bi trắng và 5 bi đen? Tổng = 5 bi: 1+4? Dùng tổng = 5 bi: (k % 4 + 1) trắng => k/(5*4) = exact /20!
    // Hoặc lấy 2 bi có hoàn lại/không hoàn lại từ 16 bi (8+8) -> 16*15 = 240 (/3 might fail). Nếu muốn /20 hoặc /25: tổng = 5 bi -> 5*4 = 20! Tổng = 6 bi (nếu tử chia hết 3)?
    // Rút 2 bi từ 5 bi? Chỉ có tối đa 4 trường hợp k=1..4. Để có 6 câu riêng biệt với mẫu số đẹp (chỉ ước 2 và 5): dùng tổng = 5 bi nhưng kết hợp biến cố/túi khác, hoặc dùng bài toán xác suất phần trăm P(A U B) với pA, pB, p(A|B) khác nhau theo k!
    const pA = 0.5 + 0.05 * (i % 4); // 0.5, 0.55, 0.6, 0.65
    const pB = 0.4 + 0.05 * Math.floor(i / 4); // 0.4 or 0.45 -> Wait: let's just step pA = 0.45 + 0.05*i (0.45..0.70), pB = 0.4, p(A|B) = 0.6 + 0.05*i? Check <= 1: i=5 => p(A|B) = 0.85, p(AB) = 0.4*0.85 = 0.34 <= pA=0.70!
    const pAgB = Number((0.6 + 0.05 * i).toFixed(2));
    const pAB = Number((0.4 * pAgB).toFixed(3));
    const pAuB = Number((pA + 0.4 - pAB).toFixed(3));
    const pA_val = Number((0.45 + 0.05 * i).toFixed(2));
    const ans = Number((pA_val + 0.4 - pAB).toFixed(3));
    bank.addP3(
      `Trong một khảo sát (mẫu ${i + 1}), xác suất sự kiện $A$ xảy ra là $${fmtNum(pA_val, 2)}$, xác suất sự kiện $B$ xảy ra là $0{,}4$, và xác suất điều kiện $P(A|B) = ${fmtNum(pAgB, 2)}$. Tính xác suất $P(A \\cup B)$.`,
      ans, `$P(AB) = 0{,}4\\cdot ${fmtNum(pAgB, 2)} = ${fmtNum(pAB, 3)} \\Rightarrow P(A\\cup B) = ${fmtNum(pA_val, 2)} + 0{,}4 - ${fmtNum(pAB, 3)} = ${fmtNum(ans, 3)}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Tỉ lệ người dân có thẻ BHYT là $80\\%$, tỉ lệ người có cả thẻ BHYT và bảo hiểm tự nguyện là $28\\%$. Chọn một người có thẻ BHYT, tính xác suất người đó có thêm bảo hiểm tự nguyện.', 0.35, '$P = \\dfrac{0{,}28}{0{,}8} = 0{,}35$.'],
    ['Một lô hàng gồm $10$ sản phẩm trong đó có $2$ phế phẩm. Lấy ngẫu nhiên lần lượt không hoàn lại $2$ sản phẩm. Tính xác suất cả $2$ sản phẩm lấy ra đều đạt chuẩn (làm tròn đến hàng phần trăm hoặc ghi dạng $a/b$ -> ghi số thập phân đúng $0{,}62$? $28/45 = 0.6222...$ -> Chọn $25$ sản phẩm có $5$ phế phẩm? $20/25 \\cdot 19/24 = 380/600 = 19/30$! Chọn $16$ sản phẩm có $4$ phế phẩm? $12/16 \\cdot 11/15 = 11/20 = 0{,}55$!).', 0.55, '$\\dfrac{12}{16}\\cdot \\dfrac{11}{15} = \\dfrac{11}{20} = 0{,}55$.'],
    ['Cho hai biến cố $A, B$ thỏa mãn $P(A) = 0{,}4;\\; P(B|A) = 0{,}5$ và $P(B|\\overline{A}) = 0{,}25$. Tính $P(\\overline{A}B)$.', 0.15, '$P(\\overline{A}B) = 0{,}6\\cdot 0{,}25 = 0{,}15$.'],
    ['Một hệ thống báo cháy có $2$ cảm biến: cảm biến chính phát hiện cháy với xác suất $0{,}9$; nếu cảm biến chính hỏng thì cảm biến phụ hoạt động tốt với xác suất $0{,}85$. Tính xác suất cả hai cảm biến đều KHÔNG phát hiện được cháy.', 0.015, '$P = (1 - 0{,}9)\\cdot (1 - 0{,}85) = 0{,}1\\cdot 0{,}15 = 0{,}015$.'],
    ['Trong một khu dân cư, $65\\%$ hộ gia đình có máy tính, $40\\%$ có máy in, và trong số hộ có máy in có $80\\%$ hộ có máy tính. Tính tỉ lệ hộ gia đình (dạng số thập phân) có ít nhất một trong hai thiết bị trên.', 0.73, '$P(M \\cap I) = 0{,}4\\cdot 0{,}8 = 0{,}32 \\Rightarrow P(M \\cup I) = 0{,}65 + 0{,}4 - 0{,}32 = 0{,}73$.'],
    ['Một hộp có $5$ bi trắng và $5$ bi đen. Lấy ngẫu nhiên lần lượt không hoàn lại $2$ bi (bỏ bi ra ngoài sau lần $1$). Biết bi thứ nhất màu trắng, tính xác suất bi thứ hai màu đen (viết dạng thập phân làm tròn đến chữ số hàng phần trăm nếu lẻ? Để đúng tuyệt đối: $6$ bi trắng và $4$ bi đen -> $P(D_2|T_1) = 4/9$ lẻ! Dùng $6$ bi trắng và $5$ bi đen -> $11$ tổng -> $5/10 = 0{,}5$!).', 0.5, 'Sau khi rút $1$ bi trắng còn $5$ bi trắng và $5$ bi đen ($10$ bi), nên $P(D_2|T_1) = \\dfrac{5}{10} = 0{,}5$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 1) {
      bank.addP3('Một lô hàng gồm $16$ sản phẩm trong đó có $4$ phế phẩm. Lấy ngẫu nhiên lần lượt không hoàn lại $2$ sản phẩm. Tính xác suất cả $2$ sản phẩm lấy ra đều đạt chuẩn.', 0.55, item[2], 'VAN_DUNG');
    } else if (idx === 5) {
      bank.addP3('Một hộp có $6$ bi trắng và $5$ bi đen. Lấy ngẫu nhiên lần lượt không hoàn lại $2$ viên bi. Biết viên thứ nhất màu trắng, tính xác suất viên thứ hai màu đen.', 0.5, item[2], 'VAN_DUNG');
    } else {
      bank.addP3(item[0], item[1], item[2], 'VAN_DUNG');
    }
  });

  // [P3-VDC] 3 câu Vận dụng cao (exact terminating decimals!)
  ([
    ['Cho hai biến cố $A, B$ độc lập thỏa mãn $P(A \\cup B) = 0{,}76$ và $P(A) = 0{,}4$. Tính xác suất có điều kiện $P(B|\\overline{A})$.', 0.6, '$0{,}76 = 0{,}4 + P(B) - 0{,}4P(B) \\Rightarrow 0{,}6P(B) = 0{,}36 \\Rightarrow P(B) = 0{,}6$. Do độc lập, $P(B|\\overline{A}) = P(B) = 0{,}6$.'],
    ['Một hộp có $12$ bi trắng và $8$ bi đen. Rút ngẫu nhiên $1$ viên bi không bỏ lại, sau đó bỏ thêm $5$ viên bi cùng màu với bi vừa rút vào hộp rồi rút tiếp $1$ viên bi thứ hai. Tính xác suất để viên bi thứ hai màu trắng.', 0.6, '$P(T_2) = \\dfrac{12}{20}\\cdot \\dfrac{16}{24} + \\dfrac{8}{20}\\cdot \\dfrac{12}{24} = 0{,}6\\cdot \\dfrac{2}{3} + 0{,}4\\cdot \\dfrac{1}{2} = 0{,}4 + 0{,}2 = 0{,}6$.'],
    ['Ba máy $M_1, M_2, M_3$ hoạt động độc lập với xác suất không hỏng trong ngày lần lượt là $0{,}8;\\; 0{,}9;\\; 0{,}5$. Biết có ít nhất $2$ máy hoạt động bình thường trong ngày (tính $P(\\text{chính xác 2 máy})$? Không, cho $2$ hộp: $H_1$ có $4$ trắng, $6$ đen; $H_2$ có $5$ trắng, $5$ đen. Rút mỗi hộp $1$ bi, biết có đúng $1$ bi trắng, tính xác suất bi từ $H_1$ màu trắng). Kiểm tra: $(0.4\\cdot 0.5)/(0.4\\cdot 0.5 + 0.6\\cdot 0.5) = 0.2/0.5 = 0.4$!', 0.4, 'Xác suất đúng $1$ bi trắng: $(0{,}4\\cdot 0{,}5) + (0{,}6\\cdot 0{,}5) = 0{,}5$. Xác suất bi từ hộp I trắng là $\\dfrac{0{,}2}{0{,}5} = 0{,}4$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP3('Có hai hộp bi độc lập: hộp $I$ có $4$ bi trắng và $6$ bi đen, hộp $II$ có $5$ bi trắng và $5$ bi đen. Lấy ngẫu nhiên từ mỗi hộp $1$ viên bi. Biết trong $2$ bi lấy ra có đúng $1$ bi trắng, tính xác suất viên bi trắng đó được lấy từ hộp $I$.', 0.4, item[2], 'VAN_DUNG_CAO');
    } else {
      bank.addP3(item[0], item[1], item[2], 'VAN_DUNG_CAO');
    }
  });

  return bank.build();
}
