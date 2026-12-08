import { db } from './index.ts';
import { chapters, questions, lessons, quizAttempts } from './schema.ts';
import { count } from 'drizzle-orm';
import { generateAllMath12Questions } from './generateMath10Bank.ts';

const CHAPTER_SEED_DATA = [
  {
    code: 'CH1',
    title: 'Chương I: Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số',
    orderIndex: 1,
    description:
      'Tính đơn điệu và cực trị của hàm số, giá trị lớn nhất – nhỏ nhất, đường tiệm cận, khảo sát sự biến thiên và vẽ đồ thị, ứng dụng đạo hàm vào bài toán thực tiễn.',
  },
  {
    code: 'CH2',
    title: 'Chương II: Vectơ và hệ trục tọa độ trong không gian',
    orderIndex: 2,
    description:
      'Vectơ trong không gian, các phép toán vectơ, hệ trục tọa độ Oxyz và biểu thức tọa độ của các phép toán vectơ.',
  },
  {
    code: 'CH3',
    title: 'Chương III: Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm',
    orderIndex: 3,
    description:
      'Khoảng biến thiên, khoảng tứ phân vị, phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm.',
  },
  {
    code: 'CH4',
    title: 'Chương IV: Nguyên hàm và tích phân',
    orderIndex: 4,
    description:
      'Nguyên hàm các hàm số cơ bản, tích phân xác định và ứng dụng hình học của tích phân tính diện tích hình phẳng, thể tích vật thể.',
  },
  {
    code: 'CH5',
    title: 'Chương V: Phương pháp tọa độ trong không gian',
    orderIndex: 5,
    description:
      'Phương trình mặt phẳng, phương trình đường thẳng trong không gian, công thức tính góc và phương trình mặt cầu.',
  },
  {
    code: 'CH6',
    title: 'Chương VI: Xác suất có điều kiện',
    orderIndex: 6,
    description:
      'Khái niệm xác suất có điều kiện, quy tắc nhân xác suất, công thức xác suất toàn phần và công thức Bayes.',
  },
];

