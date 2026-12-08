import { GeneratedQuestion, LessonBank, fmtNum, graphTag } from './helpers.ts';

interface SymSample {
  title: string;
  unit: string;
  cMid: number;
  step: number;
  // Symmetric 3 or 5 frequencies so mean === cMid and variance is clean!
  freqs: number[];
}

function statsOf(s: SymSample): { n: number; mean: number; variance: number; std: number; mids: number[] } {
  const half = (s.freqs.length - 1) / 2;
  const mids = s.freqs.map((_, i) => s.cMid + (i - half) * s.step);
  const n = s.freqs.reduce((a, b) => a + b, 0);
  const mean = s.freqs.reduce((acc, f, i) => acc + f * mids[i], 0) / n;
  const variance = s.freqs.reduce((acc, f, i) => acc + f * Math.pow(mids[i] - mean, 2), 0) / n;
  return { n, mean, variance, std: Math.sqrt(variance), mids };
}

function fmtTable(s: SymSample): string {
  const half = (s.freqs.length - 1) / 2;
  const a0 = s.cMid - half * s.step - s.step / 2;
  return s.freqs.map((f, i) => `$[${fmtNum(a0 + i * s.step)}; ${fmtNum(a0 + (i + 1) * s.step)})$: $${f}$`).join('; ') + '.';
}

