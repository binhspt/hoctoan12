import {
  PeriodicExamDetail,
  PeriodicExamGradedItem,
  PeriodicExamQuestion,
  PeriodicExamSlug,
  PeriodicExamSubmitResult,
  PeriodicExamSummary,
} from '../../types/math.ts';
import { midterm1Exam } from './midterm1.ts';
import { final1Exam } from './final1.ts';
import { midterm2Exam } from './midterm2.ts';
import { final2Exam } from './final2.ts';

export const PERIODIC_EXAMS: PeriodicExamDetail[] = [
  midterm1Exam,
  final1Exam,
  midterm2Exam,
  final2Exam,
];

const EXAM_BY_SLUG = new Map<PeriodicExamSlug, PeriodicExamDetail>(
  PERIODIC_EXAMS.map((exam) => [exam.slug, exam])
);

export function getPeriodicExamBySlug(slug: string): PeriodicExamDetail | null {
  return EXAM_BY_SLUG.get(slug as PeriodicExamSlug) || null;
}

export function getPeriodicExamSummaries(): PeriodicExamSummary[] {
  return PERIODIC_EXAMS.map(({ questions: _q, ...summary }) => summary);
}

// Trả về đề thi hoàn chỉnh nhưng ẩn đáp án, lời giải và biểu điểm trước khi học sinh nộp bài
export function getSanitizedPeriodicExam(slug: string): PeriodicExamDetail | null {
  const exam = getPeriodicExamBySlug(slug);
  if (!exam) return null;

  const sanitizedQuestions: PeriodicExamQuestion[] = exam.questions.map((q) => {
    const base: PeriodicExamQuestion = {
      id: q.id,
      number: q.number,
      part: q.part,
      difficulty: q.difficulty,
      points: q.points,
      topicRef: q.topicRef,
      isRealWorld: q.isRealWorld,
      content: q.content,
    };

    if (q.part === 1) {
      base.optionA = q.optionA;
      base.optionB = q.optionB;
      base.optionC = q.optionC;
      base.optionD = q.optionD;
    } else if (q.part === 2 && q.subOptions) {
      base.subOptions = q.subOptions.map((sub) => ({
        label: sub.label,
        content: sub.content,
        isCorrect: false, // Ẩn đáp án đúng khi đang làm bài
      }));
    }

    return base;
  });

  return {
    ...exam,
    questions: sanitizedQuestions,
  };
}

function normalizeShortNumber(raw: string): string {
  return raw.trim().replace(/\s+/g, '').replace(',', '.');
}