const LESSON_SEED_DATA: Array<{
  chapterCode: string;
  lessonNumber: number;
  orderIndex: number;
  title: string;
  summary: string;
}> = [
  {
    chapterCode: 'CH1',
    lessonNumber: 1,
    orderIndex: 1,
    title: 'Tính đơn điệu và cực trị của hàm số',
    summary:
      'Xét tính đồng biến, nghịch biến dựa vào dấu đạo hàm; tìm điểm cực đại, cực tiểu của hàm số qua bảng biến thiên và đồ thị.',
  },
  {
    chapterCode: 'CH1',
    lessonNumber: 2,
    orderIndex: 2,
    title: 'Giá trị lớn nhất và giá trị nhỏ nhất của hàm số',
    summary:
      'Tìm GTLN, GTNN của hàm số trên đoạn [a; b] và trên khoảng bằng phương pháp đạo hàm, bảng biến thiên.',
  },
  {
    chapterCode: 'CH1',
    lessonNumber: 3,
    orderIndex: 3,
    title: 'Đường tiệm cận của đồ thị hàm số',
    summary:
      'Xác định tiệm cận đứng, tiệm cận ngang và tiệm cận xiên của đồ thị hàm số phân thức, hàm vô tỉ.',
  },
  {
    chapterCode: 'CH1',
    lessonNumber: 4,
    orderIndex: 4,
    title: 'Khảo sát sự biến thiên và vẽ đồ thị của hàm số',
    summary:
      'Sơ đồ khảo sát và nhận diện đồ thị hàm số bậc ba, hàm phân thức bậc nhất trên bậc nhất và bậc hai trên bậc nhất.',
  },
  {
    chapterCode: 'CH1',
    lessonNumber: 5,
    orderIndex: 5,
    title: 'Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn',
    summary:
      'Vận dụng đạo hàm và cực trị, GTLN – GTNN giải các bài toán tối ưu chi phí, lợi nhuận, thể tích, chuyển động và vật lí.',
  },
  {
    chapterCode: 'CH2',
    lessonNumber: 6,
    orderIndex: 6,
    title: 'Vectơ trong không gian',
    summary:
      'Khái niệm vectơ trong không gian, quy tắc ba điểm, quy tắc hình hộp, tích vectơ với một số và tích vô hướng trong không gian.',
  },
  {
    chapterCode: 'CH2',
    lessonNumber: 7,
    orderIndex: 7,
    title: 'Hệ trục tọa độ trong không gian',
    summary:
      'Hệ trục tọa độ Oxyz, tọa độ điểm, tọa độ vectơ, hình chiếu vuông góc và điểm đối xứng qua các mặt phẳng, trục tọa độ.',
  },
  {
    chapterCode: 'CH2',
    lessonNumber: 8,
    orderIndex: 8,
    title: 'Biểu thức tọa độ của các phép toán vectơ',
    summary:
      'Biểu thức tọa độ của tổng, hiệu, tích một số với vectơ, tọa độ trung điểm, trọng tâm, tích vô hướng và tích có hướng.',
  },
  {
    chapterCode: 'CH3',
    lessonNumber: 9,
    orderIndex: 9,
    title: 'Khoảng biến thiên và khoảng tứ phân vị',
    summary:
      'Cách tính khoảng biến thiên, các tứ phân vị Q1, Q2, Q3 và khoảng tứ phân vị ΔQ của mẫu số liệu ghép nhóm.',
  },
  {
    chapterCode: 'CH3',
    lessonNumber: 10,
    orderIndex: 10,
    title: 'Phương sai và độ lệch chuẩn',
    summary:
      'Công thức tính số trung bình, phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm; so sánh mức độ phân tán dữ liệu.',
  },
  {
    chapterCode: 'CH4',
    lessonNumber: 11,
    orderIndex: 11,
    title: 'Nguyên hàm',
    summary:
      'Khái niệm nguyên hàm, tính chất cơ bản và bảng nguyên hàm của các hàm số sơ cấp thường gặp.',
  },
  {
    chapterCode: 'CH4',
    lessonNumber: 12,
    orderIndex: 12,
    title: 'Tích phân',
    summary:
      'Định nghĩa tích phân xác định, công thức Newton–Leibniz, tính chất tuyến tính, cộng đoạn và ứng dụng thực tiễn.',
  },
  {
    chapterCode: 'CH4',
    lessonNumber: 13,
    orderIndex: 13,
    title: 'Ứng dụng hình học của tích phân',
    summary:
      'Tính diện tích hình phẳng giới hạn bởi các đường cong, thể tích vật thể và thể tích khối tròn xoay.',
  },
  {
    chapterCode: 'CH5',
    lessonNumber: 14,
    orderIndex: 14,
    title: 'Phương trình mặt phẳng',
    summary:
      'Vectơ pháp tuyến, phương trình tổng quát, phương trình đoạn chắn, vị trí tương đối và khoảng cách từ điểm đến mặt phẳng.',
  },
  {
    chapterCode: 'CH5',
    lessonNumber: 15,
    orderIndex: 15,
    title: 'Phương trình đường thẳng trong không gian',
    summary:
      'Vectơ chỉ phương, phương trình tham số, phương trình chính tắc, vị trí tương đối giữa hai đường thẳng và giao điểm với mặt phẳng.',
  },
  {
    chapterCode: 'CH5',
    lessonNumber: 16,
    orderIndex: 16,
    title: 'Công thức tính góc trong không gian',
    summary:
      'Công thức tính góc giữa hai đường thẳng, góc giữa đường thẳng và mặt phẳng, góc giữa hai mặt phẳng trong không gian Oxyz.',
  },
  {
    chapterCode: 'CH5',
    lessonNumber: 17,
    orderIndex: 17,
    title: 'Phương trình mặt cầu',
    summary:
      'Phương trình mặt cầu dạng chính tắc và khai triển, tìm tâm và bán kính, vị trí tương đối giữa mặt cầu với điểm và mặt phẳng.',
  },
  {
    chapterCode: 'CH6',
    lessonNumber: 18,
    orderIndex: 18,
    title: 'Xác suất có điều kiện',
    summary:
      'Định nghĩa xác suất có điều kiện P(A|B), công thức nhân xác suất, biến cố độc lập và sơ đồ hình cây.',
  },
  {
    chapterCode: 'CH6',
    lessonNumber: 19,
    orderIndex: 19,
    title: 'Công thức xác suất toàn phần và công thức Bayes',
    summary:
      'Công thức xác suất toàn phần, công thức Bayes và ứng dụng trong bài toán chẩn đoán y khoa, kiểm định chất lượng.',
  },
];

async function needsMath12Migration(): Promise<boolean> {
  const existingChapters = await db.select().from(chapters);
  const existingLessons = await db.select().from(lessons);

  if (existingChapters.length !== CHAPTER_SEED_DATA.length) return true;
  if (existingLessons.length !== LESSON_SEED_DATA.length) return true;

  const ch1 = existingChapters.find((c) => c.code === 'CH1');
  if (!ch1 || !ch1.title.includes('Ứng dụng đạo hàm')) return true;

  const l19 = existingLessons.find((l) => l.orderIndex === 19);
  if (!l19 || !l19.title.includes('Bayes')) return true;

  return false;
}

