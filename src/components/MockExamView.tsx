import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Flag, Play, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { MockExamResult, ModuleId, QuizQuestion } from '../types/study';

interface MockExamViewProps {
  mockExamHistory: MockExamResult[];
  onSaveExamResult: (result: MockExamResult, missedIds: string[]) => void;
}

const MCQ_POOL = QUIZ_QUESTIONS.filter((q) => q.type === 'mcq');

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  mockExamHistory,
  onSaveExamResult,
}) => {
  const [scope, setScope] = useState<'all' | ModuleId>('all');
  const [questionCount, setQuestionCount] = useState<number>(15);
  const [minutesLimit, setMinutesLimit] = useState<number>(15);

  const [phase, setPhase] = useState<'config' | 'running' | 'review'>('config');
  const [examQuestions, setExamQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(900);
  const [latestResult, setLatestResult] = useState<MockExamResult | null>(null);

  const availablePool = useMemo(() => {
    if (scope === 'all') return MCQ_POOL;
    return MCQ_POOL.filter((q) => q.moduleId === scope);
  }, [scope]);

  const effectiveCount = Math.min(questionCount, availablePool.length);

  const finishExam = React.useCallback(() => {
    const byModule: Record<ModuleId, { total: number; correct: number }> = {
      3: { total: 0, correct: 0 },
      4: { total: 0, correct: 0 },
      5: { total: 0, correct: 0 },
    };
    let correctCount = 0;
    const missedIds: string[] = [];

    examQuestions.forEach((q) => {
      byModule[q.moduleId].total += 1;
      const chosen = answers[q.id];
      if (chosen === q.correctIndex) {
        correctCount += 1;
        byModule[q.moduleId].correct += 1;
      } else {
        missedIds.push(q.id);
      }
    });

    const totalQuestions = examQuestions.length || 1;
    const scorePercent = Math.round((correctCount / totalQuestions) * 100);
    const totalAllocated = minutesLimit * 60;
    const timeUsedSeconds = Math.max(1, totalAllocated - secondsLeft);

    const result: MockExamResult = {
      id: `mock-${Date.now()}`,
      timestamp: Date.now(),
      totalQuestions: examQuestions.length,
      correctCount,
      scorePercent,
      timeUsedSeconds,
      byModule,
    };

    setLatestResult(result);
    setPhase('review');
    onSaveExamResult(result, missedIds);
  }, [answers, examQuestions, minutesLimit, onSaveExamResult, secondsLeft]);

  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, secondsLeft, finishExam]);

  const startExam = () => {
    const chosen = shuffleArray(availablePool).slice(0, effectiveCount);
    setExamQuestions(chosen);
    setAnswers({});
    setFlagged({});
    setCurrentIndex(0);
    setSecondsLeft(minutesLimit * 60);
    setLatestResult(null);
    setPhase('running');
  };

  const formatClock = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (phase === 'config') {
    return (
      <div className="space-y-5 sm:space-y-6">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8 space-y-5 sm:space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Timed Mock Exam Simulator
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Configure topic scope, question count, and countdown duration. Missed items automatically feed into your Missed Questions review bank.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {/* Topic Scope */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                1. Topic Scope
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(['all', 3, 4, 5] as const).map((s) => (
                  <button
                    key={String(s)}
                    type="button"
                    onClick={() => setScope(s)}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      scope === s
                        ? 'bg-teal-700 dark:bg-teal-600 border-teal-700 dark:border-teal-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {s === 'all' ? 'All Modules 3–5' : `Module ${s} Only`}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Count */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                2. Question Count (Max {availablePool.length})
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[10, 15, 30].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-medium border font-mono-tabular transition-colors whitespace-nowrap shrink-0 ${
                      questionCount === cnt
                        ? 'bg-teal-700 dark:bg-teal-600 border-teal-700 dark:border-teal-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {Math.min(cnt, availablePool.length)} Qs
                  </button>
                ))}
              </div>
            </div>

            {/* Timer Limit */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                3. Countdown Timer
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[10, 15, 30].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setMinutesLimit(mins)}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-medium border font-mono-tabular transition-colors whitespace-nowrap shrink-0 ${
                      minutesLimit === mins
                        ? 'bg-teal-700 dark:bg-teal-600 border-teal-700 dark:border-teal-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
              Ready: {effectiveCount} randomized MCQs · {minutesLimit}:00 countdown
            </div>
            <button
              type="button"
              onClick={startExam}
              className="min-h-[44px] px-5 py-2.5 rounded-lg text-sm font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              <span>Begin Timed Exam</span>
            </button>
          </div>
        </section>

        {/* Past Attempts */}
        {mockExamHistory.length > 0 && (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Recent Mock Exam Attempts
            </h2>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
              {mockExamHistory.slice(0, 5).map((attempt) => (
                <div
                  key={attempt.id}
                  className="py-3 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                    {new Date(attempt.timestamp).toLocaleString()} · {attempt.totalQuestions} questions ·{' '}
                    {formatClock(attempt.timeUsedSeconds)} used
                  </div>
                  <div className="font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                    {attempt.correctCount}/{attempt.totalQuestions} ({attempt.scorePercent}%)
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (phase === 'running') {
    const q = examQuestions[currentIndex];
    const answeredCount = Object.keys(answers).length;
    const isLowTime = secondsLeft <= 120;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Question Card */}
        <section className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8 space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
              Question {currentIndex + 1} of {examQuestions.length} · Module {q.moduleId} · {q.topic}
            </div>
            <div
              className={`flex items-center gap-1.5 text-sm font-mono-tabular font-semibold ${
                isLowTime
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>
                {formatClock(secondsLeft)} {isLowTime ? '(Low Time)' : ''}
              </span>
            </div>
          </div>

          <h2 className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
            {q.prompt}
          </h2>

          <div className="space-y-2.5">
            {q.options?.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`min-h-[44px] w-full text-left px-3.5 sm:px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${
                    selected
                      ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-950 dark:text-teal-100'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="font-mono-tabular text-xs font-semibold mt-0.5 shrink-0">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => i - 1)}
                className="min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={currentIndex === examQuestions.length - 1}
                onClick={() => setCurrentIndex((i) => i + 1)}
                className="min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                Next
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
              }
              className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium border flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                flagged[q.id]
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{flagged[q.id] ? 'Flagged' : 'Flag for Review'}</span>
            </button>
          </div>
        </section>

        {/* Navigator Grid */}
        <aside className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
            <span className="font-semibold">Question Navigator</span>
            <span className="font-mono-tabular">
              {answeredCount}/{examQuestions.length} answered
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
            {examQuestions.map((item, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[item.id] !== undefined;
              const isFlag = Boolean(flagged[item.id]);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`min-h-[42px] rounded-lg text-xs font-mono-tabular font-semibold border transition-colors ${
                    isCurrent
                      ? 'border-teal-600 ring-2 ring-teal-500/30 bg-teal-700 text-white'
                      : isFlag
                      ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                      : isAnswered
                      ? 'border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                      : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={finishExam}
            className="min-h-[44px] w-full py-2.5 rounded-lg text-sm font-medium bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 transition-colors"
          >
            Submit &amp; Grade Exam
          </button>
        </aside>
      </div>
    );
  }

  // Review Phase
  return (
    <div className="space-y-5 sm:space-y-6">
      {latestResult && (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8 space-y-5 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Mock Exam Results
              </div>
              <h1 className="text-2xl sm:text-3xl font-semibold font-mono-tabular text-slate-900 dark:text-slate-100 mt-1">
                {latestResult.correctCount} / {latestResult.totalQuestions} ({latestResult.scorePercent}%)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular mt-1">
                Time used: {formatClock(latestResult.timeUsedSeconds)} ·{' '}
                {latestResult.scorePercent >= 75 ? 'Passing Mastery' : 'Needs Targeted Review'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPhase('config')}
              className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 self-start"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Configure New Mock Exam</span>
            </button>
          </div>

          {/* Per-Module Score Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            {([3, 4, 5] as ModuleId[]).map((m) => {
              const stat = latestResult.byModule[m];
              const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : null;
              return (
                <div
                  key={m}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4"
                >
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Module {m} Breakdown
                  </div>
                  <div className="text-xl font-semibold font-mono-tabular text-slate-900 dark:text-slate-100 mt-1">
                    {pct !== null ? `${pct}%` : '—'}
                  </div>
                  <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                    {stat.correct} / {stat.total} questions
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Question-by-Question Review */}
      <div className="space-y-4">
        {examQuestions.map((q, idx) => {
          const chosen = answers[q.id];
          const isCorrect = chosen === q.correctIndex;
          return (
            <section
              key={q.id}
              className={`rounded-xl border p-4 sm:p-6 space-y-3 ${
                isCorrect
                  ? 'border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900'
                  : 'border-rose-300 dark:border-rose-800 bg-rose-50/30 dark:bg-rose-950/15'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-tabular">
                <span className="text-slate-500 dark:text-slate-400">
                  Q{idx + 1} · Module {q.moduleId} · {q.topic}
                </span>
                <span
                  className={`font-semibold ${
                    isCorrect
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  {isCorrect ? 'Correct' : 'Missed'}
                </span>
              </div>

              <h3 className="text-base font-medium text-slate-900 dark:text-slate-100">
                {q.prompt}
              </h3>

              <div className="text-sm space-y-1">
                <div className="text-slate-600 dark:text-slate-400">
                  <span className="font-semibold">Your answer:</span>{' '}
                  {chosen !== undefined && q.options ? q.options[chosen] : 'Unanswered'}
                </div>
                {!isCorrect && q.options && q.correctIndex !== undefined && (
                  <div className="text-emerald-700 dark:text-emerald-400 font-medium">
                    <span className="font-semibold">Correct answer:</span> {q.options[q.correctIndex]}
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                {q.explanation}
              </p>
            </section>
          );
        })}
      </div>
    </div>
  );
};
