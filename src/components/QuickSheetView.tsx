import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Printer, Search, X } from 'lucide-react';
import {
  QUICK_SHEET_GROUPS,
  QuickDefinitionSubItem,
} from '../data/quickSheetDefinitions';
import { ModuleId } from '../types/study';
import { parseInlineOrderedList } from '../utils/lessonFormatting';

type SummaryMode = 'detailed' | 'short';

interface QuickSearchMatch {
  targetId: string;
  moduleId: ModuleId;
  lessonNumber: number;
  word: string;
  parentWord?: string;
  preview: string;
}

function collectSubMatches(
  sub: QuickDefinitionSubItem,
  targetId: string,
  moduleId: ModuleId,
  lessonNumber: number,
  parentWord: string,
  q: string,
  out: QuickSearchMatch[]
) {
  const haystack = `${sub.word} ${sub.meaning} ${sub.shortMeaning}`.toLowerCase();
  if (haystack.includes(q)) {
    out.push({
      targetId,
      moduleId,
      lessonNumber,
      word: sub.word,
      parentWord,
      preview: sub.shortMeaning,
    });
  }
  if (sub.subItems) {
    sub.subItems.forEach((nested, idx) => {
      collectSubMatches(nested, `${targetId}-${idx}`, moduleId, lessonNumber, sub.word, q, out);
    });
  }
}

const HighlightText: React.FC<{ text: string; query: string }> = ({ text, query }) => {
  if (!query) return <>{text}</>;
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query);
  if (idx === -1) return <>{text}</>;

  const parts: React.ReactNode[] = [];
  let cursor = 0;
  let matchIdx = idx;
  let keyCounter = 0;

  while (matchIdx !== -1) {
    if (matchIdx > cursor) {
      parts.push(text.slice(cursor, matchIdx));
    }
    parts.push(
      <mark
        key={keyCounter++}
        className="bg-amber-200/80 dark:bg-amber-500/30 text-slate-900 dark:text-amber-100 rounded-xs px-0.5"
      >
        {text.slice(matchIdx, matchIdx + query.length)}
      </mark>
    );
    cursor = matchIdx + query.length;
    matchIdx = lower.indexOf(query, cursor);
  }
  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }
  return <>{parts}</>;
};

const DefinitionMeaningText: React.FC<{ meaning: string; query: string }> = ({
  meaning,
  query,
}) => {
  const inlineList = parseInlineOrderedList(meaning);
  if (!inlineList) {
    return <HighlightText text={meaning} query={query} />;
  }

  return (
    <span className="inline-block w-full">
      {inlineList.lead && (
        <span>
          <HighlightText text={inlineList.lead} query={query} />
        </span>
      )}
      <ol className="ml-4 sm:ml-5 mt-1.5 pl-3 border-l-2 border-slate-200 dark:border-slate-700 space-y-1">
        {inlineList.items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300"
          >
            <span className="font-mono-tabular text-[11px] font-semibold text-teal-700 dark:text-teal-400 shrink-0 mt-0.5">
              {item.marker}
            </span>
            <span>
              <HighlightText text={item.text} query={query} />
            </span>
          </li>
        ))}
      </ol>
    </span>
  );
};

