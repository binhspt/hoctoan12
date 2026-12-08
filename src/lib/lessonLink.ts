import { Chapter, Lesson } from '../types/math.ts';

export function buildLessonShareUrl(lesson: Lesson): string {
  if (typeof window === 'undefined') {
    return `?bai=${lesson.lessonNumber}`;
  }
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('bai', String(lesson.lessonNumber));
  return url.toString();
}

export function findLessonFromCurrentUrl(chapters: Chapter[]): Lesson | null {
  if (typeof window === 'undefined' || !chapters.length) return null;

  const params = new URLSearchParams(window.location.search);
  const baiParam = params.get('bai') || params.get('lesson') || params.get('lessonNumber');
  const lessonIdParam = params.get('lessonId');

  // Hỗ trợ thêm đường dẫn dạng /bai/8
  let pathBai: string | null = null;
  const pathMatch = window.location.pathname.match(/\/bai\/(\d+)\/?$/i);
  if (pathMatch) {
    pathBai = pathMatch[1];
  }

  const targetNum = baiParam || pathBai;
  const allLessons = chapters.flatMap((c) => c.lessons);

  if (targetNum) {
    const parsed = Number(targetNum);
    if (!Number.isNaN(parsed) && parsed > 0) {
      const byNum = allLessons.find(
        (l) => l.lessonNumber === parsed || l.orderIndex === parsed
      );
      if (byNum) return byNum;
    }
  }

  if (lessonIdParam) {
    const parsedId = Number(lessonIdParam);
    if (!Number.isNaN(parsedId) && parsedId > 0) {
      const byId = allLessons.find((l) => l.id === parsedId);
      if (byId) return byId;
    }
  }

  return null;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

const VALID_PERIODIC_SLUGS = ['giua-hk1', 'cuoi-hk1', 'giua-hk2', 'cuoi-hk2'] as const;

export function buildPeriodicShareUrl(slug: string): string {
  if (typeof window === 'undefined') {
    return `?kiem-tra=${slug}`;
  }
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('kiem-tra', slug);
  return url.toString();
}

export function findPeriodicSlugFromCurrentUrl(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('kiem-tra') || params.get('exam');
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  return (VALID_PERIODIC_SLUGS as readonly string[]).includes(normalized) ? normalized : null;
}

