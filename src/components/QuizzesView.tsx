import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Target, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { ModuleId, QuizQuestion } from '../types/study';

interface QuizzesViewProps {
  moduleFilter: 'all' | ModuleId;
  typeFilter: 'all' | 'mcq' | 'direct';
  missedOnly: boolean;
  quizAnswers: Record<string, { isCorrect: boolean; userAnswer: string }>;
  missedQuestionIds: string[];
  onChangeModuleFilter: (m: 'all' | ModuleId) => void;
  onChangeTypeFilter: (t: 'all' | 'mcq' | 'direct') => void;
  onToggleMissedOnly: (val: boolean) => void;
  onRecordAnswer: (questionId: string, isCorrect: boolean, userAnswer: string) => void;
  onJumpToLesson: (lessonId: string) => void;
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[–—-]/g, ' ')
    .replace(/[.,/#!$%^*;:{}=_`~()'’"“”]/g, '')
    .replace(/\s+/g, ' ');
}

export const QuizzesView: React.FC<QuizzesViewProps> = ({
  moduleFilter,
  typeFilter,
  missedOnly,
  quizAnswers,
  missedQuestionIds,
  onChangeModuleFilter,
  onChangeTypeFilter,
  onToggleMissedOnly,
  onRecordAnswer,
  onJumpToLesson,
}) => {
  const [identificationInputs, setIdentificationInputs] = useState<Record<string, string>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const typeCounts = useMemo(() => {
    const modItems = QUIZ_QUESTIONS.filter(
      (q) => moduleFilter === 'all' || q.moduleId === moduleFilter
    );
    return {
      all: modItems.length,
      direct: modItems.filter((q) => q.type === 'direct').length,
      mcq: modItems.filter((q) => q.type === 'mcq').length,
    };
  }, [moduleFilter]);

  const filteredQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      if (moduleFilter !== 'all' && q.moduleId !== moduleFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      if (missedOnly && !missedQuestionIds.includes(q.id)) return false;
      return true;
    });
  }, [moduleFilter, typeFilter, missedOnly, missedQuestionIds]);

  const handleMcqSelect = (q: QuizQuestion, idx: number) => {
    const isCorrect = idx === q.correctIndex;
    const label = q.options ? q.options[idx] : String(idx);
    onRecordAnswer(q.id, isCorrect, label);
    setRevealedIds((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleIdentificationSubmit = (q: QuizQuestion, e: React.FormEvent) => {
    e.preventDefault();
    const raw = identificationInputs[q.id] || '';
    if (!raw.trim()) return;
    const norm = normalizeText(raw);
    const accepted = (q.acceptedAnswers || []).map(normalizeText);
    const isCorrect = accepted.some(
      (ans) => norm === ans || (ans.length >= 5 && norm.includes(ans))
    );
    onRecordAnswer(q.id, isCorrect, raw.trim());
    setRevealedIds((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleRetryQuestion = (questionId: string) => {
    setRevealedIds((prev) => ({ ...prev, [questionId]: false }));
    setIdentificationInputs((prev) => ({ ...prev, [questionId]: '' }));
  };

  const answeredInSet = filteredQuestions.filter((q) => Boolean(quizAnswers[q.id])).length;
  const correctInSet = filteredQuestions.filter((q) => quizAnswers[q.id]?.isCorrect).length;

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4 sm:space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Identification Drills &amp; Concept Quizzes
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Active-recall identification prompts and close-distractor multiple-choice questions grounded in FPE 101 Modules 3–5.
            </p>
          </div>
          <div className="text-xs font-mono-tabular text-slate-600 dark:text-slate-400">
            Showing {filteredQuestions.length} items · {correctInSet}/{answeredInSet} correct in current filter
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          {/* Module Filter */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto no-scrollbar max-w-full">
            {(['all', 3, 4, 5] as const).map((m) => (
              <button
                key={String(m)}
                type="button"
                onClick={() => onChangeModuleFilter(m)}
                className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  moduleFilter === m
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {m === 'all' ? 'All Modules' : `Module ${m}`}
              </button>
            ))}
          </div>

          {/* Type Filter (Identification prioritized first) */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto no-scrollbar max-w-full">
            {(
              [
                { id: 'direct', label: `Identification (${typeCounts.direct})` },
                { id: 'mcq', label: `Multiple Choice (${typeCounts.mcq})` },
                { id: 'all', label: `All Types (${typeCounts.all})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTypeFilter(t.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  typeFilter === t.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Missed Only Toggle */}
          <button
            type="button"
            onClick={() => onToggleMissedOnly(!missedOnly)}
            className={`min-h-[42px] px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
              missedOnly
                ? 'bg-amber-600 border-amber-600 text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>Missed Only ({missedQuestionIds.length})</span>
          </button>
        </div>
      </section>

      {/* Empty State */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 sm:p-10 text-center space-y-3">
          <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {missedOnly ? 'No missed questions in this filter' : 'No matching questions'}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {missedOnly
              ? 'Great work—either you have cleared your missed items or have not missed any in this module yet.'
              : 'Try broadening your module or question-type filters.'}
          </p>
          {missedOnly && (
            <button
              type="button"
              onClick={() => onToggleMissedOnly(false)}
              className="min-h-[44px] px-4 py-2 rounded-lg text-xs font-medium bg-teal-700 text-white"
            >
              Show All Questions
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, index) => {
            const saved = quizAnswers[q.id];
            const showFeedback = Boolean(saved) || Boolean(revealedIds[q.id]);

            return (
              <section
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                    Q{index + 1} · Module {q.moduleId} · {q.topic} ·{' '}
                    {q.type === 'mcq' ? 'Multiple Choice' : 'Identification'}
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToLesson(q.lessonId)}
                    className="min-h-[36px] text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    Source Lesson →
                  </button>
                </div>

                <h3 className="text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {q.prompt}
                </h3>

                {/* MCQ Options */}
                {q.type === 'mcq' && q.options && (
                  <div className="grid grid-cols-1 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = saved?.userAnswer === opt;
                      const isCorrectOption = optIdx === q.correctIndex;

                      let btnStyle =
                        'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200';
                      if (showFeedback) {
                        if (isCorrectOption) {
                          btnStyle =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200';
                        } else if (isSelected && !saved?.isCorrect) {
                          btnStyle =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-950 dark:text-rose-200';
                        } else {
                          btnStyle =
                            'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleMcqSelect(q, optIdx)}
                          className={`min-h-[44px] w-full text-left px-3.5 sm:px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${btnStyle}`}
                        >
                          <span className="font-mono-tabular text-xs font-semibold mt-0.5 shrink-0">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span className="leading-relaxed">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Identification Form */}
                {q.type === 'direct' && (
                  <form
                    onSubmit={(e) => handleIdentificationSubmit(q, e)}
                    className="flex flex-col sm:flex-row gap-2.5"
                  >
                    <input
                      type="text"
                      value={identificationInputs[q.id] ?? (saved ? saved.userAnswer : '')}
                      onChange={(e) =>
                        setIdentificationInputs((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Type the exact term, theorist, law, or concept..."
                      className="min-h-[44px] flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      Check Answer
                    </button>
                  </form>
                )}

                {/* Feedback & Explanation */}
                {showFeedback && saved && (
                  <div
                    className={`rounded-lg border p-4 space-y-2 text-sm ${
                      saved.isCorrect
                        ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/25 text-emerald-950 dark:text-emerald-100'
                        : 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/25 text-rose-950 dark:text-rose-100'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-semibold">
                        {saved.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            <span>Correct</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                            <span>
                              Incorrect
                              {q.type === 'direct' && q.canonicalAnswer
                                ? ` · Answer: ${q.canonicalAnswer}`
                                : ''}
                            </span>
                          </>
                        )}
                      </div>

                      {q.type === 'direct' && (
                        <button
                          type="button"
                          onClick={() => handleRetryQuestion(q.id)}
                          className="text-xs font-medium flex items-center gap-1 opacity-80 hover:opacity-100 whitespace-nowrap shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Try Again</span>
                        </button>
                      )}
                    </div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      {q.explanation}
                    </p>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};
