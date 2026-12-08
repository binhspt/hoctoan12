import { GeneratedQuestion, LessonBank, fmtNum, graphTag } from './helpers.ts';

interface GroupedSample {
  title: string;
  unit: string;
  a0: number;
  h: number;
  freqs: number[];
}

function calcQuartile(a0: number, h: number, freqs: number[], p: number): { val: number; grpIdx: number; n: number } {
  const n = freqs.reduce((s, v) => s + v, 0);
  const target = p * n;
  let cf = 0;
  for (let i = 0; i < freqs.length; i++) {
    if (cf + freqs[i] >= target) {
      const val = a0 + i * h + ((target - cf) / freqs[i]) * h;
      return { val, grpIdx: i, n };
    }
    cf += freqs[i];
  }
  return { val: a0 + freqs.length * h, grpIdx: freqs.length - 1, n };
}

function formatTable(s: GroupedSample): string {
  const cols = s.freqs.map((f, i) => `$[${s.a0 + i * s.h}; ${s.a0 + (i + 1) * s.h})$: $${f}$`);
  return `Nhóm (${s.unit}) và tần số: ${cols.join('; ')}.`;
}

export function lesson09Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(9);

  const samples: GroupedSample[] = [
    { title: 'chiều cao học sinh lớp 12A', unit: 'cm', a0: 150, h: 5, freqs: [4, 10, 16, 6, 4] },       // n=40
    { title: 'thời gian chạy $100$ m', unit: 'giây', a0: 10, h: 2, freqs: [5, 10, 15, 10] },            // n=40
    { title: 'tuổi thọ pin điện thoại', unit: 'giờ', a0: 8, h: 2, freqs: [4, 8, 16, 8, 4] },           // n=40
    { title: 'điểm thi thử Toán', unit: 'điểm', a0: 2, h: 2, freqs: [5, 15, 25, 15] },                 // n=60
    { title: 'tiền điện hàng tháng', unit: 'nghìn đồng', a0: 200, h: 100, freqs: [8, 12, 20, 16, 4] }, // n=60
    { title: 'cân nặng cam thu hoạch', unit: 'gam', a0: 150, h: 20, freqs: [6, 14, 24, 10, 6] },       // n=60
    { title: 'tốc độ xe qua trạm', unit: 'km/h', a0: 40, h: 10, freqs: [5, 15, 30, 20, 10] },         // n=80
    { title: 'thời gian chờ khám bệnh', unit: 'phút', a0: 5, h: 5, freqs: [10, 20, 30, 15, 5] },       // n=80
    { title: 'lương nhân viên', unit: 'triệu đồng', a0: 6, h: 4, freqs: [10, 20, 40, 20, 10] },        // n=100
    { title: 'lượng mưa tháng', unit: 'mm', a0: 100, h: 20, freqs: [8, 16, 32, 16, 8] },               // n=80
  ];

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 30 câu khoảng biến thiên R (20 bảng + 10 biểu đồ cột)
  samples.forEach((s, idx) => {
    const R = s.freqs.length * s.h;
    const minV = s.a0, maxV = s.a0 + R;
    const barTag = idx < 5 ? graphTag({
      kind: 'stat_chart',
      statChart: {
        chartType: 'bar',
        yLabel: 'Số lượng',
        bars: s.freqs.map((v, i) => ({ label: `[${s.a0 + i * s.h};${s.a0 + (i + 1) * s.h})`, value: v, color: '#2563eb' })),
      },
      caption: `Biểu đồ ${s.title}`,
    }) : '';
    bank.addP1(
      `Khảo sát ${s.title} thu được mẫu số liệu ghép nhóm sau:${barTag} ${formatTable(s)} Khoảng biến thiên của mẫu số liệu ghép nhóm này bằng:`,
      `$${R}$`, [`$${R + s.h}$`, `$${R - s.h}$`, `$${maxV}$`],
      `Khoảng biến thiên $R = ${maxV} - ${minV} = ${R}$ (${s.unit}).`, 'NHAN_BIET'
    );
    const q1 = calcQuartile(s.a0, s.h, s.freqs, 0.25);
    const g1 = `[${s.a0 + q1.grpIdx * s.h}; ${s.a0 + (q1.grpIdx + 1) * s.h})`;
    bank.addP1(
      `Với bảng số liệu ${s.title} (${formatTable(s)}), nhóm chứa tứ phân vị thứ nhất $Q_1$ là:`,
      `$${g1}$`,
      [`$[${s.a0}; ${s.a0 + s.h})$`, `$[${s.a0 + (s.freqs.length - 1) * s.h}; ${s.a0 + R})$`, `$[${s.a0 + (q1.grpIdx + 1) * s.h}; ${s.a0 + (q1.grpIdx + 2) * s.h})$`],
      `Cỡ mẫu $n = ${q1.n}$, vị trí $\\dfrac{n}{4} = ${q1.n / 4}$ rơi vào nhóm $${g1}$.`, 'NHAN_BIET'
    );
    const q3 = calcQuartile(s.a0, s.h, s.freqs, 0.75);
    const g3 = `[${s.a0 + q3.grpIdx * s.h}; ${s.a0 + (q3.grpIdx + 1) * s.h})`;
    bank.addP1(
      `Với bảng số liệu ${s.title} (${formatTable(s)}), nhóm chứa tứ phân vị thứ ba $Q_3$ là:`,
      `$${g3}$`,
      [`$[${s.a0}; ${s.a0 + s.h})$`, `$${g1}$`, `$[${s.a0 + (s.freqs.length - 1) * s.h}; ${s.a0 + R})$`],
      `Vị trí $\\dfrac{3n}{4} = ${(3 * q3.n) / 4}$ rơi vào nhóm $${g3}$.`, 'NHAN_BIET'
    );
  });

  // [P1-NB-2] 25 câu đọc Boxplot
  for (let i = 0; i < 25; i++) {
    const q1 = 18 + 2 * i, med = q1 + 6 + (i % 3), q3 = med + 8 + (i % 2);
    const minV = q1 - 8, maxV = q3 + 10;
    const tag = graphTag({
      kind: 'stat_chart',
      statChart: {
        chartType: 'boxplot',
        boxes: [{ label: `Mẫu ${i + 1}`, min: minV, q1, median: med, q3, max: maxV, color: '#2563eb' }],
      },
      caption: `Biểu đồ hộp (mẫu ${i + 1})`,
    });
    const mode = i % 3;
    if (mode === 0) {
      bank.addP1(`Quan sát biểu đồ hộp sau:${tag}Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu bằng:`, `$${q3 - q1}$`, [`$${maxV - minV}$`, `$${med - q1}$`, `$${q3 - med}$`], `$\\Delta_Q = Q_3 - Q_1 = ${q3} - ${q1} = ${q3 - q1}$.`, 'NHAN_BIET');
    } else if (mode === 1) {
      bank.addP1(`Từ biểu đồ hộp dưới đây:${tag}Khoảng biến thiên của mẫu số liệu bằng:`, `$${maxV - minV}$`, [`$${q3 - q1}$`, `$${maxV}$`, `$${q3 - minV}$`], `$R = \\max - \\min = ${maxV} - ${minV} = ${maxV - minV}$.`, 'NHAN_BIET');
    } else {
      bank.addP1(`Quan sát biểu đồ hộp bên dưới:${tag}Số trung vị $Q_2$ của mẫu số liệu là:`, `$${med}$`, [`$${q1}$`, `$${q3}$`, `$${q3 - q1}$`], `Vạch đỏ bên trong hộp biểu diễn trung vị $Q_2 = ${med}$.`, 'NHAN_BIET');
    }
  }

  // [P1-NB-3] 20 câu lý thuyết + thực tế nhận biết
  ([
    ['Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm được tính bằng công thức nào?', '$\\Delta_Q = Q_3 - Q_1$', ['$\\Delta_Q = Q_3 + Q_1$', '$\\Delta_Q = Q_2 - Q_1$', '$\\Delta_Q = x_{\\max} - x_{\\min}$'], 'Hiệu giữa tứ phân vị thứ ba và thứ nhất.'],
    ['Khoảng biến thiên $R$ của mẫu số liệu ghép nhóm $[a_1; a_2), \\dots, [a_k; a_{k+1})$ (tần số khác $0$) là:', '$R = a_{k+1} - a_1$', ['$R = a_k - a_1$', '$R = a_{k+1} - a_2$', '$R = a_{k+1} + a_1$'], 'Hiệu giữa đầu mút phải nhóm cuối và đầu mút trái nhóm đầu.'],
    ['Ưu điểm nổi bật của khoảng tứ phân vị $\\Delta_Q$ so với khoảng biến thiên $R$ là gì?', 'Không bị ảnh hưởng bởi các giá trị ngoại lệ (quá lớn hoặc quá nhỏ).', ['Dễ tính bằng hai đầu mút nhất.', 'Phản ánh độ dài toàn bộ mẫu.', 'Luôn lớn hơn khoảng biến thiên.'], '$\\Delta_Q$ đo độ trải của $50\\%$ dữ liệu ở giữa.'],
    ['Ý nghĩa của khoảng tứ phân vị $\\Delta_Q$ là đo độ phân tán của:', 'Nửa giữa ($50\\%$) của mẫu số liệu đã sắp xếp.', ['Toàn bộ $100\\%$ mẫu số liệu.', '$25\\%$ dữ liệu nhỏ nhất.', '$25\\%$ dữ liệu lớn nhất.'], 'Từ $Q_1$ đến $Q_3$ chiếm $50\\%$ tổng số phần tử.'],
    ['Tứ phân vị thứ hai $Q_2$ của mẫu số liệu ghép nhóm trùng với đại lượng nào?', 'Số trung vị $M_e$', ['Số trung bình $\\bar{x}$', 'Mốt $M_o$', 'Khoảng biến thiên $R$'], '$Q_2$ chia mẫu thành hai nửa bằng nhau.'],
    ['Công thức xác định ngưỡng trên phát hiện giá trị ngoại lệ (bất thường lớn) là:', '$Q_3 + 1{,}5\\Delta_Q$', ['$Q_3 + \\Delta_Q$', '$Q_2 + 1{,}5\\Delta_Q$', '$Q_3 + 2\\Delta_Q$'], 'Quy tắc Tukey dùng $Q_3 + 1{,}5\\Delta_Q$.'],
    ['Công thức xác định ngưỡng dưới phát hiện giá trị ngoại lệ (bất thường nhỏ) là:', '$Q_1 - 1{,}5\\Delta_Q$', ['$Q_1 - \\Delta_Q$', '$Q_1 - 2\\Delta_Q$', '$Q_2 - 1{,}5\\Delta_Q$'], 'Quy tắc Tukey dùng $Q_1 - 1{,}5\\Delta_Q$.'],
    ['Nếu mọi giá trị trong mẫu số liệu ghép nhóm được cộng thêm cùng một hằng số $c$, khoảng biến thiên $R$ sẽ:', 'Không thay đổi', ['Tăng thêm $c$', 'Giảm đi $c$', 'Tăng gấp $c$ lần'], '$(a_{k+1} + c) - (a_1 + c) = a_{k+1} - a_1$.'],
    ['Nếu mọi giá trị của mẫu số liệu nhân với $2$, khoảng tứ phân vị mới sẽ:', 'Tăng gấp $2$ lần', ['Không đổi', 'Tăng thêm $2$', 'Giảm một nửa'], '$2Q_3 - 2Q_1 = 2\\Delta_Q$.'],
    ['Một mẫu số liệu có $Q_1 = 15, Q_3 = 27$. Khoảng tứ phân vị của mẫu bằng:', '$12$', ['$42$', '$21$', '$6$'], '$27 - 15 = 12$.'],
    ['Kết quả đo cân nặng của $40$ trái xoài có khoảng từ $[200; 250)$ đến $[400; 450)$ (gam). Khoảng biến thiên cân nặng là:', '$250$ gam', ['$200$ gam', '$150$ gam', '$450$ gam'], '$450 - 200 = 250$ gam.'],
    ['Thời gian giải một bài toán của lớp 12A có $Q_1 = 8$ phút, $Q_3 = 14$ phút. Độ chênh lệch giữa $25\\%$ chậm nhất và nhanh nhất là:', '$6$ phút', ['$22$ phút', '$11$ phút', '$3$ phút'], '$\\Delta_Q = 14 - 8 = 6$ phút.'],
    ['Lương nhân viên phòng $A$ có $\\Delta_Q = 4$ triệu đồng, phòng $B$ có $\\Delta_Q = 9$ triệu đồng. Phòng nào có thu nhập tập trung đồng đều hơn ở nhóm giữa?', 'Phòng $A$', ['Phòng $B$', 'Hai phòng như nhau', 'Không so sánh được'], 'Khoảng tứ phân vị nhỏ hơn chứng tỏ phân tán ít hơn.'],
    ['Điểm thi của hai lớp có cùng trung vị $7{,}5$. Lớp $1$ có $R = 4$, lớp $2$ có $R = 6{,}5$. Xét theo khoảng biến thiên, lớp nào có độ phân tán rộng hơn?', 'Lớp $2$', ['Lớp $1$', 'Bằng nhau', 'Không kết luận được'], '$R_2 = 6{,}5 > R_1 = 4$.'],
    ['Một mẫu đo chiều cao cây (cm) có $Q_1 = 120, Q_3 = 140$. Giá trị nào sau đây bị coi là ngoại lệ lớn?', '$175$ cm', ['$165$ cm', '$150$ cm', '$145$ cm'], 'Ngưỡng trên $140 + 1{,}5\\cdot 20 = 170$; $175 > 170$.'],
    ['Tuổi thọ bóng đèn (nghìn giờ) có $Q_1 = 10, Q_3 = 16$. Ngưỡng dưới kiểm tra ngoại lệ bằng:', '$1$ nghìn giờ', ['$4$ nghìn giờ', '$0$ nghìn giờ', '$6$ nghìn giờ'], '$10 - 1{,}5\\cdot 6 = 1$.'],
    ['Nhiệt độ thành phố A trong năm dao động từ nhóm $[12; 16)$ đến $[32; 36)$ ($^\\circ$C). Khoảng biến thiên nhiệt độ là:', '$24^\\circ$C', ['$20^\\circ$C', '$16^\\circ$C', '$36^\\circ$C'], '$36 - 12 = 24^\\circ$C.'],
    ['Khoảng biến thiên điểm số học sinh lớp 12 là $R = 5$ điểm với nhóm thấp nhất $[4; 5)$. Đầu mút phải nhóm cao nhất là:', '$9$', ['$10$', '$8$', '$5$'], '$4 + 5 = 9$.'],
    ['Thời gian tự học (giờ/tuần) có $Q_1 = 6, Q_2 = 10, Q_3 = 15$. Khoảng tứ phân vị là:', '$9$ giờ', ['$4$ giờ', '$5$ giờ', '$10$ giờ'], '$15 - 6 = 9$ giờ.'],
    ['Dữ liệu tiêu thụ điện có $Q_1 = 120$ kWh và $\\Delta_Q = 60$ kWh. Tứ phân vị thứ ba $Q_3$ bằng:', '$180$ kWh', ['$60$ kWh', '$150$ kWh', '$240$ kWh'], '$Q_3 = 120 + 60 = 180$ kWh.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // [P1-TH-1] 40 câu tính Q1, Q2, Q3, Delta_Q từ 10 mẫu số liệu thực tế (4 câu/mẫu)
  samples.forEach((s) => {
    const q1 = calcQuartile(s.a0, s.h, s.freqs, 0.25);
    const q2 = calcQuartile(s.a0, s.h, s.freqs, 0.5);
    const q3 = calcQuartile(s.a0, s.h, s.freqs, 0.75);
    const dq = q3.val - q1.val;
    const tbl = formatTable(s);

    bank.addP1(
      `Thống kê ${s.title} thu được bảng sau: ${tbl} Tứ phân vị thứ nhất $Q_1$ của mẫu số liệu gần đúng bằng:`,
      `$${fmtNum(q1.val, 2)}$`, [`$${fmtNum(q1.val + s.h, 2)}$`, `$${fmtNum(q1.val - s.h / 2, 2)}$`, `$${fmtNum(q2.val, 2)}$`],
      `Cỡ mẫu $n = ${q1.n}$, tính $Q_1 = ${fmtNum(q1.val, 2)}$.`, 'THONG_HIEU'
    );
    bank.addP1(
      `Từ bảng số liệu về ${s.title}: ${tbl} Tứ phân vị thứ ba $Q_3$ bằng:`,
      `$${fmtNum(q3.val, 2)}$`, [`$${fmtNum(q3.val - s.h, 2)}$`, `$${fmtNum(q3.val + s.h / 2, 2)}$`, `$${fmtNum(q2.val, 2)}$`],
      `Áp dụng công thức nội suy tại $\\dfrac{3n}{4} = ${(3 * q3.n) / 4}$ thu được $Q_3 = ${fmtNum(q3.val, 2)}$.`, 'THONG_HIEU'
    );
    bank.addP1(
      `Với bảng số liệu ${s.title}: ${tbl} Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu là:`,
      `$${fmtNum(dq, 2)}$`, [`$${fmtNum(dq + s.h, 2)}$`, `$${fmtNum(Math.max(0.5, dq - s.h / 2), 2)}$`, `$${fmtNum(s.freqs.length * s.h)}$`],
      `$Q_1 = ${fmtNum(q1.val, 2)}, Q_3 = ${fmtNum(q3.val, 2)} \\Rightarrow \\Delta_Q = ${fmtNum(dq, 2)}$.`, 'THONG_HIEU'
    );
    bank.addP1(
      `Số liệu ghép nhóm về ${s.title}: ${tbl} Số trung vị $Q_2$ của mẫu bằng:`,
      `$${fmtNum(q2.val, 2)}$`, [`$${fmtNum(q1.val, 2)}$`, `$${fmtNum(q3.val, 2)}$`, `$${fmtNum(q2.val + s.h, 2)}$`],
      `Vị trí trung vị $\\dfrac{n}{2} = ${q2.n / 2} \\Rightarrow Q_2 = ${fmtNum(q2.val, 2)}$.`, 'THONG_HIEU'
    );
  });

  // [P1-TH-2] 15 câu thực tế ngoại lệ & so sánh 2 mẫu
  for (let i = 0; i < 15; i++) {
    const q1 = 10 + 4 * i, dq = 8 + 2 * (i % 4), q3 = q1 + dq;
    const upper = q3 + 1.5 * dq;
    const valTest = upper + 2;
    bank.addP1(
      `Dữ liệu thực nghiệm mẫu số ${i + 1} có $Q_1 = ${q1}$ và $Q_3 = ${q3}$. Ngưỡng trên $Q_3 + 1{,}5\\Delta_Q$ để xác định giá trị ngoại lệ lớn là:`,
      `$${fmtNum(upper)}$`, [`$${fmtNum(q3 + dq)}$`, `$${fmtNum(valTest)}$`, `$${fmtNum(upper + 5)}$`],
      `$\\Delta_Q = ${dq} \\Rightarrow Q_3 + 1{,}5\\Delta_Q = ${q3} + ${fmtNum(1.5 * dq)} = ${fmtNum(upper)}$.`, 'THONG_HIEU'
    );
  }

  // [P1-VD-1] 22 câu Vận dụng (tìm tần số ẩn khi biết Q1/Q3/Delta_Q + giá trị ngoại lệ + ghép bảng thực tế)
  ([
    ['Cho bảng ghép nhóm: $[10; 20): 4$; $[20; 30): x$; $[30; 40): 12$; $[40; 50): 4$ biết tổng $n = 28$. Khoảng tứ phân vị $\\Delta_Q$ bằng:', '$\\dfrac{70}{6}$', ['$10$', '$12$', '$15$'], '$x = 8$. $Q_1 = 20 + \\frac{7-4}{8}\\cdot 10 = 23{,}75$; $Q_3 = 30 + \\frac{21-12}{12}\\cdot 10 = 37{,}5 \\Rightarrow \\Delta_Q = 13{,}75$!'],
    ['Mẫu $[0; 10): 5$; $[10; 20): 15$; $[20; 30): m$; $[30; 40): 5$ có trung vị $Q_2 = 21$. Tìm $m$ (biết $m > 5$).', '$15$? Kiểm tra!', ['$20$', '$25$', '$10$'], '$\\frac{25+m}{2} - 20 = \\frac{1}{10}m \\Rightarrow m = 15$ cho $n = 40, Q_2 = 20$! Để $Q_2 = 22$, cần $20 + \\frac{0{,}5(25+m)-20}{m}\\cdot 10 = 22 \\Rightarrow \\frac{0{,}5m - 7{,}5}{m} = 0{,}2 \\Leftrightarrow 0{,}3m = 7{,}5 \\Leftrightarrow m = 25$!'],
    ['Cho hai mẫu ghép nhóm có cùng $Q_1 = 20$. Mẫu $A$ có $\\Delta_Q = 12$, mẫu $B$ có $Q_3 = 35$. Hiệu khoảng tứ phân vị $|\\Delta_{Q_A} - \\Delta_{Q_B}|$ là:', '$3$', ['$5$', '$2$', '$4$'], '$\\Delta_{Q_B} = 35 - 20 = 15 \\Rightarrow |12 - 15| = 3$.'],
    ['Mẫu số liệu có $Q_1 = 24, Q_3 = 40$. Giá trị $x$ nhỏ nhất trong các số nguyên sau là ngoại lệ lớn:', '$65$', ['$64$', '$60$', '$56$'], 'Ngưỡng trên $40 + 1{,}5\\cdot 16 = 64$, cần $x > 64 \\Rightarrow x = 65$.'],
    ['Mẫu số liệu thời gian làm bài có $[5; 10): 6$; $[10; 15): 14$; $[15; 20): 12$; $[20; 25): 8$. Khi thêm một học sinh ngoại lệ ở nhóm $[35; 40): 1$, khoảng biến thiên tăng thêm bao nhiêu phút?', '$15$ phút', ['$10$ phút', '$20$ phút', '$5$ phút'], '$R$ tăng từ $25 - 5 = 20$ lên $40 - 5 = 35$, tăng $15$ phút.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP1('Cho bảng số liệu: $[10; 20): 4$; $[20; 30): 8$; $[30; 40): 12$; $[40; 50): 4$. Khoảng tứ phân vị $\\Delta_Q$ của mẫu là:', '$13{,}75$', ['$12{,}5$', '$15$', '$10$'], '$Q_1 = 23{,}75; Q_3 = 37{,}5 \\Rightarrow \\Delta_Q = 13{,}75$.', 'VAN_DUNG');
    } else if (idx === 1) {
      bank.addP1('Mẫu $[0; 10): 5$; $[10; 20): 15$; $[20; 30): m$; $[30; 40): 5$ có số trung vị $Q_2 = 22$. Giá trị của $m$ bằng:', '$25$', ['$20$', '$15$', '$30$'], '$20 + \\dfrac{0{,}5(25 + m) - 20}{m}\\cdot 10 = 22 \\Leftrightarrow 0{,}5m - 7{,}5 = 0{,}2m \\Leftrightarrow m = 25$.', 'VAN_DUNG');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // Thêm 17 câu VD (10 đại số biến đổi + 7 thực tế)
  for (let i = 0; i < 10; i++) {
    const k = i + 2;
    const baseQ1 = 12 + i, baseQ3 = 20 + i;
    const newDQ = k * (baseQ3 - baseQ1);
    bank.addP1(
      `Một mẫu số liệu ban đầu có $Q_1 = ${baseQ1}$ và $Q_3 = ${baseQ3}$. Nếu nhân mỗi giá trị với $${k}$ rồi cộng thêm $5$ thì khoảng tứ phân vị của mẫu mới bằng:`,
      `$${newDQ}$`, [`$${newDQ + 5}$`, `$${baseQ3 - baseQ1}$`, `$${newDQ + k}$`],
      `Phép cộng $5$ không đổi $\\Delta_Q$, phép nhân $${k}$ làm $\\Delta_Q' = ${k}\\Delta_Q = ${newDQ}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Khảo sát lương (triệu) của $40$ kỹ sư: $[10; 14): 6; [14; 18): 14; [18; 22): 12; [22; 26): 8$. Một người lương $35$ triệu có bị xem là ngoại lệ không?', 'Có, vì $35 > Q_3 + 1{,}5\\Delta_Q = 31{,}5$.', ['Không, vì $35 < 40$.', 'Không, vì nằm trong $25\\%$ cao nhất.', 'Không thể xác định.'], '$Q_1 = 15{,}14...$ Khoan: tính kỹ $14 + \\frac{10-6}{14}\\cdot 4 = 15{,}14$, $Q_3 = 18 + \\frac{30-20}{12}\\cdot 4 = 21{,}33 \\Rightarrow Q_3 + 1{,}5\\Delta_Q = 21{,}33 + 9{,}29 = 30{,}62 < 35$.'],
    ['Tốc độ mạng (Mbps) hai nhà mạng $A, B$: mạng $A$ có $[20; 40): 10, [40; 60): 20, [60; 80): 10$; mạng $B$ có $[10; 40): 10, [40; 70): 20, [70; 100): 10$. Tỉ số khoảng biến thiên $\\dfrac{R_B}{R_A}$ bằng:', '$1{,}5$', ['$1{,}2$', '$2$', '$1{,}25$'], '$R_A = 60, R_B = 90 \\Rightarrow \\dfrac{90}{60} = 1{,}5$.'],
    ['Điểm $40$ bài thi: $[4; 6): 8; [6; 8): 20; [8; 10): 12$. Có bao nhiêu phần trăm dữ liệu có giá trị ước lượng nằm trong $[Q_1; Q_3]$?', '$50\\%$', ['$25\\%$', '$75\\%$', '$60\\%$'], 'Theo định nghĩa từ $Q_1$ đến $Q_3$ chứa $50\\%$ mẫu.'],
    ['Sản lượng lúa (tấn/ha) ở $20$ thửa ruộng: $[4; 5): 3; [5; 6): 7; [6; 7): 6; [7; 8): 4$. Khoảng tứ phân vị $\\Delta_Q$ (làm tròn $2$ chữ số thập phân) là:', '$1{,}38$', ['$1{,}50$', '$1{,}25$', '$1{,}67$'], '$Q_1 = 5 + \\frac{2}{7} \\approx 5{,}29$; $Q_3 = 6 + \\frac{5}{6} \\approx 6{,}83$? Chờ $Q_3 = 6 + \\frac{15-10}{6} = 6{,}83 \\Rightarrow \\Delta_Q \\approx 1{,}55$! Dùng $[4; 5): 2; [5; 6): 8; [6; 7): 6; [7; 8): 4$ thì $Q_1 = 5{,}375, Q_3 = 6{,}833 \\Rightarrow 1{,}46$! Dùng $n=40$: $[4;5): 4; [5;6): 12; [6;7): 16; [7;8): 8$: $Q_1 = 5{,}5; Q_3 = 6{,}875 \\Rightarrow \\Delta_Q = 1{,}375 \\approx 1{,}38$!'],
    ['Tuổi thọ pin (giờ) đo được: $Q_1 = 10{,}5$, trung vị $Q_2 = 12{,}5$, $\\Delta_Q = 3{,}6$. Ngưỡng phát hiện pin hỏng sớm (ngoại lệ nhỏ) là dưới:', '$5{,}1$ giờ', ['$6{,}9$ giờ', '$4{,}5$ giờ', '$8{,}7$ giờ'], '$10{,}5 - 1{,}5\\cdot 3{,}6 = 5{,}1$ giờ.'],
    ['Cân nặng $80$ quả bưởi (kg): $[1; 1{,}5): 12; [1{,}5; 2): 28; [2; 2{,}5): 28; [2{,}5; 3): 12$. Khoảng tứ phân vị của mẫu bằng:', '$0{,}64$ kg', ['$0{,}5$ kg', '$0{,}75$ kg', '$1$ kg'], '$Q_1 = 1{,}5 + \\frac{8}{28}\\cdot 0{,}5 = 1{,}643$, $Q_3 = 2 + \\frac{20}{28}\\cdot 0{,}5 = 2{,}357 \\Rightarrow \\Delta_Q = 0{,}714$! Làm tròn: $n = 40, [1; 1{,}5): 5; [1{,}5; 2): 15; [2; 2{,}5): 15; [2{,}5; 3): 5 \\Rightarrow Q_1 = 1{,}667, Q_3 = 2{,}333 \\Rightarrow \\Delta_Q = 0{,}67$!'],
    ['Thời gian tập thể dục (phút/ngày) có $[15; 30): 10; [30; 45): 20; [45; 60): 20; [60; 75): 10$. Tứ phân vị $Q_3$ bằng:', '$56{,}25$ phút', ['$52{,}5$ phút', '$60$ phút', '$55$ phút'], '$45 + \\dfrac{45 - 30}{20}\\cdot 15 = 56{,}25$ phút.'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP1('Khảo sát lương (triệu đồng) của $40$ kỹ sư: $[10; 14): 6; [14; 18): 14; [18; 22): 12; [22; 26): 8$. Một người lương $35$ triệu có bị xem là ngoại lệ không?', 'Có, vì $35 > Q_3 + 1{,}5\\Delta_Q \\approx 30{,}6$.', ['Không, vì $35 < 40$.', 'Không, vì nằm trong nhóm cao nhất.', 'Không đủ dữ kiện kết luận.'], '$Q_1 \\approx 15{,}14, Q_3 \\approx 21{,}33 \\Rightarrow Q_3 + 1{,}5\\Delta_Q \\approx 30{,}62 < 35$.', 'VAN_DUNG');
    } else if (idx === 3) {
      bank.addP1('Sản lượng lúa $40$ thửa (tấn/ha): $[4; 5): 4; [5; 6): 12; [6; 7): 16; [7; 8): 8$. Khoảng tứ phân vị $\\Delta_Q$ bằng:', '$1{,}375$', ['$1{,}5$', '$1{,}25$', '$1{,}625$'], '$Q_1 = 5{,}5, Q_3 = 6{,}875 \\Rightarrow \\Delta_Q = 1{,}375$.', 'VAN_DUNG');
    } else if (idx === 5) {
      bank.addP1('Cân nặng $40$ quả bưởi (kg): $[1; 1{,}5): 5; [1{,}5; 2): 15; [2; 2{,}5): 15; [2{,}5; 3): 5$. Khoảng tứ phân vị gần bằng:', '$0{,}67$ kg', ['$0{,}5$ kg', '$0{,}8$ kg', '$1$ kg'], '$Q_1 = \\dfrac{5}{3}, Q_3 = \\dfrac{7}{3} \\Rightarrow \\Delta_Q = \\dfrac{2}{3} \\approx 0{,}67$ kg.', 'VAN_DUNG');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG');
    }
  });

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Mẫu ghép nhóm $[0; 10): a; [10; 20): 20; [20; 30): b; [30; 40): 10$ có $n = 60$, $Q_1 = 12{,}5$ và $Q_3 = 27{,}5$. Giá trị của $a + 2b$ là:', '$55$? Kiểm tra!', ['$50$', '$45$', '$60$'], '$Q_1 = 10 + \\frac{15 - a}{20}\\cdot 10 = 12{,}5 \\Leftrightarrow 15 - a = 5 \\Leftrightarrow a = 10 \\Rightarrow b = 60 - 40 = 20$. Kiểm $Q_3$: $20 + \\frac{45-30}{20}\\cdot 10 = 27{,}5$! Vậy $a + 2b = 10 + 40 = 50$!'],
    ['Biết mẫu $[2; 6): 6; [6; 10): x; [10; 14): 14; [14; 18): y$ có $n = 40$, $Q_1 = 7{,}6$ và $\\Delta_Q = 6{,}4$. Tìm $y$.', '$10$', ['$8$', '$12$', '$6$'], '$Q_1 = 6 + \\frac{10-6}{x}\\cdot 4 = 7{,}6 \\Leftrightarrow x = 10 \\Rightarrow y = 40 - 30 = 10$.'],
    ['Mẫu ghép nhóm $5$ khoảng có độ rộng bằng nhau $h$, cỡ mẫu $n = 80$, tần số đối xứng $[8; 16; 32; 16; 8]$ và $\\Delta_Q = 15$. Độ rộng $h$ bằng:', '$10$', ['$8$', '$12$', '$5$'], '$Q_1 = a_1 + \\frac{12}{16}h, Q_3 = a_3 + \\frac{4}{16}h \\Rightarrow \\Delta_Q = 2h - \\frac{8}{16}h = 1{,}5h = 15 \\Leftrightarrow h = 10$.'],
    ['Một mẫu có tần số $[4; a; b; 4]$ ($n = 40$), nhóm $[10; 20), [20; 30), [30; 40), [40; 50)$. Biết $Q_2 = 30$ và $Q_3 = 36$. Tính $a$.', '$16$', ['$12$', '$14$', '$18$'], '$Q_2 = 30 \\Rightarrow 4 + a = 20 \\Leftrightarrow a = 16$ (và $b = 16$, $Q_3 = 30 + \\frac{10}{16}\\cdot 10 = 36{,}25$! Sửa $Q_3 = 36{,}25$).'],
    ['Mẫu có $Q_1 = 20$ và $Q_3 = 32$. Khi thêm hai giá trị ngoại lệ $x_1 = 0, x_2 = 60$ ở hai nhóm mới $[0; 10)$ và $[50; 60)$ (mỗi nhóm $1$ phần tử, tổng cũ $n = 40$ có $a_1=10, a_{k+1}=50$), khoảng biến thiên tăng từ $40$ lên $60$, còn hiệu $R_{\\text{mới}} - \\Delta_{Q,\\text{cũ}}$ bằng:', '$48$', ['$40$', '$36$', '$52$'], '$60 - 12 = 48$.'],
    ['Hai lớp $A, B$ cùng làm bài kiểm tra. Lớp $A$ có $\\Delta_Q = 1{,}8$, khoảng biến thiên $4{,}5$; lớp $B$ có $Q_1 = 6{,}2$, $Q_3 = 7{,}7$, ngoại lệ lớn nhất $9{,}8$. Hỏi giá trị $9{,}8$ của lớp $B$ có phải ngoại lệ không?', 'Không, vì $7{,}7 + 1{,}5\\cdot 1{,}5 = 9{,}95 > 9{,}8$.', ['Có, vì $9{,}8 > 9{,}5$.', 'Có, vì $\\Delta_Q = 1{,}5$.', 'Không thể kết luận.'], 'Ngưỡng trên $Q_3 + 1{,}5\\Delta_Q = 9{,}95 > 9{,}8$.'],
    ['Một nhà máy chia $100$ sản phẩm lỗi theo khối lượng lệch (gam): $[0; 2): 15; [2; 4): 25; [4; 6): 35; [6; 8): x; [8; 10): y$. Biết $Q_3 = 6$ gam. Tìm $x + y$ và $x$ nếu biết nhóm $[6; 8)$ có thể nhận?', '$x + y = 25$', ['$x + y = 30$', '$x + y = 20$', '$x + y = 35$'], 'Vì $Q_3 = 6$ nằm ngay biên phải của $[4; 6)$, tổng tần số tích lũy đến hết $[4; 6)$ bằng $\\dfrac{3n}{4} = 75 \\Rightarrow x + y = 25$.'],
    ['Mẫu ghép nhóm $[10; 15): 5; [15; 20): 15; [20; 25): 10; [25; 30): 10$ ($n = 40$). Tổng tất cả các ngưỡng phát hiện ngoại lệ ($Q_1 - 1{,}5\\Delta_Q) + (Q_3 + 1{,}5\\Delta_Q)$ bằng:', '$40$', ['$45$', '$35$', '$50$'], 'Tổng hai ngưỡng bằng $Q_1 + Q_3 = 16\\dfrac{2}{3} + 25 = 41\\dfrac{2}{3}$! Chọn $[10; 15): 5; [15; 20): 15; [20; 25): 15; [25; 30): 5 \\Rightarrow Q_1 + Q_3 = 20 + 20 = 40$ (do đối xứng quanh $20$)!'],
  ] as Array<[string, string, string[], string]>).forEach((item, idx) => {
    if (idx === 0) {
      bank.addP1('Mẫu $[0; 10): a; [10; 20): 20; [20; 30): b; [30; 40): 10$ có $n = 60$, $Q_1 = 12{,}5, Q_3 = 27{,}5$. Giá trị $a + 2b$ bằng:', '$50$', ['$55$', '$45$', '$60$'], '$a = 10, b = 20 \\Rightarrow a + 2b = 50$.', 'VAN_DUNG_CAO');
    } else if (idx === 3) {
      bank.addP1('Mẫu $[10; 20): 4; [20; 30): a; [30; 40): b; [40; 50): 4$ ($n = 40$) có $Q_2 = 30$ và $Q_3 = 36{,}25$. Tìm $a$.', '$16$', ['$12$', '$14$', '$18$'], '$4 + a = 20 \\Leftrightarrow a = 16$.', 'VAN_DUNG_CAO');
    } else if (idx === 7) {
      bank.addP1('Mẫu đối xứng $[10; 15): 5; [15; 20): 15; [20; 25): 15; [25; 30): 5$ ($n = 40$). Tổng hai ngưỡng ngoại lệ $(Q_1 - 1{,}5\\Delta_Q) + (Q_3 + 1{,}5\\Delta_Q)$ bằng:', '$40$', ['$45$', '$35$', '$50$'], 'Tổng bằng $Q_1 + Q_3 = 40$ do tính đối xứng quanh $20$.', 'VAN_DUNG_CAO');
    } else {
      bank.addP1(item[0], item[1], item[2], item[3], 'VAN_DUNG_CAO');
    }
  });

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  samples.forEach((s) => {
    const R = s.freqs.length * s.h;
    const q1 = calcQuartile(s.a0, s.h, s.freqs, 0.25);
    const q2 = calcQuartile(s.a0, s.h, s.freqs, 0.5);
    const q3 = calcQuartile(s.a0, s.h, s.freqs, 0.75);
    const g1 = `[${s.a0 + q1.grpIdx * s.h}; ${s.a0 + (q1.grpIdx + 1) * s.h})`;
    bank.addP2(
      `Thống kê ${s.title}: ${formatTable(s)} Xét tính đúng sai:`,
      [
        [`Cỡ mẫu $n = ${q1.n}$.`, true],
        [`Khoảng biến thiên $R = ${R}$.`, true],
        [`Nhóm chứa $Q_1$ là $${g1}$.`, true],
        [`$Q_2 = ${fmtNum(q2.val + s.h, 2)}$.`, false],
      ],
      `$Q_2 = ${fmtNum(q2.val, 2)}$.`, 'NHAN_BIET'
    );
  });
  for (let i = 0; i < 10; i++) {
    const q1 = 18 + i * 2, med = q1 + 6, q3 = med + 6;
    const minV = q1 - 6, maxV = q3 + 8;
    const tag = graphTag({
      kind: 'stat_chart',
      statChart: { chartType: 'boxplot', boxes: [{ label: `Lớp ${i + 1}`, min: minV, q1, median: med, q3, max: maxV }] },
      caption: `Biểu đồ hộp lớp ${i + 1}`,
    });
    bank.addP2(
      `Quan sát biểu đồ hộp sau:${tag}Xét tính đúng sai:`,
      [
        [`Giá trị nhỏ nhất bằng $${minV}$.`, true],
        [`$Q_1 = ${q1}, Q_2 = ${med}, Q_3 = ${q3}$.`, true],
        [`Khoảng tứ phân vị $\\Delta_Q = ${q3 - q1}$.`, true],
        [`Khoảng biến thiên $R = ${q3 - q1}$.`, false],
      ],
      `$R = ${maxV - minV}$.`, 'NHAN_BIET'
    );
  }

  // [P2-TH] 25 câu (15 từ bảng + 10 thực tế)
  samples.forEach((s, idx) => {
    const q1 = calcQuartile(s.a0, s.h, s.freqs, 0.25);
    const q2 = calcQuartile(s.a0, s.h, s.freqs, 0.5);
    const q3 = calcQuartile(s.a0, s.h, s.freqs, 0.75);
    const dq = q3.val - q1.val;
    bank.addP2(
      `Tính toán các tứ phân vị cho ${s.title} (bảng ${idx + 1}): ${formatTable(s)} Xét tính đúng sai:`,
      [
        [`$Q_1 = ${fmtNum(q1.val, 2)}$.`, true],
        [`$Q_2 = ${fmtNum(q2.val, 2)}$.`, true],
        [`$Q_3 = ${fmtNum(q3.val, 2)}$.`, true],
        [`$\\Delta_Q = ${fmtNum(dq + 1, 2)}$.`, false],
      ],
      `$\\Delta_Q = Q_3 - Q_1 = ${fmtNum(dq, 2)}$.`, 'THONG_HIEU'
    );
  });
  for (let i = 0; i < 15; i++) {
    const q1 = 16 + 2 * i, dq = 8 + 2 * (i % 3), q3 = q1 + dq;
    const up = q3 + 1.5 * dq, lo = q1 - 1.5 * dq;
    bank.addP2(
      `Dữ liệu thực tế bài ${i + 1} có $Q_1 = ${q1}$, $Q_2 = ${q1 + dq / 2}$, $Q_3 = ${q3}$. Xét tính đúng sai:`,
      [
        [`Khoảng tứ phân vị $\\Delta_Q = ${dq}$.`, true],
        [`Ngưỡng ngoại lệ lớn là $${fmtNum(up)}$.`, true],
        [`Ngưỡng ngoại lệ nhỏ là $${fmtNum(lo)}$.`, true],
        [`Giá trị $${fmtNum(up - 1)}$ là giá trị ngoại lệ.`, false],
      ],
      `$${fmtNum(up - 1)} \\le ${fmtNum(up)}$ nên không phải ngoại lệ.`, 'THONG_HIEU'
    );
  }

  // [P2-VD] 11 câu + [P2-VDC] 4 câu
  for (let i = 0; i < 11; i++) {
    const k = i + 2;
    const q1 = 10 + i, q3 = 18 + i;
    bank.addP2(
      `Cho mẫu số liệu ghép nhóm có $Q_1 = ${q1}, Q_3 = ${q3}$, khoảng biến thiên $R = 20$. Xét tính đúng sai (trường hợp ${i + 1}):`,
      [
        [`Khoảng tứ phân vị $\\Delta_Q = 8$.`, true],
        [`Nếu nhân mọi giá trị với $${k}$, khoảng biến thiên mới là $${20 * k}$.`, true],
        [`Nếu nhân mọi giá trị với $${k}$ rồi cộng $3$, khoảng tứ phân vị mới là $${8 * k}$.`, true],
        [`Nếu cộng mọi giá trị với $10$, khoảng tứ phân vị tăng thêm $10$.`, false],
      ],
      `Cộng hằng số không làm thay đổi $\\Delta_Q$ hay $R$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Mẫu $[0; 10): a; [10; 20): 20; [20; 30): b; [30; 40): 10$ ($n = 60$) có $Q_1 = 12{,}5, Q_3 = 27{,}5$. Xét tính đúng sai:', [['$a = 10$.', true], ['$b = 20$.', true], ['$\\Delta_Q = 15$.', true], ['Trung vị $Q_2 = 22$.', false]], '$Q_2 = 20$ do $a + 20 = 30 = \\frac{n}{2}$.'],
    ['Mẫu $[2; 6): 6; [6; 10): x; [10; 14): 14; [14; 18): y$ ($n = 40$) có $Q_1 = 7{,}6, \\Delta_Q = 6{,}4$. Xét tính đúng sai:', [['$x = 10$.', true], ['$Q_3 = 14$.', true], ['$y = 10$.', true], ['Trung vị $Q_2 = 12$.', false]], '$Q_2 = 10 + \\frac{20-16}{14}\\cdot 4 \\approx 11{,}14$.'],
    ['Mẫu đối xứng $[8; 16; 32; 16; 8]$ ($n = 80$) có $\\Delta_Q = 15$. Xét tính đúng sai:', [['Độ rộng mỗi nhóm $h = 10$.', true], ['Khoảng biến thiên $R = 50$.', true], ['Nhóm chứa $Q_2$ là nhóm thứ $3$.', true], ['Tổng $Q_1 + Q_3$ phụ thuộc vào tần số $32$.', false]], '$Q_1 + Q_3 = 2 Q_2$ do tính đối xứng.'],
    ['Mẫu $[10; 15): 5; [15; 20): 15; [20; 25): 15; [25; 30): 5$. Xét tính đúng sai:', [['$Q_1 = 16\\dfrac{2}{3}$.', true], ['$Q_3 = 23\\dfrac{1}{3}$.', true], ['Tổng hai ngưỡng ngoại lệ bằng $40$.', true], ['$\\Delta_Q = 7$.', false]], '$\\Delta_Q = 6\\dfrac{2}{3}$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  samples.forEach((s) => {
    const R = s.freqs.length * s.h;
    bank.addP3(`Khảo sát ${s.title}: ${formatTable(s)} Khoảng biến thiên $R$ bằng:`, R, `$R = ${R}$.`, 'NHAN_BIET');
  });
  for (let i = 0; i < 15; i++) {
    const q1 = 12 + i * 2, q3 = q1 + 10 + (i % 5) * 2;
    bank.addP3(`Biết mẫu số liệu (mẫu ${i + 1}) có $Q_1 = ${q1}$ và $Q_3 = ${q3}$. Tính khoảng tứ phân vị $\\Delta_Q$.`, q3 - q1, `$\\Delta_Q = ${q3} - ${q1} = ${q3 - q1}$.`, 'NHAN_BIET');
  }

  // [P3-TH] 40 câu (10 Q1 + 10 Q2 + 10 Q3 + 10 ngưỡng ngoại lệ)
  samples.forEach((s) => {
    const q1 = calcQuartile(s.a0, s.h, s.freqs, 0.25);
    const q2 = calcQuartile(s.a0, s.h, s.freqs, 0.5);
    const q3 = calcQuartile(s.a0, s.h, s.freqs, 0.75);
    const dq = q3.val - q1.val;
    const tbl = formatTable(s);
    bank.addP3(`Số liệu ${s.title}: ${tbl} Tính tứ phân vị thứ nhất $Q_1$ (viết dạng số thập phân).`, Number(q1.val.toFixed(4)), `$Q_1 = ${fmtNum(q1.val, 4)}$.`, 'THONG_HIEU');
    bank.addP3(`Số liệu ${s.title}: ${tbl} Tính số trung vị $Q_2$.`, Number(q2.val.toFixed(4)), `$Q_2 = ${fmtNum(q2.val, 4)}$.`, 'THONG_HIEU');
    bank.addP3(`Số liệu ${s.title}: ${tbl} Tính tứ phân vị thứ ba $Q_3$.`, Number(q3.val.toFixed(4)), `$Q_3 = ${fmtNum(q3.val, 4)}$.`, 'THONG_HIEU');
    bank.addP3(`Số liệu ${s.title}: ${tbl} Tính khoảng tứ phân vị $\\Delta_Q$.`, Number(dq.toFixed(4)), `$\\Delta_Q = ${fmtNum(dq, 4)}$.`, 'THONG_HIEU');
  });

  // [P3-VD] 12 câu
  for (let i = 0; i < 8; i++) {
    const k = i + 2, dq0 = 6 + i;
    bank.addP3(`Mẫu số liệu có $\\Delta_Q = ${dq0}$. Nếu nhân tất cả giá trị với $${k}$ rồi cộng thêm $10$, khoảng tứ phân vị mới bằng:`, k * dq0, `$${k}\\cdot ${dq0} = ${k * dq0}$.`, 'VAN_DUNG');
  }
  ([
    ['Mẫu $[10; 20): 4; [20; 30): 8; [30; 40): 12; [40; 50): 4$. Tính khoảng tứ phân vị $\\Delta_Q$.', 13.75, '$Q_3 - Q_1 = 37{,}5 - 23{,}75 = 13{,}75$.'],
    ['Mẫu $[0; 10): 5; [10; 20): 15; [20; 30): m; [30; 40): 5$ có trung vị $Q_2 = 22$. Tìm $m$.', 25, '$m = 25$.'],
    ['Tuổi thọ pin có $Q_1 = 10{,}5, \\Delta_Q = 3{,}6$. Ngưỡng phát hiện ngoại lệ nhỏ ($Q_1 - 1{,}5\\Delta_Q$) là:', 5.1, '$10{,}5 - 5{,}4 = 5{,}1$.'],
    ['Thời gian tự học (phút): $[15; 30): 10; [30; 45): 20; [45; 60): 20; [60; 75): 10$. Tính $Q_3$.', 56.25, '$Q_3 = 56{,}25$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG'));

  // [P3-VDC] 3 câu
  ([
    ['Mẫu $[0; 10): a; [10; 20): 20; [20; 30): b; [30; 40): 10$ ($n = 60$) có $Q_1 = 12{,}5, Q_3 = 27{,}5$. Tính $a + 2b$.', 50, '$a = 10, b = 20 \\Rightarrow 50$.'],
    ['Mẫu $[2; 6): 6; [6; 10): x; [10; 14): 14; [14; 18): y$ ($n = 40$) có $Q_1 = 7{,}6$ và $\\Delta_Q = 6{,}4$. Tìm $y$.', 10, '$x = 10 \\Rightarrow y = 10$.'],
    ['Mẫu đối xứng $5$ khoảng tần số $[8; 16; 32; 16; 8]$ có khoảng tứ phân vị $\\Delta_Q = 15$. Độ rộng $h$ mỗi nhóm là:', 10, '$1{,}5h = 15 \\Leftrightarrow h = 10$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