const SubDefinitionRow: React.FC<{
  sub: QuickDefinitionSubItem;
  targetId: string;
  mode: SummaryMode;
  query: string;
  activeTargetId: string | null;
}> = ({ sub, targetId, mode, query, activeTargetId }) => {
  const text = mode === 'short' ? sub.shortMeaning : sub.meaning;
  const isTarget = activeTargetId === targetId;

  return (
    <li
      id={targetId}
      className={`scroll-mt-28 md:scroll-mt-24 text-sm leading-relaxed text-slate-700 dark:text-slate-300 transition-colors ${
        isTarget
          ? 'bg-teal-50/90 dark:bg-teal-950/60 ring-2 ring-teal-500/60 rounded-lg px-2.5 py-1.5 -mx-2.5'
          : ''
      }`}
    >
      <div>
        <span className="font-semibold text-slate-900 dark:text-slate-100">
          <HighlightText text={sub.word} query={query} />:
        </span>{' '}
        <span className="text-slate-600 dark:text-slate-300">
          {mode === 'short' ? (
            <HighlightText text={text} query={query} />
          ) : (
            <DefinitionMeaningText meaning={text} query={query} />
          )}
        </span>
      </div>
      {sub.subItems && sub.subItems.length > 0 && (
        <ul className="ml-4 sm:ml-5 mt-1.5 pl-3 border-l-2 border-slate-200 dark:border-slate-700 space-y-1">
          {sub.subItems.map((nested, idx) => (
            <SubDefinitionRow
              key={idx}
              sub={nested}
              targetId={`${targetId}-${idx}`}
              mode={mode}
              query={query}
              activeTargetId={activeTargetId}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

interface QuickSheetViewProps {
  externalSearchRequest?: { query: string; nonce: number } | null;
  onJumpToLesson: (lessonId: string) => void;
}

export const QuickSheetView: React.FC<QuickSheetViewProps> = ({
  externalSearchRequest,
  onJumpToLesson,
}) => {
  const [moduleFilter, setModuleFilter] = useState<'all' | ModuleId>('all');
  const [summaryMode, setSummaryMode] = useState<SummaryMode>('detailed');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMatchIndex, setActiveMatchIndex] = useState(0);
  const [activeTargetId, setActiveTargetId] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    return QUICK_SHEET_GROUPS.filter(
      (g) => moduleFilter === 'all' || g.moduleId === moduleFilter
    );
  }, [moduleFilter]);

  const searchMatches = useMemo<QuickSearchMatch[]>(() => {
    if (!normalizedQuery) return [];
    const results: QuickSearchMatch[] = [];

    for (const group of QUICK_SHEET_GROUPS) {
      for (const entry of group.entries) {
        const entryId = `qs-item-${entry.id}`;
        const haystack = `${entry.word} ${entry.meaning} ${entry.shortMeaning}`.toLowerCase();
        if (haystack.includes(normalizedQuery)) {
          results.push({
            targetId: entryId,
            moduleId: group.moduleId,
            lessonNumber: group.lessonNumber,
            word: entry.word,
            preview: entry.shortMeaning,
          });
        }
        if (entry.subItems) {
          entry.subItems.forEach((sub, sIdx) => {
            collectSubMatches(
              sub,
              `${entryId}-s${sIdx}`,
              group.moduleId,
              group.lessonNumber,
              entry.word,
              normalizedQuery,
              results
            );
          });
        }
      }
    }
    return results;
  }, [normalizedQuery]);

  const scrollToMatch = useCallback(
    (match: QuickSearchMatch, index: number, closeDropdown = false) => {
      setActiveMatchIndex(index);
      setActiveTargetId(match.targetId);
      if (closeDropdown) {
        setDropdownOpen(false);
      }

      if (moduleFilter !== 'all' && moduleFilter !== match.moduleId) {
        setModuleFilter('all');
      }

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById(match.targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });
    },
    [moduleFilter]
  );

  const scrollToLessonSection = useCallback((lessonId: string) => {
    const el = document.getElementById(`qs-lesson-${lessonId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Keep active target synchronized when search changes without yanking scroll mid-typing
  useEffect(() => {
    if (!normalizedQuery || searchMatches.length === 0) {
      setActiveTargetId(null);
      setActiveMatchIndex(0);
      return;
    }
    setActiveMatchIndex(0);
    setActiveTargetId(searchMatches[0].targetId);
  }, [normalizedQuery, searchMatches]);

  // Handle jump-to requests dispatched from the bottom dock Sheet Search button
  useEffect(() => {
    if (!externalSearchRequest) return;
    const rawQ = externalSearchRequest.query.trim();
    if (!rawQ) {
      setDropdownOpen(false);
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
      return;
    }

    const q = rawQ.toLowerCase();
    setSearchQuery(rawQ);
    setDropdownOpen(false);

    const results: QuickSearchMatch[] = [];
    for (const group of QUICK_SHEET_GROUPS) {
      for (const entry of group.entries) {
        const entryId = `qs-item-${entry.id}`;
        const haystack = `${entry.word} ${entry.meaning} ${entry.shortMeaning}`.toLowerCase();
        if (haystack.includes(q)) {
          results.push({
            targetId: entryId,
            moduleId: group.moduleId,
            lessonNumber: group.lessonNumber,
            word: entry.word,
            preview: entry.shortMeaning,
          });
        }
        if (entry.subItems) {
          entry.subItems.forEach((sub, sIdx) => {
            collectSubMatches(
              sub,
              `${entryId}-s${sIdx}`,
              group.moduleId,
              group.lessonNumber,
              entry.word,
              q,
              results
            );
          });
        }
      }
    }

    if (results.length > 0) {
      scrollToMatch(results[0], 0, true);
    } else {
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    }
  }, [externalSearchRequest, scrollToMatch]);

  // Close match dropdown when clicking outside
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const handleStepMatch = (direction: 1 | -1) => {
    if (searchMatches.length === 0) return;
    const nextIdx =
      (activeMatchIndex + direction + searchMatches.length) % searchMatches.length;
    scrollToMatch(searchMatches[nextIdx], nextIdx, false);
  };

  const totalCounts = useMemo(() => {
    let entries = 0;
    let subDefinitions = 0;
    for (const group of visibleGroups) {
      entries += group.entries.length;
      for (const e of group.entries) {
        subDefinitions += e.subItems ? e.subItems.length : 0;
      }
    }
    return {
      lessons: visibleGroups.length,
      entries,
      subDefinitions,
      total: entries + subDefinitions,
    };
  }, [visibleGroups]);

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
              FPE 101 Definitions Quick Sheet (Modules 3–5)
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {summaryMode === 'short' ? (
                <>
                  <strong>Short Summary mode:</strong> Per-lesson direct-to-the-point{' '}
                  <strong>Word: meaning</strong> definitions. Click any lesson link to open that
                  full lesson.
                </>
              ) : (
                <>
                  Complete exam definitions separated by lesson in <strong>Word: meaning</strong>{' '}
                  format. Click any <strong>Lesson</strong> button to jump straight to that lesson.
                </>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print min-h-[44px] px-4 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 self-start sm:self-auto"
          >
            <Printer className="w-4 h-4" />
            <span>Print Cheat Sheet</span>
          </button>
        </div>

        {/* Summary Mode Switch + Module Filter + Jump-To Search */}
        <div className="no-print pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 3, 4, 5] as const).map((m) => (
                <button
                  key={String(m)}
                  type="button"
                  onClick={() => setModuleFilter(m)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    moduleFilter === m
                      ? 'bg-teal-700 dark:bg-teal-600 border-teal-700 dark:border-teal-600 text-white'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {m === 'all' ? 'All Modules (3–5)' : `Module ${m}`}
                </button>
              ))}
            </div>

            {/* Mode Switch: With Summary vs Short Summary */}
            <div
              role="group"
              aria-label="Summary detail mode"
              className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80"
            >
              <button
                type="button"
                onClick={() => setSummaryMode('detailed')}
                className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  summaryMode === 'detailed'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                With Summary
              </button>
              <button
                type="button"
                onClick={() => setSummaryMode('short')}
                className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  summaryMode === 'short'
                    ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Short Summary
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
              {totalCounts.lessons} lessons · {totalCounts.total} definitions (
              {totalCounts.entries} terms · {totalCounts.subDefinitions} sub-items)
            </span>

            {/* Jump-to-definition Search Bar + Stepper + Dropdown */}
            <div ref={searchContainerRef} className="relative w-full sm:w-96">
              <div className="flex items-center gap-1.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onFocus={() => {
                      if (normalizedQuery) setDropdownOpen(true);
                    }}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setDropdownOpen(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && searchMatches.length > 0) {
                        e.preventDefault();
                        const targetIdx = e.shiftKey
                          ? (activeMatchIndex - 1 + searchMatches.length) % searchMatches.length
                          : dropdownOpen
                          ? activeMatchIndex
                          : (activeMatchIndex + 1) % searchMatches.length;
                        scrollToMatch(searchMatches[targetIdx], targetIdx, true);
                      } else if (e.key === 'Escape') {
                        setDropdownOpen(false);
                      }
                    }}
                    placeholder="Jump to word or meaning..."
                    className="w-full min-h-[44px] pl-9 pr-9 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveTargetId(null);
                        setDropdownOpen(false);
                      }}
                      aria-label="Clear search"
                      className="min-w-[36px] min-h-[36px] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {normalizedQuery && (
                  <div className="flex items-center gap-1 shrink-0 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-1.5 min-h-[44px]">
                    <span className="text-[11px] font-mono-tabular text-slate-600 dark:text-slate-300 px-1 whitespace-nowrap">
                      {searchMatches.length === 0
                        ? '0'
                        : `${activeMatchIndex + 1}/${searchMatches.length}`}
                    </span>
                    <button
                      type="button"
                      disabled={searchMatches.length === 0}
                      onClick={() => handleStepMatch(-1)}
                      aria-label="Previous match"
                      className="min-w-[32px] min-h-[36px] flex items-center justify-center rounded text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 disabled:opacity-35"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={searchMatches.length === 0}
                      onClick={() => handleStepMatch(1)}
                      aria-label="Next match"
                      className="min-w-[32px] min-h-[36px] flex items-center justify-center rounded text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 disabled:opacity-35"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Quick-jump dropdown list */}
              {dropdownOpen && normalizedQuery && (
                <div className="absolute left-0 right-0 mt-1.5 z-30 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                  {searchMatches.length === 0 ? (
                    <div className="px-3.5 py-3 text-xs text-slate-500 dark:text-slate-400">
                      No matching terms found for &ldquo;{searchQuery}&rdquo;.
                    </div>
                  ) : (
                    searchMatches.map((match, idx) => {
                      const isSelected = idx === activeMatchIndex;
                      return (
                        <button
                          key={match.targetId}
                          type="button"
                          onClick={() => scrollToMatch(match, idx, true)}
                          className={`w-full text-left px-3.5 py-2.5 text-xs transition-colors flex flex-col gap-0.5 ${
                            isSelected
                              ? 'bg-teal-50 dark:bg-teal-950/60'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                              {match.word}
                            </span>
                            <span className="text-[10px] font-mono-tabular text-teal-700 dark:text-teal-400 shrink-0">
                              Mod {match.moduleId} · L{match.lessonNumber}
                            </span>
                          </div>
                          {match.parentWord && (
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              Under: {match.parentWord}
                            </div>
                          )}
                          <div className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-1">
                            {match.preview}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Per-lesson Quick Sheet section index */}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mr-1">
              Jump to section:
            </span>
            {visibleGroups.map((group) => {
              const sectionTitle =
                group.title ||
                `Module ${group.moduleId} · Lesson ${group.lessonNumber} — ${group.lessonTitle}`;
              return (
                <button
                  key={group.lessonId}
                  type="button"
                  onClick={() => scrollToLessonSection(group.lessonId)}
                  title={`${sectionTitle} — scroll to section`}
                  className="min-h-[32px] px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-teal-50 dark:hover:bg-teal-950/50 hover:border-teal-300 dark:hover:border-teal-700 text-[11px] font-mono-tabular font-medium text-slate-700 dark:text-slate-300 hover:text-teal-800 dark:hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
                >
                  M{group.moduleId}·L{group.lessonNumber}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="space-y-5 sm:space-y-6">
        {visibleGroups.map((group) => {
          const sectionTitle =
            group.title ||
            `Module ${group.moduleId} · Lesson ${group.lessonNumber} — ${group.lessonTitle}`;
          return (
          <section
            key={group.id}
            id={`qs-lesson-${group.lessonId}`}
            className="scroll-mt-28 md:scroll-mt-24 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4"
          >
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <div>
                <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {sectionTitle}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {group.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onJumpToLesson(group.lessonId)}
                title={`Open Module ${group.moduleId} · Lesson ${group.lessonNumber}: ${group.lessonTitle}`}
                className="no-print min-h-[38px] px-3 py-1.5 rounded-lg border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100 dark:hover:bg-teal-900/60 text-xs font-semibold text-teal-800 dark:text-teal-300 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 self-start sm:self-center"
              >
                <span>
                  Lesson {group.lessonNumber}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {group.entries.map((entry) => {
                const entryId = `qs-item-${entry.id}`;
                const isEntryTarget = activeTargetId === entryId;
                return (
                  <div key={entry.id} className="py-3 first:pt-1 last:pb-1">
                    <div
                      id={entryId}
                      className={`scroll-mt-28 md:scroll-mt-24 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 transition-colors ${
                        isEntryTarget
                          ? 'bg-teal-50/90 dark:bg-teal-950/60 ring-2 ring-teal-500/60 rounded-lg px-2.5 py-1.5 -mx-2.5'
                          : ''
                      }`}
                    >
                      <span className="font-semibold text-teal-800 dark:text-teal-300">
                        <HighlightText text={entry.word} query={normalizedQuery} />:
                      </span>{' '}
                      <span>
                        <HighlightText
                          text={summaryMode === 'short' ? entry.shortMeaning : entry.meaning}
                          query={normalizedQuery}
                        />
                      </span>
                    </div>

                    {entry.subItems && entry.subItems.length > 0 && (
                      <ul className="ml-5 sm:ml-7 mt-2 pl-3.5 border-l-2 border-teal-200 dark:border-teal-800/70 space-y-1.5">
                        {entry.subItems.map((sub, idx) => (
                          <SubDefinitionRow
                            key={idx}
                            sub={sub}
                            targetId={`${entryId}-s${idx}`}
                            mode={summaryMode}
                            query={normalizedQuery}
                            activeTargetId={activeTargetId}
                          />
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
          );
        })}
      </div>
    </div>
  );
};
