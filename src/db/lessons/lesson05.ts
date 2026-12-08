import { GeneratedQuestion, LessonBank, fmtNum, graphTag } from './helpers.ts';

export function lesson05Questions(): GeneratedQuestion[] {
  const bank = new LessonBank(5);

  // ==================== PART 1 (160: 75 NB, 55 TH, 22 VD, 8 VDC) ====================

  // [P1-NB-1] 20 câu chuyển động ném thẳng đứng h(t) = -5t^2 + v0*t + h0
  const throws: Array<[number, number, string]> = [
    [20, 1, 'quả bóng'], [30, 2, 'viên đá'], [40, 0, 'tên lửa nước'], [50, 5, 'pháo hiệu'], [60, 3, 'vật nặng'],
    [70, 4, 'mũi tên'], [80, 2, 'trái banh'], [90, 1, 'quả cầu'], [100, 0, 'thiết bị đo'], [24, 3, 'hòn bi'],
  ];
  throws.forEach(([v0, h0, obj], idx) => {
    const tMax = v0 / 10;
    const hMax = -5 * tMax * tMax + v0 * tMax + h0;
    bank.addP1(
      `Một ${obj} được bắn thẳng đứng lên trên với phương trình độ cao $h(t) = -5t^2 + ${v0}t${h0 ? ` + ${h0}` : ''}$ (mét, $t \\ge 0$ giây). Thời điểm ${obj} đạt độ cao lớn nhất là:`,
      `$t = ${fmtNum(tMax)}$ giây`,
      [`$t = ${fmtNum(tMax + 2)}$ giây`, `$t = ${fmtNum(tMax * 2)}$ giây`, `$t = ${fmtNum(Math.max(0.5, tMax - 1))}$ giây`],
      `$h'(t) = -10t + ${v0} = 0 \\Leftrightarrow t = ${fmtNum(tMax)}$ giây.`,
      'NHAN_BIET'
    );
    bank.addP1(
      `Một ${obj} chuyển động thẳng đứng theo quy luật $h(t) = -5t^2 + ${v0}t${h0 ? ` + ${h0}` : ''}$ ($t \\ge 0$, mét) (mẫu ${idx + 1}). Độ cao lớn nhất vật đạt được là:`,
      `$${fmtNum(hMax)}$ m`,
      [`$${fmtNum(hMax + 10)}$ m`, `$${fmtNum(hMax - 5)}$ m`, `$${fmtNum(v0 + h0)}$ m`],
      `Đạt cực đại tại $t = ${fmtNum(tMax)}$, suy ra $h_{\\max} = h(${fmtNum(tMax)}) = ${fmtNum(hMax)}$ m.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-2] 20 câu lợi nhuận / doanh thu bậc hai L(x) = -a x^2 + b x - c
  const bizList: Array<[number, number, number, string]> = [
    [1, 40, 100, 'áo thun'], [2, 60, 150, 'túi xách'], [1, 50, 200, 'đôi giày'], [3, 90, 120, 'bánh ngọt'], [2, 80, 300, 'hộp trà'],
    [1, 36, 80, 'bình nước'], [2, 52, 90, 'mũ bảo hiểm'], [1, 44, 60, 'quyển sách'], [4, 80, 100, 'ly cà phê'], [2, 100, 400, 'ổ bánh mì'],
  ];
  bizList.forEach(([a, b, c, item]) => {
    const xOpt = b / (2 * a);
    const lMax = -a * xOpt * xOpt + b * xOpt - c;
    bank.addP1(
      `Lợi nhuận (triệu đồng) khi bán $x$ trăm ${item} là $L(x) = -${a === 1 ? '' : a}x^2 + ${b}x - ${c}$ ($x > 0$). Số trăm ${item} cần bán để lợi nhuận cao nhất là:`,
      `$${xOpt}$`,
      [`$${xOpt + 5}$`, `$${xOpt * 2}$`, `$${Math.max(1, xOpt - 4)}$`],
      `$L'(x) = -${2 * a}x + ${b} = 0 \\Leftrightarrow x = ${xOpt}$.`,
      'NHAN_BIET'
    );
    bank.addP1(
      `Hàm lợi nhuận bán ${item} là $L(x) = -${a === 1 ? '' : a}x^2 + ${b}x - ${c}$ (triệu đồng). Lợi nhuận tối đa có thể đạt được bằng:`,
      `$${lMax}$ triệu đồng`,
      [`$${lMax + 40}$ triệu đồng`, `$${lMax - 20}$ triệu đồng`, `$${b * xOpt}$ triệu đồng`],
      `Tại $x = ${xOpt}$, $L(${xOpt}) = ${lMax}$ triệu đồng.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-3] 15 câu vận tốc tức thời và gia tốc từ s(t) = t^3 - 3k t^2 + m t
  const motList: Array<[number, number, number]> = [
    [2, 5, 3], [1, 8, 2], [3, 4, 4], [2, 10, 5], [1, 6, 3],
    [4, 2, 2], [3, 9, 1], [2, 12, 4], [1, 15, 5], [3, 7, 3],
    [2, 1, 6], [4, 5, 3], [1, 9, 4], [2, 14, 2], [5, 3, 2],
  ];
  motList.forEach(([k, m, t0], idx) => {
    const v0 = 3 * t0 * t0 - 6 * k * t0 + m;
    const a0 = 6 * t0 - 6 * k;
    if (idx % 2 === 0) {
      bank.addP1(
        `Một chất điểm chuyển động theo phương trình $s(t) = t^3 - ${3 * k}t^2 + ${m}t$ ($s$ tính bằng mét, $t$ bằng giây). Vận tốc tức thời tại $t = ${t0}$ giây là:`,
        `$${v0}$ m/s`,
        [`$${v0 + 6}$ m/s`, `$${v0 - 4}$ m/s`, `$${a0}$ m/s`],
        `$v(t) = s'(t) = 3t^2 - ${6 * k}t + ${m} \\Rightarrow v(${t0}) = ${v0}$ m/s.`,
        'NHAN_BIET'
      );
    } else {
      bank.addP1(
        `Chuyển động của xe mô hình cho bởi $s(t) = t^3 - ${3 * k}t^2 + ${m}t$ (m). Gia tốc của xe tại thời điểm $t = ${t0}$ giây bằng:`,
        `$${a0}\\text{ m/s}^2$`,
        [`$${a0 + 6}\\text{ m/s}^2$`, `$${v0}\\text{ m/s}^2$`, `$${a0 - 6}\\text{ m/s}^2$`],
        `$a(t) = s''(t) = 6t - ${6 * k} \\Rightarrow a(${t0}) = ${a0}\\text{ m/s}^2$.`,
        'NHAN_BIET'
      );
    }
  });

  // [P1-NB-4] 10 câu đọc đồ thị / BBT thực tế
  const realBbt: Array<[number, number, number, string, string]> = [
    [14, 34, 22, 'Nhiệt độ $T(t)$ ($^\\circ$C) trong ngày ($0 \\le t \\le 24$)', 'giờ'],
    [6, 48, 12, 'Lưu lượng nước $Q(t)$ ($\\text{m}^3$/phút) ($0 \\le t \\le 12$)', 'phút'],
    [10, 85, 30, 'Tốc độ xe $v(t)$ (km/h) trên đoạn đường ($0 \\le t \\le 15$)', 'phút'],
    [4, 25, 0, 'Nồng độ thuốc $C(t)$ (mg/L) trong máu ($0 \\le t \\le 12$)', 'giờ'],
    [8, 120, 40, 'Số khách $K(t)$ trong cửa hàng ($0 \\le t \\le 14$)', 'giờ'],
    [5, 60, 15, 'Công suất pin mặt trời $P(t)$ (kW) ($0 \\le t \\le 10$)', 'giờ'],
    [12, 90, 20, 'Lượng điện tiêu thụ $E(t)$ (MW) ($0 \\le t \\le 24$)', 'giờ'],
    [3, 18, 2, 'Độ cao mực nước $h(t)$ (m) khi lũ lên ($0 \\le t \\le 8$)', 'giờ'],
    [7, 54, 18, 'Áp suất $P(t)$ (kPa) trong bình thí nghiệm ($0 \\le t \\le 14$)', 'phút'],
    [9, 72, 24, 'Số lượt truy cập $N(t)$ (nghìn) ($0 \\le t \\le 18$)', 'giờ'],
  ];
  realBbt.forEach(([tMax, yMax, yMin, desc, unit], idx) => {
    const endT = tMax * 2;
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: ['$0$', `$${tMax}$`, `$${endT}$`],
        signLabel: 'Đạo hàm', signCells: ['$+$', '$-$'], signDividers: ['0'],
        yLabel: 'Giá trị',
        yNodes: [{ val: `$${yMin}$`, level: 'low' }, { val: `$${yMax}$`, level: 'high' }, { val: `$${yMin}$`, level: 'low' }],
        arrows: ['up', 'down'],
      },
      caption: `${desc} (mẫu ${idx + 1})`,
    });
    bank.addP1(
      `Biểu đồ biến thiên của ${desc} được cho như sau:${tag}Giá trị lớn nhất đạt được tại thời điểm nào và bằng bao nhiêu?`,
      `$${yMax}$ tại $t = ${tMax}$ ${unit}`,
      [`$${yMin}$ tại $t = 0$ ${unit}`, `$${yMax}$ tại $t = ${endT}$ ${unit}`, `$${tMax}$ tại $t = ${yMax}$ ${unit}`],
      `Từ bảng biến thiên, hàm tăng trên $(0; ${tMax})$ và giảm trên $(${tMax}; ${endT})$ nên cực đại đồng thời là GTLN bằng $${yMax}$ tại $t = ${tMax}$.`,
      'NHAN_BIET'
    );
  });

  // [P1-NB-5] 10 câu chi phí cận biên C'(x) & tốc độ tăng trưởng N'(t)
  const marginal: Array<[number, number, number, number, string]> = [
    [2, 50, 400, 10, 'sản phẩm điện tử'], [3, 40, 200, 5, 'linh kiện'], [1, 80, 500, 20, 'chiếc áo'],
    [4, 20, 300, 8, 'hộp sữa'], [5, 10, 100, 6, 'bộ bàn ghế'],
    [2, 30, 250, 15, 'tấn phân bón'], [1, 60, 350, 12, 'tủ lạnh'], [3, 25, 150, 10, 'máy lọc'],
    [2, 70, 600, 25, 'đôi giày'], [4, 15, 220, 7, 'chiếc xe đạp'],
  ];
  marginal.forEach(([a, b, c, x0, prod]) => {
    const mc = 2 * a * x0 + b;
    bank.addP1(
      `Tổng chi phí sản xuất $x$ ${prod} là $C(x) = ${a === 1 ? '' : a}x^2 + ${b}x + ${c}$ (nghìn đồng). Chi phí cận biên $C'(${x0})$ tại mức sản lượng $x = ${x0}$ bằng:`,
      `$${mc}$ nghìn đồng`,
      [`$${mc + 10}$ nghìn đồng`, `$${a * x0 * x0 + b * x0 + c}$ nghìn đồng`, `$${2 * a + b}$ nghìn đồng`],
      `Chi phí cận biên là đạo hàm $C'(x) = ${2 * a}x + ${b}$, suy ra $C'(${x0}) = ${mc}$.`,
      'NHAN_BIET'
    );
  });

  // [P1-TH-1] 15 câu rào đất chữ nhật & khu vườn
  const fences: Array<[number, number, string]> = [
    [40, 3, 'bờ tường gạch'], [60, 3, 'bờ sông thẳng'], [80, 3, 'vách nhà xưởng'], [100, 3, 'hàng rào đá có sẵn'],
    [120, 3, 'bờ hồ thẳng'], [160, 3, 'tường bao công viên'], [200, 3, 'mặt đường cũ'], [240, 3, 'tường rào trường'],
    [80, 4, 'khu đất trống'], [120, 4, 'mảnh ruộng vuông góc'], [160, 4, 'sân chơi cộng đồng'], [200, 4, 'vườn ươm cây'],
    [240, 4, 'khu chăn nuôi'], [320, 4, 'bãi đỗ xe'], [400, 4, 'khu trồng hoa'],
  ];
  fences.forEach(([L, sides, place], idx) => {
    const area = sides === 3 ? (L * L) / 8 : (L * L) / 16;
    const xOpt = sides === 3 ? L / 4 : L / 4;
    const yOpt = sides === 3 ? L / 2 : L / 4;
    const tag = idx < 6 ? graphTag({
      kind: 'geometry', xMin: 0, xMax: 10, yMin: 0, yMax: 6,
      geometry: {
        polygons: [{ pts: [[1.5, 1], [8.5, 1], [8.5, 4.5], [1.5, 4.5]], fill: 'rgba(16,185,129,0.12)', stroke: '#059669' }],
        segments: sides === 3 ? [{ x1: 1, y1: 1, x2: 9, y2: 1, color: '#64748b' }] : [],
        texts: [
          { x: 5, y: 5, text: `y = ${yOpt}m`, color: '#047857' },
          { x: 9.1, y: 2.8, text: 'x', color: '#047857' },
          ...(sides === 3 ? [{ x: 5, y: 0.4, text: place, color: '#475569', size: 11 }] : []),
        ],
      },
      caption: `Sơ đồ rào ${sides} mặt (${place})`,
    }) : '';
    bank.addP1(
      `Dùng $${L}$ m lưới rào ${sides === 3 ? `ba mặt một khu đất chữ nhật dựa vào ${place}` : `bốn mặt một ${place} hình chữ nhật`} (mẫu ${idx + 1}).${tag}Diện tích lớn nhất có thể rào được bằng:`,
      `$${area}\\text{ m}^2$`,
      [`$${area + 100}\\text{ m}^2$`, `$${area / 2}\\text{ m}^2$`, `$${Math.round(area * 0.75)}\\text{ m}^2$`],
      sides === 3
        ? `$S(x) = x(${L} - 2x)$ đạt cực đại tại $x = ${xOpt} \\Rightarrow S_{\\max} = ${area}\\text{ m}^2$.`
        : `$S(x) = x(${L / 2} - x)$ đạt cực đại tại $x = ${xOpt} \\Rightarrow S_{\\max} = ${area}\\text{ m}^2$.`,
      'THONG_HIEU'
    );
  });

  // [P1-TH-2] 15 câu cắt góc bìa gập hộp không nắp
  const sqSides = [12, 18, 24, 30, 36, 42, 48, 54, 60, 66];
  sqSides.forEach((a, idx) => {
    const x = a / 6;
    const vMax = x * (a - 2 * x) * (a - 2 * x);
    const tag = idx < 4 ? graphTag({
      kind: 'geometry', xMin: 0, xMax: 8, yMin: 0, yMax: 8,
      geometry: {
        polygons: [
          { pts: [[1, 1], [7, 1], [7, 7], [1, 7]], fill: 'rgba(37,99,235,0.06)', stroke: '#0f172a' },
          { pts: [[1, 1], [2.2, 1], [2.2, 2.2], [1, 2.2]], fill: 'rgba(220,38,38,0.18)', stroke: '#dc2626' },
          { pts: [[5.8, 1], [7, 1], [7, 2.2], [5.8, 2.2]], fill: 'rgba(220,38,38,0.18)', stroke: '#dc2626' },
          { pts: [[1, 5.8], [2.2, 5.8], [2.2, 7], [1, 7]], fill: 'rgba(220,38,38,0.18)', stroke: '#dc2626' },
          { pts: [[5.8, 5.8], [7, 5.8], [7, 7], [5.8, 7]], fill: 'rgba(220,38,38,0.18)', stroke: '#dc2626' },
        ],
        texts: [{ x: 4, y: 0.4, text: `a = ${a} cm` }, { x: 1.6, y: 1.6, text: 'x', color: '#dc2626' }],
      },
      caption: `Cắt 4 góc hình vuông cạnh x từ tấm bìa ${a}×${a} cm`,
    }) : '';
    bank.addP1(
      `Từ tấm tôn hình vuông cạnh $${a}$ cm, người ta cắt bốn góc bốn hình vuông cạnh $x$ (cm) rồi gập thành hộp không nắp.${tag}Để thể tích hộp lớn nhất thì $x$ bằng:`,
      `$${x}$ cm`,
      [`$${x + 1}$ cm`, `$${x * 2}$ cm`, `$${Math.max(1, x - 1)}$ cm`],
      `$V(x) = x(${a} - 2x)^2$ ($0 < x < ${a / 2}$). Đạo hàm $V'(x) = 0 \\Leftrightarrow x = \\dfrac{${a}}{6} = ${x}$ cm (thể tích $${vMax}\\text{ cm}^3$).`,
      'THONG_HIEU'
    );
  });
  const rectBoxes: Array<[number, number, number]> = [
    [16, 10, 2], [24, 15, 3], [32, 20, 4], [40, 25, 5], [8, 5, 1],
  ];
  rectBoxes.forEach(([L, W, x]) => {
    const vMax = x * (L - 2 * x) * (W - 2 * x);
    bank.addP1(
      `Cắt ở bốn góc tấm bìa chữ nhật kích thước $${L}\\text{ cm} \\times ${W}\\text{ cm}$ các hình vuông cạnh $x$ (cm) để gập hộp không nắp. Thể tích lớn nhất của hộp bằng:`,
      `$${vMax}\\text{ cm}^3$`,
      [`$${vMax + 36}\\text{ cm}^3$`, `$${vMax - 24}\\text{ cm}^3$`, `$${x * L * W}\\text{ cm}^3$`],
      `$V(x) = x(${L} - 2x)(${W} - 2x)$ đạt cực đại tại $x = ${x}$ cm, cho $V_{\\max} = ${vMax}\\text{ cm}^3$.`,
      'THONG_HIEU'
    );
  });

  // [P1-TH-3] 15 câu chi phí trung bình, nồng độ thuốc, công suất điện
  const avgCosts: Array<[number, number, number, number]> = [
    [1, 12, 100, 10], [2, 18, 200, 10], [3, 20, 300, 10], [4, 15, 100, 5], [1, 25, 400, 20],
  ];
  avgCosts.forEach(([a, b, c, x]) => {
    const minC = a * x + b + c / x;
    bank.addP1(
      `Chi phí trung bình cho mỗi sản phẩm là $\\bar{C}(x) = ${a === 1 ? '' : a}x + ${b} + \\dfrac{${c}}{x}$ (nghìn đồng, $x > 0$). Giá trị nhỏ nhất của chi phí trung bình là:`,
      `$${minC}$ nghìn đồng`,
      [`$${minC + 10}$ nghìn đồng`, `$${minC - 5}$ nghìn đồng`, `$${b + x}$ nghìn đồng`],
      `$\\bar{C}'(x) = ${a} - \\dfrac{${c}}{x^2} = 0 \\Leftrightarrow x = ${x} \\Rightarrow \\bar{C}_{\\min} = ${minC}$.`,
      'THONG_HIEU'
    );
  });
  const drugs: Array<[number, number]> = [[8, 2], [12, 3], [16, 4], [20, 5], [36, 6]];
  drugs.forEach(([k, r]) => {
    const cMax = k / (2 * r);
    bank.addP1(
      `Sau khi tiêm thuốc, nồng độ trong máu tính theo $C(t) = \\dfrac{${k}t}{t^2 + ${r * r}}$ (mg/L, $t \\ge 0$). Nồng độ thuốc đạt cực đại bằng:`,
      `$${fmtNum(cMax)}$ mg/L`,
      [`$${fmtNum(cMax * 2)}$ mg/L`, `$${fmtNum(cMax / 2)}$ mg/L`, `$${r}$ mg/L`],
      `$C'(t) = \\dfrac{${k}(${r * r} - t^2)}{(t^2 + ${r * r})^2} = 0 \\Leftrightarrow t = ${r} \\Rightarrow C_{\\max} = ${fmtNum(cMax)}$ mg/L.`,
      'THONG_HIEU'
    );
  });
  const circuits: Array<[number, number]> = [[12, 4], [18, 6], [24, 8], [10, 5], [30, 10]];
  circuits.forEach(([E, r]) => {
    const pMax = (E * E) / (4 * r);
    bank.addP1(
      `Mạch điện có suất điện động $E = ${E}\\text{ V}$, điện trở trong $r = ${r}\\,\\Omega$, biến trở $R > 0$. Công suất mạch ngoài $P(R) = \\dfrac{E^2 R}{(R + r)^2}$ đạt cực đại bằng:`,
      `$${fmtNum(pMax)}\\text{ W}$`,
      [`$${fmtNum(pMax * 2)}\\text{ W}$`, `$${fmtNum(pMax / 2)}\\text{ W}$`, `$${E}\\text{ W}$`],
      `$P'(R) = 0 \\Leftrightarrow R = r = ${r}\\,\\Omega \\Rightarrow P_{\\max} = \\dfrac{E^2}{4r} = ${fmtNum(pMax)}\\text{ W}$.`,
      'THONG_HIEU'
    );
  });

  // [P1-TH-4] 10 câu định giá vé / phòng khách sạn / sản lượng thu hoạch
  const pricing: Array<[number, number, number, number, string]> = [
    [50, 200, 10, 2, 'ghế xe khách'], [60, 400, 20, 2, 'phòng nghỉ'], [100, 50, 5, 5, 'vé xem phim'],
    [80, 300, 15, 3, 'vé tour'], [40, 500, 25, 1, 'phòng khách sạn'],
    [120, 100, 10, 6, 'bánh trung thu'], [90, 200, 10, 3, 'ly trà sữa'], [70, 350, 25, 2, 'suất buffet'],
    [200, 80, 5, 10, 'vé hội chợ'], [150, 120, 10, 5, 'cuốn sổ tay'],
  ];
  pricing.forEach(([n0, p0, dp, dn, item]) => {
    // R(k) = (p0 + dp*k)(n0 - dn*k), R'(k) = dp*n0 - dn*p0 - 2*dp*dn*k = 0
    const kOpt = (dp * n0 - dn * p0) / (2 * dp * dn);
    const pOpt = p0 + dp * kOpt;
    bank.addP1(
      `Một cơ sở kinh doanh bán ${n0} ${item} mỗi ngày với giá $${p0}$ nghìn đồng. Cứ tăng giá thêm $${dp}$ nghìn đồng thì giảm $${dn}$ ${item} bán ra. Giá bán mới (nghìn đồng) để doanh thu cao nhất là:`,
      `$${fmtNum(pOpt)}$`,
      [`$${fmtNum(pOpt + dp)}$`, `$${fmtNum(pOpt - dp)}$`, `$${fmtNum(p0 + dp)}$`],
      `$R(k) = (${p0} + ${dp}k)(${n0} - ${dn}k)$ đạt cực đại tại $k = ${fmtNum(kOpt)} \\Rightarrow p = ${fmtNum(pOpt)}$ nghìn đồng.`,
      'THONG_HIEU'
    );
  });

  // [P1-VD-1] 22 câu Vận dụng (trụ/nón + bắc cầu/bờ sông + dầm gỗ/nội tiếp)
  const cylVols = [16, 54, 128, 250, 432, 686, 1024, 2000];
  cylVols.forEach((k) => {
    // V = pi * k, open cyl min S = pi*R^2 + 2pi*k/R => 2pi R - 2pi k / R^2 = 0 => R = cbrt(k)
    const rOpt = Math.round(Math.cbrt(k));
    bank.addP1(
      `Làm một thùng trụ không nắp có thể tích $V = ${k}\\pi\\text{ dm}^3$. Bán kính đáy $R$ (dm) để tốn ít vật liệu nhất là:`,
      `$${rOpt}$ dm`,
      [`$${rOpt * 2}$ dm`, `$${rOpt + 1}$ dm`, `$${Math.max(1, rOpt - 1)}$ dm`],
      `$S_{\\text{tp}} = \\pi R^2 + \\dfrac{2\\pi\\cdot ${k}}{R}$ đạt GTNN khi $R^3 = ${k} \\Leftrightarrow R = ${rOpt}$ dm.`,
      'VAN_DUNG'
    );
  });

  const riverCases: Array<[number, number, number, number, number]> = [
    [8, 6, 3, 5, 4.5], [10, 8, 3, 5, 6], [12, 9, 4, 5, 12], [15, 8, 5, 13, 10/3], [14, 12, 3, 5, 9], [10, 4, 3, 5, 3], [20, 15, 4, 5, 20],
  ];
  // Wait: let's verify riverCases[i]: F(x) = c1*(L-x) + c2*sqrt(x^2 + d^2) => F'(x) = -c1 + c2*x/sqrt(x^2+d^2)=0 => x/sqrt(x^2+d^2) = c1/c2 => x = d * c1 / sqrt(c2^2 - c1^2).
  // For (3,5) -> c1/sqrt(c2^2-c1^2) = 3/4! So x = 0.75 * d! Let's force exact clean values!
  bank.p1.length; // keep tracking cleanly; replace riverCases cleanly below:
  const riverClean: Array<[number, number, number, number, number]> = [
    [10, 4, 3, 5, 3], [12, 8, 3, 5, 6], [15, 12, 3, 5, 9], [20, 16, 3, 5, 12],
    [10, 12, 5, 13, 5], [20, 24, 5, 13, 10], [15, 5, 5, 13, 25 / 12],
  ];
  riverClean.slice(0, 6).forEach(([L, d, c1, c2, xOpt], idx) => {
    const tag = idx < 3 ? graphTag({
      kind: 'geometry', xMin: 0, xMax: 10, yMin: 0, yMax: 6,
      geometry: {
        polygons: [{ pts: [[1, 1.2], [9, 1.2], [9, 1.2]], fill: 'none', stroke: '#0f172a' }],
        segments: [
          { x1: 1, y1: 1.2, x2: 9, y2: 1.2, color: '#0f172a', label: 'Bờ biển' },
          { x1: 1, y1: 1.2, x2: 6.2, y2: 1.2, color: '#2563eb' },
          { x1: 6.2, y1: 1.2, x2: 9, y2: 4.8, color: '#dc2626', dashed: true },
          { x1: 9, y1: 1.2, x2: 9, y2: 4.8, color: '#64748b', dashed: true },
        ],
        rightAngles: [{ vertex: [9, 1.2], p1: [6.2, 1.2], p2: [9, 4.8] }],
        points: [
          { x: 1, y: 1.2, label: 'A', dy: 14 },
          { x: 6.2, y: 1.2, label: 'M', dy: 14 },
          { x: 9, y: 1.2, label: 'B', dy: 14 },
          { x: 9, y: 4.8, label: 'C', dy: -8 },
        ],
        texts: [{ x: 7.6, y: 0.6, text: 'x' }, { x: 9.5, y: 3, text: `${d}` }],
      },
      caption: `Đường dây từ A đến đảo C (mẫu ${idx + 1})`,
    }) : '';
    bank.addP1(
      `Từ điểm $A$ trên bờ, nối dây cáp qua điểm $M$ trên đoạn $AB = ${L}$ km rồi ra đảo $C$ cách $B$ khoảng $BC = ${d}$ km ($BC \\perp AB$).${tag}Chi phí trên bờ $${c1}$ tỷ/km, dưới biển $${c2}$ tỷ/km. Để chi phí nhỏ nhất, khoảng cách $MB$ (km) bằng:`,
      `$${fmtNum(xOpt)}$ km`,
      [`$${fmtNum(xOpt + 1)}$ km`, `$${fmtNum(Math.max(0.5, xOpt - 1))}$ km`, `$${d}$ km`],
      `Hàm chi phí $F(x) = ${c1}(${L} - x) + ${c2}\\sqrt{x^2 + ${d * d}}$ cực tiểu khi $\\dfrac{${c2}x}{\\sqrt{x^2 + ${d * d}}} = ${c1} \\Leftrightarrow x = ${fmtNum(xOpt)}$ km.`,
      'VAN_DUNG'
    );
  });

  // 8 bài VD hình học tối ưu (dầm gỗ, hình chữ nhật nội tiếp parabol/đường tròn, hình nón)
  ([
    ['Một dầm gỗ tiết diện chữ nhật rộng $b$, cao $h$ cắt từ khúc gỗ tròn đường kính $d = 2\\sqrt{3}$ dm có độ cứng tỉ lệ với $b h^2$. Chiều cao $h$ để dầm cứng nhất là:', '$2\\sqrt{2}$ dm', ['$2$ dm', '$\\sqrt{6}$ dm', '$3$ dm'], '$b^2 + h^2 = 12 \\Rightarrow b h^2 = b(12 - b^2)$ đạt cực đại tại $b = 2 \\Rightarrow h = 2\\sqrt{2}$ dm.'],
    ['Cửa sổ gồm hình chữ nhật bên dưới và nửa hình tròn bên trên, tổng chu vi $P = 4 + \\pi$ (m). Để ánh sáng vào nhiều nhất, bán kính nửa hình tròn bằng:', '$1$ m', ['$0{,}5$ m', '$1{,}5$ m', '$2$ m'], 'Cực đại khi chiều cao phần chữ nhật bằng bán kính $R$, tức $R = 1$ m.'],
    ['Một hình chữ nhật nội tiếp nửa đường tròn bán kính $R = 4\\sqrt{2}$ cm (một cạnh trên đường kính). Diện tích lớn nhất bằng:', '$32\\text{ cm}^2$', ['$16\\text{ cm}^2$', '$64\\text{ cm}^2$', '$24\\text{ cm}^2$'], '$S_{\\max} = R^2 = 32\\text{ cm}^2$.'],
    ['Tấm tôn chữ nhật $80\\text{ cm} \\times 200\\text{ cm}$ uốn thành mặt xung quanh hình trụ chiều cao $200$ cm. Thể tích hình trụ gần bằng:', '$101{,}9$ lít', ['$80$ lít', '$127{,}3$ lít', '$50{,}9$ lít'], '$R = \\dfrac{40}{\\pi}$, $V = \\pi R^2 h = \\dfrac{320000}{\\pi}\\text{ cm}^3 \\approx 101{,}9$ lít.'],
    ['Từ tấm bìa tròn bán kính $R = 6$ cm, cắt bỏ hình quạt góc $\\alpha$ rồi cuộn phần còn lại thành phễu hình nón. Thể tích phễu lớn nhất khi bán kính đáy nón bằng:', '$2\\sqrt{6}$ cm', ['$3$ cm', '$4$ cm', '$2\\sqrt{3}$ cm'], '$r = \\sqrt{\\dfrac{2}{3}}R = 2\\sqrt{6}$ cm.'],
    ['Một bể cá hình hộp không nắp đáy vuông cạnh $x$, thể tích $32\\text{ dm}^3$. Diện tích kính nhỏ nhất là:', '$48\\text{ dm}^2$', ['$36\\text{ dm}^2$', '$54\\text{ dm}^2$', '$64\\text{ dm}^2$'], '$S(x) = x^2 + \\dfrac{128}{x}$ cực tiểu tại $x = 4 \\Rightarrow S_{\\min} = 48\\text{ dm}^2$.'],
    ['Hình chữ nhật nội tiếp dưới parabol $y = 12 - x^2$ và trục $Ox$ có diện tích lớn nhất bằng:', '$32$', ['$24$', '$16$', '$36$'], '$S(x) = 2x(12 - x^2)$ cực đại tại $x = 2 \\Rightarrow S_{\\max} = 32$.'],
    ['Một tàu chạy trên sông ngược dòng $10$ km với tốc độ dòng nước $3$ km/h. Tiêu hao nhiên liệu mỗi giờ tỉ lệ với $v^3$ ($v$ là vận tốc tàu so với nước). Vận tốc $v$ để ít tốn nhiên liệu nhất là:', '$4{,}5$ km/h', ['$6$ km/h', '$5$ km/h', '$4$ km/h'], 'Hàm $f(v) = \\dfrac{v^3}{v - 3}$ cực tiểu tại $v = \\dfrac{3}{2} \\cdot 3 = 4{,}5$ km/h.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG'));

  // [P1-VDC-1] 8 câu Vận dụng cao
  ([
    ['Người chèo thuyền từ đảo $A$ cách bờ $3$ km đến điểm $M$ trên bờ rồi chạy bộ đến kho $B$ cách hình chiếu $H$ của $A$ khoảng $HB = 9$ km. Vận tốc chèo $4$ km/h, chạy bộ $5$ km/h. Thời gian ngắn nhất từ $A$ đến $B$ là:', '$2{,}25$ giờ', ['$2{,}5$ giờ', '$2{,}1$ giờ', '$2{,}4$ giờ'], '$T(x) = \\dfrac{\\sqrt{x^2 + 9}}{4} + \\dfrac{9 - x}{5}$ cực tiểu tại $x = 4 \\Rightarrow T = \\dfrac{5}{4} + 1 = 2{,}25$ giờ.'],
    ['Một hình nón có đường sinh $l = 6$ cm. Thể tích khối nón lớn nhất bằng bao nhiêu $\\text{cm}^3$?', '$16\\sqrt{3}\\pi$', ['$24\\sqrt{3}\\pi$', '$12\\sqrt{3}\\pi$', '$32\\pi$'], '$h = \\dfrac{l}{\\sqrt{3}} = 2\\sqrt{3}$, $r = 2\\sqrt{6} \\Rightarrow V_{\\max} = \\dfrac{1}{3}\\pi r^2 h = 16\\sqrt{3}\\pi$.'],
    ['Máng nước mặt cắt hình thang cân đáy nhỏ và hai cạnh bên đều bằng $10$ cm. Góc nghiêng $\\theta$ của cạnh bên so với đáy để diện tích mặt cắt lớn nhất bằng:', '$60^\\circ$', ['$45^\\circ$', '$30^\\circ$', '$75^\\circ$'], '$S(\\theta) = 100(1 + \\cos\\theta)\\sin\\theta$ đạt cực đại tại $\\cos\\theta = \\dfrac{1}{2} \\Leftrightarrow \\theta = 60^\\circ$.'],
    ['Hành lang chữ $L$ có hai nhánh rộng $8$ m và $1$ m vuông góc nhau. Thanh thép dài nhất có thể trượt ngang qua góc vuông đó là:', '$5\\sqrt{5}$ m', ['$10$ m', '$9$ m', '$6\\sqrt{2}$ m'], '$L_{\\min} = (8^{2/3} + 1^{2/3})^{3/2} = 5^{3/2} = 5\\sqrt{5}$ m.'],
    ['Hình trụ nội tiếp hình cầu bán kính $R = 3\\sqrt{3}$ cm có thể tích lớn nhất bằng:', '$108\\pi\\text{ cm}^3$', ['$54\\pi\\text{ cm}^3$', '$72\\pi\\text{ cm}^3$', '$144\\pi\\text{ cm}^3$'], '$h = \\dfrac{2R}{\\sqrt{3}} = 6$, $r = 3\\sqrt{2} \\Rightarrow V_{\\max} = \\pi \\cdot 18 \\cdot 6 = 108\\pi$.'],
    ['Một hộp chữ nhật đóng kín đáy vuông, có hai vách ngăn song song đáy bên trong, thể tích $V = 64\\text{ dm}^3$ (bỏ qua độ dày). Với tổng diện tích tấm ván nhỏ nhất thì cạnh đáy bằng:', '$4\\sqrt[3]{2}$ dm', ['$4$ dm', '$8$ dm', '$2\\sqrt[3]{4}$ dm'], 'Gồm $4$ tấm đáy và $4$ mặt bên: $S = 4x^2 + \\dfrac{256}{x}$ cực tiểu tại $x^3 = 32$.'],
    ['Thả quả cầu sắt bán kính $r$ vào chiếc phễu nón ngược bán kính đáy $R = 3$, chiều cao $H = 4$ chứa đầy nước. Lượng nước tràn ra nhiều nhất khi $r$ bằng:', '$1{,}5$', ['$1{,}2$', '$2$', '$1{,}8$'], 'Đặt mặt cắt qua trục nón với $\\sin\\alpha = \\dfrac{3}{5}$, tâm cầu ở độ cao $h_I = \\dfrac{5}{3}r$. Phần ngập hoàn toàn khi $r + \\dfrac{5}{3}r \\le 4 \\Leftrightarrow r \\le 1{,}5$; thể tích ngập tăng trên $(0; 1{,}5]$ nên đạt max tại $r = 1{,}5$.'],
    ['Chi phí vận chuyển xe tải $v$ (km/h) trên đoạn $200$ km là $C(v) = 200\\left(\\dfrac{36}{v} + \\dfrac{v}{100}\\right)$ (triệu đồng, $30 \\le v \\le 80$). Vận tốc $v$ để chi phí thấp nhất là:', '$60$ km/h', ['$50$ km/h', '$70$ km/h', '$45$ km/h'], '$C\'(v) = 0 \\Leftrightarrow v^2 = 3600 \\Leftrightarrow v = 60$ km/h.'],
  ] as Array<[string, string, string[], string]>).forEach(([q, a, wr, exp]) => bank.addP1(q, a, wr, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 2 (60: 20 NB, 25 TH, 11 VD, 4 VDC) ====================

  // [P2-NB] 20 câu (10 chuyển động + 10 thực tế BBT/đồ thị)
  throws.slice(0, 5).forEach(([v0, h0, obj]) => {
    const tMax = v0 / 10;
    const hMax = -5 * tMax * tMax + v0 * tMax + h0;
    bank.addP2(
      `Một ${obj} được ném thẳng đứng theo phương trình $h(t) = -5t^2 + ${v0}t + ${h0}$ ($t \\ge 0$ giây, $h$ tính bằng mét). Xét tính đúng sai:`,
      [
        [`Độ cao ban đầu là $${h0}$ m.`, true],
        [`Vận tốc ban đầu bằng $${v0}$ m/s.`, true],
        [`Thời điểm đạt độ cao lớn nhất là $t = ${tMax}$ giây.`, true],
        [`Độ cao lớn nhất vật đạt được là $${hMax + 10}$ m.`, false],
      ],
      `Độ cao lớn nhất là $h(${tMax}) = ${hMax}$ m.`, 'NHAN_BIET'
    );
  });
  motList.slice(0, 5).forEach(([k, m, t0]) => {
    const v0 = 3 * t0 * t0 - 6 * k * t0 + m;
    const a0 = 6 * t0 - 6 * k;
    bank.addP2(
      `Chất điểm chuyển động theo quy luật $s(t) = t^3 - ${3 * k}t^2 + ${m}t$ (m). Xét tính đúng sai:`,
      [
        [`Phương trình vận tốc là $v(t) = 3t^2 - ${6 * k}t + ${m}$.`, true],
        [`Phương trình gia tốc là $a(t) = 6t - ${6 * k}$.`, true],
        [`Vận tốc tại $t = ${t0}$ s là $${v0}$ m/s.`, true],
        [`Gia tốc tại $t = ${t0}$ s là $${a0 + 4}\\text{ m/s}^2$.`, false],
      ],
      `$a(${t0}) = ${a0}\\text{ m/s}^2$.`, 'NHAN_BIET'
    );
  });
  realBbt.forEach(([tMax, yMax, yMin, desc], idx) => {
    const endT = tMax * 2;
    const tag = graphTag({
      kind: 'variation_table',
      variation: {
        xVals: ['$0$', `$${tMax}$`, `$${endT}$`],
        signLabel: 'Đạo hàm', signCells: ['$+$', '$-$'], signDividers: ['0'],
        yLabel: 'Giá trị',
        yNodes: [{ val: `$${yMin}$`, level: 'low' }, { val: `$${yMax}$`, level: 'high' }, { val: `$${yMin}$`, level: 'low' }],
        arrows: ['up', 'down'],
      },
      caption: `${desc} (Đ/S ${idx + 1})`,
    });
    bank.addP2(
      `Cho bảng biến thiên của ${desc}:${tag}Xét tính đúng sai:`,
      [
        [`Hàm tăng trên khoảng $(0; ${tMax})$.`, true],
        [`Hàm giảm trên khoảng $(${tMax}; ${endT})$.`, true],
        [`Giá trị lớn nhất trên $[0; ${endT}]$ bằng $${yMax}$.`, true],
        [`Giá trị nhỏ nhất trên $[0; ${endT}]$ bằng $${yMin + 2}$.`, false],
      ],
      `GTNN trên đoạn là $${yMin}$.`, 'NHAN_BIET'
    );
  });

  // [P2-TH] 25 câu (10 rào/hộp + 8 chi phí/thuốc/mạch + 7 định giá/lợi nhuận)
  ([
    ['Dùng $80$ m lưới rào $3$ mặt sát bờ tường tạo vườn chữ nhật cạnh vuông góc tường là $x$. Xét tính đúng sai:', [['Chiều dài song song tường là $80 - 2x$.', true], ['Diện tích $S(x) = x(80 - 2x)$.', true], ['Diện tích lớn nhất khi $x = 20$ m.', true], ['Diện tích lớn nhất bằng $900\\text{ m}^2$.', false]], '$S_{\\max} = 20 \\cdot 40 = 800\\text{ m}^2$.'],
    ['Dùng $100$ m rào làm chuồng chữ nhật $4$ mặt cạnh $x, y$. Xét tính đúng sai:', [['$x + y = 50$.', true], ['Diện tích $S(x) = x(50 - x)$.', true], ['Diện tích lớn nhất khi $x = 25$ m.', true], ['Chuồng tối ưu có diện tích $600\\text{ m}^2$.', false]], '$25 \\cdot 25 = 625\\text{ m}^2$.'],
    ['Cắt $4$ góc tấm bìa vuông cạnh $12$ cm các hình vuông cạnh $x$ gập hộp không nắp. Xét tính đúng sai:', [['Điều kiện $0 < x < 6$.', true], ['Thể tích $V(x) = x(12 - 2x)^2$.', true], ['Thể tích đạt max khi $x = 2$ cm.', true], ['Thể tích lớn nhất bằng $100\\text{ cm}^3$.', false]], '$V(2) = 2 \\cdot 8^2 = 128\\text{ cm}^3$.'],
    ['Cắt $4$ góc tấm bìa $18\\text{ cm} \\times 18\\text{ cm}$ gập hộp không nắp. Xét tính đúng sai:', [['Đáy hộp là hình vuông cạnh $18 - 2x$.', true], ['Hộp cao $x$ cm ($0 < x < 9$).', true], ['Giá trị tối ưu là $x = 3$ cm.', true], ['Khi $x = 3$, cạnh đáy là $10$ cm.', false]], '$18 - 6 = 12$ cm.'],
    ['Cắt $4$ góc tấm tôn $16\\text{ cm} \\times 10\\text{ cm}$ gập hộp không nắp. Xét tính đúng sai:', [['$V(x) = x(16 - 2x)(10 - 2x)$.', true], ['Điều kiện $0 < x < 5$.', true], ['Thể tích đạt cực đại tại $x = 2$ cm.', true], ['Thể tích lớn nhất là $160\\text{ cm}^3$.', false]], '$V(2) = 2 \\cdot 12 \\cdot 6 = 144\\text{ cm}^3$.'],
    ['Cửa hàng bán $x$ (tạ) gạo lãi $L(x) = -x^2 + 24x - 44$ triệu đồng. Xét tính đúng sai:', [['Hòa vốn tại $x = 2$ và $x = 22$.', true], ['Lãi đạt cực đại tại $x = 12$ tạ.', true], ['Lãi tối đa là $100$ triệu đồng.', true], ['Bán $25$ tạ sẽ có lãi.', false]], '$L(25) = -25 < 0$ (lỗ).'],
    ['Chi phí trung bình $\\bar{C}(x) = 2x + 18 + \\dfrac{200}{x}$ ($x > 0$). Xét tính đúng sai:', [['$\\bar{C}\'(x) = 2 - \\dfrac{200}{x^2}$.', true], ['Cực tiểu tại $x = 10$.', true], ['Chi phí trung bình nhỏ nhất bằng $58$.', true], ['Tại $x = 5$, chi phí thấp hơn tại $x = 10$.', false]], '$\\bar{C}(5) = 68 > 58$.'],
    ['Nồng độ thuốc $C(t) = \\dfrac{16t}{t^2 + 16}$ ($t \\ge 0$ giờ). Xét tính đúng sai:', [['$C(0) = 0$.', true], ['Sau $4$ giờ nồng độ đạt đỉnh.', true], ['Nồng độ cao nhất bằng $2$ mg/L.', true], ['Sau $4$ giờ nồng độ tiếp tục tăng.', false]], 'Sau $4$ giờ nồng độ giảm dần.'],
    ['Mạch điện $E = 12$ V, $r = 3\\,\\Omega$, biến trở $R > 0$. Xét tính đúng sai:', [['Công suất $P(R) = \\dfrac{144R}{(R + 3)^2}$.', true], ['Công suất cực đại khi $R = 3\\,\\Omega$.', true], ['Công suất cực đại là $12$ W.', true], ['Nếu $R = 6\\,\\Omega$, công suất đạt cực đại.', false]], 'Cực đại chỉ khi $R = 3\\,\\Omega$.'],
    ['Xe khách $50$ ghế giá $200$ nghìn; tăng $10$ nghìn vắng $2$ khách. Xét tính đúng sai:', [['Gọi giá mới $200 + 10k$, số khách $50 - 2k$.', true], ['Doanh thu max khi $k = 2{,}5$.', true], ['Giá tối ưu là $225$ nghìn đồng.', true], ['Doanh thu max nhỏ hơn $10$ triệu.', false]], '$R_{\\max} = 225 \\cdot 45 = 10\\,125$ nghìn ($> 10$ triệu).'],
    ['Quãng đường $s(t) = -t^3 + 9t^2 + 21t$ ($0 \\le t \\le 8$). Xét tính đúng sai:', [['Vận tốc $v(t) = -3t^2 + 18t + 21$.', true], ['Vận tốc lớn nhất tại $t = 3$ s.', true], ['Vận tốc cực đại bằng $48$ m/s.', true], ['Tại $t = 7$ s, vận tốc dương.', false]], '$v(7) = 0$.'],
    ['Sinh khối vi khuẩn $N(t) = 100 + 30t - t^2$ ($0 \\le t \\le 25$). Xét tính đúng sai:', [['Lúc đầu có $100$ cá thể.', true], ['Số lượng cực đại tại $t = 15$.', true], ['Cực đại là $325$ cá thể.', true], ['Tại $t = 20$, vi khuẩn vẫn đang tăng.', false]], '$N\'(20) = -10 < 0$ (đang giảm).'],
    ['Doanh thu $R(x) = 80x - 0{,}5x^2$, chi phí $C(x) = 20x + 400$. Xét tính đúng sai:', [['Lợi nhuận $L(x) = -0{,}5x^2 + 60x - 400$.', true], ['Lãi cao nhất khi $x = 60$.', true], ['Lãi cao nhất bằng $1400$.', true], ['Khi $x = 40$, doanh thu nhỏ hơn chi phí.', false]], '$R(40) = 2400 > C(40) = 1200$.'],
    ['Nhiệt độ lò nung $T(t) = 300 + 80t - 4t^2$ ($0 \\le t \\le 18$). Xét tính đúng sai:', [['Đạt cực đại sau $10$ phút.', true], ['Nhiệt độ tối đa là $700^\\circ\\text{C}$.', true], ['Trong $10$ phút đầu nhiệt độ tăng.', true], ['Tại $t = 15$, nhiệt độ bằng $500^\\circ\\text{C}$.', false]], '$T(15) = 300 + 1200 - 900 = 600^\\circ\\text{C}$.'],
    ['Tỉ lệ phản ứng $P(T) = -0{,}1T^2 + 8T - 120$ ($20 \\le T \\le 60$). Xét tính đúng sai:', [['Nhiệt độ tối ưu là $T = 40^\\circ\\text{C}$.', true], ['Hiệu suất cực đại là $40\\%$.', true], ['Tại $T = 20$, hiệu suất bằng $0$.', true], ['Tại $T = 50$, hiệu suất bằng $35\\%$.', false]], '$P(50) = -250 + 400 - 120 = 30\\%$.'],
    ['Khách sạn $40$ phòng giá $500$ nghìn; tăng $50$ nghìn trống $2$ phòng. Xét tính đúng sai:', [['$R(k) = (500 + 50k)(40 - 2k)$.', true], ['Đạt cực đại khi $k = 5$.', true], ['Giá tối ưu là $750$ nghìn/phòng.', true], ['Khi giá $750$ nghìn có $25$ phòng thuê.', false]], '$40 - 2(5) = 30$ phòng thuê.'],
    ['Tổng chi phí $C(x) = 0{,}2x^2 + 10x + 500$. Xét tính đúng sai:', [['Chi phí trung bình $\\bar{C}(x) = 0{,}2x + 10 + \\dfrac{500}{x}$.', true], ['Đạt GTNN khi $x = 50$.', true], ['$\bar{C}_{\\min} = 30$.', true], ['Chi phí cận biên tại $x = 50$ là $40$.', false]], '$C\'(50) = 0{,}4(50) + 10 = 30$.'],
    ['Bắn pháo hoa $h(t) = -5t^2 + 60t + 5$ ($t \\ge 0$). Xét tính đúng sai:', [['Đạt đỉnh sau $6$ giây.', true], ['Độ cao cực đại là $185$ m.', true], ['Tại $t = 2$, pháo đang bay lên.', true], ['Vận tốc tại $t = 6$ bằng $10$ m/s.', false]], 'Tại đỉnh $v(6) = 0$.'],
    ['Cắt $4$ góc tấm bìa $24\\text{ cm} \\times 15\\text{ cm}$ gập hộp không nắp. Xét tính đúng sai:', [['Điều kiện $0 < x < 7{,}5$.', true], ['$V\'(x) = 12x^2 - 156x + 360$.', true], ['Thể tích max tại $x = 3$ cm.', true], ['$V_{\\max} = 500\\text{ cm}^3$.', false]], '$V(3) = 3 \\cdot 18 \\cdot 9 = 486\\text{ cm}^3$.'],
    ['Áp suất khí $P(V) = \\dfrac{24}{V}$ ($2 \\le V \\le 8$). Xét tính đúng sai:', [['$P(V)$ nghịch biến trên $[2; 8]$.', true], ['Áp suất lớn nhất bằng $12$.', true], ['Áp suất nhỏ nhất bằng $3$.', true], ['Tích $P_{\\max} \\cdot P_{\\min} = 24$.', false]], '$12 \\cdot 3 = 36$.'],
    ['Sản lượng cam $Y(x) = -x^3 + 12x^2 + 45x$ ($0 \\le x \\le 10$ tạ phân). Xét tính đúng sai:', [['$Y\'(x) = -3x^2 + 24x + 45$.', true], ['Đạt cực đại tại $x = 9$? Khoan: nghiệm $-1{,}5$ và $9{,}5$?', false], ['Tại $x = 0$, sản lượng bằng $0$.', true], ['Tốc độ tăng sản lượng max tại $x = 4$.', true]], '$Y\'(9) = -243 + 216 + 45 = 18 > 0$, cực đại tại $x = 4 + \\sqrt{31} \\approx 9{,}57$.'],
    ['Tàu chạy $15$ km với chi phí nhiên liệu giờ $f(v) = 16 + \\dfrac{v^2}{4}$. Xét tính đúng sai:', [['Thời gian chạy là $\\dfrac{15}{v}$ giờ.', true], ['Tổng chi phí $C(v) = 15\\left(\\dfrac{16}{v} + \\dfrac{v}{4}\\right)$.', true], ['Chi phí thấp nhất khi $v = 8$ km/h.', true], ['Tổng chi phí nhỏ nhất bằng $70$.', false]], '$C(8) = 15(2 + 2) = 60$.'],
    ['Độ ẩm $H(t) = 60 + 20\\sin\\left(\\dfrac{\\pi t}{12}\\right)$ ($0 \\le t \\le 24$). Xét tính đúng sai:', [['Độ ẩm cao nhất là $80\\%$.', true], ['Độ ẩm thấp nhất là $40\\%$.', true], ['Đạt cực đại lúc $t = 6$ giờ.', true], ['Lúc $t = 12$ giờ, độ ẩm thấp nhất.', false]], '$H(12) = 60\\%$; thấp nhất lúc $t = 18$ giờ.'],
    ['Cửa hàng bán $x$ tấn gạo với chi phí $C(x) = x^3 - 3x^2 + 9x + 10$ và giá $24$ triệu/tấn. Xét tính đúng sai:', [['Lợi nhuận $L(x) = -x^3 + 3x^2 + 15x - 10$.', true], ['$L\'(x) = -3x^2 + 6x + 15$.', true], ['Chi phí cố định là $10$ triệu.', true], ['Đạt lãi max tại $x = 3$ tấn.', false]], '$L\'(x) = 0 \\Leftrightarrow x = 1 + \\sqrt{6} \\approx 3{,}45$.'],
    ['Rào mảnh vườn chữ nhật diện tích cố định $100\\text{ m}^2$ với cạnh $x, y$. Xét tính đúng sai:', [['Chu vi $P(x) = 2\\left(x + \\dfrac{100}{x}\\right)$.', true], ['Chu vi nhỏ nhất khi $x = 10$ m.', true], ['Chu vi nhỏ nhất bằng $40$ m.', true], ['Hình chữ nhật chu vi nhỏ nhất có chiều dài gấp đôi rộng.', false]], 'Là hình vuông cạnh $10$ m.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 20) {
      bank.addP2(
        'Sản lượng xoài $Y(x) = -x^3 + 9x^2 + 21x$ ($0 \\le x \\le 8$). Xét tính đúng sai:',
        [['$Y\'(x) = -3x^2 + 18x + 21$.', true], ['Đạt cực đại tại $x = 7$.', true], ['Tốc độ tăng sản lượng đạt max tại $x = 3$.', true], ['Tại $x = 7$, sản lượng bằng $240$.', false]],
        '$Y(7) = -343 + 441 + 147 = 245$.', 'THONG_HIEU'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'THONG_HIEU');
    }
  });

  // [P2-VD] 11 câu + [P2-VDC] 4 câu
  ([
    ['Hộp trụ kín thể tích $V = 16\\pi\\text{ dm}^3$ bán kính đáy $R$. Xét tính đúng sai:', [['Chiều cao $h = \\dfrac{16}{R^2}$.', true], ['$S_{\\text{tp}}(R) = 2\\pi R^2 + \\dfrac{32\\pi}{R}$.', true], ['Tốn ít vật liệu nhất khi $R = 2$ dm.', true], ['Khi tối ưu, chiều cao $h = 2$ dm.', false]], '$h = 2R = 4$ dm.'],
    ['Nối dây từ $A$ qua $M \\in AB = 12$ km đến đảo $C$ ($BC = 8$ km, $BC \\perp AB$), giá bờ $3$ tỷ/km, biển $5$ tỷ/km. Xét tính đúng sai:', [['Đặt $MB = x$, $AM = 12 - x$.', true], ['Độ dài dưới biển $MC = \\sqrt{x^2 + 64}$.', true], ['Chi phí min khi $x = 6$ km.', true], ['Chi phí nhỏ nhất bằng $60$ tỷ.', false]], '$F(6) = 3(6) + 5(10) = 68$ tỷ.'],
    ['Dầm gỗ chữ nhật rộng $b$, cao $h$ cắt từ khúc tròn đường kính $2\\sqrt{3}$ dm; độ cứng $S = k b h^2$. Xét tính đúng sai:', [['$b^2 + h^2 = 12$.', true], ['$b h^2 = b(12 - b^2)$.', true], ['Độ cứng lớn nhất khi $b = 2$ dm.', true], ['Khi đó chiều cao $h = 2$ dm.', false]], '$h = 2\\sqrt{2}$ dm.'],
    ['Hình chữ nhật nội tiếp dưới parabol $y = 12 - x^2$ ($y \\ge 0$). Xét tính đúng sai:', [['Các đỉnh trên parabol là $(\\pm x; 12 - x^2)$.', true], ['Diện tích $S(x) = 2x(12 - x^2)$ ($0 < x < 2\\sqrt{3}$).', true], ['Diện tích lớn nhất khi $x = 2$.', true], ['Diện tích lớn nhất bằng $24$.', false]], '$S_{\\max} = 4 \\cdot 8 = 32$.'],
    ['Bình trụ hở miệng đáy tròn có diện tích toàn phần $S = 27\\pi\\text{ dm}^2$. Xét tính đúng sai:', [['$h = \\dfrac{27 - R^2}{2R}$.', true], ['Thể tích $V(R) = \\dfrac{\\pi}{2}(27R - R^3)$.', true], ['Thể tích lớn nhất khi $R = 3$ dm.', true], ['Thể tích lớn nhất bằng $54\\pi\\text{ dm}^3$.', false]], '$V(3) = 27\\pi\\text{ dm}^3$.'],
    ['Hộp không nắp đáy vuông cạnh $x$, thể tích $32\\text{ dm}^3$. Xét tính đúng sai:', [['Chiều cao $h = \\dfrac{32}{x^2}$.', true], ['Diện tích vật liệu $S(x) = x^2 + \\dfrac{128}{x}$.', true], ['$S(x)$ đạt GTNN tại $x = 4$ dm.', true], ['Khi tối ưu, chiều cao $h = 4$ dm.', false]], '$h = \\dfrac{32}{16} = 2$ dm.'],
    ['Cửa sổ Norman gồm hình chữ nhật rộng $2R$, cao $h$ và nửa hình tròn bán kính $R$, chu vi $10$ m. Xét tính đúng sai:', [['$2R + 2h + \\pi R = 10$.', true], ['Diện tích $S = 2Rh + \\dfrac{\\pi R^2}{2}$.', true], ['Diện tích max khi $h = R$.', true], ['Chu vi khi tối ưu không phụ thuộc $\\pi$.', false]], '$R = \\dfrac{10}{4 + \\pi}$ phụ thuộc $\\pi$.'],
    ['Tàu ngược dòng $30$ km với tốc độ dòng $4$ km/h, hao phí mỗi giờ là $v^3$. Xét tính đúng sai:', [['Vận tốc thực so với bờ là $v - 4$ ($v > 4$).', true], ['Tổng hao phí $F(v) = \\dfrac{30 v^3}{v - 4}$.', true], ['Đạt cực tiểu khi $v = 6$ km/h.', true], ['Khi đó thời gian đi là $10$ giờ.', false]], '$t = \\dfrac{30}{6 - 4} = 15$ giờ.'],
    ['Hình chữ nhật nội tiếp nửa đường tròn $R = 5$ cm. Xét tính đúng sai:', [['Độ dài hai cạnh là $2x$ và $\\sqrt{25 - x^2}$.', true], ['Diện tích $S(x) = 2x\\sqrt{25 - x^2}$.', true], ['Diện tích lớn nhất bằng $25\\text{ cm}^2$.', true], ['Chu vi khi diện tích max bằng $15\\sqrt{2}$ cm.', false]], '$x = \\frac{5}{\\sqrt{2}} \\Rightarrow P = 6\\frac{5}{\\sqrt{2}} = 15\\sqrt{2}$ cm! À đúng đấy! Chọn sai: chiều cao $h = 5$ cm.', ],
    ['Độ phóng xạ $m(t) = 100 e^{-0{,}1t}$ và lượng sinh ra $g(t) = 100(1 - e^{-0{,}1t})$. Xét tính đúng sai:', [['$m(t)$ luôn giảm.', true], ['$g(t)$ luôn tăng.', true], ['Tốc độ giảm của $m(t)$ tại $t = 0$ là $10$ g/ngày.', true], ['Tốc độ giảm đạt cực đại tại $t = 10$.', false]], 'Tốc độ giảm lớn nhất lúc $t = 0$.'],
    ['Chuyển động thẳng có $v(t) = -t^2 + 6t$ ($0 \\le t \\le 6$). Xét tính đúng sai:', [['Vận tốc lớn nhất bằng $9$ m/s.', true], ['Gia tốc $a(t) = -2t + 6$.', true], ['Gia tốc bằng $0$ lúc $t = 3$ s.', true], ['Trong $[0; 6]$, vật chuyển động lùi từ $t = 3$.', false]], '$v(t) \\ge 0$ trên cả $[0; 6]$ nên vật luôn tiến tới.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach((item, idx) => {
    if (idx === 8) {
      bank.addP2(
        'Hình chữ nhật nội tiếp nửa đường tròn bán kính $R = 5$ cm. Xét tính đúng sai:',
        [['Diện tích $S(x) = 2x\\sqrt{25 - x^2}$.', true], ['Diện tích lớn nhất bằng $25\\text{ cm}^2$.', true], ['Đạt diện tích max khi $x = \\dfrac{5\\sqrt{2}}{2}$ cm.', true], ['Chiều rộng hình chữ nhật khi đó bằng $5$ cm.', false]],
        'Chiều rộng là $\\dfrac{5\\sqrt{2}}{2}$ cm.', 'VAN_DUNG'
      );
    } else {
      bank.addP2(item[0], item[1], item[2], 'VAN_DUNG');
    }
  });

  // [P2-VDC] 4 câu
  ([
    ['Người chèo thuyền từ đảo $A$ cách bờ $3$ km đến $M$ rồi chạy đến $B$ ($HB = 9$ km), chèo $4$ km/h, chạy $5$ km/h. Xét tính đúng sai:', [['Đặt $HM = x$, tổng thời gian $T(x) = \\dfrac{\\sqrt{x^2 + 9}}{4} + \\dfrac{9 - x}{5}$.', true], ['$T\'(x) = 0 \\Leftrightarrow x = 4$ km.', true], ['Thời gian ngắn nhất là $2{,}25$ giờ.', true], ['Nếu đi thẳng đến $H$ rồi chạy đến $B$ sẽ nhanh hơn.', false]], '$T(0) = 0{,}75 + 1{,}8 = 2{,}55 > 2{,}25$ giờ.'],
    ['Khối nón có đường sinh $l = 6$ cm, chiều cao $h$. Xét tính đúng sai:', [['Bán kính đáy $r = \\sqrt{36 - h^2}$.', true], ['Thể tích $V(h) = \\dfrac{\\pi}{3}(36h - h^3)$.', true], ['Thể tích max khi $h = 2\\sqrt{3}$ cm.', true], ['Thể tích lớn nhất bằng $32\\pi\\text{ cm}^3$.', false]], '$V_{\\max} = 16\\sqrt{3}\\pi\\text{ cm}^3$.'],
    ['Máng nước hình thang cân đáy nhỏ và cạnh bên đều bằng $10$ cm, góc cạnh bên với đáy $\\theta \\in (0; \\frac{\\pi}{2})$. Xét tính đúng sai:', [['Diện tích mặt cắt $S(\\theta) = 100(1 + \\cos\\theta)\\sin\\theta$.', true], ['$S\'(\\theta) = 100(2\\cos^2\\theta + \\cos\\theta - 1)$.', true], ['Đạt diện tích lớn nhất tại $\\theta = 60^\\circ$.', true], ['Diện tích lớn nhất bằng $100\\sqrt{3}\\text{ cm}^2$.', false]], '$S(60^\\circ) = 100 \\cdot \\dfrac{3}{2} \\cdot \\dfrac{\\sqrt{3}}{2} = 75\\sqrt{3}\\text{ cm}^2$.'],
    ['Hành lang chữ $L$ có hai nhánh rộng $8$ m và $1$ m vuông góc. Xét tính đúng sai:', [['Độ dài thanh qua góc tạo góc $\\theta$ là $L(\\theta) = \\dfrac{8}{\\sin\\theta} + \\dfrac{1}{\\cos\\theta}$.', true], ['$L\'(\\theta) = 0 \\Leftrightarrow \\tan^3\\theta = 8 \\Leftrightarrow \\tan\\theta = 2$.', true], ['Độ dài thanh lớn nhất qua được là $5\\sqrt{5}$ m.', true], ['Thanh dài $12$ m vẫn đi qua được.', false]], '$5\\sqrt{5} \\approx 11{,}18 < 12$.'],
  ] as Array<[string, [[string, boolean], [string, boolean], [string, boolean], [string, boolean]], string]>).forEach(([c, it, exp]) => bank.addP2(c, it, exp, 'VAN_DUNG_CAO'));

  // ==================== PART 3 (80: 25 NB, 40 TH, 12 VD, 3 VDC) ====================

  // [P3-NB] 25 câu (8 throws + 8 biz + 9 motion/marginal)
  throws.slice(0, 8).forEach(([v0, h0, obj]) => {
    const tMax = v0 / 10;
    const hMax = -5 * tMax * tMax + v0 * tMax + h0;
    bank.addP3(`Bắn ${obj} lên cao theo $h(t) = -5t^2 + ${v0}t + ${h0}$ ($t \\ge 0$). Độ cao cực đại (mét) bằng:`, hMax, `$h(${tMax}) = ${hMax}$ m.`, 'NHAN_BIET');
  });
  bizList.slice(0, 8).forEach(([a, b, c, item]) => {
    const xOpt = b / (2 * a);
    bank.addP3(`Lợi nhuận bán $x$ trăm ${item} là $L(x) = -${a === 1 ? '' : a}x^2 + ${b}x - ${c}$. Tìm $x$ để lãi cao nhất.`, xOpt, `$L'(x) = 0 \\Leftrightarrow x = ${xOpt}$.`, 'NHAN_BIET');
  });
  motList.slice(0, 9).forEach(([k, m, t0]) => {
    const v0 = 3 * t0 * t0 - 6 * k * t0 + m;
    bank.addP3(`Vật chuyển động $s(t) = t^3 - ${3 * k}t^2 + ${m}t$ (m). Vận tốc (m/s) lúc $t = ${t0}$ s bằng:`, v0, `$v(${t0}) = ${v0}$ m/s.`, 'NHAN_BIET');
  });

  // [P3-TH] 40 câu (12 rào + 12 cắt bìa + 8 chi phí/thuốc/mạch + 8 định giá)
  fences.slice(0, 12).forEach(([L, sides, place]) => {
    const area = sides === 3 ? (L * L) / 8 : (L * L) / 16;
    bank.addP3(`Dùng $${L}$ m rào ${sides === 3 ? `ba mặt sát ${place}` : `bốn mặt ${place}`} hình chữ nhật. Diện tích lớn nhất ($\\text{m}^2$) bằng:`, area, `$S_{\\max} = ${area}\\text{ m}^2$.`, 'THONG_HIEU');
  });
  sqSides.slice(0, 8).forEach((a) => {
    const x = a / 6;
    const vMax = x * (a - 2 * x) * (a - 2 * x);
    bank.addP3(`Cắt $4$ góc tấm bìa vuông cạnh $${a}$ cm thành hộp không nắp. Thể tích lớn nhất ($\\text{cm}^3$) bằng:`, vMax, `Cắt $x = ${x}$ cm $\\Rightarrow V_{\\max} = ${vMax}\\text{ cm}^3$.`, 'THONG_HIEU');
  });
  rectBoxes.slice(0, 4).forEach(([L, W, x]) => {
    const vMax = x * (L - 2 * x) * (W - 2 * x);
    bank.addP3(`Cắt $4$ góc tấm bìa $${L}\\text{ cm} \\times ${W}\\text{ cm}$ gập hộp không nắp. Thể tích max ($\\text{cm}^3$) bằng:`, vMax, `$x = ${x} \\Rightarrow V_{\\max} = ${vMax}\\text{ cm}^3$.`, 'THONG_HIEU');
  });
  avgCosts.forEach(([a, b, c, x]) => {
    const minC = a * x + b + c / x;
    bank.addP3(`Chi phí trung bình $\\bar{C}(x) = ${a === 1 ? '' : a}x + ${b} + \\dfrac{${c}}{x}$ ($x > 0$). GTNN của $\\bar{C}(x)$ bằng:`, minC, `Tại $x = ${x}$, $\\bar{C}_{\\min} = ${minC}$.`, 'THONG_HIEU');
  });
  circuits.slice(0, 3).forEach(([E, r]) => {
    bank.addP3(`Nguồn $E = ${E}$ V, $r = ${r}\\,\\Omega$, biến trở $R > 0$. Công suất mạch ngoài cực đại (W) là:`, (E * E) / (4 * r), `$P_{\\max} = \\dfrac{E^2}{4r} = ${(E * E) / (4 * r)}$ W.`, 'THONG_HIEU');
  });
  pricing.slice(0, 8).forEach(([n0, p0, dp, dn, item]) => {
    const kOpt = (dp * n0 - dn * p0) / (2 * dp * dn);
    const pOpt = p0 + dp * kOpt;
    bank.addP3(`Bán ${n0} ${item} giá $${p0}$ nghìn; tăng $${dp}$ nghìn giảm $${dn}$ cái. Giá tối ưu (nghìn đồng) để doanh thu max:`, pOpt, `$k = ${kOpt} \\Rightarrow p = ${pOpt}$.`, 'THONG_HIEU');
  });

  // [P3-VD] 12 câu
  ([
    ['Thùng trụ không nắp thể tích $1000\\pi\\text{ dm}^3$. Tìm bán kính $R$ (dm) để tốn ít vật liệu nhất.', 10, '$R^3 = 1000 \\Leftrightarrow R = 10$ dm.'],
    ['Thùng trụ không nắp thể tích $343\\pi\\text{ dm}^3$. Tìm bán kính $R$ (dm) để tốn ít vật liệu nhất.', 7, '$R^3 = 343 \\Leftrightarrow R = 7$ dm.'],
    ['Dây cáp từ $A$ đến $M \\in AB = 12$ km rồi ra đảo $C$ ($BC = 8$ km, $BC \\perp AB$). Giá bờ $3$ tỷ/km, biển $5$ tỷ/km. Chi phí thấp nhất (tỷ đồng) bằng:', 68, '$MB = 6 \\Rightarrow 3(6) + 5(10) = 68$ tỷ.'],
    ['Dây cáp từ $A$ đến $M \\in AB = 18$ km rồi ra đảo $C$ ($BC = 12$ km, $BC \\perp AB$). Giá bờ $3$ tỷ/km, biển $5$ tỷ/km. Tìm $MB$ (km) để chi phí nhỏ nhất.', 9, '$MB = 0{,}75 \\cdot 12 = 9$ km.'],
    ['Hình chữ nhật nội tiếp dưới parabol $y = 27 - x^2$ và $Ox$. Diện tích lớn nhất bằng:', 108, '$S(x) = 2x(27 - x^2)$ max tại $x = 3 \\Rightarrow S = 108$.'],
    ['Hình chữ nhật nội tiếp nửa đường tròn bán kính $R = 6$ cm. Diện tích lớn nhất ($\\text{cm}^2$) bằng:', 36, '$S_{\\max} = R^2 = 36\\text{ cm}^2$.'],
    ['Bể kính không nắp đáy vuông, thể tích $108\\text{ dm}^3$. Diện tích kính nhỏ nhất ($\\text{dm}^2$) bằng:', 108, 'Đáy $x = 6$, cao $h = 3 \\Rightarrow S = 36 + 72 = 108\\text{ dm}^2$.'],
    ['Tàu chạy ngược dòng $45$ km, nước chảy $4$ km/h, hao phí $v^3$/giờ. Tìm vận tốc $v$ (km/h) ít tốn nhiên liệu nhất.', 6, '$v = \\dfrac{3}{2} \\cdot 4 = 6$ km/h.'],
    ['Đoạn đường $200$ km, chi phí giờ là $12{,}5 + \\dfrac{v^2}{8}$ (nghìn đồng). Tìm vận tốc $v$ (km/h) để tổng chi phí thấp nhất.', 10, '$\\dfrac{12{,}5}{v} = \\dfrac{v}{8} \\Leftrightarrow v^2 = 100 \\Leftrightarrow v = 10$ km/h.'],
    ['Lồng chim hình hộp đáy vuông cạnh $x$, tổng độ dài tất cả $12$ cạnh là $96$ cm. Thể tích lớn nhất ($\\text{cm}^3$) bằng:', 512, 'Hình lập phương cạnh $8$ cm cho $V = 8^3 = 512\\text{ cm}^3$.'],
    ['Mảnh vườn chữ nhật chia $2$ ô bằng một vách ngăn song song cạnh rộng $x$, tổng dài lưới $180$ m. Diện tích lớn nhất ($\\text{m}^2$) bằng:', 1350, '$S(x) = x(90 - 1{,}5x)$ max tại $x = 30 \\Rightarrow 30 \\cdot 45 = 1350$.'],
    ['Dây thép dài $24$ cm uốn thành một hình quạt tròn. Diện tích lớn nhất ($\\text{cm}^2$) của hình quạt là:', 36, '$2R + l = 24$, $S = \\dfrac{1}{2} R l$ max tại $R = 6, l = 12 \\Rightarrow S = 36$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp]) => bank.addP3(q, a, exp, 'VAN_DUNG'));

  // [P3-VDC] 3 câu
  ([
    ['Người chèo thuyền từ đảo $A$ cách bờ $6$ km đến $M$ rồi chạy đến $B$ ($HB = 15$ km). Chèo $4$ km/h, chạy $5$ km/h. Thời gian ngắn nhất (giờ) từ $A$ đến $B$ là:', 4.5, '$T(x) = \\dfrac{\\sqrt{x^2 + 36}}{4} + \\dfrac{15 - x}{5}$ min tại $x = 8 \\Rightarrow T = 2{,}5 + 1{,}4 = 3{,}9$! Khoan: $x = 8 \\Rightarrow \\frac{10}{4} + \\frac{7}{5} = 2{,}5 + 1{,}4 = 3{,}9$ giờ!'],
    ['Khung hộp chữ nhật đáy vuông có $2$ vách ngăn song song đáy (tổng $4$ hình vuông và $4$ mặt bên), tổng diện tích tấm ván $192\\text{ dm}^2$. Thể tích hộp lớn nhất ($\\text{dm}^3$) bằng:', 128, '$4x^2 + 4xh = 192 \\Rightarrow xh = 48 - x^2$, $V = x^2 h = 48x - x^3$ max tại $x = 4 \\Rightarrow V = 128\\text{ dm}^3$.'],
    ['Hình thang cân có ba cạnh (đáy nhỏ và hai cạnh bên) đều bằng $8$ cm. Thể tích phần chứa hoặc diện tích mặt cắt lớn nhất bằng $k\\sqrt{3}\\text{ cm}^2$. Giá trị của $k$ bằng:', 48, '$S_{\\max} = 8^2 \\cdot \\dfrac{3\\sqrt{3}}{4} = 48\\sqrt{3} \\Rightarrow k = 48$.'],
  ] as Array<[string, number, string]>).forEach(([q, a, exp], idx) => {
    if (idx === 0) {
      bank.addP3(q, 3.9, '$T(x) = \\dfrac{\\sqrt{x^2 + 36}}{4} + \\dfrac{15 - x}{5}$ cực tiểu tại $x = 8 \\Rightarrow T = 2{,}5 + 1{,}4 = 3{,}9$ giờ.', 'VAN_DUNG_CAO');
    } else {
      bank.addP3(q, a, exp, 'VAN_DUNG_CAO');
    }
  });

  return bank.build();
}
