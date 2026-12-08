import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  BookOpen,
  ChevronDown,
  FileQuestion,
  FileSearch,
  HelpCircle,
  MessageSquareText,
  Search,
  Send,
  ShieldCheck,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {
  ConversationContext,
  FaqEntry,
  FPE_FAQS,
  findConversationalLocalAnswer,
  findInstantLocalAnswer,
} from '../data/faqEngine';
import { LESSONS } from '../data/lessons';
import { GLOSSARY_TERMS } from '../data/essaysGlossary';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { ModuleId, NavTab } from '../types/study';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  selectedText?: string;
  isLocalOffline?: boolean;
  localLessonId?: string;
  localFaqId?: string;
  localModuleId?: ModuleId;
  localTitle?: string;
  localExamTip?: string;
  localSourcePages?: string;
  localSourceType?: string;
  noMatch?: boolean;
  suggestedFaqs?: FaqEntry[];
}

const CHAT_STORAGE_KEY = 'fpe101_study_chat_v1';

function loadSavedMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Filter out any legacy remote-error/AI messages from earlier versions
    return (parsed as (ChatMessage & { needsRemotePrompt?: boolean; error?: boolean })[])
      .filter((m) => !m.needsRemotePrompt && !m.error)
      .slice(-25);
  } catch {
    return [];
  }
}

interface StudyHelperDockProps {
  activeTab: NavTab;
  currentContextLabel: string;
  theme: 'light' | 'dark';
  onJumpToLesson: (lessonId: string) => void;
  onJumpToQuizModule: (moduleId: ModuleId) => void;
  onJumpToQuickSheet: (query: string) => void;
}

type DrawerTab = 'search' | 'faq';

function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-slate-600 dark:text-slate-300">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedAnswer({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);
  const blocks: React.ReactNode[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = (keyPrefix: string) => {
    if (bulletBuffer.length === 0) return;
    blocks.push(
      <ul
        key={`${keyPrefix}-ul`}
        className="space-y-1.5 pl-4 list-disc text-slate-700 dark:text-slate-200"
      >
        {bulletBuffer.map((item, i) => (
          <li key={i} className="leading-relaxed">
            {renderInlineBold(item)}
          </li>
        ))}
      </ul>
    );
    bulletBuffer = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushBullets(`b-${idx}`);
      return;
    }

    if (/^[-*•]\s+/.test(trimmed)) {
      bulletBuffer.push(trimmed.replace(/^[-*•]\s+/, ''));
      return;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      flushBullets(`n-${idx}`);
      blocks.push(
        <p key={`p-num-${idx}`} className="leading-relaxed text-slate-700 dark:text-slate-200 pl-1">
          {renderInlineBold(trimmed)}
        </p>
      );
      return;
    }

    flushBullets(`t-${idx}`);

    if (/^#{1,3}\s+/.test(trimmed)) {
      const heading = trimmed.replace(/^#{1,3}\s+/, '');
      blocks.push(
        <p key={`h-${idx}`} className="font-semibold text-slate-900 dark:text-slate-100 pt-1">
          {renderInlineBold(heading)}
        </p>
      );
      return;
    }

    blocks.push(
      <p key={`p-${idx}`} className="leading-relaxed text-slate-700 dark:text-slate-200">
        {renderInlineBold(trimmed)}
      </p>
    );
  });

  flushBullets('end');

  return <div className="space-y-2 text-sm">{blocks}</div>;
}

const STARTER_PROMPTS = [
  'What is extremism and radicalization?',
  'Summarize Module 4: Resolving Conflict',
  'Contrast Negative Peace vs. Positive Peace with examples.',
  'What is Rido, Kanduli, and Salsilah in Mindanao ADR?',
];

function getSourceBadgeLabel(sourceType?: string): string {
  switch (sourceType) {
    case 'summary':
      return 'Reviewer Summary';
    case 'extract':
      return 'Extracted from Reviewer';
    case 'followup':
      return 'Follow-up Extract';
    default:
      return 'Exam FAQ';
  }
}

