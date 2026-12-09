import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Eye,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Target,
  XCircle,
} from 'lucide-react';
import { QUICK_SHEET_GROUPS } from '../data/quickSheetDefinitions';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { ModuleId, QuizQuestion } from '../types/study';
import {
  QUICK_SHEET_QUIZ_QUESTIONS,
  SheetQuizQuestion,
  gradeSheetQuizAnswer,
} from '../utils/quickSheetQuiz';

interface QuizzesViewProps {
  moduleFilter: 'all' | ModuleId;
  typeFilter: 'all' | 'mcq' | 'direct' | 'sheet';
  missedOnly: boolean;
  quizAnswers: Record<string, { isCorrect: boolean; userAnswer: string }>;
  missedQuestionIds: string[];
  onChangeModuleFilter: (m: 'all' | ModuleId) => void;
  onChangeTypeFilter: (t: 'all' | 'mcq' | 'direct' | 'sheet') => void;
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

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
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

  // Sheet Quiz-specific study controls
  const [sheetLessonFilter, setSheetLessonFilter] = useState<string>('all');
  const [sheetPromptMode, setSheetPromptMode] = useState<'detailed' | 'short'>('detailed');
  const [sheetShuffledIds, setSheetShuffledIds] = useState<string[] | null>(null);
  const [sheetHintIds, setSheetHintIds] = useState<Record<string, boolean>>({});

  const typeCounts = useMemo(() => {
    const modItems = QUIZ_QUESTIONS.filter(
      (q) => moduleFilter === 'all' || q.moduleId === moduleFilter
    );
    const modSheetItems = QUICK_SHEET_QUIZ_QUESTIONS.filter(
      (sq) => moduleFilter === 'all' || sq.moduleId === moduleFilter
    );
    return {
      all: modItems.length,
      direct: modItems.filter((q) => q.type === 'direct').length,
      mcq: modItems.filter((q) => q.type === 'mcq').length,
      sheet: modSheetItems.length,
    };
  }, [moduleFilter]);

  const availableSheetLessons = useMemo(() => {
    return QUICK_SHEET_GROUPS.filter(
      (g) => moduleFilter === 'all' || g.moduleId === moduleFilter
    );
  }, [moduleFilter]);

  // Reset lesson filter if active module no longer includes selected lesson
  const effectiveSheetLessonFilter = useMemo(() => {
    if (sheetLessonFilter === 'all') return 'all';
    const exists = availableSheetLessons.some((g) => g.lessonId === sheetLessonFilter);
    return exists ? sheetLessonFilter : 'all';
  }, [sheetLessonFilter, availableSheetLessons]);

