import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  PenTool,
  RotateCcw,
  Target,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { ESSAY_PROMPTS } from '../data/essaysGlossary';
import { ModuleId, NavTab, StudyProgress } from '../types/study';

interface OverviewViewProps {
  progress: StudyProgress;
  onNavigate: (tab: NavTab) => void;
  onLaunchQuizMode: (
    mode: 'missed' | 'direct' | 'all' | 'sheet',
    moduleFilter?: ModuleId | 'all'
  ) => void;
  onOpenLesson: (lessonId: string) => void;
  onResetProgress: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  progress,
  onNavigate,
  onLaunchQuizMode,
  onOpenLesson,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalLessons = LESSONS.length;
  const reviewedCount = progress.reviewedLessons.length;
  const lessonPercent = Math.round((reviewedCount / totalLessons) * 100);

  const answeredEntries = Object.values(progress.quizAnswers);
  const totalAnswered = answeredEntries.length;
  const correctAnswered = answeredEntries.filter((a) => a.isCorrect).length;
  const quizAccuracy = totalAnswered > 0 ? Math.round((correctAnswered / totalAnswered) * 100) : 0;

  const missedCount = progress.missedQuestionIds.length;

  const essayDraftCount = ESSAY_PROMPTS.filter(
    (p) => (progress.essayDrafts[p.id] || '').trim().length > 0
  ).length;

  const modules: { id: ModuleId; title: string; subtitle: string; firstLessonId: string }[] = [
    {
      id: 3,
      title: 'Module 3: Understanding Conflict and Violence',
      subtitle: 'Definitions, constructive conflict, levels & power, oppression, ABC & Conflict Tree, Mindanao history, Galtung’s violence triangle, and violent extremism.',
      firstLessonId: 'm3-l1',
    },
    {
      id: 4,
      title: 'Module 4: Resolving Conflict',
      subtitle: 'Thomas-Kilmann styles, effective "I" message communication, dialogue, active listening, Negotiation/Mediation/Med-Arb, and traditional Mindanao Salsilah, Kandori & Hiyas.',
      firstLessonId: 'm4-l1',
    },
    {
      id: 5,
      title: 'Module 5: Conflict Transformation as Transcendence',
      subtitle: 'Lederach’s Head–Heart–Hands–Legs/Feet metaphor, resolution vs. transformation, Hugh Miall’s 5 transformers, physical/spiritual healing, humility, and closure.',
      firstLessonId: 'm5-l1',
    },
  ];

  const latestExam = progress.mockExamHistory[0];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Header */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-teal-700 dark:text-teal-400">
              FPE 101 · Fundamentals of Peace Education · Modules 3, 4 &amp; 5
            </div>
            <h1 className="text-xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Digital Textbook &amp; Exam Workbook
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Complete Modules 3–5 study guide covering conflict theory, Mindanao peacebuilding, Thomas-Kilmann &amp; customary resolution, and Lederach’s conflict transformation—with diagrams, interactive drills, and timed mock exams.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onLaunchQuizMode('missed')}
              disabled={missedCount === 0}
              className={`min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-2 border ${
                missedCount > 0
                  ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-700 cursor-not-allowed'
              }`}
            >
              <Target className="w-4 h-4" />
              <span>Retry Missed Questions ({missedCount})</span>
            </button>

            <button
              type="button"
              onClick={() => onLaunchQuizMode('direct')}
              className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-2"
            >
              <span>Identification Drill</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Overall Course Progress Bar */}
        <div className="mt-6 pt-5 sm:pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-2">
            <span>Module 3–5 Lesson Coverage</span>
            <span className="font-mono-tabular font-medium text-slate-900 dark:text-slate-100">
              {reviewedCount} / {totalLessons} lessons ({lessonPercent}%)
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-teal-600 dark:bg-teal-500 transition-all duration-300"
              style={{ width: `${lessonPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Lessons Reviewed</span>
            <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="mt-2 text-2xl font-semibold font-mono-tabular text-slate-900 dark:text-slate-100">
            {reviewedCount} / {totalLessons}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Across Modules 3, 4 &amp; 5
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Quiz Accuracy</span>
            <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="mt-2 text-2xl font-semibold font-mono-tabular text-slate-900 dark:text-slate-100">
            {totalAnswered > 0 ? `${quizAccuracy}%` : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
            {correctAnswered} correct / {totalAnswered} attempted ({QUIZ_QUESTIONS.length} total)
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Missed to Review</span>
            <Target className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="mt-2 text-2xl font-semibold font-mono-tabular text-slate-900 dark:text-slate-100">
            {missedCount} {missedCount === 1 ? 'item' : 'items'}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {missedCount > 0 ? 'Ready for targeted retry' : 'Zero missed items pending'}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Essays &amp; Mock Exams</span>
            <PenTool className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <div className="mt-2 text-2xl font-semibold font-mono-tabular text-slate-900 dark:text-slate-100">
            {essayDraftCount} / {ESSAY_PROMPTS.length} drafts
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
            {latestExam ? `Latest Mock: ${latestExam.scorePercent}%` : 'No mock exam taken yet'}
          </div>
        </div>
      </section>

      {/* Module Breakdown Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
            Course Scope: Modules 3, 4 &amp; 5
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Strict FPE 101 Exam Coverage
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {modules.map((mod) => {
            const modLessons = LESSONS.filter((l) => l.moduleId === mod.id);
            const modDone = modLessons.filter((l) => progress.reviewedLessons.includes(l.id)).length;
            const modQuizTotal = QUIZ_QUESTIONS.filter((q) => q.moduleId === mod.id).length;

            return (
              <div
                key={mod.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5"
              >
                <div className="space-y-2">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400 font-mono-tabular">
                    {modLessons.length} lessons · {modQuizTotal} drill items · {modDone} reviewed
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onOpenLesson(mod.firstLessonId)}
                    className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                  >
                    Open Lessons
                  </button>
                  <button
                    type="button"
                    onClick={() => onLaunchQuizMode('all', mod.id)}
                    className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    Quiz Module {mod.id}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Navigation & Progress Management */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Exam Readiness Shortcuts
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Jump straight into Glossary lookup, one-page Quick Sheet cramming, or a timed Mock Exam.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('glossary')}
            className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            Open Glossary
          </button>
          <button
            type="button"
            onClick={() => onNavigate('quicksheet')}
            className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            Quick Sheet
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mockexam')}
            className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border border-teal-600 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition-colors whitespace-nowrap shrink-0"
          >
            Start Mock Exam
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium bg-rose-600 hover:bg-rose-700 text-white whitespace-nowrap shrink-0"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