export function lesson10Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(10);

  // Thiết kế các mẫu đối xứng với s^2 đẹp (số nguyên / thập phân gọn, nhiều mẫu có s hữu tỉ!)
  const samples: SymSample[] = [
    { title: 'chiều cao cây keo (cm)', unit: 'cm', cMid: 150, step: 10, freqs: [2, 16, 2] },       // var = 400/20 = 20
    { title: 'điểm kiểm tra Toán', unit: 'điểm', cMid: 7, step: 2, freqs: [5, 10, 5] },            // var = 40/20 = 2
    { title: 'thời gian chạy $100$ m (giây)', unit: 'giây', cMid: 13, step: 2, freqs: [9, 7, 9] }, // var = 72/25 = 2.88
    { title: 'tuổi thọ bóng đèn (nghìn giờ)', unit: 'nghìn giờ', cMid: 10, step: 2, freqs: [8, 9, 8] }, // var = 64/25 = 2.56, std = 1.6!
    { title: 'năng suất lúa (tạ/ha)', unit: 'tạ/ha', cMid: 60, step: 10, freqs: [1, 2, 1] },       // var = 200/4 = 50
    { title: 'khối lượng sản phẩm (gam)', unit: 'gam', cMid: 500, step: 10, freqs: [8, 24, 8] },   // var = 1600/40 = 40
    { title: 'lượng điện tiêu thụ (kWh)', unit: 'kWh', cMid: 200, step: 20, freqs: [9, 32, 9] },  // var = 7200/50 = 144, std = 12!
    { title: 'tốc độ ô tô (km/h)', unit: 'km/h', cMid: 60, step: 10, freqs: [2, 8, 20, 8, 2] },   // n=40, sum=1600+800=2400 -> var=60
    { title: 'thời gian giao hàng (phút)', unit: 'phút', cMid: 30, step: 6, freqs: [4, 24, 4] },   // var = 288/32 = 9, std = 3!
    { title: 'thu nhập tháng (triệu đồng)', unit: 'triệu', cMid: 12, step: 4, freqs: [9, 32, 9] }, // var = 288/50 = 5.76, std = 2.4!
  ];

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 30 câu giá trị đại diện + số trung bình từ 10 bảng (kèm biểu đồ)
  samples.forEach((s, idx) => {
    const st = statsOf(s);
    const half = (s.freqs.length - 1) / 2;
    const a0 = s.cMid - half * s.step - s.step / 2;
    const tag = idx < 5 ? graphTag({
      kind: 'stat_chart',
      statChart: {
        chartType: 'bar', yLabel: 'Tần số',
        bars: s.freqs.map((v, i) => ({ label: `[${fmtNum(a0 + i * s.step)};${fmtNum(a0 + (i + 1) * s.step)})`, value: v, color: '#2563eb' })),
      },
      caption: `Phân bố ${s.title}`,
    }) : '';

    bank.addP1(
      `Thống kê ${s.title}:${tag} ${fmtTable(s)} Giá trị đại diện của nhóm đầu tiên là:`,
      `$${fmtNum(st.mids[0])}$`, [`$${fmtNum(a0)}$`, `$${fmtNum(a0 + s.step)}$`, `$${fmtNum(st.mids[1])}$`],
      `Giá trị đại diện là trung bình cộng hai đầu mút: $\\dfrac{${fmtNum(a0)} + ${fmtNum(a0 + s.step)}}{2} = ${fmtNum(st.mids[0])}$.`,
      'NHAN_BIET'
    );
    bank.addP1(
      `Với bảng số liệu ${s.title}: ${fmtTable(s)} Số trung bình $\\bar{x}$ của mẫu bằng:`,
      `$${fmtNum(st.mean)}$`, [`$${fmtNum(st.mean + s.step / 2)}$`, `$${fmtNum(st.mean - s.step / 2)}$`, `$${fmtNum(st.n)}$`],
      `Do tính đối xứng của bảng tần số quanh giá trị đại diện giữa, $\\bar{x} = ${fmtNum(st.mean)}$.`,
      'NHAN_BIET'
    );
    bank.addP1(
      `Cho bảng số liệu ${s.title}: ${fmtTable(s)} Cỡ mẫu $n$ của cuộc khảo sát này bằng:`,
      `$${st.n}$`, [`$${st.n + 5}$`, `$${st.n - 4}$`, `$${s.freqs.length}$`],
      `Tổng các tần số bằng $${st.n}$.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-2] 25 câu công thức & quan hệ S^2 và S
  ([
    ['Ký hiệu $s^2$ và $s$ của mẫu số liệu ghép nhóm lần lượt là phương sai và độ lệch chuẩn. Hệ thức đúng là:', '$s = \\sqrt{s^2}$', ['$s = (s^2)^2$', '$s^2 = \\sqrt{s}$', '$s = |\\bar{x}|$'], 'Độ lệch chuẩn bằng căn bậc hai số học của phương sai.'],
    ['Một mẫu số liệu ghép nhóm có phương sai $s^2 = 16$. Độ lệch chuẩn $s$ của mẫu là:', '$4$', ['$256$', '$8$', '$2$'], '$s = \\sqrt{16} = 4$.'],
    ['Một mẫu số liệu ghép nhóm có độ lệch chuẩn $s = 2{,}5$. Phương sai $s^2$ bằng:', '$6{,}25$', ['$5$', '$1{,}25$', '$25$'], '$s^2 = (2{,}5)^2 = 6{,}25$.'],
    ['Công thức tính phương sai $s^2$ của mẫu ghép nhóm có giá trị đại diện $c_i$, tần số $n_i$, cỡ mẫu $n$ và trung bình $\\bar{x}$ là:', '$s^2 = \\dfrac{1}{n}\\sum n_i (c_i - \\bar{x})^2$', ['$s^2 = \\dfrac{1}{n}\\sum n_i (c_i - \\bar{x})$', '$s^2 = \\sum (c_i - \\bar{x})^2$', '$s^2 = \\sqrt{\\dfrac{1}{n}\\sum n_i c_i^2}$'], 'Định nghĩa phương sai mẫu ghép nhóm (SGK Toán 12).'],
    ['Công thức rút gọn tính phương sai $s^2$ là:', '$s^2 = \\left(\\dfrac{1}{n}\\sum n_i c_i^2\\right) - \\bar{x}^2$', ['$s^2 = \\left(\\dfrac{1}{n}\\sum n_i c_i^2\\right) + \\bar{x}^2$', '$s^2 = \\dfrac{1}{n}\\sum n_i c_i - \\bar{x}$', '$s^2 = \\bar{x}^2 - \\dfrac{1}{n}\\sum n_i c_i^2$'], 'Công thức tách bình phương trung bình trừ bình phương số trung bình.'],
    ['Hai mẫu số liệu có cùng số trung bình $\\bar{x}$. Mẫu nào có độ lệch chuẩn lớn hơn thì:', 'Có mức độ phân tán dữ liệu lớn hơn.', ['Đồng đều và ổn định hơn.', 'Có giá trị trung bình lớn hơn.', 'Có cỡ mẫu lớn hơn.'], 'Phương sai và độ lệch chuẩn đo mức độ phân tán quanh $\\bar{x}$.'],
    ['Đơn vị đo của độ lệch chuẩn $s$ so với đơn vị của dữ liệu ban đầu như thế nào?', 'Cùng đơn vị đo', ['Bằng bình phương đơn vị', 'Không có đơn vị', 'Bằng căn bậc hai đơn vị'], 'Phương sai có đơn vị bình phương, độ lệch chuẩn có cùng đơn vị.'],
    ['Nếu tất cả các giá trị trong mẫu ghép nhóm đều nằm trong cùng một nhóm và nhận cùng một giá trị đại diện, phương sai $s^2$ bằng:', '$0$', ['$1$', '$\\bar{x}$', '$n$'], 'Mọi độ lệch $c_i - \\bar{x} = 0$.'],
    ['Phương sai của một mẫu số liệu luôn thỏa mãn điều kiện nào sau đây?', '$s^2 \\ge 0$', ['$s^2 > 0$', '$s^2 \\le 1$', '$s^2 \\in \\mathbb{Z}$'], 'Tổng các số không âm luôn $\\ge 0$.'],
    ['Cho hai mẫu số liệu có độ lệch chuẩn $s_A = 1{,}4$ và $s_B = 2{,}8$. Kết luận đúng là:', 'Dữ liệu mẫu $A$ đồng đều hơn mẫu $B$.', ['Dữ liệu mẫu $B$ đồng đều hơn mẫu $A$.', 'Trung bình mẫu $B$ gấp đôi mẫu $A$.', 'Khoảng biến thiên mẫu $A$ lớn hơn.'], '$s_A < s_B$ nên mẫu $A$ phân tán ít hơn.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'NHAN_BIET'));

  // 15 câu thực tế NB đổi s <-> s^2 và ý nghĩa thực tiễn
  for (let i = 0; i < 15; i++) {
    const sVal = i + 3;
    if (i % 2 === 0) {
      bank.addP1(
        `Phân tích điểm thi môn Toán của khối 12 thu được phương sai $s^2 = ${sVal * sVal}$ (thực nghiệm ${i + 1}). Độ lệch chuẩn $s$ của điểm thi bằng:`,
        `$${sVal}$`, [`$${sVal * sVal}$`, `$${sVal * 2}$`, `$${sVal - 1}$`],
        `$s = \\sqrt{${sVal * sVal}} = ${sVal}$.`, 'NHAN_BIET'
      );
    } else {
      bank.addP1(
        `Độ lệch chuẩn đường kính trục thép do máy CNC gia công là $s = ${sVal}$ mm (lô ${i + 1}). Phương sai $s^2$ tương ứng bằng:`,
        `$${sVal * sVal}$`, [`$${sVal}$`, `$${sVal * 2}$`, `$${Math.sqrt(sVal).toFixed(2)}$`],
        `$s^2 = ${sVal}^2 = ${sVal * sVal}$.`, 'NHAN_BIET'
      );
    }
  }

  // [P1-NB-3] 20 câu thêm (tính nhanh phương sai đối xứng đơn giản)
  for (let i = 0; i < 20; i++) {
    const d = (i % 4) + 2;
    const fSide = (i % 3) + 1;
    const fMid = fSide * 2;
    const cStart = 10 + i;
    const v = (d * d) / 2;
    bank.addP1(
      `Mẫu số liệu ghép nhóm gồm $3$ nhóm có giá trị đại diện $${cStart}; ${cStart + d}; ${cStart + 2 * d}$ với tần số tương ứng $${fSide}; ${fMid}; ${fSide}$. Phương sai $s^2$ của mẫu bằng:`,
      `$${fmtNum(v)}$`, [`$${fmtNum(d * d)}$`, `$${fmtNum(v + 2)}$`, `$${fmtNum(d)}$`],
      `$\\bar{x} = ${cStart + d}$, $s^2 = \\dfrac{${fSide}\\cdot (-${d})^2 + ${fSide}\\cdot ${d}^2}{${4 * fSide}} = ${fmtNum(v)}$.`,
      'NHAN_BIET'
    );
  }

  // [P1-TH-1] 30 câu tính phương sai & độ lệch chuẩn từ 10 mẫu (3 câu/mẫu)
  samples.forEach((s, idx) => {
    const st = statsOf(s);
    const tbl = fmtTable(s);
    bank.addP1(
      `Thống kê ${s.title} (bảng ${idx + 1}): ${tbl} Phương sai $s^2$ của mẫu số liệu ghép nhóm trên bằng:`,
      `$${fmtNum(st.variance, 2)}$`, [`$${fmtNum(st.variance + 2, 2)}$`, `$${fmtNum(st.std, 2)}$`, `$${fmtNum(st.variance * 2, 2)}$`],
      `$\\bar{x} = ${fmtNum(st.mean)}$, tính $s^2 = \\dfrac{1}{${st.n}}\\sum n_i(c_i - \\bar{x})^2 = ${fmtNum(st.variance, 2)}$.`, 'THONG_HIEU'
    );
    bank.addP1(
      `Từ bảng số liệu ${s.title} (mẫu ${idx + 1}): ${tbl} Độ lệch chuẩn $s$ (làm tròn đến hàng phần trăm) là:`,
      `$${fmtNum(st.std, 2)}$`, [`$${fmtNum(st.std + 1, 2)}$`, `$${fmtNum(st.variance, 2)}$`, `$${fmtNum(Math.max(0.2, st.std - 0.8), 2)}$`],
      `$s = \\sqrt{s^2} = \\sqrt{${fmtNum(st.variance, 4)}} \\approx ${fmtNum(st.std, 2)}$.`, 'THONG_HIEU'
    );
    const sumSq = s.freqs.reduce((acc, f, i) => acc + f * st.mids[i] * st.mids[i], 0);
    bank.addP1(
      `Với bảng số liệu ${s.title}: ${tbl} Tổng $\\sum n_i c_i^2$ (trong công thức tính nhanh phương sai) bằng:`,
      `$${fmtNum(sumSq)}$`, [`$${fmtNum(sumSq + 100)}$`, `$${fmtNum(st.n * st.mean)}$`, `$${fmtNum(sumSq - 50)}$`],
      `Tính từng $n_i c_i^2$ rồi cộng lại được $${fmtNum(sumSq)}$.`, 'THONG_HIEU'
    );
  });

  // [P1-TH-2] 25 câu so sánh 2 mẫu & thực tế thông hiểu
  for (let i = 0; i < 15; i++) {
    const s1 = 1.2 + i * 0.1, s2 = s1 + 0.8;
    const contexts = [
      'năng suất hai dây chuyền sản xuất', 'điểm thi giữa kỳ của lớp 12A và 12B', 'lượng mưa hai khu vực',
      'thời gian giao hàng của hai bưu cục', 'tốc độ mạng của hai nhà cung cấp',
    ];
    const ctx = contexts[i % contexts.length];
    bank.addP1(
      `Khảo sát ${ctx} (mẫu ${i + 1}), mẫu $1$ có $\\bar{x}_1 = 50, s_1 = ${fmtNum(s1, 1)}$; mẫu $2$ có $\\bar{x}_2 = 50, s_2 = ${fmtNum(s2, 1)}$. Nhận xét nào đúng?`,
      'Mẫu $1$ có kết quả ổn định, đồng đều hơn mẫu $2$.',
      ['Mẫu $2$ có kết quả ổn định hơn mẫu $1$.', 'Hai mẫu có mức phân tán như nhau.', 'Mẫu $1$ có tổng giá trị lớn hơn mẫu $2$.'],
      `Vì $s_1 < s_2$ nên mẫu $1$ ít phân tán hơn, đồng đều hơn.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 10; i++) {
    const a = 5 + i, b = 2 + (i % 3);
    const newS = a * b;
    bank.addP1(
      `Một mẫu số liệu có độ lệch chuẩn $s = ${a}$. Nếu nhân mọi giá trị của mẫu với $${b}$ rồi trừ đi $4$ (mẫu ${i + 1}), độ lệch chuẩn mới bằng:`,
      `$${newS}$`, [`$${newS - 4}$`, `$${a}$`, `$${a * b * b}$`],
      `Độ lệch chuẩn mới $s' = |${b}| \\cdot s = ${newS}$ (trừ hằng số không ảnh hưởng).`, 'THONG_HIEU'
    );
  }

  // [P1-VD-1] 22 câu Vận dụng (tìm tần số ẩn khi biết phương sai/trung bình, gộp mẫu, đổi thang đo thực tế)
  for (let i = 0; i < 12; i++) {
    // 3 nhóm: c0 - d, c0, c0 + d với tần số k, m, k => s^2 = 2 k d^2 / (2k + m)
    const d = 2 + (i % 3) * 2; // 2, 4, 6
    const k = i + 2;
    const m = 2 * k; // n = 4k => s^2 = d^2 / 2
    const c0 = 10 + i;
    const varVal = (d * d) / 2;
    bank.addP1(
      `Cho mẫu số liệu ghép nhóm có $3$ giá trị đại diện $${c0 - d}; ${c0}; ${c0 + d}$ với tần số tương ứng $x; ${m}; x$ ($x > 0$). Biết phương sai của mẫu là $s^2 = ${fmtNum(varVal)}$. Giá trị của $x$ bằng:`,
      `$x = ${k}$`, [`$x = ${k + 2}$`, `$x = ${k * 2}$`, `$x = ${Math.max(1, k - 1)}$`],
      `$\\bar{x} = ${c0}$; giải $\\dfrac{2x\\cdot ${d * d}}{2x + ${m}} = ${fmtNum(varVal)} \\Leftrightarrow x = ${k}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Chiều cao $20$ cây bạch đàn được đo theo nhóm: $[1{,}5; 2{,}5): 4; [2{,}5; 3{,}5): 12; [3{,}5; 4{,}5): 4$ (mét). Phương sai chiều cao bằng:', '$0{,}4$', ['$0{,}6$', '$0{,}2$', '$0{,}8$'], '$\\bar{x} = 3$, $s^2 = \\dfrac{4(1) + 4(1)}{20} = 0{,}4$.'],
    ['Một mẫu số liệu đo nhiệt độ ($^\\circ$C) có độ lệch chuẩn $s_C = 2{,}5^\\circ$C. Đổi sang độ $F$ theo $F = 1{,}8 C + 32$, độ lệch chuẩn $s_F$ bằng:', '$4{,}5^\\circ$F', ['$36{,}5^\\circ$F', '$2{,}5^\\circ$F', '$34{,}5^\\circ$F'], '$s_F = 1{,}8 s_C = 4{,}5$.'],
    ['Mẫu $A$ ($n_1 = 20$) có $\\bar{x}_1 = 10, s_1^2 = 4$. Mẫu $B$ ($n_2 = 20$) có $\\bar{x}_2 = 10, s_2^2 = 9$. Phương sai của mẫu gộp $40$ phần tử bằng:', '$6{,}5$', ['$13$', '$5$', '$6$'], 'Cùng trung bình $10$ nên $s_{\\text{gộp}}^2 = \\dfrac{20\\cdot 4 + 20\\cdot 9}{40} = 6{,}5$.'],
    ['Thời gian lắp ráp linh kiện (phút): $[4; 6): 5; [6; 8): 10; [8; 10): 5$. Nếu công ty thưởng khi thời gian lệch trung bình không quá $1$ độ lệch chuẩn, giới hạn trên gần nhất với:', '$8{,}41$ phút', ['$9$ phút', '$8$ phút', '$9{,}41$ phút'], '$\\bar{x} = 7, s = \\sqrt{2} \\approx 1{,}41 \\Rightarrow 7 + 1{,}41 = 8{,}41$ phút.'],
    ['Độ lệch chuẩn đường kính ống đồng là $0{,}2$ mm. Phương sai sau khi quy đổi đơn vị sang micromet ($1$ mm $= 1000\\,\\mu$m) bằng:', '$40\\,000\\,\\mu\\text{m}^2$', ['$200\\,\\mu\\text{m}^2$', '$4000\\,\\mu\\text{m}^2$', '$2000\\,\\mu\\text{m}^2$'], '$s_{\\mu\\text{m}} = 200\\,\\mu$m $\\Rightarrow s^2 = 40\\,000$.'],
    ['Lương của $50$ nhân viên (triệu): $[8; 12): 10; [12; 16): 30; [16; 20): 10$. Nếu tăng lương mỗi người thêm $15\\%$, phương sai mới thay đổi như thế nào?', 'Tăng lên $1{,}3225$ lần', ['Tăng thêm $15\\%$', 'Không đổi', 'Tăng lên $1{,}15$ lần'], '$(1{,}15)^2 = 1{,}3225$.'],
    ['Cho hai mẫu có cùng $n = 25$ và $\\bar{x} = 8$: mẫu $1$ có $s_1 = 1{,}2$, mẫu $2$ có $s_2 = 1{,}6$. Độ lệch chuẩn của mẫu gộp $50$ phần tử là:', '$\\sqrt{2}$', ['$1{,}4$', '$2$', '$1{,}5$'], '$s^2 = \\dfrac{1{,}44 + 2{,}56}{2} = 2 \\Rightarrow s = \\sqrt{2}$.'],
    ['Khảo sát độ dài chi tiết máy (cm): $[19; 21): 8; [21; 23): 16; [23; 25): 8$. Tổng bình phương các độ lệch $\\sum n_i(c_i - \\bar{x})^2$ bằng:', '$64$', ['$32$', '$16$', '$128$'], '$8\\cdot 4 + 8\\cdot 4 = 64$.'],
    ['Điểm thi $40$ học sinh: $[5; 7): 10; [7; 9): 20; [9; 11): 10$. Độ lệch chuẩn bằng:', '$\\sqrt{2}$', ['$2$', '$1$', '$\\sqrt{3}$'], '$s^2 = \\dfrac{10\\cdot 4 + 10\\cdot 4}{40} = 2 \\Rightarrow s = \\sqrt{2}$.'],
    ['Doanh thu $10$ ngày: $[20; 30): 3; [30; 40): 4; [40; 50): 3$ (triệu). Phương sai của doanh thu bằng:', '$60$', ['$50$', '$40$', '$80$'], '$s^2 = \\dfrac{300 + 300}{10} = 60$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Mẫu $A$ ($n_1 = 10$) có $\\bar{x}_1 = 4, s_1^2 = 5$. Mẫu $B$ ($n_2 = 10$) có $\\bar{x}_2 = 6, s_2^2 = 7$. Phương sai của mẫu gộp $20$ phần tử bằng:', '$7$', ['$6$', '$8$', '$5$'], '$\\bar{x} = 5$; $s^2 = \\dfrac{10(5 + 1^2) + 10(7 + 1^2)}{20} = 7$.'],
    ['Biết mẫu ghép nhóm có trung bình $\\bar{x} = 10$, $\\sum n_i c_i^2 = 2600$ và $n = 25$. Độ lệch chuẩn $s$ bằng:', '$2$', ['$4$', '$2{,}5$', '$1{,}5$'], '$s^2 = \\dfrac{2600}{25} - 10^2 = 104 - 100 = 4 \\Rightarrow s = 2$.'],
    ['Mẫu ghép nhóm $[0; 4): a; [4; 8): b; [8; 12): c$ có $n = 20$, trung bình $\\bar{x} = 6$ và phương sai $s^2 = 8$. Giá trị của $a$ bằng:', '$5$', ['$4$', '$6$', '$8$'], '$\\bar{x} = 6 \\Rightarrow a = c$. $s^2 = \\dfrac{2a\\cdot 16}{20} = 8 \\Leftrightarrow a = 5$.'],
    ['Cho bảng tần số $[10; 14): 4; [14; 18): x; [18; 22): 4$. Tìm $x$ để độ lệch chuẩn bằng $2\\sqrt{2}$.', '$8$', ['$4$', '$12$', '$6$'], '$\\dfrac{8\\cdot 16}{8 + x} = 8 \\Leftrightarrow 8 + x = 16 \\Leftrightarrow x = 8$.'],
    ['Hai tổ công nhân: tổ $1$ ($15$ người) năng suất trung bình $20$, phương sai $4$; tổ $2$ ($15$ người) năng suất trung bình $24$, phương sai $6$. Độ lệch chuẩn chung của cả đội $30$ người là:', '$3$', ['$5$', '$2{,}5$', '$\\sqrt{5}$'], '$\\bar{x} = 22$, $s^2 = \\dfrac{15(4 + 4) + 15(6 + 4)}{30} = \\dfrac{8 + 10}{2} = 9 \\Rightarrow s = 3$.'],
    ['Mẫu số liệu có $3$ nhóm $[0; 2): 4; [2; 4): 12; [4; 6): 4$. Nếu thay mỗi tần số thành gấp $k$ lần ($k > 0$), phương sai mới so với cũ là:', 'Không đổi, vẫn bằng $1{,}6$', ['Tăng gấp $k$ lần', 'Tăng gấp $k^2$ lần', 'Giảm $k$ lần'], 'Nhân đồng loạt mọi tần số với $k$ không làm thay đổi tỉ trọng $n_i / n$, nên $s^2 = \\dfrac{4\\cdot 4 + 4\\cdot 4}{20} = 1{,}6$ không đổi.'],
    ['Tuổi thọ một lô linh kiện có $\\bar{x} = 100$ giờ và $\\dfrac{1}{n}\\sum n_i c_i^2 = 10\\,064$. Biết toàn bộ linh kiện nằm trong $[\bar{x} - 2s; \\bar{x} + 2s]$. Khoảng giá trị đạt chuẩn là:', '$[84; 116]$ giờ', ['$[92; 108]$ giờ', '$[68; 132]$ giờ', '$[80; 120]$ giờ'], '$s^2 = 10064 - 10000 = 64 \\Rightarrow s = 8 \\Rightarrow [100 - 16; 100 + 16] = [84; 116]$.'],
    ['Cho mẫu ghép nhóm $n = 40$ có $s^2 = 9$. Thêm $10$ phần tử mới đều có giá trị đại diện bằng đúng $\\bar{x}$ cũ. Phương sai của mẫu mới $50$ phần tử là:', '$7{,}2$', ['$9$', '$8$', '$6{,}4$'], 'Tổng bình phương lệch không đổi $= 40\\cdot 9 = 360$, chia cho $50$ được $7{,}2$.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================
  samples.forEach((s, idx) => {
    const st = statsOf(s);
    bank.addP2(
      `Thống kê ${s.title} (bảng ${idx + 1}): ${fmtTable(s)} Xét tính đúng sai:`,
      [
        [`Cỡ mẫu $n = ${st.n}$.`, true],
        [`Giá trị đại diện nhóm đầu tiên là $${fmtNum(st.mids[0])}$.`, true],
        [`Số trung bình $\\bar{x} = ${fmtNum(st.mean)}$.`, true],
        [`Phương sai của mẫu có thể nhận giá trị âm.`, false],
      ],
      `Phương sai luôn không âm ($s^2 \\ge 0$).`, 'NHAN_BIET'
    );
  });
  for (let i = 0; i < 10; i++) {
    const sVal = i + 2;
    bank.addP2(
      `Một mẫu số liệu ghép nhóm (mẫu ${i + 1}) có phương sai $s^2 = ${sVal * sVal}$ và trung bình $\\bar{x} = 20$. Xét tính đúng sai:`,
      [
        [`Độ lệch chuẩn $s = ${sVal}$.`, true],
        [`Nếu cộng mọi giá trị thêm $5$, số trung bình mới là $25$.`, true],
        [`Nếu cộng mọi giá trị thêm $5$, độ lệch chuẩn vẫn là $${sVal}$.`, true],
        [`Nếu nhân mọi giá trị với $2$, phương sai mới là $${2 * sVal * sVal}$.`, false],
      ],
      `Phương sai mới phải nhân $2^2 = 4$, bằng $${4 * sVal * sVal}$.`, 'NHAN_BIET'
    );
  }

  // [P2-TH] 25 câu (10 từ bảng + 15 thực tế TH)
  samples.forEach((s, idx) => {
    const st = statsOf(s);
    bank.addP2(
      `Từ bảng số liệu ${s.title} (mẫu ${idx + 1}): ${fmtTable(s)} Xét tính đúng sai:`,
      [
        [`Số trung bình $\\bar{x} = ${fmtNum(st.mean)}$.`, true],
        [`Phương sai $s^2 = ${fmtNum(st.variance, 2)}$.`, true],
        [`Độ lệch chuẩn $s \\approx ${fmtNum(st.std, 2)}$.`, true],
        [`Tổng $\\sum n_i(c_i - \\bar{x}) = ${st.n}$.`, false],
      ],
      `Tổng các độ lệch có trọng số $\\sum n_i(c_i - \\bar{x}) = 0$.`, 'THONG_HIEU'
    );
  });
  for (let i = 0; i < 15; i++) {
    const s1 = 1 + i * 0.2, s2 = s1 + 1.1;
    bank.addP2(
      `So sánh hai dây chuyền sản xuất (đợt ${i + 1}) có cùng kích thước chuẩn $50$ mm: dây chuyền $A$ có $\\bar{x}_A = 50, s_A = ${fmtNum(s1, 1)}$; dây chuyền $B$ có $\\bar{x}_B = 50, s_B = ${fmtNum(s2, 1)}$. Xét tính đúng sai:`,
      [
        [`Phương sai dây chuyền $A$ là $${fmtNum(s1 * s1, 2)}$.`, true],
        [`Phương sai dây chuyền $B$ là $${fmtNum(s2 * s2, 2)}$.`, true],
        [`Sản phẩm dây chuyền $A$ có kích thước đồng đều hơn.`, true],
        [`Dây chuyền $B$ có sai số phân tán nhỏ hơn.`, false],
      ],
      `$s_B > s_A$ nên dây chuyền $B$ phân tán nhiều hơn.`, 'THONG_HIEU'
    );
  }

  // [P2-VD] 11 câu + [P2-VDC] 4 câu
  for (let i = 0; i < 11; i++) {
    const d = 2 + (i % 3) * 2, k = i + 2, m = 2 * k, c0 = 10 + i;
    const varVal = (d * d) / 2;
    bank.addP2(
      `Cho mẫu ghép nhóm có $3$ giá trị đại diện $${c0 - d}; ${c0}; ${c0 + d}$ với tần số $${k}; ${m}; ${k}$. Xét tính đúng sai:`,
      [
        [`Số trung bình $\\bar{x} = ${c0}$.`, true],
        [`Phương sai $s^2 = ${fmtNum(varVal)}$.`, true],
        [`Nếu nhân mọi giá trị với $3$, phương sai mới bằng $${fmtNum(9 * varVal)}$.`, true],
        [`Nếu cộng mọi giá trị thêm $4$, phương sai tăng thêm $16$.`, false],
      ],
      `Cộng thêm $4$ không làm thay đổi phương sai.`, 'VAN_DUNG'
    );
  }
  ([
    ['Mẫu $A$ ($n=10$) có $\\bar{x}_1 = 4, s_1^2 = 5$; mẫu $B$ ($n=10$) có $\\bar{x}_2 = 6, s_2^2 = 7$. Xét tính đúng sai:', [['Số trung bình mẫu gộp là $5$.', true], ['Tổng $\\sum x_i^2$ của mẫu $A$ là $210$.', true], ['Phương sai mẫu gộp bằng $7$.', true], ['Phương sai mẫu gộp bằng $\\dfrac{5+7}{2} = 6$.', false]], 'Do $\\bar{x}_1 \\ne \\bar{x}_2$, phương sai gộp bằng $7$.'],
    ['Mẫu ghép nhóm có $\\bar{x} = 10, n = 25, \\sum n_i c_i^2 = 2600$. Xét tính đúng sai:', [['$\\dfrac{1}{n}\\sum n_i c_i^2 = 104$.', true], ['Phương sai $s^2 = 4$.', true], ['Độ lệch chuẩn $s = 2$.', true], ['Tổng $\\sum n_i(c_i - \\bar{x})^2 = 200$.', false]], '$25 \\cdot 4 = 100$.'],
    ['Mẫu $[0; 4): a; [4; 8): b; [8; 12): c$ ($n = 20$) có $\\bar{x} = 6, s^2 = 8$. Xét tính đúng sai:', [['$a = c$.', true], ['$a = 5$.', true], ['$b = 10$.', true], ['Độ lệch chuẩn bằng $4$.', false]], '$s = \\sqrt{8} = 2\\sqrt{2}$.'],
    ['Mẫu $40$ phần tử có $s^2 = 9$, thêm $10$ phần tử đều mang giá trị $\\bar{x}$. Xét tính đúng sai:', [['Số trung bình mẫu mới không đổi.', true], ['Tổng $\\sum n_i(c_i - \\bar{x})^2$ bằng $360$.', true], ['Phương sai mẫu mới $50$ phần tử là $7{,}2$.', true], ['Độ lệch chuẩn mẫu mới tăng lên.', false]], 'Độ lệch chuẩn giảm xuống $\\sqrt{7{,}2} < 3$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================
  samples.forEach((s) => {
    const st = statsOf(s);
    bank.addP3(`Thống kê ${s.title}: ${fmtTable(s)} Tính số trung bình $\\bar{x}$.`, st.mean, `$\\bar{x} = ${fmtNum(st.mean)}$.`, 'NHAN_BIET');
  });
  for (let i = 0; i < 15; i++) {
    const sVal = i + 2;
    bank.addP3(`Một mẫu số liệu thực nghiệm (mẫu ${i + 1}) có phương sai $s^2 = ${sVal * sVal}$. Độ lệch chuẩn $s$ bằng:`, sVal, `$s = \\sqrt{${sVal * sVal}} = ${sVal}$.`, 'NHAN_BIET');
  }

  // [P3-TH] 40 câu
  samples.forEach((s, idx) => {
    const st = statsOf(s);
    bank.addP3(`Thống kê ${s.title} (bảng ${idx + 1}): ${fmtTable(s)} Tính phương sai $s^2$ của mẫu.`, Number(st.variance.toFixed(4)), `$s^2 = ${fmtNum(st.variance, 4)}$.`, 'THONG_HIEU');
  });
  for (let i = 0; i < 15; i++) {
    const d = (i % 5) + 2; // 2..6
    const f = i + 1;
    // 3 groups with freqs [f, 2f, f] => var = d^2 / 2
    bank.addP3(
      `Mẫu ghép nhóm gồm $3$ giá trị đại diện $20; ${20 + d}; ${20 + 2 * d}$ với tần số $${f}; ${2 * f}; ${f}$ (bài ${i + 1}). Tính phương sai $s^2$.`,
      (d * d) / 2, `$s^2 = \\dfrac{${d * d}}{2} = ${(d * d) / 2}$.`, 'THONG_HIEU'
    );
  }
  for (let i = 0; i < 15; i++) {
    const s0 = (i % 5) + 2, mult = (i % 3) + 2;
    bank.addP3(
      `Một mẫu đo đạc ban đầu (lô ${i + 1}) có độ lệch chuẩn $s = ${s0}$. Khi nhân mọi số liệu với $${mult}$ rồi cộng thêm $7$, độ lệch chuẩn mới bằng:`,
      s0 * mult, `$s' = ${mult}\\cdot ${s0} = ${s0 * mult}$.`, 'THONG_HIEU'
    );
  }

  // [P3-VD] 12 câu
  for (let i = 0; i < 6; i++) {
    const d = 2 + (i % 3) * 2, k = i + 3, m = 2 * k, c0 = 15 + i;
    const varVal = (d * d) / 2;
    bank.addP3(
      `Mẫu $3$ giá trị đại diện $${c0 - d}; ${c0}; ${c0 + d}$ có tần số $x; ${m}; x$ ($x > 0$) và phương sai $s^2 = ${fmtNum(varVal)}$. Tìm $x$.`,
      k, `$x = ${k}$.`, 'VAN_DUNG'
    );
  }
  ([
    ['Chiều cao $20$ cây bạch đàn: $[1{,}5; 2{,}5): 4; [2{,}5; 3{,}5): 12; [3{,}5; 4{,}5): 4$ (m). Phương sai bằng:', 0.4, '$s^2 = 0{,}4$.'],
    ['Mẫu $A$ ($n=20$) có $\\bar{x}=10, s^2=4$; mẫu $B$ ($n=20$) có $\\bar{x}=10, s^2=9$. Phương sai mẫu gộp là:', 6.5, '$\\dfrac{4 + 9}{2} = 6{,}5$.'],
    ['Nhiệt độ có độ lệch chuẩn $s_C = 2{,}5^\\circ$C. Đổi sang độ F ($F = 1{,}8C + 32$), độ lệch chuẩn $s_F$ bằng:', 4.5, '$1{,}8 \\cdot 2{,}5 = 4{,}5$.'],
    ['Chi tiết máy: $[19; 21): 8; [21; 23): 16; [23; 25): 8$. Tổng $\\sum n_i(c_i - \\bar{x})^2$ bằng:', 64, '$64$.'],
    ['Doanh thu $10$ ngày: $[20; 30): 3; [30; 40): 4; [40; 50): 3$. Phương sai bằng:', 60, '$60$.'],
    ['Điểm $40$ học sinh: $[5; 7): 10; [7; 9): 20; [9; 11): 10$. Phương sai bằng:', 2, '$2$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG'));

  // [P3-VDC] 3 câu
  ([
    ['Mẫu $A$ ($n=10$) có $\\bar{x}_1=4, s_1^2=5$; mẫu $B$ ($n=10$) có $\\bar{x}_2=6, s_2^2=7$. Phương sai mẫu gộp bằng:', 7, '$7$.'],
    ['Mẫu có $\\bar{x} = 10, n = 25, \\sum n_i c_i^2 = 2600$. Độ lệch chuẩn $s$ bằng:', 2, '$s = \\sqrt{104 - 100} = 2$.'],
    ['Mẫu $40$ phần tử có $s^2 = 9$. Thêm $10$ phần tử mang giá trị đúng bằng $\\bar{x}$. Phương sai mẫu mới bằng:', 7.2, '$\\dfrac{360}{50} = 7{,}2$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG_CAO'));

  return bank.build();
}
