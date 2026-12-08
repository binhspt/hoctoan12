export interface Chapter {
  id: number;
  code: string;
  title: string;
  orderIndex: number;
  description: string | null;
  lessons: Lesson[];
  totalQuestions: number;
}

export interface DifficultyStats {
  nhanBiet: number;
  thongHieu: number;
  vanDung: number;
  vanDungCao: number;
}

export interface Lesson {
  id: number;
  chapterId: number;
  lessonNumber: number;
  title: string;
  summary: string | null;
  orderIndex: number;
  questionCount: number;
  difficultyStats?: DifficultyStats;
  chapter?: {
    id: number;
    title: string;
    code: string;
  };
}

export type DifficultyLevel = 'NHAN_BIET' | 'THONG_HIEU' | 'VAN_DUNG' | 'VAN_DUNG_CAO';

export interface TrueFalseSubOption {
  label: 'a' | 'b' | 'c' | 'd';
  content: string;
  isCorrect: boolean; // true = Đúng, false = Sai
}

export interface Question {
  id: number;
  lessonId: number;
  part: number; // 1: Trắc nghiệm 4 lựa chọn, 2: Đúng/Sai 4 ý, 3: Trả lời ngắn
  content: string;
  optionA?: string | null;
  optionB?: string | null;
  optionC?: string | null;
  optionD?: string | null;
  correctAnswer?: string | null; // 'A' | 'B' | 'C' | 'D'
  subOptionsJson?: string | null; // JSON của TrueFalseSubOption[]
  shortAnswer?: string | null; // Đáp án số cho phần 3
  explanation: string | null;
  difficulty: DifficultyLevel | string;
  questionType: 'SINGLE_CHOICE' | 'TRUE_FALSE' | 'SHORT_ANSWER' | string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuizAttempt {
  id: number;
  score: number;
  totalQuestions: number;
  examType: 'LESSON' | 'STANDARD_22';
  scoreScale10?: string | null;
  timeSpentSeconds: number;
  completedAt: string;
  lessonTitle?: string;
  lessonNumber?: number;
  chapterTitle?: string;
  chapterCode?: string;
}

export interface QuizSubmissionResult {
  score: number;
  totalQuestions: number;
  scoreOnScale10: number;
  timeSpentSeconds: number;
  details: Array<{
    questionId: number;
    part: number;
    selected: any;
    correct: any;
    isCorrect: boolean;
    earnedScore?: number;
    maxScore?: number;
    explanation: string | null;
    subDetails?: Array<{
      label: string;
      content: string;
      selected: boolean;
      correct: boolean;
      isMatch: boolean;
    }>;
  }>;
  partScores?: {
    part1: number;
    part2: number;
    part3: number;
  };
  attemptId?: number;
}

export interface Standard22Exam {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  totalQuestions: 22;
  part1: Question[]; // 12 câu
  part2: Question[]; // 4 câu
  part3: Question[]; // 6 câu
}

export interface UserAttemptSummary {
  totalAttempts: number;
  averageScore: number;
  rankingScore: number;
  bestScore: number;
  lowestScore: number;
  totalTimeSeconds: number;
  rank: number | null;
  totalRankedMembers: number;
}

export interface LeaderboardEntry {
  rank: number;
  userId: number;
  displayName: string;
  photoURL: string | null;
  role: string;
  totalAttempts: number;
  averageScore: number;
  rankingScore: number;
  bestScore: number;
  totalTimeSeconds: number;
  lastAttemptAt: string | null;
  isCurrentUser: boolean;
}

export interface LeaderboardResponse {
  leaderboard: LeaderboardEntry[];
  totalMembers: number;
  currentUserEntry: LeaderboardEntry | null;
  minAttempts: number;
}

export type PeriodicExamSlug = 'giua-hk1' | 'cuoi-hk1' | 'giua-hk2' | 'cuoi-hk2';

export interface PeriodicScopeTopic {
  chapterTitle: string;
  lessons: string[];
  keyRequirements: string[];
}

export interface PeriodicMatrixRow {
  topic: string;
  nhanBiet: string;
  thongHieu: string;
  vanDung: string;
  vanDungCao: string;
  totalPoints: number;
}

export interface PeriodicEssayCriterion {
  id: string;
  stepDescription: string;
  points: number;
}

export interface PeriodicExamQuestion {
  id: string;
  number: number;
  part: 1 | 2 | 3;
  difficulty: DifficultyLevel;
  points: number;
  topicRef: string;
  isRealWorld?: boolean;
  content: string;
  optionA?: string;
  optionB?: string;
  optionC?: string;
  optionD?: string;
  correctAnswer?: 'A' | 'B' | 'C' | 'D';
  subOptions?: TrueFalseSubOption[];
  shortAnswer?: string;
  explanation?: string;
}

export interface PeriodicExamScope {
  overview: string;
  ppctNote: string;
  topics: PeriodicScopeTopic[];
  matrix: PeriodicMatrixRow[];
  cognitiveSummary: {
    nhanBiet: { points: number; percent: number; description: string };
    thongHieu: { points: number; percent: number; description: string };
    vanDung: { points: number; percent: number; description: string };
    vanDungCao: { points: number; percent: number; description: string };
  };
  scoringRules: Array<{
    part: string;
    count: string;
    maxPoints: number;
    rule: string;
  }>;
}

export interface PeriodicExamSummary {
  slug: PeriodicExamSlug;
  orderNumber: number;
  title: string;
  subtitle: string;
  semesterLabel: string;
  textbookRef: string;
  durationMinutes: number;
  totalPoints: number;
  totalQuestions: number;
  partBreakdown: {
    part1Count: number;
    part2Count: number;
    part3Count: number;
  };
  scope: PeriodicExamScope;
}

export interface PeriodicExamDetail extends PeriodicExamSummary {
  questions: PeriodicExamQuestion[];
}

export interface PeriodicExamGradedItem {
  questionId: string;
  number: number;
  part: 1 | 2 | 3;
  difficulty: DifficultyLevel;
  topicRef: string;
  content: string;
  maxPoints: number;
  earnedPoints: number;
  isCorrect: boolean;
  selected: any;
  correct: any;
  subDetails?: Array<{
    label: string;
    content: string;
    selected: boolean | undefined;
    correct: boolean;
    isMatch: boolean;
  }>;
  explanation: string;
}

export interface PeriodicExamSubmitResult {
  slug: PeriodicExamSlug;
  title: string;
  timeSpentSeconds: number;
  part1Score: number;
  part2Score: number;
  part3Score: number;
  totalScore: number;
  correctCount: number;
  totalQuestions: number;
  disqualified?: boolean;
  locked?: boolean;
  scored?: boolean;
  disqualificationReason?: string | null;
  exitViolations?: number;
  attemptId?: number | null;
  memberSummary?: UserAttemptSummary | null;
  details: PeriodicExamGradedItem[];
  scoringRules: PeriodicExamScope['scoringRules'];
}

export type QuestionReportReason = 'DISPLAY_ERROR' | 'WRONG_ANSWER' | 'TYPO_OR_LATEX' | 'OTHER';
export type QuestionReportStatus = 'OPEN' | 'RESOLVED' | 'DISMISSED';

export interface QuestionReport {
  id: number;
  questionId: number;
  lessonId: number | null;
  reporterUid: string;
  reporterEmail: string | null;
  reporterName: string | null;
  reasonType: QuestionReportReason;
  description: string | null;
  status: QuestionReportStatus;
  adminNote: string | null;
  resolvedBy: string | null;
  createdAt: string;
  resolvedAt: string | null;
  lessonTitle?: string | null;
  question?: Question | null;
}

