import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/essaysGlossary';
import { ModuleId } from '../types/study';

interface GlossaryViewProps {
  onJumpToLesson: (lessonId: string) => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({ onJumpToLesson }) => {
  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<'all' | ModuleId>('all');

  const filteredTerms = useMemo(() => {
    const q = query.toLowerCase().trim();
    return GLOSSARY_TERMS.filter((item) => {
      if (moduleFilter !== 'all' && item.moduleId !== moduleFilter) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, moduleFilter]);

  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Searchable Key Terms Glossary
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {GLOSSARY_TERMS.length} essential FPE 101 concepts across Modules 3–5, each linked directly back to its source lesson.
            </p>
          </div>
          <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
            Showing {filteredTerms.length} of {GLOSSARY_TERMS.length} terms
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms, theorists, or Maranao concepts..."
              className="min-h-[44px] w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="grid grid-cols-4 sm:flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 w-full sm:w-fit shrink-0">
            {(['all', 3, 4, 5] as const).map((m) => (
              <button
                key={String(m)}
                type="button"
                onClick={() => setModuleFilter(m)}
                className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  moduleFilter === m
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {m === 'all' ? 'All' : `Mod ${m}`}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filteredTerms.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 sm:p-10 text-center space-y-2">
          <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
            No matching glossary terms
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Try clearing the search query or switching back to All Modules.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                  Module {item.moduleId} · {item.category}
                </div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {item.term}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.definition}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  type="button"
                  onClick={() => onJumpToLesson(item.lessonId)}
                  className="min-h-[36px] text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>Go to Source Lesson</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
