import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

// Bảng người dùng (Đồng bộ từ Firebase Auth UID)
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  displayName: text('display_name'),
  photoURL: text('photo_url'),
  role: text('role').default('student'), // 'admin' | 'teacher' | 'student'
  createdAt: timestamp('created_at').defaultNow(),
});

// Bảng chương Toán lớp 12
export const chapters = pgTable('chapters', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(), // CH1, CH2, CH3, CH4, CH5, CH6
  title: text('title').notNull(),
  orderIndex: integer('order_index').notNull(),
  description: text('description'),
  createdAt: timestamp('created_at').defaultNow(),
});

// Bảng bài học theo từng chương Toán lớp 12
export const lessons = pgTable('lessons', {
  id: serial('id').primaryKey(),
  chapterId: integer('chapter_id')
    .references(() => chapters.id)
    .notNull(),
  lessonNumber: integer('lesson_number').notNull(),
  title: text('title').notNull(),
  summary: text('summary'),
  orderIndex: integer('order_index').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// Bảng ngân hàng câu hỏi trắc nghiệm hỗ trợ đầy đủ 3 Phần chuẩn Bộ GD&ĐT từ 2025:
// Phần 1: Trắc nghiệm 4 phương án (12 câu)
// Phần 2: Trắc nghiệm Đúng/Sai (4 câu, mỗi câu 4 ý a, b, c, d)
// Phần 3: Trắc nghiệm Trả lời ngắn (6 câu, điền số)
export const questions = pgTable('questions', {
  id: serial('id').primaryKey(),
  lessonId: integer('lesson_id')
    .references(() => lessons.id)
    .notNull(),
  part: integer('part').default(1), // 1 | 2 | 3
  content: text('content').notNull(), // Nội dung câu hỏi (hỗ trợ công thức Toán LaTeX)
  optionA: text('option_a'), // Cho phần 1
  optionB: text('option_b'),
  optionC: text('option_c'),
  optionD: text('option_d'),
  correctAnswer: text('correct_answer'), // 'A'|'B'|'C'|'D' cho phần 1
  subOptionsJson: text('sub_options_json'), // JSON array các ý a, b, c, d cho Phần 2: [{"label":"a","content":"...","isCorrect":true}, ...]
  shortAnswer: text('short_answer'), // Đáp án số cho Phần 3 (ví dụ: "4.5" hoặc "-2")
  explanation: text('explanation'), // Lời giải chi tiết
  difficulty: text('difficulty').default('THONG_HIEU'), // 'NHAN_BIET' | 'THONG_HIEU' | 'VAN_DUNG' | 'VAN_DUNG_CAO'
  questionType: text('question_type').default('SINGLE_CHOICE'), // 'SINGLE_CHOICE' | 'TRUE_FALSE' | 'SHORT_ANSWER'
  createdBy: text('created_by').default('system'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Bảng kết quả làm bài trắc nghiệm của học sinh
export const quizAttempts = pgTable('quiz_attempts', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  lessonId: integer('lesson_id').references(() => lessons.id),
  examType: text('exam_type').default('LESSON'), // 'LESSON' | 'STANDARD_22'
  score: integer('score').notNull(), // Số câu đúng
  totalQuestions: integer('total_questions').notNull(),
  scoreScale10: text('score_scale_10'), // Điểm số thang 10 (ví dụ "8.5")
  timeSpentSeconds: integer('time_spent_seconds').notNull(),
  answersJson: text('answers_json').notNull(), // JSON lưu chi tiết bài làm
  completedAt: timestamp('completed_at').defaultNow(),
});

// Bảng báo cáo lỗi câu hỏi từ học sinh gửi tới Quản trị viên
export const questionReports = pgTable('question_reports', {
  id: serial('id').primaryKey(),
  questionId: integer('question_id')
    .references(() => questions.id, { onDelete: 'cascade' })
    .notNull(),
  lessonId: integer('lesson_id').references(() => lessons.id, { onDelete: 'set null' }),
  reporterUid: text('reporter_uid').notNull(),
  reporterEmail: text('reporter_email'),
  reporterName: text('reporter_name'),
  reasonType: text('reason_type').notNull(), // 'DISPLAY_ERROR' | 'WRONG_ANSWER' | 'TYPO_OR_LATEX' | 'OTHER'
  description: text('description'),
  status: text('status').default('OPEN').notNull(), // 'OPEN' | 'RESOLVED' | 'DISMISSED'
  adminNote: text('admin_note'),
  resolvedBy: text('resolved_by'),
  createdAt: timestamp('created_at').defaultNow(),
  resolvedAt: timestamp('resolved_at'),
});

// Quan hệ bảng
export const usersRelations = relations(users, ({ many }) => ({
  quizAttempts: many(quizAttempts),
}));

export const chaptersRelations = relations(chapters, ({ many }) => ({
  lessons: many(lessons),
}));

export const lessonsRelations = relations(lessons, ({ one, many }) => ({
  chapter: one(chapters, {
    fields: [lessons.chapterId],
    references: [chapters.id],
  }),
  questions: many(questions),
  quizAttempts: many(quizAttempts),
  questionReports: many(questionReports),
}));

export const questionsRelations = relations(questions, ({ one, many }) => ({
  lesson: one(lessons, {
    fields: [questions.lessonId],
    references: [lessons.id],
  }),
  reports: many(questionReports),
}));

export const quizAttemptsRelations = relations(quizAttempts, ({ one }) => ({
  user: one(users, {
    fields: [quizAttempts.userId],
    references: [users.id],
  }),
  lesson: one(lessons, {
    fields: [quizAttempts.lessonId],
    references: [lessons.id],
  }),
}));

export const questionReportsRelations = relations(questionReports, ({ one }) => ({
  question: one(questions, {
    fields: [questionReports.questionId],
    references: [questions.id],
  }),
  lesson: one(lessons, {
    fields: [questionReports.lessonId],
    references: [lessons.id],
  }),
}));