  const filteredQuestions = useMemo(() => {
    if (typeFilter === 'sheet') return [];
    return QUIZ_QUESTIONS.filter((q) => {
      if (moduleFilter !== 'all' && q.moduleId !== moduleFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      if (missedOnly && !missedQuestionIds.includes(q.id)) return false;
      return true;
    });
  }, [moduleFilter, typeFilter, missedOnly, missedQuestionIds]);

  const filteredSheetQuestions = useMemo(() => {
    if (typeFilter !== 'sheet') return [];
    const base = QUICK_SHEET_QUIZ_QUESTIONS.filter((sq) => {
      if (moduleFilter !== 'all' && sq.moduleId !== moduleFilter) return false;
      if (effectiveSheetLessonFilter !== 'all' && sq.lessonId !== effectiveSheetLessonFilter) {
        return false;
      }
      if (missedOnly && !missedQuestionIds.includes(sq.id)) return false;
      return true;
    });

    if (!sheetShuffledIds) return base;
    const rankMap = new Map(sheetShuffledIds.map((id, idx) => [id, idx]));
    return [...base].sort((a, b) => (rankMap.get(a.id) ?? 0) - (rankMap.get(b.id) ?? 0));
  }, [
    typeFilter,
    moduleFilter,
    effectiveSheetLessonFilter,
    missedOnly,
    missedQuestionIds,
    sheetShuffledIds,
  ]);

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

  const handleSheetSubmit = (sq: SheetQuizQuestion, e: React.FormEvent) => {
    e.preventDefault();
    const raw = identificationInputs[sq.id] || '';
    if (!raw.trim()) return;
    const isCorrect = gradeSheetQuizAnswer(raw, sq);
    onRecordAnswer(sq.id, isCorrect, raw.trim());
    setRevealedIds((prev) => ({ ...prev, [sq.id]: true }));
  };

  const handleSheetReveal = (sq: SheetQuizQuestion) => {
    const typed = (identificationInputs[sq.id] || '').trim();
    onRecordAnswer(sq.id, false, typed || '(Revealed)');
    setRevealedIds((prev) => ({ ...prev, [sq.id]: true }));
  };

  const handleRetryQuestion = (questionId: string) => {
    setRevealedIds((prev) => ({ ...prev, [questionId]: false }));
    setIdentificationInputs((prev) => ({ ...prev, [questionId]: '' }));
  };

  const handleToggleShuffleSheet = () => {
    if (sheetShuffledIds) {
      setSheetShuffledIds(null);
    } else {
      const shuffled = shuffleArray(QUICK_SHEET_QUIZ_QUESTIONS.map((q) => q.id));
      setSheetShuffledIds(shuffled);
    }
  };

  const activeItems = typeFilter === 'sheet' ? filteredSheetQuestions : filteredQuestions;
  const answeredInSet = activeItems.filter((item) => Boolean(quizAnswers[item.id])).length;
  const correctInSet = activeItems.filter((item) => quizAnswers[item.id]?.isCorrect).length;

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4 sm:space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {typeFilter === 'sheet'
                ? 'Quick Sheet Definition Quiz'
                : 'Identification Drills & Concept Quizzes'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {typeFilter === 'sheet'
                ? 'Every term and sub-item from the Quick Sheet presented by its definition—type the matching concept, theorist, law, or milestone.'
                : 'Active-recall identification prompts and close-distractor multiple-choice questions grounded in FPE 101 Modules 3–5.'}
            </p>
          </div>
          <div className="text-xs font-mono-tabular text-slate-600 dark:text-slate-400">
            Showing {activeItems.length} items · {correctInSet}/{answeredInSet} correct in current filter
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

          {/* Type Filter (Identification, MCQ, Sheet Quiz, All) */}
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-x-auto no-scrollbar max-w-full">
            {(
              [
                { id: 'direct', label: `Identification (${typeCounts.direct})` },
                { id: 'mcq', label: `Multiple Choice (${typeCounts.mcq})` },
                { id: 'sheet', label: `Sheet Quiz (${typeCounts.sheet})` },
                { id: 'all', label: `All Types (${typeCounts.all})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTypeFilter(t.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  typeFilter === t.id
                    ? t.id === 'sheet'
                      ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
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

        {/* Sheet Quiz Extra Controls: Lesson Filter, Definition Style, Shuffle */}
        {typeFilter === 'sheet' && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="sheet-lesson-select" className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Lesson:
              </label>
              <select
                id="sheet-lesson-select"
                value={effectiveSheetLessonFilter}
                onChange={(e) => setSheetLessonFilter(e.target.value)}
                className="min-h-[38px] max-w-full sm:max-w-xs px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
              >
                <option value="all">
                  All {availableSheetLessons.length} Lessons
                </option>
                {availableSheetLessons.map((g) => (
                  <option key={g.lessonId} value={g.lessonId}>
                    Mod {g.moduleId} · L{g.lessonNumber}: {g.lessonTitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Definition prompt length"
                className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800"
              >
                <button
                  type="button"
                  onClick={() => setSheetPromptMode('detailed')}
                  className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    sheetPromptMode === 'detailed'
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  Full Definition
                </button>
                <button
                  type="button"
                  onClick={() => setSheetPromptMode('short')}
                  className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    sheetPromptMode === 'short'
                      ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  Short Summary
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleShuffleSheet}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                  sheetShuffledIds
                    ? 'bg-teal-700 dark:bg-teal-600 border-teal-700 dark:border-teal-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{sheetShuffledIds ? 'Shuffled' : 'Shuffle Order'}</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Empty State */}
      {activeItems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 sm:p-10 text-center space-y-3">
          <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {missedOnly ? 'No missed questions in this filter' : 'No matching questions'}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {missedOnly
              ? 'Great work—either you have cleared your missed items or have not missed any in this module yet.'
              : 'Try broadening your module, lesson, or question-type filters.'}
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
      ) : typeFilter === 'sheet' ? (
        /* Sheet Quiz Cards */
        <div className="space-y-4">
          {filteredSheetQuestions.map((sq, index) => {
            const saved = quizAnswers[sq.id];
            const showFeedback = Boolean(saved) || Boolean(revealedIds[sq.id]);
            const showHint = Boolean(sheetHintIds[sq.id]);
            const definitionPrompt =
              sheetPromptMode === 'short' ? sq.definitionShort : sq.definitionDetailed;

            return (
              <section
                key={sq.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                    SQ{index + 1} · Module {sq.moduleId} · Lesson {sq.lessonNumber}:{' '}
                    {sq.lessonTitle}
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToLesson(sq.lessonId)}
                    className="min-h-[36px] text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    Lesson {sq.lessonNumber} →
                  </button>
                </div>

                {sq.parentTopic && (
                  <div className="text-xs font-medium text-teal-800 dark:text-teal-300">
                    Topic: {sq.parentTopic}
                  </div>
                )}

                <h3 className="text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {definitionPrompt}
                </h3>

                {showHint && !showFeedback && (
                  <div className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 rounded-lg px-3 py-2">
                    {sq.hint}
                  </div>
                )}

                <form
                  onSubmit={(e) => handleSheetSubmit(sq, e)}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="text"
                    value={identificationInputs[sq.id] ?? (saved ? saved.userAnswer : '')}
                    onChange={(e) =>
                      setIdentificationInputs((prev) => ({ ...prev, [sq.id]: e.target.value }))
                    }
                    placeholder="Identify the term, scholar, date, or concept..."
                    className="min-h-[44px] flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="submit"
                      className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      Check Answer
                    </button>
                    {!showFeedback && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setSheetHintIds((prev) => ({ ...prev, [sq.id]: !prev[sq.id] }))
                          }
                          title="Show first-letter hint"
                          className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>Hint</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSheetReveal(sq)}
                          title="Reveal answer"
                          className="min-h-[44px] px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Reveal</span>
                        </button>
                      </>
                    )}
                  </div>
                </form>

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
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            <span>Correct · {sq.canonicalAnswer}</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                            <span>Answer: {sq.canonicalAnswer}</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        {!saved.isCorrect && saved.userAnswer !== '(Revealed)' && (
                          <button
                            type="button"
                            onClick={() => onRecordAnswer(sq.id, true, saved.userAnswer)}
                            className="text-xs font-medium flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Mark Correct</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRetryQuestion(sq.id)}
                          className="text-xs font-medium flex items-center gap-1 opacity-80 hover:opacity-100 whitespace-nowrap shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Try Again</span>
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong>Quick Sheet entry:</strong> {sq.rawWord} —{' '}
                      {sheetPromptMode === 'short' ? sq.definitionDetailed : sq.definitionShort}
                    </p>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        /* Standard Identification & MCQ Cards */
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