export function StudyHelperDock({
  currentContextLabel,
  onJumpToLesson,
  onJumpToQuizModule,
  onJumpToQuickSheet,
}: StudyHelperDockProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<DrawerTab>('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [dockInput, setDockInput] = useState('');

  const [detectedSelection, setDetectedSelection] = useState('');
  const [attachedSelection, setAttachedSelection] = useState('');

  const [messages, setMessages] = useState<ChatMessage[]>(loadSavedMessages);
  const [faqModuleFilter, setFaqModuleFilter] = useState<'all' | ModuleId>('all');

  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const searchScrollRef = useRef<HTMLDivElement | null>(null);
  const chatInputRef = useRef<HTMLTextAreaElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Persist chat history locally across refreshes
  useEffect(() => {
    try {
      const compact = messages.slice(-25);
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage quota errors
    }
  }, [messages]);

  // Track active conversation context for follow-up questions ("Give an example", "Exam traps", etc.)
  const conversationContext = useMemo<ConversationContext>(() => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      const msg = messages[i];
      if (msg.localLessonId) {
        return {
          lastLessonId: msg.localLessonId,
          lastFaqId: msg.localFaqId,
          lastModuleId: msg.localModuleId,
          lastTopicTitle: msg.localTitle,
        };
      }
    }
    return {};
  }, [messages]);

  // Detect highlighted text inside the study workbook (ignoring selections inside this dock)
  useEffect(() => {
    const checkSelection = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        return;
      }
      const text = sel.toString().trim().replace(/\s+/g, ' ');
      if (text.length < 4) return;

      const anchorNode = sel.anchorNode;
      const anchorEl =
        anchorNode instanceof Element ? anchorNode : anchorNode?.parentElement;
      if (anchorEl && anchorEl.closest('[data-study-helper="true"]')) {
        return;
      }

      setDetectedSelection(text.slice(0, 600));
    };

    document.addEventListener('mouseup', checkSelection);
    document.addEventListener('touchend', checkSelection);
    return () => {
      document.removeEventListener('mouseup', checkSelection);
      document.removeEventListener('touchend', checkSelection);
    };
  }, []);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, drawerTab]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      if (drawerTab === 'search') {
        searchInputRef.current?.focus();
      } else {
        chatInputRef.current?.focus();
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen, drawerTab]);

  // Instant Textbook Search across all 41 FAQs, 17 lessons, 66 glossary terms, and 66 quizzes
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        faqs: [] as FaqEntry[],
        lessons: LESSONS.slice(0, 5).map((l) => ({
          id: l.id,
          moduleId: l.moduleId,
          lessonNumber: l.lessonNumber,
          title: l.title,
          snippet: l.summaryLead,
          matchLabel: `Module ${l.moduleId}`,
        })),
        glossary: [],
        quizzes: [],
      };
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const matchesAll = (haystack: string) => {
      const lower = haystack.toLowerCase();
      return terms.every((t) => lower.includes(t));
    };

    const faqMatches = FPE_FAQS.filter((faq) =>
      matchesAll(`${faq.question} ${faq.keywords.join(' ')} ${faq.answer}`)
    ).slice(0, 10);

    const lessonMatches: {
      id: string;
      moduleId: ModuleId;
      lessonNumber: number;
      title: string;
      snippet: string;
      matchLabel: string;
      score: number;
    }[] = [];

    for (const lesson of LESSONS) {
      let score = 0;
      let snippet = lesson.summaryLead;
      let matchLabel = `Module ${lesson.moduleId} · Lesson ${lesson.lessonNumber}`;

      if (matchesAll(`${lesson.title} ${lesson.moduleTitle}`)) {
        score += 10;
      }

      for (const sec of lesson.sections) {
        const tableText = sec.table
          ? `${sec.table.title} ${sec.table.headers.join(' ')} ${sec.table.rows.flat().join(' ')}`
          : '';
        const secText = `${sec.heading} ${sec.paragraphs.join(' ')} ${(sec.bullets || []).join(' ')} ${tableText}`;
        if (matchesAll(secText)) {
          score += 5;
          snippet = sec.paragraphs[0] || sec.heading;
          matchLabel = `Module ${lesson.moduleId} · ${sec.heading}`;
          break;
        }
      }

      if (
        score === 0 &&
        matchesAll(
          `${lesson.objectives.join(' ')} ${lesson.concreteExamples.join(' ')} ${lesson.examTraps.join(' ')} ${lesson.examFocus.join(' ')} ${lesson.keyTakeaways.join(' ')}`
        )
      ) {
        score += 3;
        const foundExtra =
          lesson.examFocus.find((x) => matchesAll(x)) ||
          lesson.concreteExamples.find((x) => matchesAll(x)) ||
          lesson.keyTakeaways.find((x) => matchesAll(x));
        if (foundExtra) snippet = foundExtra;
      }

      if (score > 0) {
        lessonMatches.push({
          id: lesson.id,
          moduleId: lesson.moduleId,
          lessonNumber: lesson.lessonNumber,
          title: lesson.title,
          snippet,
          matchLabel,
          score,
        });
      }
    }

    lessonMatches.sort((a, b) => b.score - a.score);

    const glossaryMatches = GLOSSARY_TERMS.filter((term) =>
      matchesAll(`${term.term} ${term.category} ${term.definition} ${term.contextNote || ''}`)
    ).slice(0, 8);

    const quizMatches = QUIZ_QUESTIONS.filter((quiz) =>
      matchesAll(`${quiz.topic} ${quiz.prompt} ${quiz.explanation}`)
    ).slice(0, 6);

    return {
      faqs: faqMatches,
      lessons: lessonMatches.slice(0, 8),
      glossary: glossaryMatches,
      quizzes: quizMatches,
    };
  }, [searchQuery]);

  const instantSearchAnswer = useMemo(
    () => findInstantLocalAnswer(searchQuery),
    [searchQuery]
  );

  const visibleFaqs = useMemo(() => {
    if (faqModuleFilter === 'all') return FPE_FAQS;
    return FPE_FAQS.filter((f) => f.moduleId === faqModuleFilter);
  }, [faqModuleFilter]);

  const faqCounts = useMemo(
    () => ({
      all: FPE_FAQS.length,
      3: FPE_FAQS.filter((f) => f.moduleId === 3).length,
      4: FPE_FAQS.filter((f) => f.moduleId === 4).length,
      5: FPE_FAQS.filter((f) => f.moduleId === 5).length,
    }),
    []
  );

  const sendFaqMessage = useCallback(
    (customQuestion?: string, overrideSelection?: string) => {
      const questionText = (customQuestion ?? chatInput).trim();
      const selToUse =
        overrideSelection !== undefined ? overrideSelection : attachedSelection;

      const lookupQuery = questionText || selToUse;
      if (!lookupQuery) return;

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: questionText || `Explain from textbook: "${selToUse.slice(0, 120)}"`,
        selectedText: questionText && selToUse ? selToUse : undefined,
      };

      const { match, suggestions } = findConversationalLocalAnswer(
        lookupQuery,
        conversationContext
      );

      if (match) {
        setMessages((prev) => [
          ...prev,
          userMsg,
          {
            id: `local-${Date.now() + 1}`,
            role: 'model',
            text: match.answer,
            isLocalOffline: true,
            localLessonId: match.lessonId,
            localFaqId: match.faqId,
            localModuleId: match.moduleId,
            localTitle: match.title,
            localExamTip: match.examTip,
            localSourcePages: match.sourcePages,
            localSourceType: match.sourceType,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          userMsg,
          {
            id: `nomatch-${Date.now() + 1}`,
            role: 'model',
            text: 'I could not find an exact match for that phrasing in the Modules 3–5 reviewer or FAQs. Try asking with a key concept (for example, "What is Galtung\'s violence triangle?" or "Summarize Module 5"), pick a related FAQ below, or browse all FAQs in Textbook Search.',
            noMatch: true,
            suggestedFaqs: suggestions,
          },
        ]);
      }

      setChatInput('');
      setAttachedSelection('');
      setDetectedSelection('');
    },
    [attachedSelection, chatInput, conversationContext]
  );

  const handleDockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = dockInput.trim();
    if (!val) {
      setDrawerTab('search');
      setIsOpen(true);
      return;
    }
    setSearchQuery(val);
    setChatInput(val);
    setDockInput('');
    setDrawerTab('search');
    setIsOpen(true);
  };

  const handleOpenSelectedInLookup = () => {
    if (!detectedSelection) return;
    const text = detectedSelection;
    setDetectedSelection('');
    if (text.length <= 80) {
      setSearchQuery(text);
      setDrawerTab('search');
      setIsOpen(true);
      return;
    }
    setAttachedSelection(text);
    setDrawerTab('faq');
    setIsOpen(true);
  };

  const handlePickFaqInSearch = (faq: FaqEntry) => {
    setSearchQuery(faq.question);
    if (searchScrollRef.current) {
      searchScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Expandable Bottom Textbook Search & FAQ Study Drawer */}
      {isOpen && (
        <div
          data-study-helper="true"
          className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 backdrop-blur-[2px] p-0 sm:p-4"
          onClick={() => setIsOpen(false)}
        >
          <section
            role="dialog"
            aria-label="FPE 101 Textbook Search and FAQ Study Chat"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl h-[86vh] sm:h-[80vh] flex flex-col rounded-t-2xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 bg-slate-50/80 dark:bg-slate-900">
              <div className="flex items-center gap-1.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setDrawerTab('search')}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors ${
                    drawerTab === 'search'
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Textbook Search</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerTab('faq')}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors ${
                    drawerTab === 'faq'
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  <MessageSquareText className="w-3.5 h-3.5" />
                  <span>FAQ Study Chat</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Minimize study helper"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>

            {/* TAB 1: INSTANT TEXTBOOK SEARCH & FULL FAQ DIRECTORY */}
            {drawerTab === 'search' && (
              <div className="flex-1 flex flex-col min-h-0">
                <div className="p-3.5 sm:p-4 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="relative flex items-center">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search lessons, FAQs, theorists, Mindanao agreements, or glossary..."
                      className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {searchQuery.trim() && (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-500 dark:text-slate-400">
                        {searchResults.faqs.length} FAQs · {searchResults.lessons.length} lessons ·{' '}
                        {searchResults.glossary.length} terms · {searchResults.quizzes.length} drills
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            const q = searchQuery.trim();
                            setIsOpen(false);
                            onJumpToQuickSheet(q);
                          }}
                          className="text-teal-700 dark:text-teal-300 font-semibold hover:underline flex items-center gap-1"
                        >
                          <FileSearch className="w-3.5 h-3.5" />
                          <span>Jump in Sheet</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const q = searchQuery.trim();
                            setDrawerTab('faq');
                            sendFaqMessage(q, '');
                          }}
                          className="text-teal-700 dark:text-teal-300 font-semibold hover:underline flex items-center gap-1"
                        >
                          <MessageSquareText className="w-3.5 h-3.5" />
                          <span>Open in FAQ Chat</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div ref={searchScrollRef} className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-5">
                  {/* Instant Answer / Reviewer Extract Card */}
                  {searchQuery.trim() && instantSearchAnswer && (
                    <div className="p-3.5 sm:p-4 rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/35 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 dark:text-teal-300">
                          <Zap className="w-3.5 h-3.5" />
                          <span>
                            {getSourceBadgeLabel(instantSearchAnswer.sourceType)}
                            {instantSearchAnswer.sourcePages
                              ? ` · ${instantSearchAnswer.sourcePages}`
                              : ''}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onJumpToLesson(instantSearchAnswer.lessonId);
                            setIsOpen(false);
                          }}
                          className="text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline flex items-center gap-1"
                        >
                          <span>Open Module {instantSearchAnswer.moduleId} Lesson</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {instantSearchAnswer.title}
                      </div>

                      <FormattedAnswer text={instantSearchAnswer.answer} />

                      {instantSearchAnswer.examTip && (
                        <div className="p-2.5 rounded-lg bg-white/80 dark:bg-slate-900/70 border border-teal-200 dark:border-teal-900 text-xs text-slate-700 dark:text-slate-200">
                          <strong className="text-teal-800 dark:text-teal-300">Exam Tip: </strong>
                          {instantSearchAnswer.examTip}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            const q = searchQuery.trim();
                            setMessages((prev) => [
                              ...prev,
                              {
                                id: `u-${Date.now()}`,
                                role: 'user',
                                text: q,
                              },
                              {
                                id: `local-${Date.now() + 1}`,
                                role: 'model',
                                text: instantSearchAnswer.answer,
                                isLocalOffline: true,
                                localLessonId: instantSearchAnswer.lessonId,
                                localFaqId: instantSearchAnswer.faqId,
                                localModuleId: instantSearchAnswer.moduleId,
                                localTitle: instantSearchAnswer.title,
                                localExamTip: instantSearchAnswer.examTip,
                                localSourcePages: instantSearchAnswer.sourcePages,
                                localSourceType: instantSearchAnswer.sourceType,
                              },
                            ]);
                            setDrawerTab('faq');
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors"
                        >
                          <MessageSquareText className="w-3.5 h-3.5" />
                          <span>Ask Follow-up in FAQ Chat</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Matching FAQs when searching */}
                  {searchQuery.trim() && searchResults.faqs.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Matching FAQs</span>
                      </h3>
                      <div className="space-y-2">
                        {searchResults.faqs.map((faq) => (
                          <button
                            key={faq.id}
                            type="button"
                            onClick={() => handlePickFaqInSearch(faq)}
                            className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-600 bg-white dark:bg-slate-950/60 transition-colors"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100">
                                {faq.question}
                              </span>
                              <span className="text-[11px] font-medium text-teal-700 dark:text-teal-400 shrink-0">
                                Mod {faq.moduleId}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Full Browsable Exam FAQ Bank when Search is empty */}
                  {!searchQuery.trim() && (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>Frequently Asked Exam Questions ({visibleFaqs.length})</span>
                        </h3>
                        <div className="flex items-center gap-1">
                          {(['all', 3, 4, 5] as const).map((mod) => (
                            <button
                              key={String(mod)}
                              type="button"
                              onClick={() => setFaqModuleFilter(mod)}
                              className={`min-h-[32px] px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                                faqModuleFilter === mod
                                  ? 'bg-teal-600 text-white'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                              }`}
                            >
                              {mod === 'all'
                                ? `All (${faqCounts.all})`
                                : `Mod ${mod} (${faqCounts[mod]})`}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        {visibleFaqs.map((faq) => (
                          <button
                            key={faq.id}
                            type="button"
                            onClick={() => handlePickFaqInSearch(faq)}
                            className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-600 bg-white dark:bg-slate-950/60 transition-colors"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100">
                                {faq.question}
                              </span>
                              <span className="text-[11px] font-medium text-teal-700 dark:text-teal-400 shrink-0">
                                Mod {faq.moduleId}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Lesson Hits */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{searchQuery.trim() ? 'Matching Lessons' : 'Featured Lessons'}</span>
                    </h3>
                    {searchResults.lessons.length === 0 ? (
                      <p className="text-sm text-slate-500 dark:text-slate-400 py-2">
                        No exact lesson match for “{searchQuery}”. Try a broader keyword or browse the 41 exam FAQs.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {searchResults.lessons.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onJumpToLesson(item.id);
                              setIsOpen(false);
                            }}
                            className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-600 bg-slate-50/70 dark:bg-slate-950/60 transition-colors"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                                  {item.matchLabel}
                                </div>
                                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                                  {item.title}
                                </div>
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                              {item.snippet}
                            </p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Glossary Hits */}
                  {searchResults.glossary.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                        <BookMarked className="w-3.5 h-3.5" />
                        <span>Glossary Definitions</span>
                      </h3>
                      <div className="space-y-2">
                        {searchResults.glossary.map((term) => (
                          <div
                            key={term.id}
                            className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/50"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                {term.term}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  onJumpToLesson(term.lessonId);
                                  setIsOpen(false);
                                }}
                                className="text-xs font-medium text-teal-700 dark:text-teal-300 hover:underline shrink-0"
                              >
                                Source lesson
                              </button>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                              {term.definition}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quiz Topic Hits */}
                  {searchResults.quizzes.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                        <FileQuestion className="w-3.5 h-3.5" />
                        <span>Related Practice Questions</span>
                      </h3>
                      <div className="space-y-2">
                        {searchResults.quizzes.map((q) => (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => {
                              onJumpToQuizModule(q.moduleId);
                              setIsOpen(false);
                            }}
                            className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-600 bg-slate-50/70 dark:bg-slate-950/60 transition-colors"
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                              <span>
                                Module {q.moduleId} · {q.topic} ({q.type === 'mcq' ? 'MCQ' : 'Identification'})
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </div>
                            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 mt-1 line-clamp-2">
                              {q.prompt}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: OFFLINE FAQ & REVIEWER STUDY CHAT */}
            {drawerTab === 'faq' && (
              <div className="flex-1 flex flex-col min-h-0">
                {/* Context Banner */}
                <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 truncate">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span className="truncate">
                      {conversationContext.lastTopicTitle
                        ? `Topic: ${conversationContext.lastTopicTitle}`
                        : `Active section: ${currentContextLabel}`}
                    </span>
                  </div>
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setMessages([]);
                        try {
                          localStorage.removeItem(CHAT_STORAGE_KEY);
                        } catch {
                          // ignore
                        }
                      }}
                      className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 flex items-center gap-1 shrink-0"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Clear Chat</span>
                    </button>
                  )}
                </div>

                {/* Messages Area */}
                <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-4">
                  {messages.length === 0 && (
                    <div className="space-y-4 py-2">
                      <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50 space-y-1.5">
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                          <span>FPE 101 FAQ &amp; Reviewer Study Chat</span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          Ask any definition, module summary, or exam comparison from Modules 3–5. Answers are extracted live from the textbook, 41 exam FAQs, and 66 glossary terms—then follow up with{' '}
                          <strong className="font-medium text-slate-800 dark:text-slate-100">
                            “Give an example”
                          </strong>
                          ,{' '}
                          <strong className="font-medium text-slate-800 dark:text-slate-100">
                            “Exam traps”
                          </strong>
                          , or{' '}
                          <strong className="font-medium text-slate-800 dark:text-slate-100">
                            “Quiz me on this”
                          </strong>
                          .
                        </p>
                      </div>

                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                          Quick Starter Questions
                        </div>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {STARTER_PROMPTS.map((prompt) => (
                            <button
                              key={prompt}
                              type="button"
                              onClick={() => sendFaqMessage(prompt)}
                              className="text-left p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-teal-500 dark:hover:border-teal-600 bg-white dark:bg-slate-950/50 text-xs text-slate-700 dark:text-slate-200 transition-colors"
                            >
                              {prompt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {messages.map((msg, idx) => {
                    const isLatestModelMsg =
                      msg.role === 'model' && idx === messages.length - 1;

                    return (
                      <div
                        key={msg.id}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[92%] sm:max-w-[85%] rounded-2xl px-3.5 py-2.5 space-y-2.5 ${
                            msg.role === 'user'
                              ? 'bg-teal-600 text-white rounded-br-sm'
                              : 'bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-sm'
                          }`}
                        >
                          {msg.selectedText && (
                            <div className="text-xs px-2.5 py-1.5 rounded-lg bg-black/15 dark:bg-black/30 border border-white/15 italic line-clamp-3">
                              “{msg.selectedText}”
                            </div>
                          )}

                          {msg.role === 'user' ? (
                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                          ) : (
                            <>
                              {msg.isLocalOffline && (
                                <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-slate-200/80 dark:border-slate-700/80">
                                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                                    <Zap className="w-3 h-3" />
                                    <span>
                                      {getSourceBadgeLabel(msg.localSourceType)}
                                      {msg.localSourcePages ? ` · ${msg.localSourcePages}` : ''}
                                    </span>
                                  </span>
                                  {msg.localLessonId && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onJumpToLesson(msg.localLessonId!);
                                        setIsOpen(false);
                                      }}
                                      className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 hover:underline flex items-center gap-0.5"
                                    >
                                      <span>Open Module {msg.localModuleId} Lesson</span>
                                      <ArrowUpRight className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              )}

                              {msg.localTitle && (
                                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                                  {msg.localTitle}
                                </div>
                              )}

                              <FormattedAnswer text={msg.text} />

                              {msg.localExamTip && (
                                <div className="p-2 rounded-lg bg-white/80 dark:bg-slate-900/70 border border-teal-200/80 dark:border-teal-900/60 text-xs text-slate-700 dark:text-slate-200">
                                  <strong className="text-teal-800 dark:text-teal-300">Exam Tip: </strong>
                                  {msg.localExamTip}
                                </div>
                              )}

                              {/* Closest FAQs + Browse All button when no exact match */}
                              {msg.noMatch && (
                                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-700/80 space-y-2">
                                  {msg.suggestedFaqs && msg.suggestedFaqs.length > 0 && (
                                    <div className="space-y-1.5">
                                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Closest FPE 101 FAQs
                                      </div>
                                      <div className="flex flex-col gap-1.5">
                                        {msg.suggestedFaqs.map((faq) => (
                                          <button
                                            key={faq.id}
                                            type="button"
                                            onClick={() => sendFaqMessage(faq.question)}
                                            className="text-left px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-200 hover:border-teal-500 transition-colors"
                                          >
                                            {faq.question}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setDrawerTab('search');
                                      setSearchQuery('');
                                    }}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors"
                                  >
                                    <Search className="w-3.5 h-3.5" />
                                    <span>Browse All {FPE_FAQS.length} FAQs in Book Search</span>
                                  </button>
                                </div>
                              )}

                              {/* Follow-up Suggestion Chips for Offline Answers */}
                              {msg.isLocalOffline && isLatestModelMsg && (
                                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-700/80 flex flex-wrap gap-1.5">
                                  {[
                                    'Give an example',
                                    'Exam traps',
                                    'Key takeaways',
                                    'Quiz me on this',
                                    'More details',
                                  ].map((followUp) => (
                                    <button
                                      key={followUp}
                                      type="button"
                                      onClick={() => sendFaqMessage(followUp)}
                                      className="px-2.5 py-1 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
                                    >
                                      {followUp}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Attached Highlighted Passage Pill */}
                {attachedSelection && (
                  <div className="px-3.5 pt-2 flex flex-wrap items-center gap-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-xs text-teal-800 dark:text-teal-200 max-w-full">
                      <span className="truncate max-w-[260px]">
                        Excerpt: “{attachedSelection}”
                      </span>
                      <button
                        type="button"
                        onClick={() => setAttachedSelection('')}
                        aria-label="Remove excerpt"
                        className="hover:text-teal-600 dark:hover:text-white shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Chat Composer */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendFaqMessage();
                  }}
                  className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-end gap-2"
                >
                  <textarea
                    ref={chatInputRef}
                    rows={1}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendFaqMessage();
                      }
                    }}
                    placeholder="Ask a textbook question, module summary, or follow-up..."
                    className="flex-1 min-h-[44px] max-h-28 resize-none px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />

                  <button
                    type="submit"
                    disabled={!chatInput.trim() && !attachedSelection}
                    aria-label="Send question"
                    className="min-h-[44px] px-4 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-45 text-white font-semibold text-sm flex items-center gap-1.5 transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Ask</span>
                  </button>
                </form>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Compact Floating Highlight Action Chip (appears when text is highlighted anywhere in the reviewer) */}
      {detectedSelection && !isOpen && (
        <div
          data-study-helper="true"
          className="no-print fixed bottom-[64px] sm:bottom-[72px] left-1/2 -translate-x-1/2 z-30 max-w-[92vw]"
        >
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white border border-slate-700 shadow-xl text-xs">
            <button
              type="button"
              onClick={handleOpenSelectedInLookup}
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 font-semibold transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="truncate max-w-[210px] sm:max-w-[300px]">
                Search Book &amp; FAQs: “{detectedSelection}”
              </span>
            </button>
            <button
              type="button"
              onClick={() => setDetectedSelection('')}
              aria-label="Dismiss selection"
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Persistent Compact Bottom Dock Bar */}
      <div
        data-study-helper="true"
        className="no-print fixed bottom-0 inset-x-0 z-30 border-t border-slate-200/90 dark:border-slate-800/90 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md"
      >
        <form
          onSubmit={handleDockSubmit}
          className="max-w-4xl mx-auto px-2.5 sm:px-6 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2"
        >
          <div className="relative flex-1 min-w-0 flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={dockInput}
              onChange={(e) => setDockInput(e.target.value)}
              placeholder="Search book, sheet, or FAQ..."
              aria-label="Search book, quick sheet, or ask an FAQ"
              className="w-full min-h-[38px] sm:min-h-[40px] pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (dockInput.trim()) {
                setSearchQuery(dockInput.trim());
                setDockInput('');
              }
              setDrawerTab('search');
              setIsOpen(true);
            }}
            aria-label="Book Search"
            title="Book Search"
            className="min-h-[38px] min-w-[38px] sm:min-h-[40px] px-2.5 sm:px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 shrink-0"
          >
            <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <span className="hidden sm:inline">Book Search</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const val = dockInput.trim();
              if (val) {
                setDockInput('');
              }
              setIsOpen(false);
              onJumpToQuickSheet(val);
            }}
            aria-label="Sheet Search"
            title="Sheet Search"
            className="min-h-[38px] min-w-[38px] sm:min-h-[40px] px-2.5 sm:px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 shrink-0"
          >
            <FileSearch className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            <span className="hidden sm:inline">Sheet Search</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const val = dockInput.trim();
              setDrawerTab('faq');
              setIsOpen(true);
              if (val) {
                setDockInput('');
                sendFaqMessage(val, '');
              }
            }}
            aria-label="FAQ Chat"
            title="FAQ Chat"
            className="min-h-[38px] min-w-[38px] sm:min-h-[40px] px-2.5 sm:px-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 shrink-0 transition-colors"
          >
            <MessageSquareText className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">FAQ Chat</span>
          </button>
        </form>
      </div>
    </>
  );
}
