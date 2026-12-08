import React, { useState } from 'react';
import { Chapter, Question, TrueFalseSubOption } from '../types/math.ts';
import { MathView } from './MathView.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { X, Save, Eye, Check, AlertCircle, PlusCircle, Sparkles, Layers } from 'lucide-react';

interface QuestionEditorModalProps {
  chapters: Chapter[];
  question?: Question | null;
  defaultLessonId?: number;
  userRole?: 'admin' | 'student';
  onClose: () => void;
  onSaved: () => void;
}

export const QuestionEditorModal: React.FC<QuestionEditorModalProps> = ({
  chapters,
  question,
  defaultLessonId,
  userRole = 'student',
  onClose,
  onSaved,
}) => {
  const { getIdToken } = useAuth();

  const initialLessonId =
    question?.lessonId ||
    defaultLessonId ||
    (chapters[0]?.lessons[0]?.id ?? 1);

  const [lessonId, setLessonId] = useState<number>(initialLessonId);
  const [part, setPart] = useState<1 | 2 | 3>((question?.part as any) || 1);
  const [content, setContent] = useState(question?.content || '');

  // Cho Phần 1
  const [optionA, setOptionA] = useState(question?.optionA || '');
  const [optionB, setOptionB] = useState(question?.optionB || '');
  const [optionC, setOptionC] = useState(question?.optionC || '');
  const [optionD, setOptionD] = useState(question?.optionD || '');
  const [correctAnswer, setCorrectAnswer] = useState(question?.correctAnswer || 'A');

  // Cho Phần 2 (Đúng / Sai)
  const [subOptions, setSubOptions] = useState<TrueFalseSubOption[]>(() => {
    if (question?.subOptionsJson) {
      try {
        return typeof question.subOptionsJson === 'string'
          ? JSON.parse(question.subOptionsJson)
          : question.subOptionsJson;
      } catch {
        // fallback
      }
    }
    return [
      { label: 'a', content: '', isCorrect: true },
      { label: 'b', content: '', isCorrect: true },
      { label: 'c', content: '', isCorrect: true },
      { label: 'd', content: '', isCorrect: false },
    ];
  });

  // Cho Phần 3 (Trả lời ngắn)
  const [shortAnswer, setShortAnswer] = useState(question?.shortAnswer || '');

  const [difficulty, setDifficulty] = useState(question?.difficulty || 'THONG_HIEU');
  const [explanation, setExplanation] = useState(question?.explanation || '');

  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubOptionChange = (index: number, field: 'content' | 'isCorrect', val: any) => {
    setSubOptions((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: val };
      return copy;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!content.trim()) {
      setError('Vui lòng nhập nội dung đề bài câu hỏi');
      return;
    }

    if (part === 1) {
      if (!optionA.trim() || !optionB.trim() || !optionC.trim() || !optionD.trim()) {
        setError('Phần 1 yêu cầu nhập đủ 4 phương án A, B, C, D');
        return;
      }
    } else if (part === 2) {
      const missing = subOptions.some((s) => !s.content.trim());
      if (missing) {
        setError('Phần 2 yêu cầu điền đầy đủ nội dung cho cả 4 ý a, b, c, d');
        return;
      }
    } else if (part === 3) {
      if (!shortAnswer.trim()) {
        setError('Phần 3 yêu cầu nhập đáp án ngắn (dạng số)');
        return;
      }
    }

    try {
      setSaving(true);
      const token = await getIdToken();
      if (!token) {
        throw new Error('Bạn cần đăng nhập bằng tài khoản Quản trị viên để lưu câu hỏi.');
      }

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      };

      const payload = {
        lessonId: Number(lessonId),
        part,
        content,
        optionA: part === 1 ? optionA : null,
        optionB: part === 1 ? optionB : null,
        optionC: part === 1 ? optionC : null,
        optionD: part === 1 ? optionD : null,
        correctAnswer: part === 1 ? correctAnswer : null,
        subOptionsJson: part === 2 ? JSON.stringify(subOptions) : null,
        shortAnswer: part === 3 ? shortAnswer : null,
        difficulty,
        explanation,
      };

      const url = question ? `/api/questions/${question.id}` : '/api/questions';
      const method = question ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers,
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Lỗi khi lưu câu hỏi vào cơ sở dữ liệu');
      }

      onSaved();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Lỗi lưu câu hỏi');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              {question ? <Save className="w-4 h-4" /> : <PlusCircle className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-800">
                  {question ? 'Chỉnh sửa câu hỏi trắc nghiệm' : 'Thêm câu hỏi mới (Quyền Quản trị viên)'}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                  Admin
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Lưu trữ trực tiếp vào cơ sở dữ liệu Cloud SQL PostgreSQL theo chuẩn 2025
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPreviewMode(!previewMode)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                previewMode
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {previewMode ? 'Sửa đề bài' : 'Xem trước LaTeX'}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/60"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 flex items-start gap-2.5 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Chọn Loại câu hỏi theo chuẩn 2025: Phần I, II hoặc III */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Định dạng câu hỏi theo cấu trúc chuẩn Bộ GD&ĐT 2025:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setPart(1)}
                className={`p-3 rounded-xl border text-left transition ${
                  part === 1
                    ? 'bg-indigo-50 border-indigo-600 ring-2 ring-indigo-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-bold text-indigo-900">Phần I: 4 Lựa chọn</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Chọn 1 đáp án A, B, C hoặc D</div>
              </button>

              <button
                type="button"
                onClick={() => setPart(2)}
                className={`p-3 rounded-xl border text-left transition ${
                  part === 2
                    ? 'bg-indigo-50 border-indigo-600 ring-2 ring-indigo-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-bold text-indigo-900">Phần II: Đúng / Sai</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Gồm 4 ý a, b, c, d</div>
              </button>

              <button
                type="button"
                onClick={() => setPart(3)}
                className={`p-3 rounded-xl border text-left transition ${
                  part === 3
                    ? 'bg-indigo-50 border-indigo-600 ring-2 ring-indigo-200'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-bold text-indigo-900">Phần III: Trả lời ngắn</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Điền kết quả dạng số</div>
              </button>
            </div>
          </div>

          {/* Chọn Bài học & Độ khó */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Bài học thuộc chương trình Toán 12 *
              </label>
              <select
                value={lessonId}
                onChange={(e) => setLessonId(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              >
                {chapters.map((chap) => (
                  <optgroup key={chap.id} label={chap.title}>
                    {chap.lessons.map((les) => (
                      <option key={les.id} value={les.id}>
                        {les.title}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Mức độ nhận thức *
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              >
                <option value="NHAN_BIET">Nhận biết</option>
                <option value="THONG_HIEU">Thông hiểu</option>
                <option value="VAN_DUNG">Vận dụng</option>
                <option value="VAN_DUNG_CAO">Vận dụng cao</option>
              </select>
            </div>
          </div>

          {/* Nội dung câu hỏi */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Đề bài câu hỏi (Hỗ trợ công thức Toán LaTeX: $...$ hoặc $$...$$) *
              </label>
              <span className="text-xs text-indigo-600 font-mono">Ví dụ: Cho hàm số $y = x^2 - 4x + 3$</span>
            </div>

            {previewMode ? (
              <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/30 min-h-[90px] text-slate-800">
                {content ? <MathView content={content} /> : <span className="text-slate-400 italic">Chưa nhập nội dung</span>}
              </div>
            ) : (
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={3}
                placeholder="Nhập đề bài câu hỏi..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-hidden font-mono leading-relaxed"
                required
              />
            )}
          </div>

          {/* Form input tương ứng từng Phần */}
          {part === 1 && (
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                4 Phương án trả lời (Chọn radio để đánh dấu đáp án đúng) *
              </label>

              {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                const val = opt === 'A' ? optionA : opt === 'B' ? optionB : opt === 'C' ? optionC : optionD;
                const setVal = opt === 'A' ? setOptionA : opt === 'B' ? setOptionB : opt === 'C' ? setOptionC : setOptionD;
                const isCorrect = correctAnswer === opt;

                return (
                  <div
                    key={opt}
                    className={`flex items-start gap-3 p-3 rounded-xl border transition ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-300 ring-1 ring-emerald-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <label className="flex items-center gap-2 cursor-pointer mt-2 shrink-0">
                      <input
                        type="radio"
                        name="correctAnswer"
                        value={opt}
                        checked={isCorrect}
                        onChange={() => setCorrectAnswer(opt)}
                        className="w-4 h-4 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span
                        className={`w-6 h-6 rounded-md font-bold text-xs flex items-center justify-center ${
                          isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {opt}
                      </span>
                    </label>

                    <div className="flex-1">
                      {previewMode ? (
                        <div className="py-1 text-sm text-slate-800">
                          {val ? <MathView content={val} /> : <span className="text-slate-400 italic">Trống</span>}
                        </div>
                      ) : (
                        <input
                          type="text"
                          value={val}
                          onChange={(e) => setVal(e.target.value)}
                          placeholder={`Nội dung phương án ${opt} (vd: $x = 2$, $[-1; 3]$...)`}
                          className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-hidden font-mono"
                          required={part === 1}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {part === 2 && (
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                4 Ý hỏi a), b), c), d) và chọn tính Đúng hoặc Sai cho mỗi ý:
              </label>

              {subOptions.map((sub, idx) => (
                <div key={sub.label} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs uppercase px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800">
                      Ý {sub.label})
                    </span>

                    <div className="flex items-center gap-3 text-xs font-bold">
                      <label className="flex items-center gap-1.5 cursor-pointer text-emerald-700">
                        <input
                          type="radio"
                          name={`isCorrect_${sub.label}`}
                          checked={sub.isCorrect === true}
                          onChange={() => handleSubOptionChange(idx, 'isCorrect', true)}
                          className="text-emerald-600"
                        />
                        Đúng
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer text-rose-700">
                        <input
                          type="radio"
                          name={`isCorrect_${sub.label}`}
                          checked={sub.isCorrect === false}
                          onChange={() => handleSubOptionChange(idx, 'isCorrect', false)}
                          className="text-rose-600"
                        />
                        Sai
                      </label>
                    </div>
                  </div>

                  {previewMode ? (
                    <div className="text-sm text-slate-800">
                      {sub.content ? <MathView content={sub.content} /> : <span className="text-slate-400 italic">Trống</span>}
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={sub.content}
                      onChange={(e) => handleSubOptionChange(idx, 'content', e.target.value)}
                      placeholder={`Nội dung ý ${sub.label}) (ví dụ: Tập nghiệm của bất phương trình là $[1; 3]$)`}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                      required={part === 2}
                    />
                  )}
                </div>
              ))}
            </div>
          )}

          {part === 3 && (
            <div className="space-y-2 p-4 rounded-xl border border-indigo-200 bg-indigo-50/30">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Đáp án ngắn chính xác (Nhập số nguyên hoặc số thập phân/phân số):
              </label>
              <input
                type="text"
                value={shortAnswer}
                onChange={(e) => setShortAnswer(e.target.value)}
                placeholder="Ví dụ: 3 hoặc 0.5 hoặc -12"
                className="w-full max-w-xs px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-mono font-bold text-base focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                required={part === 3}
              />
              <p className="text-xs text-slate-500">Hệ thống sẽ tự động so sánh số khi học sinh nộp bài.</p>
            </div>
          )}

          {/* Lời giải chi tiết */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Lời giải chi tiết & Phương pháp giải (Tùy chọn)
            </label>
            {previewMode ? (
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 min-h-[60px] text-sm text-slate-700">
                {explanation ? <MathView content={explanation} /> : <span className="text-slate-400 italic">Chưa có lời giải</span>}
              </div>
            ) : (
              <textarea
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                rows={3}
                placeholder="Nhập các bước biến đổi, công thức áp dụng và giải thích vì sao chọn đáp án đúng..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-hidden font-mono"
              />
            )}
          </div>

          {/* Submit buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-medium text-sm transition"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition disabled:opacity-50"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Đang lưu PostgreSQL...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  {question ? 'Lưu thay đổi' : 'Thêm vào ngân hàng'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuestionEditorModal;