export async function ensureChaptersAndLessons(forceResetCurriculum = false) {
  if (forceResetCurriculum) {
    await db.transaction(async (tx) => {
      await tx.delete(quizAttempts);
      await tx.delete(questions);
      await tx.delete(lessons);
      await tx.delete(chapters);
    });
  }

  for (const ch of CHAPTER_SEED_DATA) {
    await db
      .insert(chapters)
      .values(ch)
      .onConflictDoNothing({ target: chapters.code });
  }

  const allChapters = await db.select().from(chapters);
  const chapterIdByCode = new Map<string, number>();
  for (const ch of allChapters) {
    chapterIdByCode.set(ch.code, ch.id);
  }

  const existingLessons = await db.select().from(lessons);
  const existingOrderSet = new Set(existingLessons.map((l) => l.orderIndex));

  const missingLessons = LESSON_SEED_DATA.filter((l) => !existingOrderSet.has(l.orderIndex)).map((l) => {
    const chapterId = chapterIdByCode.get(l.chapterCode);
    if (!chapterId) {
      throw new Error(`Missing chapter with code=${l.chapterCode}`);
    }
    return {
      chapterId,
      lessonNumber: l.lessonNumber,
      title: l.title,
      summary: l.summary,
      orderIndex: l.orderIndex,
    };
  });

  if (missingLessons.length > 0) {
    await db.insert(lessons).values(missingLessons);
  }

  return await db.select().from(lessons).orderBy(lessons.orderIndex);
}

export async function seedFullMath10Bank(options?: { forceReplace?: boolean }) {
  const migrationNeeded = await needsMath12Migration();
  const forceReplace = (options?.forceReplace ?? false) || migrationNeeded;

  const allLessons = await ensureChaptersAndLessons(migrationNeeded);
  if (!allLessons.length) {
    throw new Error('No lessons found in database after seeding chapters and lessons.');
  }

  const generated = generateAllMath12Questions();
  const [{ total }] = await db.select({ total: count() }).from(questions);
  if (!forceReplace && Number(total) >= generated.length) {
    console.log(`Toán 12 question bank already populated (${total} questions).`);
    return Number(total);
  }

  const lessonByOrder = new Map<number, number>();
  for (const l of allLessons) {
    lessonByOrder.set(l.orderIndex, l.id);
  }

  const rows = generated.map((q) => {
    const lessonId = lessonByOrder.get(q.lessonOrder);
    if (!lessonId) {
      throw new Error(`Missing lesson with order_index=${q.lessonOrder}`);
    }
    return {
      lessonId,
      part: q.part,
      questionType: q.questionType,
      content: q.content,
      optionA: q.optionA ?? null,
      optionB: q.optionB ?? null,
      optionC: q.optionC ?? null,
      optionD: q.optionD ?? null,
      correctAnswer: q.correctAnswer ?? null,
      subOptionsJson: q.subOptionsJson ?? null,
      shortAnswer: q.shortAnswer ?? null,
      explanation: q.explanation,
      difficulty: q.difficulty,
      createdBy: 'Hệ thống Toán 12 KNTT',
    };
  });

  await db.transaction(async (tx) => {
    if (forceReplace) {
      await tx.delete(quizAttempts);
    }
    if (forceReplace || Number(total) > 0) {
      await tx.delete(questions);
    }

    const BATCH_SIZE = 500;
    for (let i = 0; i < rows.length; i += BATCH_SIZE) {
      const batch = rows.slice(i, i + BATCH_SIZE);
      await tx.insert(questions).values(batch);
    }
  });

  console.log(`Successfully seeded ${rows.length} Toán 12 questions across ${allLessons.length} lessons.`);
  return rows.length;
}

let seedPromise: Promise<void> | null = null;
let seedCompleted = false;

export async function ensureDatabaseSeeded(): Promise<void> {
  if (seedCompleted) return;
  if (!seedPromise) {
    seedPromise = (async () => {
      try {
        await seedFullMath10Bank({ forceReplace: false });
        seedCompleted = true;
      } catch (err) {
        console.error('Error seeding Toán 12 question bank:', err);
        seedPromise = null;
      }
    })();
  }
  await seedPromise;
}

export async function seedStandard22Questions() {
  await ensureDatabaseSeeded();
}
