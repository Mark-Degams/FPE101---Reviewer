import React, { useState } from 'react';
import { CheckSquare, ChevronDown, ChevronUp, Eye, EyeOff, FileText, Square } from 'lucide-react';
import { ESSAY_PROMPTS } from '../data/essaysGlossary';

interface EssaysViewProps {
  essayDrafts: Record<string, string>;
  essayRubrics: Record<string, string[]>;
  onUpdateDraft: (promptId: string, text: string) => void;
  onToggleRubricItem: (promptId: string, criterionId: string) => void;
}

export const EssaysView: React.FC<EssaysViewProps> = ({
  essayDrafts,
  essayRubrics,
  onUpdateDraft,
  onToggleRubricItem,
}) => {
  const [selectedPromptId, setSelectedPromptId] = useState<string>(ESSAY_PROMPTS[0].id);
  const [showModel, setShowModel] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const currentPrompt =
    ESSAY_PROMPTS.find((p) => p.id === selectedPromptId) || ESSAY_PROMPTS[0];
  const draftText = essayDrafts[currentPrompt.id] || '';
  const wordCount = draftText.trim() ? draftText.trim().split(/\s+/).length : 0;
  const checkedCriteria = essayRubrics[currentPrompt.id] || [];

  const maxScore = currentPrompt.rubric.reduce((sum, r) => sum + r.maxPoints, 0);
  const earnedScore = currentPrompt.rubric.reduce(
    (sum, r) => (checkedCriteria.includes(r.id) ? sum + r.maxPoints : sum),
    0
  );

  const renderPromptButtons = () => (
    <div className="space-y-1.5">
      {ESSAY_PROMPTS.map((item) => {
        const active = item.id === currentPrompt.id;
        const hasDraft = (essayDrafts[item.id] || '').trim().length > 0;
        const rubricCount = (essayRubrics[item.id] || []).length;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelectedPromptId(item.id);
              setShowModel(false);
              setMobileMenuOpen(false);
            }}
            className={`min-h-[48px] w-full text-left px-3.5 py-3 rounded-lg border transition-colors ${
              active
                ? 'bg-teal-50/80 dark:bg-teal-950/50 border-teal-500 text-slate-900 dark:text-slate-100'
                : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
            }`}
          >
            <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
              Module {item.moduleId} · {hasDraft ? 'Draft saved' : 'No draft'} · {rubricCount}/
              {item.rubric.length} rubric
            </div>
            <div className="text-sm font-medium mt-0.5 leading-snug">{item.title}</div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      {/* Mobile Collapsible Essay Selector */}
      <div className="lg:hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-3">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-left flex items-center justify-between gap-2"
        >
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                Switch Essay Prompt · Module {currentPrompt.moduleId}
              </div>
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                {currentPrompt.title}
              </div>
            </div>
          </div>
          {mobileMenuOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
          )}
        </button>

        {mobileMenuOpen && (
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            {renderPromptButtons()}
          </div>
        )}
      </div>

      {/* Desktop Prompt Selector */}
      <aside className="hidden lg:block lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 lg:sticky lg:top-20">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Essay Practice Prompts
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            2 exam-style essays per module (Modules 3–5)
          </p>
        </div>

        {renderPromptButtons()}
      </aside>

      {/* Draft Editor & Self-Grading Rubric */}
      <div className="lg:col-span-8 space-y-5 sm:space-y-6">
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-mono-tabular text-teal-700 dark:text-teal-400 font-medium">
              Module {currentPrompt.moduleId} Essay Prompt · Target ~{currentPrompt.targetWords} words
            </div>
            <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
              Word count: {wordCount}
            </div>
          </div>

          <h1 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
            {currentPrompt.title}
          </h1>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-lg p-3.5 sm:p-4">
            {currentPrompt.prompt}
          </p>

          <div className="space-y-2">
            <label
              htmlFor="essay-draft-editor"
              className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
            >
              Your Practice Response (auto-saved locally)
            </label>
            <textarea
              id="essay-draft-editor"
              rows={8}
              value={draftText}
              onChange={(e) => onUpdateDraft(currentPrompt.id, e.target.value)}
              placeholder="Write your structured essay response here, citing specific FPE 101 theorists, frameworks, and Mindanao examples..."
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-3.5 sm:p-4 text-sm leading-relaxed text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowModel((prev) => !prev)}
              className="min-h-[44px] px-4 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 flex items-center justify-center gap-2"
            >
              {showModel ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{showModel ? 'Hide Model Answer' : 'View Sample Model Answer'}</span>
            </button>

            <span className="text-xs text-slate-500 dark:text-slate-400">
              Use the rubric below to self-grade your draft before revealing the sample answer.
            </span>
          </div>

          {showModel && (
            <div className="rounded-xl border border-teal-300/80 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/25 p-4 sm:p-5 space-y-2">
              <div className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                Sample Model Answer
              </div>
              {currentPrompt.modelAnswer.split('\n\n').map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          )}
        </section>

        {/* Self-Grading Rubric Checklist */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Self-Grading Rubric Checklist
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Click each criterion your written draft clearly demonstrates.
              </p>
            </div>
            <div className="text-lg font-semibold font-mono-tabular text-teal-700 dark:text-teal-400 shrink-0">
              {earnedScore} / {maxScore} pts
            </div>
          </div>

          <div className="space-y-2">
            {currentPrompt.rubric.map((crit) => {
              const checked = checkedCriteria.includes(crit.id);
              return (
                <button
                  key={crit.id}
                  type="button"
                  onClick={() => onToggleRubricItem(currentPrompt.id, crit.id)}
                  className={`min-h-[48px] w-full text-left rounded-lg border p-3.5 transition-colors flex items-start gap-3 ${
                    checked
                      ? 'border-teal-500/80 bg-teal-50/60 dark:bg-teal-950/35'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <span className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400">
                    {checked ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 text-slate-400" />}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {crit.label}
                      </span>
                      <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0">
                        +{crit.maxPoints} pts
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {crit.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