export function gradePeriodicExam(
  slug: string,
  userAnswers: {
    part1?: Record<string, string>;
    part2?: Record<string, Record<string, boolean>>;
    part3?: Record<string, string>;
  },
  timeSpentSeconds: number,
  options?: {
    disqualified?: boolean;
    disqualificationReason?: string;
    exitViolations?: number;
  }
): PeriodicExamSubmitResult {
  const exam = getPeriodicExamBySlug(slug);
  if (!exam) {
    throw new Error('Không tìm thấy chủ đề kiểm tra định kỳ');
  }

  let part1Score = 0;
  let part2Score = 0;
  let part3Score = 0;
  let correctCount = 0;

  const details: PeriodicExamGradedItem[] = exam.questions.map((q) => {
    if (q.part === 1) {
      const selected = String(userAnswers?.part1?.[q.id] || '').trim().toUpperCase();
      const isCorrect = Boolean(selected) && selected === q.correctAnswer;
      const earnedPoints = isCorrect ? q.points : 0;
      part1Score += earnedPoints;
      if (isCorrect) correctCount++;

      return {
        questionId: q.id,
        number: q.number,
        part: 1,
        difficulty: q.difficulty,
        topicRef: q.topicRef,
        content: q.content,
        maxPoints: q.points,
        earnedPoints,
        isCorrect,
        selected: selected || null,
        correct: q.correctAnswer,
        explanation: q.explanation || '',
      };
    }

    if (q.part === 2) {
      const subMap = userAnswers?.part2?.[q.id] || {};
      const subs = q.subOptions || [];
      let matchedCount = 0;
      const subDetails = subs.map((sub) => {
        const selectedVal = subMap[sub.label];
        const isMatch = typeof selectedVal === 'boolean' && selectedVal === sub.isCorrect;
        if (isMatch) matchedCount++;
        return {
          label: sub.label,
          content: sub.content,
          selected: selectedVal,
          correct: sub.isCorrect,
          isMatch,
        };
      });

      const earnedPoints =
        matchedCount === 4
          ? 1.0
          : matchedCount === 3
          ? 0.75
          : matchedCount === 2
          ? 0.5
          : matchedCount === 1
          ? 0.25
          : 0;
      part2Score += earnedPoints;
      const isCorrect = subs.length > 0 && matchedCount === subs.length;
      if (isCorrect) correctCount++;

      return {
        questionId: q.id,
        number: q.number,
        part: 2,
        difficulty: q.difficulty,
        topicRef: q.topicRef,
        content: q.content,
        maxPoints: q.points,
        earnedPoints,
        isCorrect,
        selected: subMap,
        correct: subs.map((s) => `${s.label}) ${s.isCorrect ? 'Đúng' : 'Sai'}`).join(' · '),
        subDetails,
        explanation: q.explanation || '',
      };
    }

    // Part 3: Short answer (0.5 điểm / câu)
    const rawSelected = String(userAnswers?.part3?.[q.id] || '').trim();
    const cleanUser = normalizeShortNumber(rawSelected);
    const cleanExpected = normalizeShortNumber(q.shortAnswer || '');
    const numUser = parseFloat(cleanUser);
    const numExpected = parseFloat(cleanExpected);

    let isCorrect = false;
    if (cleanUser && !Number.isNaN(numUser) && !Number.isNaN(numExpected)) {
      isCorrect = Math.abs(numUser - numExpected) < 0.005;
    } else if (cleanUser && cleanExpected) {
      isCorrect = cleanUser.toLowerCase() === cleanExpected.toLowerCase();
    }

    const earnedPoints = isCorrect ? q.points : 0;
    part3Score += earnedPoints;
    if (isCorrect) correctCount++;

    return {
      questionId: q.id,
      number: q.number,
      part: 3,
      difficulty: q.difficulty,
      topicRef: q.topicRef,
      content: q.content,
      maxPoints: q.points,
      earnedPoints,
      isCorrect,
      selected: rawSelected || null,
      correct: q.shortAnswer || '',
      explanation: q.explanation || '',
    };
  });

  const exitViolations = Number(options?.exitViolations) || 0;
  const isDisqualified = Boolean(options?.disqualified) || exitViolations >= 2;
  const disqualificationReason = isDisqualified
    ? options?.disqualificationReason ||
      'Hệ thống đã tự động khóa và hủy bài thi do thoát màn hình lần thứ 2. Bài thi không được tính điểm.'
    : null;

  if (isDisqualified) {
    return {
      slug: exam.slug,
      title: exam.title,
      timeSpentSeconds,
      part1Score: 0,
      part2Score: 0,
      part3Score: 0,
      totalScore: 0,
      correctCount: 0,
      totalQuestions: exam.questions.length,
      disqualified: true,
      locked: true,
      scored: false,
      disqualificationReason,
      exitViolations: exitViolations || 2,
      details: [],
      scoringRules: exam.scope.scoringRules,
    };
  }

  const round2 = (v: number) => Math.round(v * 100) / 100;
  const p1 = round2(part1Score);
  const p2 = round2(part2Score);
  const p3 = round2(part3Score);
  const totalScore = round2(p1 + p2 + p3);

  return {
    slug: exam.slug,
    title: exam.title,
    timeSpentSeconds,
    part1Score: p1,
    part2Score: p2,
    part3Score: p3,
    totalScore,
    correctCount,
    totalQuestions: exam.questions.length,
    disqualified: false,
    locked: false,
    scored: true,
    disqualificationReason: null,
    exitViolations,
    details,
    scoringRules: exam.scope.scoringRules,
  };
}
