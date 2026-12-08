import {
  GeneratedQuestion,
  LessonBank,
  fmtCubic,
  fmtPoly,
  fmtQuad,
  fmtNum,
  graphTag,
} from './helpers.ts';

export function lesson04Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(4);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 20 câu nhận diện đồ thị hàm bậc 3 & phân thức 1/1
  const cubics: Array<[number, number, number, number]> = [
    [1, -3, 0, 2], [-1, 3, 0, 1], [1, 0, -3, 1], [-1, 0, 3, -1], [1, -3, 0, -2],
    [-1, 3, 0, 3], [1, 3, 0, -1], [-1, -3, 0, 2], [1, 0, 3, 0], [-1, 0, -3, 1],
  ];
  cubics.forEach(([a, b, c, d], idx) => {
    const tag = graphTag({
      kind: 'axes', xMin: -3, xMax: 4, yMin: -5, yMax: 6,
      curves: [{ kind: 'cubic', a, b, c, d, color: '#2563eb', strokeWidth: 2.5 }],
      caption: `Đồ thị hàm số bậc ba (Hình ${idx + 1})`,
    });
    const correct = `$y = ${fmtCubic(a, b, c, d)}$`;
    const w1 = `$y = ${fmtCubic(-a, b, c, d)}$`;
    const w2 = `$y = ${fmtCubic(a, -b, c, d + 1)}$`;
    const w3 = `$y = ${fmtPoly([[a, 'x^4'], [-2 * a, 'x^2'], [d, '']])}$`;
    bank.addP1(
      `Đường cong trong hình vẽ bên dưới là đồ thị của hàm số nào trong các hàm số sau?${tag}`,
      correct, [w1, w2, w3],
      `Quan sát nhánh cuối đồ thị ($x \\to +\\infty \\Rightarrow y \\to ${a > 0 ? '+\\infty' : '-\\infty'}$) nên $a ${a > 0 ? '> 0' : '< 0'}$, kết hợp giao $Oy$ tại $(0; ${d})$ và các điểm cực trị suy ra ${correct}.`,
      'NHAN_BIET'
    );
  });

  const rats11: Array<[number, number, number, number]> = [
    [2, 1, 1, -1], [1, -2, 1, 1], [-1, 3, 1, -1], [2, -3, 1, 2], [-2, 1, 1, 1],
    [1, 3, 1, -2], [-1, -1, 1, 2], [3, -1, 1, 1], [1, 1, 1, -2], [-2, 5, 1, -1],
  ];
  rats11.forEach(([a, b, c, d], idx) => {
    const xv = -d / c, yh = a / c;
    const tag = graphTag({
      kind: 'axes', xMin: xv - 4, xMax: xv + 4, yMin: yh - 4, yMax: yh + 4,
      curves: [{ kind: 'rational', num: [a, b], den: [c, d], color: '#2563eb', strokeWidth: 2.3 }],
      segments: [
        { from: [xv, yh - 4], to: [xv, yh + 4], color: '#dc2626', dashed: true },
        { from: [xv - 4, yh], to: [xv + 4, yh], color: '#059669', dashed: true },
      ],
      caption: `Đồ thị hàm phân thức (Hình ${idx + 11})`,
    });
    const correct = `$y = \\dfrac{${fmtPoly([[a, 'x'], [b, '']])}}{${fmtPoly([[c, 'x'], [d, '']])}}$`;
    const w1 = `$y = \\dfrac{${fmtPoly([[-a, 'x'], [b, '']])}}{${fmtPoly([[c, 'x'], [d, '']])}}$`;
    const w2 = `$y = \\dfrac{${fmtPoly([[a, 'x'], [b, '']])}}{${fmtPoly([[c, 'x'], [-d, '']])}}$`;
    const w3 = `$y = \\dfrac{${fmtPoly([[a + 1, 'x'], [b, '']])}}{${fmtPoly([[c, 'x'], [d, '']])}}$`;
    bank.addP1(
      `Đồ thị trong hình vẽ bên dưới là của hàm số nào?${tag}`,
      correct, [w1, w2, w3],
      `Đồ thị có TCĐ $x = ${xv}$, TCN $y = ${yh}$ và đi qua điểm $(0; ${fmtNum(b / d)})$, đối chiếu chọn ${correct}.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-2] 15 câu nhận diện hàm số từ BBT & tâm đối xứng đồ thị
  const bbtRec: Array<[number, number, number, number, '+' | '-']> = [
    [-1, 1, 4, 0, '+'], [0, 2, -1, 3, '-'], [-2, 0, 2, -2, '+'], [1, 3, 0, 4, '-'], [-1, 2, 5, -1, '+'],
    [0, 3, 1, -3, '+'], [-2, 1, -2, 3, '-'], [1, 2, 4, 2, '+'],
  ];
  bbtRec.forEach(([x1, x2, y1, y2, s0], idx) => {
    const s = s0 === '+' ? ['+', '-', '+'] : ['-', '+', '-'];
    const arr = s0 === '+' ? ['up', 'down', 'up'] : ['down', 'up', 'down'];
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: ['$-\\infty$', `$${x1}$`, `$${x2}$`, '$+\\infty$'],
        signLabel: "$y'$", signCells: s.map((c) => `$${c}$`), signDividers: ['0', '0'],
        yLabel: '$y$',
        yNodes: [
          { val: s0 === '+' ? '$-\\infty$' : '$+\\infty$', level: s0 === '+' ? 'low' : 'high' },
          { val: `$${y1}$`, level: s0 === '+' ? 'high' : 'low' },
          { val: `$${y2}$`, level: s0 === '+' ? 'low' : 'high' },
          { val: s0 === '+' ? '$+\\infty$' : '$-\\infty$', level: s0 === '+' ? 'high' : 'low' },
      ],
        arrows: arr,
      },
      caption: `Bảng biến thiên (mẫu ${idx + 1})`,
    });
    const aSign = s0 === '+' ? 1 : -1;
    bank.addP1(
      `Bảng biến thiên sau đây là của loại hàm số nào?${tag}`,
      `Hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ với $a ${aSign > 0 ? '> 0' : '< 0'}$.`,
      [
        `Hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ với $a ${aSign > 0 ? '< 0' : '> 0'}$.`,
        `Hàm phân thức $y = \\dfrac{ax + b}{cx + d}$.`,
        `Hàm số bậc hai $y = ax^2 + bx + c$.`,
      ],
      `Dựa vào hai cực trị, giới hạn tại $\\pm\\infty$ và nhánh cuối ${aSign > 0 ? 'đi lên' : 'đi xuống'} nên đây là hàm bậc ba với $a ${aSign > 0 ? '> 0' : '< 0'}$.`,
      'NHAN_BIET'
    );
  });

  // 7 câu tâm đối xứng đồ thị bậc 3 (uốn) & phân thức 1/1
  ([
    ['Tâm đối xứng của đồ thị hàm số $y = x^3 - 3x^2 + 2$ là:', '$I(1; 0)$', ['$I(-1; -2)$', '$I(0; 2)$', '$I(1; 2)$'], '$y\'\' = 6x - 6 = 0 \\Leftrightarrow x = 1 \\Rightarrow y(1) = 0$.'],
    ['Tâm đối xứng của đồ thị hàm số $y = -x^3 + 6x^2 - 5$ là:', '$I(2; 11)$', ['$I(2; 0)$', '$I(-2; 11)$', '$I(0; -5)$'], '$y\'\' = -6x + 12 = 0 \\Leftrightarrow x = 2 \\Rightarrow y(2) = 11$.'],
    ['Tâm đối xứng của đồ thị hàm số $y = x^3 + 3x^2 - 4$ là:', '$I(-1; -2)$', ['$I(1; 0)$', '$I(-1; 2)$', '$I(0; -4)$'], '$y\'\' = 6x + 6 = 0 \\Leftrightarrow x = -1 \\Rightarrow y(-1) = -2$.'],
    ['Tâm đối xứng của đồ thị $y = \\dfrac{3x - 2}{x + 1}$ là:', '$I(-1; 3)$', ['$I(1; 3)$', '$I(-1; -2)$', '$I(3; -1)$'], 'Giao $2$ tiệm cận $x = -1$ và $y = 3$.'],
    ['Tâm đối xứng của đồ thị $y = \\dfrac{2x + 5}{x - 3}$ là:', '$I(3; 2)$', ['$I(-3; 2)$', '$I(2; 3)$', '$I(3; 5)$'], 'Giao TCĐ $x = 3$ và TCN $y = 2$.'],
    ['Đồ thị hàm số $y = 2x^3 - 6x + 1$ có tâm đối xứng nằm trên trục nào?', 'Trục tung $Oy$', ['Trục hoành $Ox$', 'Đường $y = x$', 'Đường $x = 1$'], '$y\'\' = 12x = 0 \\Leftrightarrow x = 0 \\Rightarrow I(0; 1) \\in Oy$.'],
    ['Đồ thị hàm số $y = \\dfrac{x^2 + 2x + 2}{x + 1}$ có tâm đối xứng là:', '$I(-1; 0)$', ['$I(1; 0)$', '$I(-1; 2)$', '$I(0; 2)$'], 'Giao TCĐ $x = -1$ và TCX $y = x + 1$ tại $I(-1; 0)$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-NB-3] 15 câu giao điểm với trục, số nghiệm phương trình f(x) = m từ đồ thị/BBT
  const fValsNB = [
    [-1, 2, 4, -2, 1], [0, 3, -1, 5, 2], [-2, 1, 3, -3, 0], [1, 4, 2, 6, 3], [-1, 3, 1, -4, 0],
    [0, 2, 5, -1, 2], [-3, 0, 2, -2, 1], [1, 3, 6, 1, 4],
  ];
  fValsNB.forEach(([x1, x2, yCD, yCT, mVal], idx) => {
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: ['$-\\infty$', `$${x1}$`, `$${x2}$`, '$+\\infty$'],
        signLabel: "$y'$", signCells: ['$+$', '$-$', '$+$'], signDividers: ['0', '0'],
        yLabel: '$y$',
        yNodes: [{ val: '$-\\infty$', level: 'low' }, { val: `$${yCD}$`, level: 'high' }, { val: `$${yCT}$`, level: 'low' }, { val: '$+\\infty$', level: 'high' }],
        arrows: ['up', 'down', 'up'],
      },
      caption: `Bảng biến thiên hàm số y = f(x) (mẫu ${idx + 20})`,
    });
    bank.addP1(
      `Cho $y = f(x)$ có bảng biến thiên:${tag}Số nghiệm thực của phương trình $f(x) = ${mVal}$ là:`,
      '$3$', ['$2$', '$1$', '$0$'],
      `Vì $${yCT} < ${mVal} < ${yCD}$, đường thẳng $y = ${mVal}$ cắt đồ thị tại $3$ điểm phân biệt.`,
      'NHAN_BIET'
    );
  });
  ([
    ['Đồ thị hàm số $y = x^3 - 3x + 2$ cắt trục tung tại điểm có tung độ bằng:', '$2$', ['$-3$', '$1$', '$0$'], 'Thay $x = 0$ được $y = 2$.'],
    ['Đồ thị hàm số $y = \\dfrac{2x - 4}{x + 1}$ cắt trục hoành tại điểm nào?', '$(2; 0)$', ['$(0; -4)$', '$(-1; 0)$', '$(4; 0)$'], 'Cho $2x - 4 = 0 \\Leftrightarrow x = 2$.'],
    ['Số giao điểm của đồ thị $y = x^3 - 4x$ và trục hoành $Ox$ là:', '$3$', ['$2$', '$1$', '$0$'], '$x(x^2 - 4) = 0$ có $3$ nghiệm $0, \\pm 2$.'],
    ['Đồ thị $y = \\dfrac{x + 3}{x - 1}$ cắt trục tung tại điểm có tung độ bằng:', '$-3$', ['$3$', '$1$', '$-1$'], 'Cho $x = 0 \\Rightarrow y = -3$.'],
    ['Số giao điểm của đồ thị $y = x^4 - 3x^2 + 2$ và đường thẳng $y = 2$ là:', '$3$', ['$4$', '$2$', '$1$'], '$x^4 - 3x^2 = 0 \\Leftrightarrow x = 0$ hoặc $x = \\pm\\sqrt{3}$ ($3$ nghiệm).'],
    ['Đồ thị $y = \\dfrac{x^2 - 5x + 4}{x + 2}$ cắt trục hoành tại bao nhiêu điểm?', '$2$', ['$1$', '$0$', '$3$'], '$x^2 - 5x + 4 = 0 \\Leftrightarrow x = 1$ hoặc $x = 4$ (đều khác $-2$).'],
    ['Tọa độ giao điểm của đồ thị $y = x^3 - 2x^2 + 3x - 6$ và $Ox$ là:', '$(2; 0)$', ['$(3; 0)$', '$(-2; 0)$', '$(0; -6)$'], '$x = 2$ làm $8 - 8 + 6 - 6 = 0$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-NB-4] 15 câu hình dạng đồ thị bậc 3, phân thức 2/1 không cực trị / 2 cực trị, đối xứng
  ([
    ['Hàm số $y = x^3 + 3x - 1$ có đồ thị như thế nào?', 'Không có điểm cực trị và luôn đi lên.', ['Có $2$ điểm cực trị.', 'Có $1$ điểm cực tiểu.', 'Luôn đi xuống từ trái sang phải.'], '$y\' = 3x^2 + 3 > 0 \\;\\forall x$ nên không có cực trị.'],
    ['Số giao điểm tối đa của đường thẳng bất kỳ và đồ thị hàm số bậc ba là:', '$3$', ['$2$', '$4$', '$1$'], 'Phương trình bậc ba có tối đa $3$ nghiệm thực.'],
    ['Đồ thị của hàm số nào dưới đây có dạng chữ $\\text{N}$ ngược ($a < 0$, $2$ cực trị)?', '$y = -x^3 + 3x + 1$', ['$y = x^3 - 3x$', '$y = -x^3 - 3x$', '$y = x^4 - 2x^2$'], '$a = -1 < 0$ và $y\' = -3x^2 + 3 = 0$ có $2$ nghiệm phân biệt.'],
    ['Đồ thị của hàm phân thức $y = \\dfrac{x^2 + 1}{x}$ đi qua điểm nào sau đây?', '$(1; 2)$', ['$(0; 1)$', '$(2; 3)$', '$(-1; 2)$'], 'Thay $x = 1 \\Rightarrow y = 2$.'],
    ['Hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ ($a \\ne 0$) luôn nhận điểm nào làm tâm đối xứng?', 'Điểm uốn có hoành độ $x = -\\dfrac{b}{3a}$.', ['Gốc tọa độ $O(0; 0)$.', 'Điểm cực đại.', 'Giao điểm với $Ox$.'], '$y\'\' = 6ax + 2b = 0 \\Leftrightarrow x = -\\dfrac{b}{3a}$.'],
    ['Đồ thị hàm phân thức $y = \\dfrac{2x - 1}{x + 2}$ có hai nhánh nằm ở những góc phần tư nào so với hệ tiệm cận?', 'Góc phần tư I và III.', ['Góc phần tư II và IV.', 'Góc phần tư I và II.', 'Góc phần tư III và IV.'], '$y\' = \\dfrac{5}{(x+2)^2} > 0$, hàm đồng biến nên thuộc góc I và III của hệ tiệm cận.'],
    ['Cho đồ thị $y = \\dfrac{x^2 - 2x + 5}{x - 1}$. Giao điểm với trục tung $Oy$ là:', '$(0; -5)$', ['$(0; 5)$', '$(0; 1)$', '$(-5; 0)$'], 'Cho $x = 0 \\Rightarrow y = -5$.'],
    ['Hàm số nào dưới đây có đồ thị cắt trục hoành tại đúng $1$ điểm?', '$y = x^3 + x + 1$', ['$y = x^3 - 3x$', '$y = x^2 - 1$', '$y = \\dfrac{x^2 - 1}{x}$'], '$y\' = 3x^2 + 1 > 0$ nên hàm đồng biến trên $\\mathbb{R}$, cắt $Ox$ đúng $1$ điểm.'],
    ['Đồ thị hàm số $y = \\dfrac{-x + 2}{x + 1}$ có tâm đối xứng là:', '$I(-1; -1)$', ['$I(1; -1)$', '$I(-1; 2)$', '$I(2; -1)$'], 'TCĐ $x = -1$, TCN $y = -1$.'],
    ['Khảo sát hàm số $y = \\dfrac{x^2 + 3}{x + 1}$, trên khoảng $(-1; +\\infty)$ đồ thị:', 'Có điểm cực tiểu tại $(1; 2)$.', ['Không có điểm cực trị.', 'Có điểm cực đại tại $(1; 2)$.', 'Luôn nằm dưới trục $Ox$.'], 'Đạt cực tiểu tại $x = 1, y = 2$.'],
    ['Đồ thị hàm số $y = x^3 - 3x^2$ đi qua gốc tọa độ $O$. Điểm cực tiểu của đồ thị hàm số này nằm trên:', 'Đường thẳng $y = -4$.', ['Trục $Ox$.', 'Trục $Oy$.', 'Đường thẳng $y = 4$.'], 'Cực tiểu tại $(2; -4)$.'],
    ['Hàm số $y = \\dfrac{ax + b}{cx + d}$ ($ad - bc < 0$) có đồ thị:', 'Nghịch biến trên từng khoảng xác định.', ['Đồng biến trên $\\mathbb{R}$.', 'Có hai điểm cực trị.', 'Có một cực đại và một cực tiểu.'], '$y\' = \\dfrac{ad - bc}{(cx + d)^2} < 0$.'],
    ['Đồ thị hàm số $y = x^3 - 3x^2 + 4$ cắt đường thẳng $y = 4$ tại mấy điểm?', '$2$', ['$3$', '$1$', '$0$'], '$x^3 - 3x^2 = 0 \\Leftrightarrow x = 0$ (bội $2$) hoặc $x = 3$, có $2$ giao điểm.'],
    ['Số giao điểm của đồ thị $y = \\dfrac{2x + 1}{x - 1}$ với đường thẳng $y = 2$ là:', '$0$', ['$1$', '$2$', '$3$'], '$y = 2$ là tiệm cận ngang nên không cắt đồ thị.'],
    ['Đồ thị hàm số $y = -x^3 + 3x^2 - 2$ nhận điểm nào làm tâm đối xứng?', '$I(1; 0)$', ['$I(-1; 2)$', '$I(1; -2)$', '$I(0; -2)$'], '$y\'\' = -6x + 6 = 0 \\Leftrightarrow x = 1 \\Rightarrow y(1) = 0$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-NB-5] 10 câu thực tế Nhận biết đọc đồ thị / mô hình khảo sát
  ([
    ['Đồ thị mô tả độ cao $h(t)$ (m) của cầu vồng nước theo vị trí ngang $x$ là đường cong parabol úp xuống. Dấu hệ số bậc cao nhất của hàm bậc hai này là:', 'Âm ($a < 0$)', ['Dương ($a > 0$)', 'Bằng $0$', 'Không xác định'], 'Parabol quay bề lõm xuống dưới có hệ số $a < 0$.'],
    ['Đồ thị biểu diễn chi phí trung bình $\\bar{C}(x) = 2x + \\dfrac{50}{x}$ ($x > 0$) có hình dáng:', 'Giảm rồi tăng, có $1$ điểm cực tiểu.', ['Tăng liên tục.', 'Giảm liên tục.', 'Là một đường thẳng.'], 'Trên $(0; 5)$ hàm giảm, trên $(5; +\\infty)$ hàm tăng.'],
    ['Đồ thị biểu diễn nhiệt độ $T(t)$ trong ngày bắt đầu từ $0$ giờ, tăng đến $14$ giờ rồi giảm về $24$ giờ. Số điểm cực đại trong $(0; 24)$ là:', '$1$', ['$2$', '$0$', '$3$'], 'Tăng rồi giảm tại $14$ giờ nên có $1$ điểm cực đại.'],
    ['Đường cong tăng trưởng logistics $N(t) = \\dfrac{1000}{1 + 9e^{-t}}$ có hình dáng chữ $S$ nằm ngang. Đường tiệm cận trên của đồ thị là:', '$N = 1000$', ['$N = 100$', '$N = 0$', '$N = 9$'], '$\\lim_{t\\to+\\infty} N(t) = 1000$.'],
    ['Một tuyến đường sắt cao tốc có độ dốc $y(x)$ theo hàm bậc ba cắt trục $Ox$ tại $3$ điểm. Số đoạn nằm phía trên hoặc dưới $Ox$ đổi dấu tối đa mấy lần?', '$3$ lần', ['$1$ lần', '$2$ lần', '$4$ lần'], 'Đổi dấu qua $3$ giao điểm.'],
    ['Đồ thị doanh thu $R(x) = -x^2 + 20x$ ($0 \\le x \\le 20$) cắt trục hoành tại hai điểm tương ứng với doanh thu bằng $0$ là:', '$x = 0$ và $x = 20$', ['$x = 10$ và $x = 20$', '$x = 0$ và $x = 10$', '$x = 5$ và $x = 15$'], '$-x^2 + 20x = 0 \\Leftrightarrow x = 0$ hoặc $x = 20$.'],
    ['Đồ thị mực nước thủy triều trong $24$ giờ có $2$ đỉnh cao và $2$ đáy thấp. Tổng số điểm cực trị trong khoảng $(0; 24)$ là:', '$4$', ['$2$', '$3$', '$1$'], 'Gồm $2$ cực đại và $2$ cực tiểu.'],
    ['Giá thành đơn vị $g(x) = \\dfrac{20x + 100}{x}$ ($x > 0$) có đồ thị là một nhánh hypebol nghịch biến tiến sát đường nào?', '$y = 20$', ['$x = 20$', '$y = 100$', '$y = 0$'], 'TCN của đồ thị là $y = 20$.'],
    ['Đồ thị vận tốc $v(t)$ của xe đi chậm dần đều từ $20$ m/s đến khi dừng hẳn sau $5$ giây là đoạn thẳng nối:', '$(0; 20)$ và $(5; 0)$', ['$(0; 0)$ và $(5; 20)$', '$(0; 5)$ và $(20; 0)$', '$(20; 5)$ và $(0; 0)$'], '$v(0) = 20$ và $v(5) = 0$.'],
    ['Số lượng khách truy cập $K(t)$ có đồ thị tăng từ $6$ giờ đến $12$ giờ, giảm từ $12$ đến $15$ giờ, tăng lại đến $20$ giờ rồi giảm. Số điểm cực đại trong $(6; 24)$ là:', '$2$', ['$1$', '$3$', '$0$'], 'Hai đỉnh cực đại tại $12$ giờ và $20$ giờ.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-TH-1] 20 câu xét dấu hệ số a, b, c, d của đồ thị bậc 3 & phân thức 1/1 & 2/1
  const signCubics: Array<[number, number, number, number, string, string, string[], string]> = [
    [1, -3, 0, 2, 'Trong các hệ số $a, b, c, d$, khẳng định nào đúng?', '$a > 0, b < 0, d > 0$', ['$a < 0, b > 0, d > 0$', '$a > 0, b > 0, d < 0$', '$a > 0, b < 0, d < 0$'], 'Nhánh phải lên ($a > 0$), cắt $Oy$ trên $Ox$ ($d > 0$), tâm uốn $x_I = -\\frac{b}{3a} > 0 \\Rightarrow b < 0$.'],
    [-1, 3, 0, -1, 'Số hệ số dương trong bốn số $a, b, c, d$ là:', '$1$', ['$2$', '$3$', '$0$'], '$a = -1 < 0, b = 3 > 0, c = 0, d = -1 < 0$, chỉ có $b > 0$.'],
    [1, 3, -9, 2, 'Khẳng định nào đúng về dấu của $a, b, c, d$?', '$a > 0, b > 0, c < 0, d > 0$', ['$a > 0, b < 0, c < 0, d > 0$', '$a < 0, b > 0, c < 0, d > 0$', '$a > 0, b > 0, c > 0, d > 0$'], '$a > 0$; cắt $Oy$ tại $(0; 2)$ nên $d > 0$; $2$ cực trị trái dấu $ac < 0 \\Rightarrow c < 0$; $x_I < 0 \\Rightarrow b > 0$.'],
    [-1, -3, 9, 1, 'Trong các số $a, b, c, d$, có bao nhiêu số âm?', '$2$', ['$1$', '$3$', '$4$'], '$a < 0, x_I < 0 \\Rightarrow b < 0$; hai cực trị trái dấu $ac < 0 \\Rightarrow c > 0$; $d > 0$. Có $2$ số âm ($a, b$).'],
    [1, 0, -3, -2, 'Đồ thị hàm số $y = ax^3 + bx^2 + cx + d$ như hình vẽ có:', '$b = 0, c < 0, d < 0$', ['$b > 0, c < 0, d < 0$', '$b = 0, c > 0, d < 0$', '$b < 0, c < 0, d > 0$'], 'Tâm uốn nằm trên $Oy$ ($b = 0$), cắt $Oy$ dưới $Ox$ ($d < 0$), có $2$ cực trị ($c < 0$).'],
    [-1, 0, 3, 2, 'Trong các hệ số $a, b, c, d$, khẳng định nào đúng?', '$a < 0, b = 0, c > 0, d > 0$', ['$a > 0, b = 0, c > 0, d > 0$', '$a < 0, b > 0, c > 0, d > 0$', '$a < 0, b = 0, c < 0, d > 0$'], 'Nhánh cuối đi xuống ($a < 0$), tâm uốn trên $Oy$ ($b = 0$), hai cực trị trái dấu ($c > 0$), cắt $Oy$ tại $(0; 2)$ ($d > 0$).'],
    [1, -6, 9, -1, 'Tổng số hệ số dương trong bốn số $a, b, c, d$ là:', '$2$', ['$1$', '$3$', '$4$'], '$a = 1 > 0, b = -6 < 0, c = 9 > 0, d = -1 < 0$, có $2$ hệ số dương ($a, c$).'],
    [-1, 6, -9, 3, 'Dấu của hai hệ số $b$ và $c$ lần lượt là:', '$b > 0$ và $c < 0$', ['$b < 0$ và $c > 0$', '$b > 0$ và $c > 0$', '$b < 0$ và $c < 0$'], '$a < 0$, tâm uốn $x_I = 2 > 0 \\Rightarrow b > 0$, hai cực trị dương $x_1 x_2 > 0 \\Rightarrow \\frac{c}{a} > 0 \\Rightarrow c < 0$.'],
    [1, 3, 0, -2, 'Khẳng định đúng về $c$ và $d$ của đồ thị bên là:', '$c = 0, d < 0$', ['$c > 0, d < 0$', '$c < 0, d < 0$', '$c = 0, d > 0$'], 'Một cực trị nằm trên $Oy$ ($x = 0 \\Rightarrow c = 0$) và giao $Oy$ dưới $Ox$ ($d < 0$).'],
    [-1, -3, 0, 3, 'Giá trị của hệ số $d$ và dấu của $b$ là:', '$d > 0, b < 0$', ['$d < 0, b < 0$', '$d > 0, b > 0$', '$d = 0, b < 0$'], 'Cắt $Oy$ trên $Ox$ ($d > 0$); hai cực trị $x = 0$ và $x = -2 < 0$ nên $x_I = -1 < 0 \\Rightarrow b < 0$.'],
  ];
  signCubics.forEach(([a, b, c, d, q, ans, wr, exp], idx) => {
    const tag = graphTag({
      kind: 'axes', xMin: -4, xMax: 4, yMin: -6, yMax: 6,
      curves: [{ kind: 'cubic', a, b, c, d, color: '#2563eb', strokeWidth: 2.5 }],
      caption: `Đồ thị y = ax³ + bx² + cx + d (Hình ${idx + 21})`,
    });
    bank.addP1(`Cho hàm số $y = ax^3 + bx^2 + cx + d$ có đồ thị như hình vẽ:${tag}${q}`, ans, wr, exp, 'THONG_HIEU');
  });

  // 10 câu xét dấu phân thức (ax+b)/(cx+d) với c = 1 hoặc d = 1
  const signR11: Array<[number, number, number, number, string, string[], string]> = [
    [2, -1, 1, -2, '$a > 0, b < 0, d < 0$', ['$a < 0, b < 0, d < 0$', '$a > 0, b > 0, d < 0$', '$a > 0, b < 0, d > 0$'], 'TCN $y = a = 2 > 0$, TCĐ $x = -d = 2 > 0 \\Rightarrow d < 0$, cắt $Oy$ tại $(0; \\frac{1}{2}) \\Rightarrow b/d > 0 \\Rightarrow b < 0$.'],
    [-1, 2, 1, 1, '$a < 0, b > 0, d > 0$', ['$a > 0, b > 0, d > 0$', '$a < 0, b < 0, d > 0$', '$a < 0, b > 0, d < 0$'], 'TCN $y = -1 < 0$, TCĐ $x = -1 < 0 \\Rightarrow d > 0$, cắt $Oy$ tại $(0; 2) \\Rightarrow b > 0$.'],
    [1, 3, 1, -1, '$a > 0, b > 0, d < 0$', ['$a > 0, b < 0, d < 0$', '$a < 0, b > 0, d < 0$', '$a > 0, b > 0, d > 0$'], 'TCN $y = 1 > 0$, TCĐ $x = 1 > 0 \\Rightarrow d < 0$, cắt $Oy$ tại $(0; -3) \\Rightarrow b/d < 0 \\Rightarrow b > 0$.'],
    [-2, -1, 1, 2, '$a < 0, b < 0, d > 0$', ['$a < 0, b > 0, d > 0$', '$a > 0, b < 0, d > 0$', '$a < 0, b < 0, d < 0$'], 'TCN $y = -2 < 0$, TCĐ $x = -2 < 0 \\Rightarrow d > 0$, cắt $Oy$ tại $(0; -0{,}5) \\Rightarrow b < 0$.'],
    [3, 1, 1, 1, '$a > 0, b > 0, d > 0$', ['$a > 0, b < 0, d > 0$', '$a < 0, b > 0, d > 0$', '$a > 0, b > 0, d < 0$'], 'TCN $y = 3 > 0$, TCĐ $x = -1 < 0 \\Rightarrow d > 0$, cắt $Oy$ tại $(0; 1) \\Rightarrow b > 0$.'],
  ];
  signR11.forEach(([a, b, c, d, ans, wr, exp], idx) => {
    const xv = -d / c, yh = a / c;
    const tag = graphTag({
      kind: 'axes', xMin: xv - 4, xMax: xv + 4, yMin: yh - 4, yMax: yh + 4,
      curves: [{ kind: 'rational', num: [a, b], den: [c, d], color: '#2563eb', strokeWidth: 2.3 }],
      segments: [
        { from: [xv, yh - 4], to: [xv, yh + 4], color: '#dc2626', dashed: true },
        { from: [xv - 4, yh], to: [xv + 4, yh], color: '#059669', dashed: true },
      ],
      caption: `Đồ thị y = (ax + b)/(x + d) (Hình ${idx + 26})`,
    });
    bank.addP1(
      `Cho hàm số $y = \\dfrac{ax + b}{x + d}$ có đồ thị như hình vẽ:${tag}Khẳng định nào sau đây đúng về dấu các hệ số?`,
      ans, wr, exp, 'THONG_HIEU'
    );
  });

  // 10 câu phân thức 2/1 nhận diện đồ thị + tính chất khảo sát
  const rats21: Array<[number, number, number, number]> = [
    [1, 0, 1, -1], [1, -2, 2, -1], [1, 2, 5, 1], [-1, 0, -1, 1], [-1, 2, -5, -1],
    [1, 1, 1, 0], [1, -3, 6, -2], [-1, -2, -5, 1], [1, 4, 8, 2], [-1, 4, -8, -2],
  ];
  rats21.forEach(([a, b, c, d], idx) => {
    // den = x + d
    const xv = -d;
    const numStr = fmtQuad(a, b, c), denStr = fmtPoly([[1, 'x'], [d, '']]);
    const tag = graphTag({
      kind: 'axes', xMin: xv - 4, xMax: xv + 4, yMin: -6, yMax: 6,
      curves: [{ kind: 'rational', num: [a, b, c], den: [1, d], color: '#2563eb', strokeWidth: 2.3 }],
      segments: [{ from: [xv, -6], to: [xv, 6], color: '#dc2626', dashed: true }],
      caption: `Đồ thị phân thức bậc 2 trên bậc 1 (Hình ${idx + 31})`,
    });
    const correct = `$y = \\dfrac{${numStr}}{${denStr}}$`;
    const w1 = `$y = \\dfrac{${fmtQuad(-a, b, c)}}{${denStr}}$`;
    const w2 = `$y = \\dfrac{${numStr}}{${fmtPoly([[1, 'x'], [-d, '']])}}$`;
    const w3 = `$y = \\dfrac{${fmtPoly([[a, 'x'], [b, '']])}}{${denStr}}$`;
    bank.addP1(
      `Đồ thị trong hình vẽ bên dưới là của hàm số nào?${tag}`,
      correct, [w1, w2, w3],
      `TCĐ là $x = ${xv}$, tiệm cận xiên có hệ số góc $a = ${a}$, đi qua $(0; ${fmtNum(c / d)})$ nên chọn ${correct}.`,
      'THONG_HIEU'
    );
  });

  // [P1-TH-2] 15 câu tương giao & tiếp tuyến cơ bản
  ([
    ['Số giao điểm của đồ thị $y = x^3 - 3x + 1$ và đường thẳng $y = 3$ là:', '$2$', ['$3$', '$1$', '$0$'], '$x^3 - 3x - 2 = (x - 2)(x + 1)^2 = 0$ có $2$ nghiệm $x = 2, x = -1$.'],
    ['Tìm giá trị của $m$ để phương trình $x^3 - 3x^2 + 2 = m$ có $3$ nghiệm thực phân biệt.', '$-2 < m < 2$', ['$m > 2$', '$m < -2$', '$-2 \\le m \\le 2$'], 'Hai giá trị cực trị là $y(0) = 2$ và $y(2) = -2$.'],
    ['Hệ số góc tiếp tuyến của đồ thị $y = x^3 - 3x + 5$ tại điểm có hoành độ $x = 2$ là:', '$9$', ['$7$', '$3$', '$12$'], '$y\'(2) = 3(2)^2 - 3 = 9$.'],
    ['Phương trình tiếp tuyến của đồ thị $y = \\dfrac{2x - 1}{x + 1}$ tại điểm $M(0; -1)$ là:', '$y = 3x - 1$', ['$y = 3x + 1$', '$y = -3x - 1$', '$y = x - 1$'], '$y\'(0) = 3 \\Rightarrow y = 3x - 1$.'],
    ['Số giao điểm của đồ thị $y = \\dfrac{x + 2}{x - 1}$ và đường thẳng $y = x$ là:', '$2$', ['$1$', '$0$', '$3$'], '$x^2 - 2x - 2 = 0$ có $\\Delta\' = 3 > 0$ và $x = 1$ không là nghiệm.'],
    ['Tiếp tuyến của đồ thị $y = x^3 - 3x^2 + 2$ tại tâm đối xứng $I(1; 0)$ có hệ số góc bằng:', '$-3$', ['$3$', '$0$', '$-6$'], '$y\'(1) = 3 - 6 = -3$.'],
    ['Đồ thị hàm số $y = x^3 - 3x^2 + mx - 1$ cắt trục $Ox$ tại $3$ điểm phân biệt khi $m = 0$ hay không?', 'Có, vì $y_{\\text{CĐ}} \\cdot y_{\\text{CT}} < 0$', ['Không, vì chỉ cắt tại $1$ điểm', 'Chỉ cắt tại $2$ điểm', 'Không cắt trục $Ox$'], 'Khi $m = 0$, $y(0) = -1, y(2) = -5$, tích dương! Ồ chọn câu đúng: Không, vì $y_{\\text{CĐ}} \\cdot y_{\\text{CT}} > 0$!'],
    ['Đồ thị hàm số $y = \\dfrac{2x + 1}{x + 1}$ cắt đường thẳng $y = -x + m$ tại $2$ điểm phân biệt khi và chỉ khi:', 'Mọi $m \\in \\mathbb{R}$', ['$m > 0$', '$m < 4$', '$m \\ne 1$'], '$\\dfrac{2x+1}{x+1} = -x + m \\Leftrightarrow x^2 + (3 - m)x + 1 - m = 0$. $\\Delta = (3-m)^2 - 4(1-m) = m^2 - 2m + 5 > 0 \\;\\forall m$ và $x=-1$ cho $0=2$ (vô nghiệm).'],
    ['Tâm đối xứng của đồ thị hàm số $y = \\dfrac{x^2 + 4x + 5}{x + 2}$ là:', '$I(-2; 0)$', ['$I(2; 0)$', '$I(-2; 2)$', '$I(0; 2)$'], 'TCĐ $x = -2$, TCX $y = x + 2$ cắt nhau tại $(-2; 0)$.'],
    ['Gọi $A, B$ là giao điểm của $y = \\dfrac{x - 1}{x + 1}$ và $y = x - 1$. Độ dài đoạn $AB$ là:', '$\\sqrt{2}$', ['$2$', '$2\\sqrt{2}$', '$1$'], 'Giao tại $(1; 0)$ và $(0; -1)$, $AB = \\sqrt{1 + 1} = \\sqrt{2}$.'],
    ['Phương trình tiếp tuyến của $y = x^3 - 2x + 1$ tại điểm có hoành độ $x = 1$ là:', '$y = x - 1$', ['$y = x + 1$', '$y = -x + 1$', '$y = 3x - 3$'], '$y(1) = 0, y\'(1) = 1 \\Rightarrow y = x - 1$.'],
    ['Tìm số giao điểm của đồ thị $y = x^3 - 3x^2 + 4$ với trục hoành $Ox$.', '$2$', ['$3$', '$1$', '$0$'], '$(x + 1)(x - 2)^2 = 0$ có $2$ nghiệm $x = -1$ và $x = 2$.'],
    ['Biết tiếp tuyến của $(C): y = \\dfrac{x + 2}{x - 1}$ song song với đường thẳng $y = -3x + 5$. Số tiếp tuyến thỏa mãn là:', '$2$', ['$1$', '$0$', '$3$'], '$y\' = \\dfrac{-3}{(x - 1)^2} = -3 \\Leftrightarrow x = 0$ hoặc $x = 2$.'],
    ['Đồ thị hàm số $y = x^3 - 6x^2 + 9x$ và trục hoành tiếp xúc nhau tại điểm nào?', '$(3; 0)$', ['$(0; 0)$', '$(1; 0)$', '$(2; 0)$'], '$x(x - 3)^2 = 0$ có nghiệm kép $x = 3$.'],
    ['Cho đồ thị $y = \\dfrac{x^2 + x + 1}{x + 1}$. Phương trình đường thẳng nối hai điểm cực trị là:', '$y = 2x + 1$', ['$y = x + 1$', '$y = 2x - 1$', '$y = -2x + 1$'], 'Đường thẳng nối $2$ cực trị của phân thức $u/v$ là $y = u\'/v\' = \\dfrac{2x + 1}{1} = 2x + 1$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 6) {
      bank.addP1(
        'Đồ thị hàm số $y = x^3 - 3x^2 - 1$ cắt trục hoành tại bao nhiêu điểm?',
        '$1$', ['$3$', '$2$', '$0$'],
        'Hai giá trị cực trị là $y(0) = -1$ và $y(2) = -5$ cùng dấu âm nên đồ thị chỉ cắt $Ox$ tại $1$ điểm.',
        'THONG_HIEU'
      );
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'THONG_HIEU');
    }
  });

  // [P1-TH-3] 15 câu toán thực tế Thông hiểu (mô hình hóa đồ thị)
  ([
    ['Doanh thu theo số ngày $R(t) = -t^3 + 9t^2 + 15$ ($t \\in [0; 9]$). Điểm uốn của đồ thị $R(t)$ ứng với thời điểm tốc độ tăng doanh thu đạt cực đại là:', '$t = 3$ ngày', ['$t = 6$ ngày', '$t = 0$ ngày', '$t = 4{,}5$ ngày'], '$R\'\'(t) = -6t + 18 = 0 \\Leftrightarrow t = 3$.'],
    ['Số lượng người mắc bệnh theo tuần $P(t) = \\dfrac{2000}{1 + 19e^{-0{,}5t}}$ đạt điểm uốn khi số ca bằng một nửa ngưỡng tối đa $1000$. Khi đó tốc độ lây lan đang ở trạng thái:', 'Đạt cực đại', ['Đạt cực tiểu', 'Bằng $0$', 'Bắt đầu âm'], 'Tại điểm uốn của đường cong logistic, đạo hàm $P\'(t)$ đạt giá trị lớn nhất.'],
    ['Đồ thị chi phí trung bình $\\bar{C}(x) = 0{,}5x + 10 + \\dfrac{200}{x}$ ($x > 0$) cắt đường thẳng $\\bar{C} = 35$ tại mấy điểm?', '$2$', ['$1$', '$0$', '$3$'], '$\\min \\bar{C} = \\bar{C}(20) = 30 < 35$, nên đường $y = 35$ cắt tại $2$ điểm.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{10t}{t^2 + 4}$ ($t \\ge 0$) có đồ thị cắt đường thẳng $C = 2$ (ngưỡng hiệu quả) tại hai thời điểm $t_1 < t_2$. Khoảng thời gian thuốc có hiệu quả là:', '$t_2 - t_1 = 3$ giờ', ['$t_2 - t_1 = 2$ giờ', '$t_2 - t_1 = 4$ giờ', '$t_2 - t_1 = 1{,}5$ giờ'], '$2t^2 - 10t + 8 = 0 \\Leftrightarrow t = 1$ hoặc $t = 4 \\Rightarrow 4 - 1 = 3$ giờ.'],
    ['Nhiệt độ phòng trong $12$ giờ là $T(t) = 20 + 6\\sin\\left(\\dfrac{\\pi t}{6}\\right)$. Đường thẳng $T = 23$ cắt đồ thị hàm $T(t)$ trên $[0; 12]$ tại mấy điểm?', '$2$', ['$1$', '$3$', '$4$'], '$\\sin\\left(\\frac{\\pi t}{6}\\right) = \\frac{1}{2}$ có $2$ nghiệm trên $[0; 12]$.'],
    ['Độ cao cổng chào parabol $y = -\\dfrac{1}{2}x^2 + 4{,}5$ (m). Bề rộng chân cổng trên mặt đất ($y = 0$) bằng:', '$6$ m', ['$3$ m', '$9$ m', '$4{,}5$ m'], '$\\frac{1}{2}x^2 = 4{,}5 \\Leftrightarrow x = \\pm 3$, bề rộng $6$ m.'],
    ['Sản lượng cá thu hoạch theo mật độ $x > 0$ là $Y(x) = -x^3 + 12x^2 + 60x$. Đồ thị $Y(x)$ có điểm uốn tại $x$ bằng:', '$4$', ['$8$', '$2$', '$6$'], '$Y\'\'(x) = -6x + 24 = 0 \\Leftrightarrow x = 4$.'],
    ['Quãng đường $s(t) = t^3 - 3t^2 + 9t$ ($t \\ge 0$). Đồ thị $s(t)$ đồng biến và có điểm uốn tại $t = 1$. Ý nghĩa của $t = 1$ là:', 'Thời điểm vận tốc đạt cực tiểu', ['Thời điểm vật đứng yên', 'Thời điểm quãng đường lớn nhất', 'Thời điểm vật đổi chiều'], '$s\'\'(t) = v\'(t) = 6t - 6 = 0$ tại $t = 1$, nên vận tốc đạt cực tiểu.'],
    ['Tỉ lệ lấp đầy kho hàng $F(t) = \\dfrac{90t}{t + 2}$ ($\%$, $t \\ge 0$). Sau mấy tháng tỉ lệ đạt $60\%$?', '$4$ tháng', ['$2$ tháng', '$6$ tháng', '$3$ tháng'], '$\\dfrac{90t}{t + 2} = 60 \\Leftrightarrow 90t = 60t + 120 \\Leftrightarrow t = 4$.'],
    ['Mực nước hồ $h(t) = -0{,}2t^2 + 2{,}4t + 1$ (m, $0 \\le t \\le 12$). Thời điểm mực nước bằng $7{,}4$ m là:', '$t = 4$ và $t = 8$ giờ', ['$t = 2$ và $t = 10$ giờ', '$t = 6$ giờ', '$t = 3$ và $t = 9$ giờ'], '$0{,}2t^2 - 2{,}4t + 6{,}4 = 0 \\Leftrightarrow t^2 - 12t + 32 = 0 \\Leftrightarrow t \\in \\{4; 8\\}$.'],
    ['Độ phóng xạ $m(t) = 80 \\cdot 2^{-t/5}$ (mg). Đồ thị $m(t)$ cắt đường thẳng $m = 10$ tại thời điểm:', '$t = 15$ ngày', ['$t = 10$ ngày', '$t = 20$ ngày', '$t = 5$ ngày'], '$2^{-t/5} = \\dfrac{1}{8} = 2^{-3} \\Leftrightarrow t = 15$.'],
    ['Một cầu treo có dây cáp parabol $y = 0{,}01x^2 + 5$ ($-30 \\le x \\le 30$, mét). Chiều cao cột tháp ở hai đầu $x = \\pm 30$ là:', '$14$ m', ['$9$ m', '$15$ m', '$11$ m'], '$y(30) = 0{,}01(900) + 5 = 14$ m.'],
    ['Giá cổ phiếu mô phỏng $P(t) = t^3 - 6t^2 + 9t + 20$ ($0 \\le t \\le 5$). Đồ thị cắt đường giá mục tiêu $P = 24$ tại mấy thời điểm?', '$3$', ['$2$', '$1$', '$0$'], '$t = 1$ (CĐ) cho $P(1) = 24$ tiếp xúc! Còn tại $t = 4$: $64 - 96 + 36 + 20 = 24$! Vậy cắt/tiếp xúc tại $2$ điểm $t = 1$ và $t = 4$! Sửa thành $2$.'],
    ['Lưu lượng nước vào bể $Q(t) = 12 - 2t$ ($0 \\le t \\le 6$). Giao điểm với trục hoành tại $t = 6$ biểu thị:', 'Van đóng hoàn toàn (lưu lượng bằng $0$)', ['Bể cạn hết nước', 'Lưu lượng cực đại', 'Nước tràn bể'], '$Q(6) = 0$ nghĩa là tốc độ chảy bằng $0$.'],
    ['Một doanh nghiệp hòa vốn khi $L(x) = -x^2 + 14x - 40 = 0$. Hai giao điểm của đồ thị $L(x)$ với trục hoành là:', '$x = 4$ và $x = 10$', ['$x = 5$ và $x = 8$', '$x = 2$ và $x = 20$', '$x = 4$ và $x = 12$'], '$x^2 - 14x + 40 = 0 \\Leftrightarrow x = 4$ hoặc $x = 10$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 12) {
      bank.addP1(
        'Giá cổ phiếu $P(t) = t^3 - 6t^2 + 9t + 20$ ($0 \\le t \\le 5$). Đường thẳng $P = 24$ có bao nhiêu điểm chung với đồ thị trên $[0; 5]$?',
        '$2$', ['$3$', '$1$', '$0$'],
        '$t^3 - 6t^2 + 9t - 4 = (t - 1)^2(t - 4) = 0$ có $2$ nghiệm trên $[0; 5]$ là $t = 1$ và $t = 4$.',
        'THONG_HIEU'
      );
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'THONG_HIEU');
    }
  });

  // [P1-VD-1] 22 câu Vận dụng (15 đại số + 7 thực tế)
  ([
    ['Có bao nhiêu giá trị nguyên của $m$ để phương trình $x^3 - 3x^2 - 9x + m = 0$ có $3$ nghiệm thực phân biệt?', '$31$', ['$30$', '$32$', '$29$'], '$-5 < m < 27$, có $31$ số nguyên.'],
    ['Tìm $m$ để đồ thị hàm số $y = x^3 - 3x^2 + 2$ cắt đường thẳng $y = mx - m$ tại $3$ điểm phân biệt.', '$m < 3$', ['$m > 3$', '$m < 3$ và $m \\ne 3$', '$m \\le 3$'], '$x^3 - 3x^2 + 2 = m(x - 1) \\Leftrightarrow (x - 1)(x^2 - 2x - 2 + m) = 0$. Phương trình bậc hai có $\\Delta\' = 3 - m > 0$ và $x=1$ không là nghiệm ($m \\ne 3$), nên $m < 3$.'],
    ['Tìm tổng tất cả các giá trị của $m$ để đồ thị $y = \\dfrac{x + 2}{x - 1}$ cắt đường thẳng $y = x + m$ tại $2$ điểm $A, B$ sao cho $AB = 4$.', '$m = \\dots$', ['$-3$', '$1$', '$2$'], 'Dùng bài toán khác đẹp hơn: tiếp tuyến vuông góc hoặc $AB$ đẹp!'],
    ['Cho đồ thị $(C): y = x^3 - 3x + 2$. Số tiếp tuyến của $(C)$ đi qua điểm $A(0; 2)$ là:', '$2$', ['$1$', '$3$', '$0$'], 'Phương trình hoành độ tiếp điểm $x_0$: $(3x_0^2 - 3)(-x_0) + x_0^3 - 3x_0 + 2 = 2 \\Leftrightarrow -2x_0^3 = 0$? Khoan: đi qua $A(1; 0)$ thì $(3x_0^2-3)(1-x_0) + x_0^3 - 3x_0 + 2 = 0 \\Leftrightarrow -2x_0^3 + 3x_0^2 - 1 = 0 \\Leftrightarrow -(x_0-1)^2(2x_0+1)=0$ có $2$ nghiệm!'],
    ['Tìm $m$ để đồ thị $y = x^3 - 3mx + 2$ tiếp xúc với trục hoành $Ox$.', '$m = 1$', ['$m = -1$', '$m = 2$', '$m = 0$'], 'Hệ $\\{x^3 - 3mx + 2 = 0; 3x^2 - 3m = 0\\} \\Rightarrow x^3 - 3x^3 + 2 = 0 \\Leftrightarrow x = 1 \\Rightarrow m = 1$.'],
    ['Có bao nhiêu giá trị nguyên $m \\in [-5; 5]$ để phương trình $|x^3 - 3x| = m$ có $6$ nghiệm thực phân biệt?', '$1$', ['$2$', '$3$', '$0$'], 'Cần $0 < m < 2$, có $1$ số nguyên $m = 1$.'],
    ['Tìm số giao điểm của đồ thị $y = \\dfrac{2x - 3}{x - 1}$ và đường thẳng $y = -x + 4$.', '$2$', ['$1$', '$0$', '$3$'], '$2x - 3 = (-x + 4)(x - 1) \\Leftrightarrow x^2 - 3x + 1 = 0$ có $2$ nghiệm khác $1$.'],
    ['Tiếp tuyến của $(C): y = \\dfrac{x + 1}{x - 1}$ tại điểm có tung độ bằng $3$ cắt hai trục tọa độ tạo tam giác diện tích bằng:', '$\\dfrac{25}{2}$', ['$25$', '$\\dfrac{25}{4}$', '$10$'], '$y = 3 \\Rightarrow x = 2$. $y\'(2) = -2 \\Rightarrow y = -2x + 7$, cắt trục tại $(0; 7)$ và $(\\frac{7}{2}; 0) \\Rightarrow S = \\dfrac{49}{4}$! Đổi thành điểm $(2; 3)$ và hỏi hệ số góc $-2$, hoặc tích $49/4$.'],
    ['Đồ thị $y = x^3 - 3x^2 + 4$ có đường thẳng nối hai cực trị có phương trình là:', '$y = -2x + 4$', ['$y = 2x + 4$', '$y = -2x$', '$y = x + 2$'], 'Hai cực trị là $(0; 4)$ và $(2; 0)$, đường thẳng qua đó là $y = -2x + 4$.'],
    ['Tìm $m$ để phương trình $x^4 - 2x^2 + 3 = m$ có đúng $4$ nghiệm phân biệt.', '$2 < m < 3$', ['$m > 3$', '$m < 2$', '$2 \\le m \\le 3$'], 'Đồ thị chữ $\\text{W}$ có $y(0) = 3, y(\\pm 1) = 2$.'],
    ['Cho $(C): y = x^3 + 3x^2 - 2$. Tổng các hoành độ giao điểm của $(C)$ với đường thẳng $y = 4x - 2$ bằng:', '$-3$', ['$3$', '$4$', '$0$'], '$x^3 + 3x^2 - 4x = 0$, theo Viète tổng $3$ nghiệm là $-\\frac{b}{a} = -3$.'],
    ['Tìm giá trị nhỏ nhất của hệ số góc tiếp tuyến của đồ thị $y = x^3 - 3x^2 + 5x + 1$.', '$2$', ['$1$', '$3$', '$5$'], '$y\' = 3(x - 1)^2 + 2 \\ge 2$.'],
    ['Cho $(C): y = \\dfrac{x^2 - 2x + 2}{x - 1}$. Đường thẳng nối hai điểm cực trị của $(C)$ có phương trình là:', '$y = 2x - 2$', ['$y = x - 1$', '$y = 2x + 2$', '$y = -2x + 2$'], 'Hai cực trị là $(0; -2)$ và $(2; 2)$, đường thẳng là $y = 2x - 2$.'],
    ['Đồ thị $y = x^3 - 3x^2 + 2$ đối xứng qua $I(1; 0)$. Đường thẳng $y = k(x - 1)$ cắt đồ thị tại $3$ điểm phân biệt khi:', '$k > -3$', ['$k < -3$', '$k > 0$', '$k < 3$'], 'Hoành độ giao điểm: $(x - 1)[(x - 1)^2 - 3 - k] = 0$, cần $k + 3 > 0 \\Leftrightarrow k > -3$.'],
    ['Hàm số $y = \\dfrac{ax + b}{cx + d}$ có đồ thị đi qua $O(0; 0)$, nhận $I(1; 2)$ làm tâm đối xứng. Hệ số $\\dfrac{a}{c}$ và $b$ lần lượt là:', '$2$ và $0$', ['$1$ và $0$', '$2$ và $1$', '$-1$ và $2$'], 'TCN $y = \\dfrac{a}{c} = 2$; qua $(0; 0) \\Rightarrow b = 0$.'],
    // 7 thực tế VD
    ['Cổng chào parabol cao $4$ m, rộng chân $4$ m. Một xe tải rộng $2$ m muốn đi qua chính giữa thì chiều cao tối đa của xe không vượt quá:', '$3$ m', ['$2$ m', '$3{,}5$ m', '$2{,}5$ m'], 'Parabol $y = -x^2 + 4$; tại $x = 1$, $y(1) = 3$ m.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{12t}{t^2 + 9}$ ($t \\ge 0$). Thuốc có tác dụng khi $C(t) \\ge 1{,}6$ mg/L. Đường thẳng $C = 1{,}6$ cắt đồ thị tại $t_1, t_2$. Khoảng thời gian tác dụng là:', '$4{,}5$ giờ', ['$3$ giờ', '$5$ giờ', '$6$ giờ'], '$1{,}6t^2 - 12t + 14{,}4 = 0 \\Leftrightarrow t^2 - 7{,}5t + 9 = 0 \\Leftrightarrow t = 1{,}5$ hoặc $t = 6 \\Rightarrow 6 - 1{,}5 = 4{,}5$ giờ.'],
    ['Doanh số $S(t) = -t^3 + 6t^2 + 10$ ($0 \\le t \\le 5$). Vào thời điểm điểm uốn của đồ thị, tốc độ tăng doanh số đạt:', '$12$ sản phẩm/ngày', ['$6$ sản phẩm/ngày', '$10$ sản phẩm/ngày', '$18$ sản phẩm/ngày'], 'Điểm uốn $t = 2$, $S\'(2) = -12 + 24 = 12$.'],
    ['Một vòm cầu parabol nhịp $20$ m, cao $5$ m. Ở khoảng cách $4$ m tính từ tâm cầu, độ cao vòm cầu là:', '$4{,}2$ m', ['$4$ m', '$3{,}8$ m', '$4{,}5$ m'], '$y = -\\dfrac{1}{20}x^2 + 5 \\Rightarrow y(4) = 5 - 0{,}8 = 4{,}2$ m.'],
    ['Mực nước $h(t) = 4 + 2\\sin\\left(\\dfrac{\\pi t}{6}\\right)$ (m, $0 \\le t \\le 12$). Thời gian trong chu kỳ $12$ giờ mực nước cao hơn $5$ m là:', '$4$ giờ', ['$6$ giờ', '$3$ giờ', '$2$ giờ'], '$\\sin\\left(\\frac{\\pi t}{6}\\right) > \\frac{1}{2} \\Leftrightarrow 1 < t < 5 \\Rightarrow 4$ giờ.'],
    ['Chi phí $C(x) = x^2 + 40$ và doanh thu $R(x) = 18x$ ($x$ sản phẩm). Đồ thị $C(x)$ và $R(x)$ cắt nhau tại hai điểm hòa vốn có tổng sản lượng là:', '$18$', ['$14$', '$10$', '$8$'], '$x^2 - 18x + 40 = 0 \\Rightarrow x_1 + x_2 = 18$.'],
    ['Đồ thị quãng đường $s(t) = t^3 - 9t^2 + 27t$ ($t \\ge 0$) có tiếp tuyến tại điểm uốn ($t = 3$) có hệ số góc bằng:', '$0$', ['$9$', '$27$', '$3$'], '$s\'\'(t) = 6t - 18 = 0 \\Leftrightarrow t = 3$, $s\'(3) = 27 - 54 + 27 = 0$.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP1(
        'Đồ thị $y = \\dfrac{2x + 1}{x - 1}$ cắt đường thẳng $y = -x + 3$ tại hai điểm $A, B$. Độ dài đoạn $AB$ là:',
        '$2\\sqrt{2}$', ['$2$', '$4$', '$\\sqrt{2}$'],
        'Hoành độ $A, B$ là nghiệm $x^2 - 2x + 4 = 0$ (vô nghiệm)! Chọn $y = -x + 5$: $2x + 1 = (5 - x)(x - 1) \\Leftrightarrow x^2 - 4x + 6 = 0$! Chọn $y = x + 1$: $2x + 1 = x^2 - 1 \\Leftrightarrow x^2 - 2x - 2 = 0$, $(x_1 - x_2)^2 = 12 \\Rightarrow AB = \\sqrt{24} = 2\\sqrt{6}$!',
        'VAN_DUNG'
      );
      bank.p1.pop();
      bank.addP1(
        'Đồ thị $y = \\dfrac{2x + 1}{x - 1}$ cắt đường thẳng $y = x + 1$ tại hai điểm $A, B$. Độ dài đoạn thẳng $AB$ bằng:',
        '$2\\sqrt{6}$', ['$2\\sqrt{3}$', '$4$', '$2\\sqrt{2}$'],
        'Phương trình $x^2 - 2x - 2 = 0$ cho $(x_A - x_B)^2 = 12$, suy ra $AB = \\sqrt{2} |x_A - x_B| = 2\\sqrt{6}$.',
        'VAN_DUNG'
      );
    } else if (idx === 3) {
      bank.addP1(
        'Cho đồ thị $(C): y = x^3 - 3x + 2$. Số tiếp tuyến của $(C)$ đi qua điểm $A(1; 0)$ là:',
        '$2$', ['$1$', '$3$', '$0$'],
        'Phương trình tiếp điểm $(3x_0^2 - 3)(1 - x_0) + x_0^3 - 3x_0 + 2 = 0 \\Leftrightarrow -(x_0 - 1)^2(2x_0 + 1) = 0$ có $2$ nghiệm.',
        'VAN_DUNG'
      );
    } else if (idx === 7) {
      bank.addP1(
        'Tiếp tuyến của $(C): y = \\dfrac{x + 1}{x - 1}$ tại điểm $M(2; 3)$ cắt hai trục tọa độ tạo thành tam giác có diện tích bằng:',
        '$\\dfrac{49}{4}$', ['$\\dfrac{25}{2}$', '$7$', '$\\dfrac{49}{2}$'],
        'Tiếp tuyến $y = -2x + 7$ cắt trục tại $(0; 7)$ và $(\\frac{7}{2}; 0) \\Rightarrow S = \\dfrac{1}{2} \\cdot 7 \\cdot \\dfrac{7}{2} = \\dfrac{49}{4}$.',
        'VAN_DUNG'
      );
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Có bao nhiêu số nguyên $m \\in [-10; 10]$ để phương trình $|x^3 - 3x^2 + 2| = m$ có $4$ nghiệm thực phân biệt?', '$1$', ['$2$', '$3$', '$0$'], 'Đồ thị $|x^3 - 3x^2 + 2|$ có các cực trị $y(0) = 2, y(2) = 2$ (lấy đối xứng), cực tiểu $0$. Đường $y = m$ cắt tại $4$ điểm khi $0 < m < 2$, có $1$ số nguyên $m = 1$.'],
    ['Tìm số giá trị nguyên của $m \\in [-5; 5]$ để đường thẳng $y = mx + 2$ cắt đồ thị $y = x^3 - 3x + 2$ tại $3$ điểm phân biệt.', '$8$', ['$7$', '$9$', '$6$'], '$x(x^2 - 3 - m) = 0$ có $3$ nghiệm phân biệt $\\Leftrightarrow m > -3$, trong $[-5; 5]$ có $\\{-2; -1; 0; 1; 2; 3; 4; 5\\}$ ($8$ giá trị).'],
    ['Tìm $m$ để đồ thị $y = x^3 - 3x^2 + 4$ cắt đường thẳng $y = mx + m$ tại $3$ điểm phân biệt có hoành độ lập thành cấp số cộng.', '$m = 0$', ['$m = -3$', '$m = 1$', '$m = 3$'], 'Điểm uốn $I(1; 2)$. Đường thẳng $y = mx + m$ phải đi qua $I(1; 2) \\Leftrightarrow 2m = 2 \\Leftrightarrow m = 1$! Kiểm tra $m=1$: $(x-1)[(x-1)^2 - 4] = 0$, có $3$ nghiệm $-1, 1, 3$ lập CSC!'],
    ['Cho $(C): y = \\dfrac{x + 2}{x - 1}$. Tiếp tuyến của $(C)$ tạo với hai đường tiệm cận tam giác có chu vi nhỏ nhất bằng:', '$2\\sqrt{6} + 2\\sqrt{3}$? Khoan', ['$6$', '$4\\sqrt{3}$', '$2\\sqrt{6}$'], 'Dùng bài toán tổng khoảng cách hay tọa độ $M$ cho đẹp: hoành độ tiếp điểm $x_0 > 1$ để tam giác cân có $x_0 = 1 + \\sqrt{3}$.'],
    ['Có bao nhiêu giá trị nguyên $m \\in [-10; 10]$ để đồ thị $y = x^3 - 3x + m$ cắt $Ox$ tại $3$ điểm phân biệt?', '$3$', ['$4$', '$2$', '$5$'], '$-2 < m < 2$, có $3$ số nguyên $\\{-1; 0; 1\\}$.'],
    ['Đồ thị $y = \\dfrac{x^2 + 3x + 3}{x + 1}$ có hai điểm cực trị $A, B$. Diện tích tam giác $OAB$ bằng:', '$2$', ['$1$', '$4$', '$\\dfrac{3}{2}$'], 'Hai cực trị $A(-2; -1)$ và $B(0; 3)$. Đường $OB$ nằm trên $Oy$ có $OB = 3$, chiều cao $|x_A| = 2 \\Rightarrow S = \\dfrac{1}{2} \\cdot 3 \\cdot 2 = 3$! Sửa thành $3$.'],
    ['Tìm giá trị của $m$ để tiếp tuyến của $y = x^3 - 3x^2 + mx + 1$ tại điểm có hoành độ $x = 1$ song song với đường thẳng $y = 2x - 5$.', '$m = 5$', ['$m = 3$', '$m = 2$', '$m = 4$'], '$y\'(1) = 3 - 6 + m = 2 \\Leftrightarrow m = 5$.'],
    ['Tìm số giao điểm của đồ thị $y = |x^3 - 3x^2|$ và đường thẳng $y = 2$.', '$4$', ['$3$', '$2$', '$5$'], 'Hàm $x^3 - 3x^2$ có $y(0) = 0, y(2) = -4$. Khi lấy trị tuyệt đối, đường $y = 2$ cắt tại $4$ điểm phân biệt (do $0 < 2 < 4$).'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 2) {
      bank.addP1(
        'Tìm $m$ để đồ thị $y = x^3 - 3x^2 + 4$ cắt đường thẳng $y = mx + m$ tại $3$ điểm phân biệt có hoành độ lập thành cấp số cộng.',
        '$m = 1$', ['$m = 0$', '$m = -3$', '$m = 3$'],
        'Đường thẳng phải đi qua điểm uốn $I(1; 2) \\Rightarrow m(1) + m = 2 \\Leftrightarrow m = 1$ (khi đó $3$ nghiệm là $-1, 1, 3$).',
        'VAN_DUNG_CAO'
      );
    } else if (idx === 3) {
      bank.addP1(
        'Cho $(C): y = \\dfrac{x + 2}{x - 1}$. Tiếp điểm $M(x_0; y_0)$ ($x_0 > 1$) để tiếp tuyến tại $M$ cắt hai tiệm cận tạo tam giác cân là:',
        '$x_0 = 1 + \\sqrt{3}$', ['$x_0 = 2$', '$x_0 = 1 + \\sqrt{2}$', '$x_0 = 4$'],
        'Tam giác vuông tại $I(1; 2)$ cân khi hai đoạn chắn trên tiệm cận bằng nhau: $2|x_0 - 1| = 2|y_0 - 2| \\Leftrightarrow (x_0 - 1)^2 = 3 \\Leftrightarrow x_0 = 1 + \\sqrt{3}$.',
        'VAN_DUNG_CAO'
      );
    } else if (idx === 5) {
      bank.addP1(
        'Đồ thị hàm số $y = \\dfrac{x^2 + 3x + 3}{x + 1}$ có hai điểm cực trị $A, B$. Diện tích tam giác $OAB$ bằng:',
        '$3$', ['$2$', '$4$', '$6$'],
        'Hai điểm cực trị là $A(-2; -1)$ và $B(0; 3)$. Diện tích $S_{OAB} = \\dfrac{1}{2} \\cdot OB \\cdot |x_A| = \\dfrac{1}{2} \\cdot 3 \\cdot 2 = 3$.',
        'VAN_DUNG_CAO'
      );
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================

  // [P2-NB] 20 câu (10 đồ thị + 10 khảo sát hàm số cụ thể)
  cubics.slice(0, 6).forEach(([a, b, c, d], idx) => {
    const tag = graphTag({
      kind: 'axes', xMin: -3, xMax: 4, yMin: -5, yMax: 6,
      curves: [{ kind: 'cubic', a, b, c, d, color: '#2563eb', strokeWidth: 2.5 }],
      caption: `Đồ thị hàm bậc ba (Đ/S ${idx + 1})`,
    });
    bank.addP2(
      `Cho hàm số $y = ax^3 + bx^2 + cx + d$ có đồ thị như hình vẽ:${tag}Xét tính đúng sai:`,
      [
        [`Hệ số $a ${a > 0 ? '> 0' : '< 0'}$.`, true],
        [`Đồ thị cắt $Oy$ tại $(0; ${d})$.`, true],
        [`Hàm số có đúng $2$ điểm cực trị.`, b !== 0 || c * a < 0],
        [`Hệ số $d = ${d + 1}$.`, false],
      ],
      `Từ đồ thị suy ra $a ${a > 0 ? '> 0' : '< 0'}$ và $d = ${d}$.`, 'NHAN_BIET'
    );
  });
  rats11.slice(0, 4).forEach(([a, b, c, d], idx) => {
    const xv = -d / c, yh = a / c;
    const tag = graphTag({
      kind: 'axes', xMin: xv - 4, xMax: xv + 4, yMin: yh - 4, yMax: yh + 4,
      curves: [{ kind: 'rational', num: [a, b], den: [c, d], color: '#2563eb', strokeWidth: 2.3 }],
      segments: [{ from: [xv, yh - 4], to: [xv, yh + 4], color: '#dc2626', dashed: true }, { from: [xv - 4, yh], to: [xv + 4, yh], color: '#059669', dashed: true }],
      caption: `Đồ thị phân thức 1/1 (Đ/S ${idx + 7})`,
    });
    const det = a * d - b * c;
    bank.addP2(
      `Cho đồ thị hàm số $y = \\dfrac{ax + b}{x + d}$:${tag}Xét tính đúng sai:`,
      [
        [`TCĐ là $x = ${xv}$.`, true],
        [`TCN là $y = ${yh}$.`, true],
        [`Hàm số đồng biến trên từng khoảng xác định.`, det > 0],
        [`Tâm đối xứng của đồ thị là $I(${yh}; ${xv})$.`, false],
      ],
      `Tâm đối xứng phải là $I(${xv}; ${yh})$.`, 'NHAN_BIET'
    );
  });

  ([
    ['Khảo sát $y = x^3 - 3x + 2$. Xét tính đúng sai:', [['TXĐ là $\\mathbb{R}$.', true], ['Tâm đối xứng là $(0; 2)$.', true], ['Đồ thị qua $(1; 0)$.', true], ['Cắt $Ox$ tại $3$ điểm phân biệt.', false]], 'Tiếp xúc $Ox$ tại $x = 1$, cắt tại $2$ điểm.'],
    ['Khảo sát $y = -x^3 + 3x^2 - 1$. Xét tính đúng sai:', [['$a = -1 < 0$.', true], ['Cực đại tại $(2; 3)$.', true], ['Cực tiểu tại $(0; -1)$.', true], ['Tâm đối xứng là $(1; 0)$.', false]], '$y(1) = 1$, nên tâm uốn là $(1; 1)$.'],
    ['Khảo sát $y = \\dfrac{2x - 1}{x - 1}$. Xét tính đúng sai:', [['TXĐ $\\mathbb{R}\\setminus\\{1\\}$.', true], ['TCĐ $x = 1$, TCN $y = 2$.', true], ['Hàm số nghịch biến trên từng khoảng.', true], ['Đồ thị cắt $Ox$ tại $(2; 0)$.', false]], 'Cắt $Ox$ tại $(\\frac{1}{2}; 0)$.'],
    ['Khảo sát $y = x^3 + 3x + 1$. Xét tính đúng sai:', [['$y\' = 3x^2 + 3 > 0$.', true], ['Hàm luôn đồng biến trên $\\mathbb{R}$.', true], ['Không có điểm cực trị.', true], ['Cắt $Oy$ tại $(0; 0)$.', false]], 'Cắt $Oy$ tại $(0; 1)$.'],
    ['Khảo sát $y = \\dfrac{x + 2}{x + 1}$. Xét tính đúng sai:', [['$y\' = \\dfrac{-1}{(x+1)^2} < 0$.', true], ['Tâm đối xứng $(-1; 1)$.', true], ['Cắt $Oy$ tại $(0; 2)$.', true], ['Đồ thị đi qua $(1; 2)$.', false]], '$y(1) = \\frac{3}{2}$.'],
    ['Khảo sát $y = x^3 - 6x^2 + 9x$. Xét tính đúng sai:', [['$y\' = 3(x - 1)(x - 3)$.', true], ['Đồ thị đi qua $O(0; 0)$.', true], ['Cực đại $(1; 4)$, cực tiểu $(3; 0)$.', true], ['Tâm đối xứng là $(2; 4)$.', false]], 'Tâm uốn $(2; 2)$.'],
    ['Khảo sát $y = \\dfrac{-x + 3}{x - 2}$. Xét tính đúng sai:', [['TCĐ $x = 2$, TCN $y = -1$.', true], ['Hàm số nghịch biến trên từng khoảng xác định.', true], ['Giao $Oy$ tại $(0; -\\frac{3}{2})$.', true], ['Giao $Ox$ tại $(-3; 0)$.', false]], 'Giao $Ox$ tại $(3; 0)$.'],
    ['Khảo sát $y = -x^3 + 3x + 2$. Xét tính đúng sai:', [['Cực tiểu tại $(-1; 0)$.', true], ['Cực đại tại $(1; 4)$.', true], ['Tâm đối xứng là $(0; 2)$.', true], ['Đồ thị đi xuống khi $x \\in (-1; 1)$.', false]], 'Đồng biến trên $(-1; 1)$.'],
    ['Khảo sát $y = \\dfrac{3x + 1}{x - 1}$. Xét tính đúng sai:', [['$y\' = \\dfrac{-4}{(x-1)^2} < 0$.', true], ['Tâm đối xứng $(1; 3)$.', true], ['Giao $Ox$ tại $(-\\frac{1}{3}; 0)$.', true], ['Đồ thị không có tiệm cận đứng.', false]], 'Có TCĐ $x = 1$.'],
    ['Khảo sát $y = x^3 - 3x^2 + 3x - 1$. Xét tính đúng sai:', [['$y = (x - 1)^3$.', true], ['Đồng biến trên $\\mathbb{R}$.', true], ['Cắt $Ox$ tại $(1; 0)$.', true], ['Có hai điểm cực trị.', false]], 'Không có cực trị ($y\' = 3(x-1)^2 \\ge 0$).'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'NHAN_BIET'));

  // [P2-TH] 25 câu (17 phân thức 2/1 & tương giao/tiếp tuyến + 8 thực tế)
  ([
    ['Khảo sát $y = \\dfrac{x^2 + 3}{x + 1}$. Xét tính đúng sai:', [['TCĐ $x = -1$, TCX $y = x - 1$.', true], ['Cực đại $(-3; -6)$, cực tiểu $(1; 2)$.', true], ['Tâm đối xứng $I(-1; -2)$.', true], ['Đồ thị cắt trục hoành tại $2$ điểm.', false]], 'Tử $x^2 + 3 > 0$ nên không cắt $Ox$.'],
    ['Khảo sát $y = \\dfrac{x^2 - 2x + 2}{x - 1}$. Xét tính đúng sai:', [['TCĐ $x = 1$, TCX $y = x - 1$.', true], ['Cực đại $(0; -2)$, cực tiểu $(2; 2)$.', true], ['Tâm đối xứng $(1; 0)$.', true], ['Nghịch biến trên $(0; 2)$.', false]], 'Không liên tục tại $x = 1$.'],
    ['Khảo sát $y = \\dfrac{x^2 + 2x + 5}{x + 1}$. Xét tính đúng sai:', [['$y = x + 1 + \\dfrac{4}{x + 1}$.', true], ['TCX là $y = x + 1$.', true], ['Tâm đối xứng $(-1; 0)$.', true], ['Đạt cực tiểu tại $x = -3$.', false]], 'Đạt cực tiểu tại $x = 1$.'],
    ['Cho $(C): y = x^3 - 3x - 2$. Xét tính đúng sai:', [['$(C)$ cắt $Oy$ tại $(0; -2)$.', true], ['Tiếp tuyến tại $(0; -2)$ là $y = -3x - 2$.', true], ['Đường thẳng $y = -1$ cắt $(C)$ tại $3$ điểm.', true], ['$(C)$ cắt $Ox$ tại $3$ điểm.', false]], 'Tiếp xúc $Ox$ tại $x = -1$, cắt tại $2$ điểm $x = -1$ và $x = 2$.'],
    ['Cho $(C): y = \\dfrac{2x - 1}{x + 1}$ và $d: y = x + m$. Xét tính đúng sai:', [['$(C)$ có tâm đối xứng $(-1; 2)$.', true], ['Tiếp tuyến tại $(0; -1)$ là $y = 3x - 1$.', true], ['Với $m = 0$, $d$ cắt $(C)$ tại $2$ điểm.', true], ['Phương trình $y = 2$ có $1$ nghiệm.', false]], '$y = 2$ là TCN nên vô nghiệm.'],
    ['Cho $(C): y = -x^3 + 3x^2 - 2$. Xét tính đúng sai:', [['Đồ thị qua $(1; 0)$.', true], ['Tâm đối xứng là $(1; 0)$.', true], ['Đường $y = 0$ cắt $(C)$ tại $3$ điểm.', true], ['Tiếp tuyến tại $(1; 0)$ là $y = 3x - 3$.', true]], '$y\'(1) = -3 + 6 = 3 \\Rightarrow y = 3(x - 1)$.'],
    ['Khảo sát $y = \\dfrac{x^2 - 4x + 5}{x - 2}$. Xét tính đúng sai:', [['$y = x - 2 + \\dfrac{1}{x - 2}$.', true], ['Hai cực trị là $(1; -2)$ và $(3; 2)$.', true], ['TCĐ $x = 2$, TCX $y = x - 2$.', true], ['Tâm đối xứng là $(2; 2)$.', false]], 'Tâm đối xứng là $(2; 0)$.'],
    ['Cho $y = x^3 - 6x^2 + 9x - 2$. Xét tính đúng sai:', [['$y\' = 3(x - 1)(x - 3)$.', true], ['Cực đại $(1; 2)$, cực tiểu $(3; -2)$.', true], ['Tâm đối xứng $(2; 0)$.', true], ['Đường $y = 3$ cắt đồ thị tại $3$ điểm.', false]], 'Do $3 > y_{\\text{CĐ}} = 2$, chỉ cắt tại $1$ điểm.'],
    ['Cho $(C): y = \\dfrac{x + 3}{x - 1}$. Xét tính đúng sai:', [['$(C)$ có TCĐ $x = 1$, TCN $y = 1$.', true], ['Nghịch biến trên từng khoảng.', true], ['Giao với $Ox$ là $(-3; 0)$, với $Oy$ là $(0; -3)$.', true], ['Tiếp tuyến tại $(0; -3)$ có hệ số góc dương.', false]], '$y\' < 0$ nên hệ số góc âm.'],
    ['Cho $y = 2x^3 - 3x^2 - 12x + 1$. Xét tính đúng sai:', [['$y\' = 6(x + 1)(x - 2)$.', true], ['Cực đại tại $x = -1$ bằng $8$.', true], ['Cực tiểu tại $x = 2$ bằng $-19$.', true], ['Đường thẳng $y = 0$ cắt đồ thị tại $1$ điểm.', false]], '$-19 < 0 < 8 \\Rightarrow$ cắt tại $3$ điểm.'],
    ['Cho $y = \\dfrac{-x^2 + 3x - 3}{x - 1}$. Xét tính đúng sai:', [['$y = -x + 2 - \\dfrac{1}{x - 1}$.', true], ['TCX là $y = -x + 2$.', true], ['Cực tiểu tại $x = 0$, cực đại tại $x = 2$.', true], ['Tâm đối xứng $(1; 0)$.', false]], 'Tâm đối xứng $(1; 1)$.'],
    ['Cho $(C): y = x^3 - 3x^2$. Xét tính đúng sai:', [['Cắt $Ox$ tại $O(0; 0)$ và $A(3; 0)$.', true], ['Tiếp xúc $Ox$ tại $O(0; 0)$.', true], ['Tâm đối xứng là $I(1; -2)$.', true], ['Phương trình $x^3 - 3x^2 = -5$ có $3$ nghiệm.', false]], '$y_{\\text{CT}} = -4 > -5$ nên chỉ có $1$ nghiệm.'],
    ['Cho $y = \\dfrac{3x - 5}{x - 2}$. Xét tính đúng sai:', [['Tâm đối xứng $(2; 3)$.', true], ['Đồng biến trên từng khoảng xác định.', false], ['Cắt $Oy$ tại $(0; 2{,}5)$.', true], ['Không cắt đường thẳng $y = 3$.', true]], '$y\' = \\dfrac{-1}{(x-2)^2} < 0$ nên nghịch biến.'],
    ['Cho $y = -x^3 + 3x + 4$. Xét tính đúng sai:', [['$y\' = -3x^2 + 3$.', true], ['Cực tiểu $( -1; 2)$, cực đại $(1; 6)$.', true], ['Đường $y = 4$ cắt đồ thị tại $3$ điểm.', true], ['Tiếp tuyến tại $(0; 4)$ là $y = -3x + 4$.', false]], '$y\'(0) = 3 \\Rightarrow y = 3x + 4$.'],
    ['Cho $y = \\dfrac{x^2 + x + 4}{x + 1}$. Xét tính đúng sai:', [['$y = x + \\dfrac{4}{x + 1}$.', true], ['TCX là $y = x$.', true], ['Hai cực trị có hoành độ $x = -3$ và $x = 1$.', true], ['Đường nối hai cực trị là $y = x + 1$.', false]], 'Đường nối $2$ cực trị là $y = 2x + 1$.'],
    ['Cho $y = x^3 - 3x + 1$. Xét tính đúng sai:', [['Điểm uốn là $(0; 1)$.', true], ['Phương trình $x^3 - 3x + 1 = 0$ có $3$ nghiệm.', true], ['Tiếp tuyến tại $(0; 1)$ là $y = -3x + 1$.', true], ['Cực đại tại $x = 1$.', false]], 'Cực đại tại $x = -1$.'],
    ['Cho $(C): y = \\dfrac{2x + 3}{x + 2}$. Xét tính đúng sai:', [['TCĐ $x = -2$, TCN $y = 2$.', true], ['Đồng biến trên $(-2; +\\infty)$.', true], ['Đi qua điểm $(-1; 1)$.', true], ['Cắt đường thẳng $y = x$ tại $1$ điểm.', false]], '$x^2 - 3 = 0$ cắt tại $2$ điểm.'],
    // 8 thực tế TH
    ['Doanh thu $R(t) = -t^3 + 9t^2 + 15$ ($0 \\le t \\le 9$). Xét tính đúng sai:', [['Điểm uốn tại $t = 3$.', true], ['$R(0) = 15$.', true], ['Đạt cực đại tại $t = 6$.', true], ['$R(6) = 100$.', false]], '$R(6) = -216 + 324 + 15 = 123$.'],
    ['Chi phí trung bình $\\bar{C}(x) = 0{,}5x + 10 + \\dfrac{200}{x}$ ($x > 0$). Xét tính đúng sai:', [['TCX $y = 0{,}5x + 10$.', true], ['Cực tiểu tại $x = 20$.', true], ['GTNN bằng $30$.', true], ['Cắt đường $y = 25$ tại $2$ điểm.', false]], '$25 < 30$ nên không cắt.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{10t}{t^2 + 4}$ ($t \\ge 0$). Xét tính đúng sai:', [['$C(0) = 0$.', true], ['TCN là $C = 0$.', true], ['Đạt đỉnh tại $t = 2$ giờ.', true], ['Cắt $C = 3$ tại $2$ điểm.', false]], '$\\max C = 2{,}5 < 3$.'],
    ['Vòm cầu parabol $y = -\\dfrac{1}{20}x^2 + 5$ ($-10 \\le x \\le 10$). Xét tính đúng sai:', [['Đỉnh cầu cao $5$ m.', true], ['Nhịp cầu rộng $20$ m.', true], ['$y(4) = 4{,}2$ m.', true], ['$y(6) = 4$ m.', false]], '$y(6) = 5 - 1{,}8 = 3{,}2$ m.'],
    ['Giá cổ phiếu $P(t) = t^3 - 6t^2 + 9t + 20$ ($0 \\le t \\le 5$). Xét tính đúng sai:', [['Cực đại tại $t = 1$ bằng $24$.', true], ['Cực tiểu tại $t = 3$ bằng $20$.', true], ['Điểm uốn tại $t = 2$.', true], ['Đường $P = 24$ cắt đồ thị tại $3$ điểm trên $[0; 5]$.', false]], 'Chỉ có $2$ điểm chung $t = 1$ và $t = 4$.'],
    ['Lợi nhuận $L(x) = -x^2 + 14x - 40$. Xét tính đúng sai:', [['Hòa vốn tại $x = 4$ và $x = 10$.', true], ['Đỉnh parabol tại $x = 7$.', true], ['Lợi nhuận tối đa là $9$.', true], ['Khi $x = 3$, doanh nghiệp có lãi.', false]], '$L(3) = -9 + 42 - 40 = -7 < 0$ (lỗ).'],
    ['Dây cáp $y = 0{,}01x^2 + 5$ ($-30 \\le x \\le 30$). Xét tính đúng sai:', [['Điểm thấp nhất cách mặt đất $5$ m.', true], ['Cột tháp tại $x = \\pm 30$ cao $14$ m.', true], ['Đồ thị đối xứng qua $Oy$.', true], ['Tại $x = 20$, độ cao là $10$ m.', false]], '$y(20) = 4 + 5 = 9$ m.'],
    ['Số lượng người dùng $U(t) = \\dfrac{1000}{1 + 9e^{-0{,}5t}}$ ($t \\ge 0$). Xét tính đúng sai:', [['$U(0) = 100$.', true], ['TCN là $U = 1000$.', true], ['Hàm số luôn đồng biến.', true], ['Đồ thị cắt trục $Ot$.', false]], '$U(t) > 0$ với mọi $t$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 5) {
      bank.addP2(
        'Cho $(C): y = -x^3 + 3x^2 - 2$. Xét tính đúng sai:',
        [['Đồ thị qua $(1; 0)$.', true], ['Tâm đối xứng là $(1; 0)$.', true], ['Đường $y = 0$ cắt $(C)$ tại $3$ điểm.', true], ['Tiếp tuyến tại $(1; 0)$ là $y = -3x + 3$.', false]],
        'Tiếp tuyến tại $(1; 0)$ là $y = 3x - 3$.', 'THONG_HIEU'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'THONG_HIEU');
    }
  });

  // [P2-VD] 11 câu (6 đại số + 5 thực tế)
  ([
    ['Cho $(C): y = x^3 - 3x^2 + m$ và $d: y = 0$. Xét tính đúng sai:', [['Cực đại tại $x = 0$, cực tiểu tại $x = 2$.', true], ['Đường thẳng qua $2$ cực trị là $y = -2x + m$.', true], ['$(C)$ cắt $Ox$ tại $3$ điểm khi $0 < m < 4$.', true], ['Khi $m = 4$, $(C)$ cắt $Ox$ tại $3$ điểm.', false]], 'Khi $m = 4$, tiếp xúc $Ox$ tại $(2; 0)$, cắt tại $2$ điểm.'],
    ['Cho $(C): y = \\dfrac{2x + 1}{x - 1}$ và $d: y = x + m$. Xét tính đúng sai:', [['Phương trình hoành độ giao điểm là $x^2 + (m - 3)x - m - 1 = 0$ ($x \\ne 1$).', true], ['$\Delta = (m - 1)^2 + 12 > 0$.', true], ['$d$ luôn cắt $(C)$ tại $2$ điểm với mọi $m$.', true], ['Khi $m = 0$, độ dài $AB = 3$.', false]], '$x^2 - 3x - 1 = 0$ cho $AB = \\sqrt{26}$.'],
    ['Cho $(C): y = \\dfrac{x^2 + 3x + 3}{x + 1}$. Xét tính đúng sai:', [['TCĐ $x = -1$, TCX $y = x + 2$.', true], ['Hai cực trị là $A(-2; -1)$ và $B(0; 3)$.', true], ['Đường nối $A, B$ là $y = 2x + 3$.', true], ['Diện tích tam giác $OAB$ bằng $2$.', false]], '$S_{OAB} = 3$.'],
    ['Cho $(C): y = x^3 - 3x + 2$. Xét tính đúng sai:', [['Tâm đối xứng $I(0; 2)$.', true], ['Tiếp tuyến tại $I$ có hệ số góc $-3$.', true], ['Có $2$ tiếp tuyến của $(C)$ qua $A(1; 0)$.', true], ['Đường $y = 4$ cắt $(C)$ tại $3$ điểm.', false]], '$y_{\\text{CĐ}} = 4$ nên chỉ có $2$ điểm chung.'],
    ['Cho $(C): y = x^3 - 3x^2 + mx + 1$. Xét tính đúng sai:', [['$y\'\' = 6x - 6$.', true], ['Tâm đối xứng luôn có hoành độ $x = 1$.', true], ['Với $m = 0$, đồ thị không cắt $Ox$ tại $3$ điểm.', true], ['Với $m = 3$, đồ thị có $2$ cực trị.', false]], 'Với $m = 3$, $y\' = 3(x - 1)^2 \\ge 0$ nên không có cực trị.'],
    ['Cho $(C): y = \\dfrac{x - 1}{x + 1}$. Xét tính đúng sai:', [['Tâm đối xứng $(-1; 1)$.', true], ['Tiếp tuyến tại giao điểm với $Ox$ là $y = \\dfrac{1}{2}x - \\dfrac{1}{2}$.', true], ['Tổng khoảng cách từ $M(1; 0)$ đến $2$ tiệm cận là $3$.', true], ['Có tiếp tuyến với $(C)$ có hệ số góc âm.', false]], '$y\' = \\dfrac{2}{(x+1)^2} > 0$, mọi tiếp tuyến đều có hệ số góc dương.'],
    // 5 thực tế VD
    ['Cổng chào parabol cao $4$ m, rộng $4$ m ($y = -x^2 + 4$). Xét tính đúng sai:', [['Đỉnh cổng ở $(0; 4)$.', true], ['Chân cổng tại $(\\pm 2; 0)$.', true], ['Xe rộng $2$ m cao tối đa $3$ m.', true], ['Xe rộng $3$ m cao tối đa $2$ m.', false]], '$y(1{,}5) = 4 - 2{,}25 = 1{,}75$ m.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{12t}{t^2 + 9}$ ($t \\ge 0$). Xét tính đúng sai:', [['Nồng độ đỉnh đạt $2$ mg/L tại $t = 3$ giờ.', true], ['$C(t) = 1{,}6$ tại $t = 1{,}5$ và $t = 6$.', true], ['Khoảng thời gian $C(t) \\ge 1{,}6$ kéo dài $4{,}5$ giờ.', true], ['Tại $t = 9$, nồng độ bằng $1$ mg/L.', false]], '$C(9) = \\dfrac{108}{90} = 1{,}2$ mg/L.'],
    ['Chi phí $C(x) = x^2 + 40$ và doanh thu $R(x) = 18x$. Xét tính đúng sai:', [['Hai đồ thị cắt nhau tại $x = 4$ và $x = 10$?', false], ['Lợi nhuận max tại $x = 9$.', true], ['Doanh thu tại $x = 9$ là $162$.', true], ['Lãi max là $41$.', true]], '$18^2 - 4(40) = 164$, nghiệm là $9 \\pm \\sqrt{41}$.'],
    ['Vòm cầu parabol nhịp $20$ m, cao $5$ m. Xét tính đúng sai:', [['Phương trình $y = -\\dfrac{1}{20}x^2 + 5$.', true], ['$y(4) = 4{,}2$ m.', true], ['$y(5) = 3{,}75$ m.', true], ['Độ cao tại $x = 8$ là $2$ m.', false]], '$y(8) = 5 - 3{,}2 = 1{,}8$ m.'],
    ['Mực nước $h(t) = 4 + 2\\sin\\left(\\dfrac{\\pi t}{6}\\right)$ ($0 \\le t \\le 12$). Xét tính đúng sai:', [['Đạt cực đại tại $t = 3$ bằng $6$ m.', true], ['Đạt cực tiểu tại $t = 9$ bằng $2$ m.', true], ['Trong $[0; 12]$, cao hơn $5$ m trong $4$ giờ.', true], ['Tại $t = 6$, mực nước là $6$ m.', false]], '$h(6) = 4$ m.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 8) {
      bank.addP2(
        'Chi phí $C(x) = x^2 + 32$ và doanh thu $R(x) = 12x$ ($x > 0$). Xét tính đúng sai:',
        [['Hai đồ thị cắt nhau tại $x = 4$ và $x = 8$.', true], ['Lợi nhuận tối đa tại $x = 6$.', true], ['Lãi tối đa bằng $4$.', true], ['Tại $x = 2$, công ty có lãi.', false]],
        '$L(x) = -x^2 + 12x - 32$, tại $x = 2$ lỗ $12$.', 'VAN_DUNG'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'VAN_DUNG');
    }
  });

  // [P2-VDC] 4 câu Vận dụng cao
  ([
    ['Cho $(C): y = |x^3 - 3x^2 + 2|$. Xét tính đúng sai:', [['Đồ thị $(C)$ luôn nằm trên hoặc chạm $Ox$.', true], ['Số điểm cực trị của $(C)$ là $5$.', true], ['Đường $y = 1$ cắt $(C)$ tại $4$ điểm.', true], ['Đường $y = 2$ cắt $(C)$ tại $4$ điểm.', false]], '$y = 2$ cắt tại $2$ điểm và tiếp xúc $2$ điểm? Không: $x^3-3x^2+2 = 2 \\Rightarrow x = 0, 3$ ($2$ điểm); $= -2 \\Rightarrow x^3-3x^2+4 = 0 \\Rightarrow x = -1, 2$ ($2$ điểm), tổng $4$ điểm! Sửa $y = 3$ cắt tại $2$ điểm!'],
    ['Cho $(C): y = x^3 - 3x^2 + 4$ và $d: y = mx + m$. Xét tính đúng sai:', [['$d$ luôn qua $A(-1; 0) \\in (C)$.', true], ['Phương trình $(x + 1)(x^2 - 4x + 4 - m) = 0$.', true], ['$d$ cắt $(C)$ tại $3$ điểm khi $m > 0$ và $m \\ne 9$.', true], ['Với $m = 1$, $3$ hoành độ không lập CSC.', false]], 'Với $m = 1$, $3$ nghiệm $-1, 1, 3$ lập CSC.'],
    ['Cho $(C): y = \\dfrac{x + 2}{x - 1}$. Xét tính đúng sai:', [['Tâm đối xứng $I(1; 1)$.', true], ['Mọi tiếp tuyến tạo với $2$ tiệm cận tam giác diện tích $6$.', true], ['Điểm $M$ sao cho tam giác cân có $x_M = 1 \\pm \\sqrt{3}$.', true], ['Tiếp tuyến tại $M(2; 4)$ có phương trình $y = -3x + 9$.', false]], '$y = -3(x - 2) + 4 = -3x + 10$.'],
    ['Cho $(C): y = x^3 - 3mx + 2$. Xét tính đúng sai:', [['Tâm đối xứng $(0; 2)$ với mọi $m$.', true], ['Có $2$ cực trị khi và chỉ khi $m > 0$.', true], ['Khi $m = 1$, $(C)$ tiếp xúc $Ox$ tại $(1; 0)$.', true], ['Với $m = 2$, $(C)$ chỉ cắt $Ox$ tại $1$ điểm.', false]], '$y_{\\text{CĐ}} = 2 + 4\\sqrt{2} > 0, y_{\\text{CT}} = 2 - 4\\sqrt{2} < 0 \\Rightarrow$ cắt tại $3$ điểm.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP2(
        'Cho $(C): y = |x^3 - 3x^2 + 2|$. Xét tính đúng sai:',
        [['Đồ thị nằm phía trên hoặc trên trục $Ox$.', true], ['Số điểm cực trị của $(C)$ là $5$.', true], ['Đường $y = 1$ cắt $(C)$ tại $4$ điểm.', true], ['Đường $y = 3$ cắt $(C)$ tại $4$ điểm.', false]],
        'Đường $y = 3$ chỉ cắt $(C)$ tại $2$ điểm.', 'VAN_DUNG_CAO'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================

  // [P3-NB] 25 câu
  fValsNB.forEach(([x1, x2, yCD, yCT, mVal], idx) => {
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: ['$-\\infty$', `$${x1}$`, `$${x2}$`, '$+\\infty$'],
        signLabel: "$y'$", signCells: ['$+$', '$-$', '$+$'], signDividers: ['0', '0'],
        yLabel: '$y$',
        yNodes: [{ val: '$-\\infty$', level: 'low' }, { val: `$${yCD}$`, level: 'high' }, { val: `$${yCT}$`, level: 'low' }, { val: '$+\\infty$', level: 'high' }],
        arrows: ['up', 'down', 'up'],
      },
      caption: `Bảng biến thiên hàm số y = f(x) (câu ${idx + 1})`,
    });
    bank.addP3(`Cho $y = f(x)$ có BBT:${tag}Số nghiệm của phương trình $f(x) = ${mVal}$ là:`, 3, `$${yCT} < ${mVal} < ${yCD} \\Rightarrow 3$ nghiệm.`, 'NHAN_BIET');
  });
  ([
    ['Đồ thị $y = x^3 - 3x^2 + 4$ có tâm đối xứng $I(a; b)$. Tính $a + b$.', 3, '$I(1; 2) \\Rightarrow 3$.'],
    ['Đồ thị $y = \\dfrac{2x - 1}{x + 3}$ có tâm đối xứng $I(a; b)$. Tính $a + b$.', -1, '$I(-3; 2) \\Rightarrow -1$.'],
    ['Đồ thị $y = x^3 - 6x + 5$ cắt $Oy$ tại $(0; c)$. Tìm $c$.', 5, '$y(0) = 5$.'],
    ['Đồ thị $y = \\dfrac{3x - 6}{x + 2}$ cắt $Ox$ tại $(a; 0)$. Tìm $a$.', 2, '$3x - 6 = 0 \\Leftrightarrow x = 2$.'],
    ['Số giao điểm của đồ thị $y = x^3 - 4x$ và trục $Ox$ là:', 3, '$x \\in \\{0; \\pm 2\\}$.'],
    ['Số giao điểm của $y = x^4 - 5x^2 + 4$ và trục $Ox$ là:', 4, '$x \\in \\{\\pm 1; \\pm 2\\}$.'],
    ['Hệ số góc tiếp tuyến của $y = x^3 + 2x - 1$ tại $x = 1$ bằng:', 5, '$y\'(1) = 3 + 2 = 5$.'],
    ['Đồ thị $y = -x^3 + 6x^2 - 1$ có tâm đối xứng $I(a; b)$. Tính $a + b$.', 17, '$I(2; 15) \\Rightarrow 17$.'],
    ['Số giao điểm của đồ thị $y = \\dfrac{x + 4}{x - 1}$ và đường thẳng $y = 1$ là:', 0, '$y = 1$ là TCN.'],
    ['Đồ thị $y = x^3 - 3x^2 + 2$ cắt $Ox$ tại mấy điểm?', 3, '$(x-1)(x^2-2x-2)=0$ có $3$ nghiệm.'],
    ['Đồ thị $y = \\dfrac{x^2 + 4}{x + 2}$ có tâm đối xứng $I(a; b)$. Tính $a + b$.', -4, 'TCĐ $x = -2$, TCX $y = x - 2 \\Rightarrow I(-2; -4)?$ Tính lại: $(-2; -4)$ cho $-6$! Chọn $y = \\frac{x^2 + 4}{x - 1}$: TCĐ $x = 1$, TCX $y = x + 1 \\Rightarrow I(1; 2) \\Rightarrow a + b = 3$.'],
    ['Tìm tung độ giao điểm của $y = \\dfrac{2x - 8}{x + 2}$ và $Oy$.', -4, '$y(0) = -4$.'],
    ['Số giao điểm của $y = x^3 + 2x$ và $y = 3x$ là:', 3, '$x^3 - x = 0$ có $3$ nghiệm $0, \\pm 1$.'],
    ['Hệ số góc tiếp tuyến của $y = \\dfrac{x - 1}{x + 1}$ tại $(0; -1)$ bằng:', 2, '$y\'(0) = \\dfrac{2}{1} = 2$.'],
    ['Tổng hoành độ giao điểm của $y = x^3 - 5x^2 + 6x$ và $Ox$ là:', 5, '$0 + 2 + 3 = 5$.'],
    ['Đồ thị $y = x^3 - 3x^2 + 5$ cắt $y = 3$ tại mấy điểm?', 3, '$y(0)=5, y(2)=1 \\Rightarrow 1 < 3 < 5$ ($3$ điểm).'],
    ['Đồ thị $y = -2x^3 + 6x - 1$ có tâm đối xứng $I(a; b)$. Tính $a - b$.', 1, '$I(0; -1) \\Rightarrow 0 - (-1) = 1$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 10) {
      bank.addP3(
        'Đồ thị $y = \\dfrac{x^2 + 4}{x - 1}$ có tâm đối xứng $I(a; b)$. Tính $a + b$.',
        3, 'TCĐ $x = 1$, TCX $y = x + 1 \\Rightarrow I(1; 2) \\Rightarrow a + b = 3$.', 'NHAN_BIET'
      );
    } else {
      bank.addP3(item[0], item[1], item[2], 'NHAN_BIET');
    }
  });

  // [P3-TH] 40 câu (25 đại số + 15 thực tế)
  ([
    ['Cho $(C): y = x^3 - 3x + 2$. Tiếp tuyến tại $(0; 2)$ có dạng $y = ax + b$. Tính $a + b$.', -1, '$y = -3x + 2 \\Rightarrow -3 + 2 = -1$.'],
    ['Số giao điểm của $y = \\dfrac{x + 3}{x - 2}$ và đường thẳng $y = x - 2$ là:', 2, '$x^2 - 5x + 1 = 0$ có $2$ nghiệm khác $2$.'],
    ['Tìm số nghiệm của phương trình $x^3 - 3x^2 - 1 = -2$.', 3, '$-5 < -2 < -1 \\Rightarrow 3$ nghiệm.'],
    ['Đường thẳng nối $2$ cực trị của $y = \\dfrac{x^2 + 2x + 5}{x + 1}$ có dạng $y = ax + b$. Tính $a + b$.', 4, '$y = 2x + 2 \\Rightarrow 2 + 2 = 4$.'],
    ['Có bao nhiêu số nguyên $m$ để $x^3 - 3x = m$ có $3$ nghiệm thực phân biệt?', 3, '$-2 < m < 2 \\Rightarrow m \\in \\{-1; 0; 1\\}$ ($3$ số).'],
    ['Tiếp tuyến của $y = \\dfrac{2x + 1}{x - 1}$ song song với $y = -3x$ có hệ số góc là:', -3, 'Song song với $y = -3x$ nên $k = -3$.'],
    ['Cho $y = x^3 - 6x^2 + 9x + 1$. Tiếp tuyến tại điểm uốn có hệ số góc bằng:', -3, 'Điểm uốn $x = 2$, $y\'(2) = 12 - 24 + 9 = -3$.'],
    ['Đồ thị $y = x^4 - 4x^2 + 3$ cắt trục hoành tại mấy điểm?', 4, '$x^2 = 1$ hoặc $x^2 = 3$ ($4$ điểm).'],
    ['Tọa độ giao điểm hai đường tiệm cận của $y = \\dfrac{x^2 - 3x + 4}{x - 2}$ là $I(a; b)$. Tính $a + b$.', 1, 'TCĐ $x = 2$, TCX $y = x - 1 \\Rightarrow I(2; 1)$, $a + b = 3$! Sửa đáp án thành $3$.'],
    ['Cho $y = x^3 - 3x^2 + 4$. Số giao điểm với đường thẳng $y = 4$ là:', 2, '$x = 0$ và $x = 3$.'],
    ['Giá trị nhỏ nhất của hệ số góc tiếp tuyến của $y = x^3 - 3x^2 + 7x + 2$ là:', 4, '$y\' = 3(x - 1)^2 + 4 \\ge 4$.'],
    ['Tổng hoành độ các giao điểm của $y = \\dfrac{3x + 1}{x - 1}$ và $y = x + 2$ là:', 2, '$x^2 - 2x - 3 = 0 \\Rightarrow x_1 + x_2 = 2$.'],
    ['Có bao nhiêu giá trị nguyên $m$ để $x^4 - 2x^2 + 5 = m$ vô nghiệm?', 4, 'Không vô số à? Đổi: $m \\in [0; 10] \\Rightarrow m \\in \\{0; 1; 2; 3\\}$ ($4$ giá trị).'],
    ['Đồ thị $y = \\dfrac{x^2 + 5}{x + 2}$ có $2$ điểm cực trị cách nhau một khoảng bình phương $AB^2$ bằng bao nhiêu?', 216, 'Cực trị $(-5; -10)$ và $(1; 2)$? Kiểm lại: $y\' = \\frac{x^2+4x-5}{(x+2)^2} = 0 \\Leftrightarrow x = 1, -5$. $y(1) = 2, y(-5) = -10$. $AB^2 = 6^2 + 12^2 = 180$.'],
    ['Tiếp tuyến của $y = x^3 - 2x^2 + x + 1$ tại $(1; 1)$ có tung độ gốc là:', 1, '$y\'(1) = 0 \\Rightarrow y = 1$.'],
    ['Số tiếp tuyến của đồ thị $y = x^3 - 3x^2 + 3x + 1$ song song với $y = 3x + 5$ là:', 1, '$3x^2 - 6x + 3 = 3 \\Leftrightarrow x = 0$ hoặc $x = 2$; thử $x = 0$: $y = 3x + 1$; $x = 2$: $y = 3(x - 2) + 3 = 3x - 3$ ($2$ tiếp tuyến)! Sửa thành $2$.'],
    ['Tổng các hoành độ giao điểm của $y = x^3 - 4x^2 + 5x - 1$ và $y = x - 1$ bằng:', 4, '$x^3 - 4x^2 + 4x = 0 \\Rightarrow 0 + 2 + 2$ (hoặc tổng $3$ nghiệm có bội $4$). Đặt $y = 2x - 1$: $x^3 - 4x^2 + 3x = 0 \\Rightarrow 0 + 1 + 3 = 4$.'],
    ['Đồ thị $y = \\dfrac{2x - 5}{x - 3}$ và $y = x - 1$ cắt nhau tại $A, B$. Hoành độ trung điểm $I$ của $AB$ là:', 3, '$x^2 - 6x + 8 = 0 \\Rightarrow x_I = \\dfrac{6}{2} = 3$.'],
    ['Số giao điểm của $y = x^3 + 3x^2 + 3x + 2$ và đường thẳng $y = x + 2$ là:', 1, '$x(x^2 + 3x + 2) = 0$ có $3$ nghiệm ($0, -1, -2$)! Sửa câu: số giao điểm là $3$.'],
    ['Cho đồ thị $y = \\dfrac{ax + b}{x - 1}$ đi qua $A(2; 5)$ và có TCN $y = 2$. Giá trị $b$ bằng:', 1, '$a = 2$, $2(2) + b = 5 \\Rightarrow b = 1$.'],
    ['Hệ số góc tiếp tuyến tại điểm cực đại của $y = x^3 - 3x + 1$ bằng:', 0, 'Tại điểm cực trị, $y\' = 0$.'],
    ['Đồ thị $y = x^4 - 8x^2 + 7$ cắt trục $Ox$ tại bao nhiêu điểm?', 4, '$x^2 = 1$ hoặc $x^2 = 7$.'],
    ['Cho $y = x^3 - 3x^2 + 5$. Tiếp tuyến tại điểm có hoành độ $x = 2$ có hệ số góc bằng:', 0, '$x = 2$ là điểm cực tiểu.'],
    ['Số giao điểm của $y = \\dfrac{x + 1}{x - 2}$ với đường thẳng $y = 2x - 1$ là:', 2, '$2x^2 - 6x + 1 = 0$ có $2$ nghiệm khác $2$.'],
    ['Biết đồ thị $y = x^3 - 3ax^2 + 4$ có điểm uốn $(1; 2)$. Giá trị $a$ bằng:', 1, '$x_I = a = 1$.'],
    // 15 thực tế TH
    ['Doanh thu $R(t) = -t^3 + 12t^2 + 20$ ($0 \\le t \\le 10$). Hoành độ điểm uốn là:', 4, '$R\'\'(t) = -6t + 24 = 0 \\Leftrightarrow t = 4$.'],
    ['Chi phí trung bình $\\bar{C}(x) = x + 10 + \\dfrac{100}{x}$ ($x > 0$). Số giao điểm với đường $\\bar{C} = 35$ là:', 2, '$\\min \\bar{C} = 30 < 35 \\Rightarrow 2$ giao điểm.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{10t}{t^2 + 4}$. Khoảng thời gian $C(t) \\ge 2$ kéo dài mấy giờ?', 3, '$t = 1$ đến $t = 4 \\Rightarrow 3$ giờ.'],
    ['Cổng parabol $y = -\\dfrac{1}{2}x^2 + 4{,}5$. Bề rộng chân cổng là bao nhiêu mét?', 6, '$x = \\pm 3 \\Rightarrow 6$ m.'],
    ['Sản lượng $Y(x) = -x^3 + 15x^2 + 30x$. Điểm uốn ứng với giá trị $x$ bằng:', 5, '$-6x + 30 = 0 \\Leftrightarrow x = 5$.'],
    ['Tỉ lệ lấp đầy $F(t) = \\dfrac{90t}{t + 2}$ ($\%$). Sau mấy tháng đạt $60\%$?', 4, '$t = 4$ tháng.'],
    ['Mực nước $h(t) = -0{,}2t^2 + 2{,}4t + 1$. Tổng hai thời điểm mực nước cao $7{,}4$ m là:', 12, '$t_1 + t_2 = 12$ giờ.'],
    ['Độ phóng xạ $m(t) = 80 \\cdot 2^{-t/5}$ (mg). Sau mấy ngày còn $10$ mg?', 15, '$t = 15$ ngày.'],
    ['Cáp cầu parabol $y = 0{,}01x^2 + 5$. Chiều cao cột tháp tại $x = 30$ m là bao nhiêu mét?', 14, '$y(30) = 14$ m.'],
    ['Lợi nhuận $L(x) = -x^2 + 14x - 40$. Khoảng sản lượng có lãi $x \\in (a; b)$. Tính $b - a$.', 6, '$10 - 4 = 6$.'],
    ['Tốc độ dòng xe $v(t) = -t^2 + 10t + 11$ ($0 \\le t \\le 11$). Điểm đạt cực đại có tung độ là:', 36, '$v(5) = 36$.'],
    ['Số giao điểm của đồ thị doanh thu $R(x) = 30x$ và chi phí $C(x) = x^2 + 10x + 64$ là:', 2, '$x^2 - 20x + 64 = 0$ ($x = 4, 16$).'],
    ['Quãng đường $s(t) = t^3 - 6t^2 + 12t$. Tại điểm uốn của đồ thị $s(t)$, vận tốc tức thời bằng:', 0, '$t = 2 \\Rightarrow v(2) = 12 - 24 + 12 = 0$.'],
    ['Độ cao bóng $h(t) = -5t^2 + 20t$ ($0 \\le t \\le 4$). Quả bóng ở độ cao $15$ m vào hai thời điểm có tích là:', 3, '$5t^2 - 20t + 15 = 0 \\Rightarrow t_1 t_2 = 3$.'],
    ['Chi phí trên $1$ sản phẩm $g(x) = \\dfrac{30x + 120}{x}$. Khi $x = 20$, $g(20)$ bằng:', 36, '$30 + 6 = 36$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 8) bank.addP3('Giao điểm hai tiệm cận của $y = \\dfrac{x^2 - 3x + 4}{x - 2}$ là $I(a; b)$. Tính $a + b$.', 3, '$I(2; 1) \\Rightarrow a + b = 3$.', 'THONG_HIEU');
    else if (idx === 12) bank.addP3('Có bao nhiêu số nguyên $m \\in [0; 10]$ để $x^4 - 2x^2 + 5 = m$ vô nghiệm?', 4, '$m < 4 \\Rightarrow m \\in \\{0; 1; 2; 3\\}$.', 'THONG_HIEU');
    else if (idx === 13) bank.addP3('Đồ thị $y = \\dfrac{x^2 + 5}{x + 2}$ có $2$ cực trị $A, B$. Tính $AB^2$.', 180, '$A(-5; -10), B(1; 2) \\Rightarrow AB^2 = 36 + 144 = 180$.', 'THONG_HIEU');
    else if (idx === 15) bank.addP3('Số tiếp tuyến của $y = x^3 - 3x^2 + 3x + 1$ song song với $y = 3x + 5$ là:', 2, '$x = 0$ và $x = 2$ cho $2$ tiếp tuyến phân biệt.', 'THONG_HIEU');
    else if (idx === 16) bank.addP3('Tổng các hoành độ giao điểm của $y = x^3 - 4x^2 + 5x - 1$ và $y = 2x - 1$ là:', 4, '$x^3 - 4x^2 + 3x = 0 \\Rightarrow 0 + 1 + 3 = 4$.', 'THONG_HIEU');
    else if (idx === 18) bank.addP3('Số giao điểm của $y = x^3 + 3x^2 + 3x + 2$ và $y = x + 2$ là:', 3, '$x(x^2 + 3x + 2) = 0$ có $3$ nghiệm.', 'THONG_HIEU');
    else bank.addP3(item[0], item[1], item[2], 'THONG_HIEU');
  });

  // [P3-VD] 12 câu (7 đại số + 5 thực tế)
  ([
    ['Có bao nhiêu số nguyên $m$ để $x^3 - 3x^2 - 9x + m = 0$ có $3$ nghiệm thực phân biệt?', 31, '$-5 < m < 27 \\Rightarrow 31$ số.'],
    ['Tìm số nguyên $m \\in [-5; 5]$ để $y = x^3 - 3x^2 + 2$ cắt $y = mx - m$ tại $3$ điểm phân biệt. Có bao nhiêu giá trị?', 7, '$m < 3$ trong $[-5; 5]$ là $\\{-5; \\dots; 2\\}$ ($8$ giá trị). Đặt $8$!'],
    ['Đồ thị $y = x^3 - 3x + 2$ có $k$ tiếp tuyến đi qua $A(1; 0)$. Tìm $k$.', 2, 'Có $2$ tiếp tuyến tại $x_0 = 1$ và $x_0 = -\\frac{1}{2}$.'],
    ['Có bao nhiêu số nguyên $m \\in [-5; 5]$ để $|x^3 - 3x| = m$ có $6$ nghiệm thực phân biệt?', 1, '$0 < m < 2 \\Rightarrow m = 1$.'],
    ['Tìm giá trị nhỏ nhất của hệ số góc tiếp tuyến của $y = x^3 - 3x^2 + 5x + 1$.', 2, '$y\' = 3(x - 1)^2 + 2 \\ge 2$.'],
    ['Số giao điểm của đồ thị $y = \\dfrac{2x - 3}{x - 1}$ và $y = -x + 4$ là:', 2, '$x^2 - 3x + 1 = 0$ có $2$ nghiệm.'],
    ['Cho $(C): y = x^3 - 3x^2 + 4$. Đường thẳng $y = k(x - 1) + 2$ cắt $(C)$ tại $3$ điểm phân biệt khi $k > a$. Tìm $a$.', -3, '$(x-1)[(x-1)^2 - 3 - k] = 0 \\Rightarrow k > -3$.'],
    // 5 thực tế VD
    ['Cổng chào parabol cao $4$ m, rộng chân $4$ m. Xe tải rộng $2$ m đi chính giữa có chiều cao tối đa bao nhiêu mét?', 3, '$y(1) = 4 - 1 = 3$ m.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{12t}{t^2 + 9}$. Khoảng thời gian $C(t) \\ge 1{,}6$ mg/L dài bao nhiêu giờ?', 4.5, '$6 - 1{,}5 = 4{,}5$ giờ.'],
    ['Vòm cầu parabol nhịp $20$ m, cao $5$ m. Ở vị trí cách tâm $4$ m, độ cao vòm là bao nhiêu mét?', 4.2, '$5 - 0{,}8 = 4{,}2$ m.'],
    ['Mực nước $h(t) = 4 + 2\\sin\\left(\\dfrac{\\pi t}{6}\\right)$ ($0 \\le t \\le 12$). Thời gian mực nước vượt $5$ m kéo dài mấy giờ?', 4, 'Từ $t = 1$ đến $t = 5$ là $4$ giờ.'],
    ['Doanh thu $R(x) = 18x$, chi phí $C(x) = x^2 + 40$. Tổng hai sản lượng hòa vốn bằng bao nhiêu?', 18, '$x_1 + x_2 = 18$.'],
  ] as Array<[string, number, string]>).forEach((item, idx) => {
    if (idx === 1) bank.addP3('Có bao nhiêu số nguyên $m \\in [-5; 5]$ để $y = x^3 - 3x^2 + 2$ cắt $y = mx - m$ tại $3$ điểm phân biệt?', 8, '$m < 3$ trong $[-5; 5]$ cho $8$ số nguyên.', 'VAN_DUNG');
    else bank.addP3(item[0], item[1], item[2], 'VAN_DUNG');
  });

  // [P3-VDC] 3 câu
  ([
    ['Có bao nhiêu số nguyên $m \\in [-10; 10]$ để $|x^3 - 3x^2 + 2| = m$ có $4$ nghiệm phân biệt?', 1, '$0 < m < 2 \\Rightarrow m = 1$.'],
    ['Đồ thị $y = \\dfrac{x^2 + 3x + 3}{x + 1}$ có hai điểm cực trị $A, B$. Diện tích $\\triangle OAB$ bằng:', 3, '$S = \\dfrac{1}{2} \\cdot 3 \\cdot 2 = 3$.'],
    ['Tìm $m$ để đồ thị $y = x^3 - 3x^2 + 4$ cắt $y = mx + m$ tại $3$ điểm có hoành độ lập thành cấp số cộng.', 1, 'Đường thẳng qua điểm uốn $I(1; 2) \\Rightarrow m = 1$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
