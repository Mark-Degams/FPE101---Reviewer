import React, { useMemo, useState } from 'react';
import { Printer, Search, X } from 'lucide-react';
import {
  QUICK_SHEET_GROUPS,
  QuickDefinitionEntry,
  QuickDefinitionSubItem,
} from '../data/quickSheetDefinitions';
import { ModuleId } from '../types/study';
import { parseInlineOrderedList } from '../utils/lessonFormatting';

type SummaryMode = 'detailed' | 'short';

function matchesSubItem(sub: QuickDefinitionSubItem, q: string): boolean {
  if (
    sub.word.toLowerCase().includes(q) ||
    sub.meaning.toLowerCase().includes(q) ||
    sub.shortMeaning.toLowerCase().includes(q)
  ) {
    return true;
  }
  return sub.subItems ? sub.subItems.some((nested) => matchesSubItem(nested, q)) : false;
}

function filterEntry(entry: QuickDefinitionEntry, q: string): QuickDefinitionEntry | null {
  if (!q) return entry;
  const selfMatch =
    entry.word.toLowerCase().includes(q) ||
    entry.meaning.toLowerCase().includes(q) ||
    entry.shortMeaning.toLowerCase().includes(q);
  if (selfMatch) return entry;

  if (!entry.subItems) return null;
  const matchingSubs = entry.subItems.filter((sub) => matchesSubItem(sub, q));
  if (matchingSubs.length === 0) return null;
  return { ...entry, subItems: matchingSubs };
}

const DefinitionMeaningText: React.FC<{ meaning: string }> = ({ meaning }) => {
  const inlineList = parseInlineOrderedList(meaning);
  if (!inlineList) {
    return <span>{meaning}</span>;
  }

  return (
    <span className="inline-block w-full">
      {inlineList.lead && <span>{inlineList.lead}</span>}
      <ol className="ml-4 sm:ml-5 mt-1.5 pl-3 border-l-2 border-slate-200 dark:border-slate-700 space-y-1">
        {inlineList.items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300"
          >
            <span className="font-mono-tabular text-[11px] font-semibold text-teal-700 dark:text-teal-400 shrink-0 mt-0.5">
              {item.marker}
            </span>
            <span>{item.text}</span>
          </li>
        ))}
      </ol>
    </span>
  );
};

const SubDefinitionRow: React.FC<{ sub: QuickDefinitionSubItem; mode: SummaryMode }> = ({
  sub,
  mode,
}) => {
  const text = mode === 'short' ? sub.shortMeaning : sub.meaning;
  return (
    <li className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      <div>
        <span className="font-semibold text-slate-900 dark:text-slate-100">{sub.word}:</span>{' '}
        <span className="text-slate-600 dark:text-slate-300">
          {mode === 'short' ? <span>{text}</span> : <DefinitionMeaningText meaning={text} />}
        </span>
      </div>
      {sub.subItems && sub.subItems.length > 0 && (
        <ul className="ml-4 sm:ml-5 mt-1.5 pl-3 border-l-2 border-slate-200 dark:border-slate-700 space-y-1">
          {sub.subItems.map((nested, idx) => (
            <SubDefinitionRow key={idx} sub={nested} mode={mode} />
          ))}
        </ul>
      )}
    </li>
  );
};

export const QuickSheetView: React.FC = () => {
  const [moduleFilter, setModuleFilter] = useState<'all' | ModuleId>('all');
  const [summaryMode, setSummaryMode] = useState<SummaryMode>('detailed');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return QUICK_SHEET_GROUPS.filter(
      (g) => moduleFilter === 'all' || g.moduleId === moduleFilter
    )
      .map((group) => {
        const filteredEntries = group.entries
          .map((entry) => filterEntry(entry, normalizedQuery))
          .filter((e): e is QuickDefinitionEntry => e !== null);
        return { ...group, entries: filteredEntries };
      })
      .filter((group) => group.entries.length > 0);
  }, [moduleFilter, normalizedQuery]);

  const totalCounts = useMemo(() => {
    let entries = 0;
    let subDefinitions = 0;
    for (const group of filteredGroups) {
      entries += group.entries.length;
      for (const e of group.entries) {
        subDefinitions += e.subItems ? e.subItems.length : 0;
      }
    }
    return { entries, subDefinitions, total: entries + subDefinitions };
  }, [filteredGroups]);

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
                  <strong>Short Summary mode:</strong> Direct-to-the-point <strong>Word: meaning</strong>{' '}
                  definitions with indented sub-concepts for rapid recall.
                </>
              ) : (
                <>
                  Complete exam definitions organized in <strong>Word: meaning</strong> format with
                  indented sub-concepts, theorists, laws, and Mindanao customary terms.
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

        {/* Summary Mode Switch + Module Filter + Definition Search */}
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
              {totalCounts.total} definitions ({totalCounts.entries} terms ·{' '}
              {totalCounts.subDefinitions} sub-items)
            </span>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any word or meaning..."
                className="w-full min-h-[44px] pl-9 pr-9 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="min-w-[36px] min-h-[36px] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {filteredGroups.length === 0 ? (
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
          <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
            No definitions matched &ldquo;{searchQuery}&rdquo;.
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Try clearing your search or switching back to All Modules.
          </p>
        </section>
      ) : (
        <div className="space-y-5 sm:space-y-6">
          {filteredGroups.map((group) => (
            <section
              key={group.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4"
            >
              <div className="border-b border-slate-200 dark:border-slate-800 pb-2.5">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {group.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {group.subtitle}
                </p>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {group.entries.map((entry) => (
                  <div key={entry.id} className="py-3 first:pt-1 last:pb-1">
                    <div className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-teal-800 dark:text-teal-300">
                        {entry.word}:
                      </span>{' '}
                      <span>{summaryMode === 'short' ? entry.shortMeaning : entry.meaning}</span>
                    </div>

                    {entry.subItems && entry.subItems.length > 0 && (
                      <ul className="ml-5 sm:ml-7 mt-2 pl-3.5 border-l-2 border-teal-200 dark:border-teal-800/70 space-y-1.5">
                        {entry.subItems.map((sub, idx) => (
                          <SubDefinitionRow key={idx} sub={sub} mode={summaryMode} />
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
