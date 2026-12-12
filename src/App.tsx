import { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { OverviewView } from './components/OverviewView';
import { LessonsView } from './components/LessonsView';
import { QuizzesView } from './components/QuizzesView';
import { EssaysView } from './components/EssaysView';
import { GlossaryView } from './components/GlossaryView';
import { QuickSheetView } from './components/QuickSheetView';
import { MockExamView } from './components/MockExamView';
import { StudyHelperDock } from './components/StudyHelperDock';
import { LESSONS } from './data/lessons';
import { MockExamResult, ModuleId, NavTab, StudyProgress } from './types/study';

const PROGRESS_STORAGE_KEY = 'fpe101_m345_progress_v1';
const THEME_STORAGE_KEY = 'fpe101_theme_v1';

const DEFAULT_PROGRESS: StudyProgress = {
  reviewedLessons: [],
  quizAnswers: {},
  missedQuestionIds: [],
  essayDrafts: {},
  essayRubrics: {},
  mockExamHistory: [],
};

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

function loadInitialProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    if (!isPlainObject(parsed)) return DEFAULT_PROGRESS;
    return {
      reviewedLessons: Array.isArray(parsed.reviewedLessons) ? parsed.reviewedLessons : [],
      quizAnswers: isPlainObject(parsed.quizAnswers)
        ? (parsed.quizAnswers as StudyProgress['quizAnswers'])
        : {},
      missedQuestionIds: Array.isArray(parsed.missedQuestionIds) ? parsed.missedQuestionIds : [],
      essayDrafts: isPlainObject(parsed.essayDrafts)
        ? (parsed.essayDrafts as StudyProgress['essayDrafts'])
        : {},
      essayRubrics: isPlainObject(parsed.essayRubrics)
        ? (parsed.essayRubrics as StudyProgress['essayRubrics'])
        : {},
      mockExamHistory: Array.isArray(parsed.mockExamHistory) ? parsed.mockExamHistory : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'quizzes', label: 'Quizzes' },
  { id: 'essays', label: 'Essays' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'quicksheet', label: 'Quick Sheet' },
  { id: 'mockexam', label: 'Mock Exam' },
];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(loadInitialTheme);
  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [progress, setProgress] = useState<StudyProgress>(loadInitialProgress);

  // Navigation / filter states across sections
  const [selectedLessonId, setSelectedLessonId] = useState<string>(LESSONS[0].id);
  const [quizModuleFilter, setQuizModuleFilter] = useState<'all' | ModuleId>('all');
  const [quizTypeFilter, setQuizTypeFilter] = useState<'all' | 'mcq' | 'direct' | 'sheet'>('direct');
  const [quizMissedOnly, setQuizMissedOnly] = useState<boolean>(false);
  const [quickSheetSearchRequest, setQuickSheetSearchRequest] = useState<{
    query: string;
    nonce: number;
  } | null>(null);

  // Per-tab scroll restoration so switching navbar tabs returns you exactly where you left off
  const scrollPositionsRef = useRef<Partial<Record<NavTab, number>>>({});
  const activeTabRef = useRef<NavTab>(activeTab);
  activeTabRef.current = activeTab;

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const handleToggleReviewed = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.reviewedLessons.includes(lessonId);
      const reviewedLessons = exists
        ? prev.reviewedLessons.filter((id) => id !== lessonId)
        : [...prev.reviewedLessons, lessonId];
      return { ...prev, reviewedLessons };
    });
  }, []);

  const handleRecordQuizAnswer = useCallback(
    (questionId: string, isCorrect: boolean, userAnswer: string) => {
      setProgress((prev) => {
        const missedSet = new Set(prev.missedQuestionIds);
        if (isCorrect) {
          missedSet.delete(questionId);
        } else {
          missedSet.add(questionId);
        }
        return {
          ...prev,
          quizAnswers: {
            ...prev.quizAnswers,
            [questionId]: { isCorrect, userAnswer },
          },
          missedQuestionIds: Array.from(missedSet),
        };
      });
    },
    []
  );

  const handleUpdateEssayDraft = useCallback((promptId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      essayDrafts: { ...prev.essayDrafts, [promptId]: text },
    }));
  }, []);

  const handleToggleRubricItem = useCallback((promptId: string, criterionId: string) => {
    setProgress((prev) => {
      const current = prev.essayRubrics[promptId] || [];
      const exists = current.includes(criterionId);
      const updated = exists
        ? current.filter((id) => id !== criterionId)
        : [...current, criterionId];
      return {
        ...prev,
        essayRubrics: { ...prev.essayRubrics, [promptId]: updated },
      };
    });
  }, []);

  const handleSaveExamResult = useCallback((result: MockExamResult, missedIds: string[]) => {
    setProgress((prev) => {
      const missedSet = new Set(prev.missedQuestionIds);
      missedIds.forEach((id) => missedSet.add(id));
      return {
        ...prev,
        missedQuestionIds: Array.from(missedSet),
        mockExamHistory: [result, ...prev.mockExamHistory].slice(0, 15),
      };
    });
  }, []);

  const navigateToTab = useCallback(
    (nextTab: NavTab, scrollMode: 'restore' | 'top' | 'none' = 'restore') => {
      const prevTab = activeTabRef.current;
      scrollPositionsRef.current[prevTab] = window.scrollY;
      if (scrollMode === 'top') {
        scrollPositionsRef.current[nextTab] = 0;
      }
      if (nextTab === prevTab) {
        if (scrollMode === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }
      setActiveTab(nextTab);
      if (scrollMode === 'none') return;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const savedY = scrollPositionsRef.current[nextTab] ?? 0;
          window.scrollTo({ top: savedY, behavior: 'auto' });
        });
      });
    },
    []
  );

  const handleLaunchQuizMode = useCallback(
    (mode: 'missed' | 'direct' | 'all' | 'sheet', moduleFilter: ModuleId | 'all' = 'all') => {
      setQuizModuleFilter(moduleFilter);
      if (mode === 'missed') {
        setQuizTypeFilter('all');
        setQuizMissedOnly(true);
      } else if (mode === 'direct') {
        setQuizTypeFilter('direct');
        setQuizMissedOnly(false);
      } else if (mode === 'sheet') {
        setQuizTypeFilter('sheet');
        setQuizMissedOnly(false);
      } else {
        setQuizTypeFilter('all');
        setQuizMissedOnly(false);
      }
      navigateToTab('quizzes', 'top');
    },
    [navigateToTab]
  );

  const handleJumpToLesson = useCallback(
    (lessonId: string) => {
      setSelectedLessonId(lessonId);
      navigateToTab('lessons', 'top');
    },
    [navigateToTab]
  );

  const handleJumpToQuickSheet = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      navigateToTab('quicksheet', trimmed ? 'none' : 'top');
      setQuickSheetSearchRequest({ query: trimmed, nonce: Date.now() });
    },
    [navigateToTab]
  );

  const handleResetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const currentContextLabel = (() => {
    if (activeTab === 'lessons') {
      const lesson = LESSONS.find((l) => l.id === selectedLessonId);
      if (lesson) {
        return `Module ${lesson.moduleId} · Lesson ${lesson.lessonNumber}: ${lesson.title}`;
      }
    }
    const navMatch = NAV_ITEMS.find((item) => item.id === activeTab);
    return navMatch ? navMatch.label : 'Overview';
  })();

  return (
    <div className="min-h-screen overflow-x-clip flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Navigation Bar (locked at top on all screen sizes) */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 flex flex-col md:flex-row md:h-16 md:items-center md:justify-between md:gap-8">
          {/* Mobile Row 1 / Desktop Left+Right */}
          <div className="h-11 md:h-auto flex items-center justify-between gap-3 md:contents">
            {/* Brand Wordmark */}
            <button
              type="button"
              onClick={() => navigateToTab('overview')}
              className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 md:order-1 min-h-[40px] flex items-center"
            >
              FPE 101 Reviewer
            </button>

            {/* Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="min-h-[36px] sm:min-h-[40px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 md:order-3"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>

          {/* Scrollable Section Tabs (dedicated full-width strip on mobile, center on desktop) */}
          <nav
            aria-label="Primary sections"
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar pb-1.5 md:py-1 -mx-1 px-1 md:mx-0 md:px-0 min-w-0 md:order-2 border-t border-slate-100 dark:border-slate-800/80 md:border-t-0"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToTab(item.id)}
                  className={`min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content (all tabs remain mounted so state and scroll position return intact) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-8">
        <div className={activeTab === 'overview' ? 'block' : 'hidden'}>
          <OverviewView
            progress={progress}
            onNavigate={(tab) => navigateToTab(tab)}
            onLaunchQuizMode={handleLaunchQuizMode}
            onOpenLesson={handleJumpToLesson}
            onResetProgress={handleResetProgress}
          />
        </div>

        <div className={activeTab === 'lessons' ? 'block' : 'hidden'}>
          <LessonsView
            selectedLessonId={selectedLessonId}
            reviewedLessons={progress.reviewedLessons}
            onSelectLesson={setSelectedLessonId}
            onToggleReviewed={handleToggleReviewed}
            onPracticeModuleQuiz={(modId) => handleLaunchQuizMode('all', modId)}
          />
        </div>

        <div className={activeTab === 'quizzes' ? 'block' : 'hidden'}>
          <QuizzesView
            moduleFilter={quizModuleFilter}
            typeFilter={quizTypeFilter}
            missedOnly={quizMissedOnly}
            quizAnswers={progress.quizAnswers}
            missedQuestionIds={progress.missedQuestionIds}
            onChangeModuleFilter={setQuizModuleFilter}
            onChangeTypeFilter={setQuizTypeFilter}
            onToggleMissedOnly={setQuizMissedOnly}
            onRecordAnswer={handleRecordQuizAnswer}
            onJumpToLesson={handleJumpToLesson}
          />
        </div>

        <div className={activeTab === 'essays' ? 'block' : 'hidden'}>
          <EssaysView
            essayDrafts={progress.essayDrafts}
            essayRubrics={progress.essayRubrics}
            onUpdateDraft={handleUpdateEssayDraft}
            onToggleRubricItem={handleToggleRubricItem}
          />
        </div>

        <div className={activeTab === 'glossary' ? 'block' : 'hidden'}>
          <GlossaryView onJumpToLesson={handleJumpToLesson} />
        </div>

        <div className={activeTab === 'quicksheet' ? 'block' : 'hidden'}>
          <QuickSheetView
            externalSearchRequest={quickSheetSearchRequest}
            onJumpToLesson={handleJumpToLesson}
          />
        </div>

        <div className={activeTab === 'mockexam' ? 'block' : 'hidden'}>
          <MockExamView
            mockExamHistory={progress.mockExamHistory}
            onSaveExamResult={handleSaveExamResult}
          />
        </div>
      </main>

      {/* Clean Minimal Footer with clearance for bottom floating dock */}
      <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pb-20 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>FPE 101: Fundamentals of Peace Education · Modules 3, 4 &amp; 5 Exam Workbook</span>
          <span>Progress auto-saved locally in your browser</span>
        </div>
      </footer>

      <StudyHelperDock
        activeTab={activeTab}
        currentContextLabel={currentContextLabel}
        theme={theme}
        onJumpToLesson={handleJumpToLesson}
        onJumpToQuizModule={(modId) => handleLaunchQuizMode('all', modId)}
        onJumpToQuickSheet={handleJumpToQuickSheet}
      />
    </div>
  );
}
