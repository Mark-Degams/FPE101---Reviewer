import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Lightbulb,
  List,
  Target,
} from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { ModuleId } from '../types/study';
import { LessonDiagram } from './LessonDiagrams';
import {
  classifyBullet,
  parseColonDotSublist,
  parseInlineOrderedList,
  splitLabelAndBody,
} from '../utils/lessonFormatting';

interface LessonsViewProps {
  selectedLessonId: string;
  reviewedLessons: string[];
  onSelectLesson: (lessonId: string) => void;
  onToggleReviewed: (lessonId: string) => void;
  onPracticeModuleQuiz: (moduleId: ModuleId) => void;
}

const FormattedLabelText: React.FC<{
  text: string;
  maxLabelLen?: number;
  inheritColor?: boolean;
}> = ({ text, maxLabelLen = 70, inheritColor = false }) => {
  const { label, separator, rest } = splitLabelAndBody(text);
  if (!label || !separator || label.length > maxLabelLen) {
    return <>{text}</>;
  }
  return (
    <>
      <span
        className={`font-semibold ${
          inheritColor ? '' : 'text-slate-900 dark:text-slate-100'
        }`}
      >
        {label}
        {separator}
      </span>
      {rest}
    </>
  );
};

const StructuredParagraph: React.FC<{ text: string }> = ({ text }) => {
  const ordered = parseInlineOrderedList(text);
  if (ordered) {
    return (
      <div className="space-y-2 max-w-[75ch]">
        {ordered.lead && (
          <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
            <FormattedLabelText text={ordered.lead} maxLabelLen={36} />
          </p>
        )}
        <ol className="ml-4 sm:ml-6 pl-3.5 border-l-2 border-teal-200 dark:border-teal-800/70 space-y-1.5">
          {ordered.items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <span className="font-mono-tabular text-xs font-semibold text-teal-700 dark:text-teal-400 shrink-0 mt-0.5 min-w-[1.25rem]">
                {item.marker}
              </span>
              <span>
                <FormattedLabelText text={item.text} />
              </span>
            </li>
          ))}
        </ol>
        {ordered.after && (
          <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 pt-0.5">
            <FormattedLabelText text={ordered.after} maxLabelLen={36} />
          </p>
        )}
      </div>
    );
  }

  return (
    <p className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 max-w-[75ch]">
      <FormattedLabelText text={text} maxLabelLen={36} />
    </p>
  );
};

const StructuredBulletItem: React.FC<{ text: string }> = ({ text }) => {
  const { orderedMarker, body } = classifyBullet(text);
  const inlineList = parseInlineOrderedList(body);
  const colonDotList = !inlineList ? parseColonDotSublist(body) : null;

  const renderBodyWithSublists = (rawBody: string, nested: boolean) => {
    if (inlineList) {
      return (
        <div className="space-y-1.5 min-w-0 flex-1">
          {inlineList.lead && (
            <div>
              <FormattedLabelText text={inlineList.lead} />
            </div>
          )}
          <ol
            className={`${
              nested ? 'ml-2 sm:ml-3' : 'ml-3 sm:ml-5'
            } pl-3 border-l-2 border-slate-200 dark:border-slate-700 space-y-1`}
          >
            {inlineList.items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
              >
                <span className="font-mono-tabular text-xs font-semibold text-teal-700 dark:text-teal-400 shrink-0 mt-0.5 min-w-[1.15rem]">
                  {item.marker}
                </span>
                <span>
                  <FormattedLabelText text={item.text} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      );
    }

    if (colonDotList) {
      return (
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            {colonDotList.lead}
          </div>
          <ul
            className={`${
              nested ? 'ml-2 sm:ml-3' : 'ml-3 sm:ml-5'
            } pl-3 border-l-2 border-slate-200 dark:border-slate-700 space-y-1`}
          >
            {colonDotList.items.map((sub, idx) => (
              <li
                key={idx}
                className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 pl-3.5 relative before:content-['–'] before:absolute before:left-0 before:text-teal-600 dark:before:text-teal-400"
              >
                <FormattedLabelText text={sub} />
              </li>
            ))}
          </ul>
        </div>
      );
    }

    return (
      <div className="min-w-0 flex-1">
        <FormattedLabelText text={rawBody} />
      </div>
    );
  };

  if (orderedMarker) {
    return (
      <li className="ml-4 sm:ml-6 pl-3 border-l-2 border-teal-200/80 dark:border-teal-800/70 flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <span className="font-mono-tabular text-xs font-semibold text-teal-700 dark:text-teal-400 shrink-0 mt-0.5">
          {orderedMarker}
        </span>
        {renderBodyWithSublists(body, true)}
      </li>
    );
  }

  return (
    <li className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-teal-600 dark:before:text-teal-400">
      {renderBodyWithSublists(body, false)}
    </li>
  );
};

const StructuredTableCell: React.FC<{ text: string; isFirstCol: boolean }> = ({
  text,
  isFirstCol,
}) => {
  if (text.includes('\n')) {
    const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
    return (
      <div className="space-y-1">
        {lines.map((line, idx) => {
          if (line.startsWith('• ')) {
            return (
              <div
                key={idx}
                className="pl-3.5 relative before:content-['•'] before:absolute before:left-0 before:text-teal-600 dark:before:text-teal-400"
              >
                <FormattedLabelText text={line.slice(2)} inheritColor={isFirstCol} />
              </div>
            );
          }
          return (
            <div key={idx}>
              <FormattedLabelText text={line} inheritColor={isFirstCol} />
            </div>
          );
        })}
      </div>
    );
  }

  const ordered = parseInlineOrderedList(text);
  if (ordered) {
    return (
      <div className="space-y-1.5">
        {ordered.lead && (
          <div>
            <FormattedLabelText text={ordered.lead} inheritColor={isFirstCol} />
          </div>
        )}
        <ol className="ml-2.5 pl-2.5 border-l-2 border-teal-200/80 dark:border-teal-800/60 space-y-1">
          {ordered.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-1.5">
              <span className="font-mono-tabular text-[11px] font-semibold text-teal-700 dark:text-teal-400 shrink-0 mt-0.5">
                {item.marker}
              </span>
              <span>
                <FormattedLabelText text={item.text} inheritColor={isFirstCol} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return <FormattedLabelText text={text} inheritColor={isFirstCol} maxLabelLen={45} />;
};

const StructuredNoteItem: React.FC<{
  text: string;
  bulletPrefix?: string;
}> = ({ text, bulletPrefix }) => {
  const ordered = parseInlineOrderedList(text);
  if (ordered) {
    return (
      <div className="space-y-1.5 leading-relaxed">
        {ordered.lead && (
          <div>
            {bulletPrefix && <span className="mr-1">{bulletPrefix}</span>}
            <FormattedLabelText text={ordered.lead} inheritColor />
          </div>
        )}
        <ol className="ml-4 pl-3 border-l-2 border-current/20 space-y-1">
          {ordered.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-mono-tabular text-xs font-semibold shrink-0 mt-0.5">
                {item.marker}
              </span>
              <span>
                <FormattedLabelText text={item.text} inheritColor />
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div className="leading-relaxed">
      {bulletPrefix && <span className="mr-1">{bulletPrefix}</span>}
      <FormattedLabelText text={text} inheritColor />
    </div>
  );
};

export const LessonsView: React.FC<LessonsViewProps> = ({
  selectedLessonId,
  reviewedLessons,
  onSelectLesson,
  onToggleReviewed,
  onPracticeModuleQuiz,
}) => {
  const [moduleFilter, setModuleFilter] = useState<'all' | ModuleId>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredLessons = useMemo(() => {
    if (moduleFilter === 'all') return LESSONS;
    return LESSONS.filter((l) => l.moduleId === moduleFilter);
  }, [moduleFilter]);

  const currentLesson =
    LESSONS.find((l) => l.id === selectedLessonId) || filteredLessons[0] || LESSONS[0];

  const globalIndex = LESSONS.findIndex((l) => l.id === currentLesson.id);
  const prevLesson = globalIndex > 0 ? LESSONS[globalIndex - 1] : null;
  const nextLesson = globalIndex < LESSONS.length - 1 ? LESSONS[globalIndex + 1] : null;
  const isReviewed = reviewedLessons.includes(currentLesson.id);

  const handleChooseLesson = (lessonId: string) => {
    onSelectLesson(lessonId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderLessonSidebarBody = () => (
    <>
      <div className="space-y-2">
        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Filter by Module
        </div>
        <div className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
          {(['all', 3, 4, 5] as const).map((m) => (
            <button
              key={String(m)}
              type="button"
              onClick={() => {
                setModuleFilter(m);
                if (m !== 'all') {
                  const firstInMod = LESSONS.find((l) => l.moduleId === m);
                  if (firstInMod && currentLesson.moduleId !== m) {
                    onSelectLesson(firstInMod.id);
                  }
                }
              }}
              className={`min-h-[38px] px-2 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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

      <div className="space-y-1 max-h-[52vh] lg:max-h-[60vh] overflow-y-auto pr-1">
        {filteredLessons.map((lesson) => {
          const active = lesson.id === currentLesson.id;
          const done = reviewedLessons.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => handleChooseLesson(lesson.id)}
              className={`w-full min-h-[44px] text-left px-3 py-2.5 rounded-lg border transition-colors flex items-start gap-2.5 ${
                active
                  ? 'bg-teal-50/80 dark:bg-teal-950/50 border-teal-500/70 text-slate-900 dark:text-slate-100'
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span className="mt-0.5 shrink-0">
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600" />
                )}
              </span>
              <div className="min-w-0">
                <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                  Mod {lesson.moduleId} · Lesson {lesson.lessonNumber} · {lesson.readMinutes} min
                </div>
                <div className="text-sm font-medium leading-snug">{lesson.title}</div>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      {/* Mobile Collapsible Lesson Switcher Bar */}
      <div className="lg:hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex-1 min-w-0 min-h-[44px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-left flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <List className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 truncate">
                  Mod {currentLesson.moduleId} · L{currentLesson.lessonNumber} ({globalIndex + 1}/
                  {LESSONS.length})
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                  {currentLesson.title}
                </div>
              </div>
            </div>
            {mobileMenuOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
            )}
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              disabled={!prevLesson}
              onClick={() => prevLesson && handleChooseLesson(prevLesson.id)}
              aria-label="Previous Lesson"
              className="min-w-[44px] min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 disabled:opacity-35"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!nextLesson}
              onClick={() => nextLesson && handleChooseLesson(nextLesson.id)}
              aria-label="Next Lesson"
              className="min-w-[44px] min-h-[44px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 disabled:opacity-35"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
            {renderLessonSidebarBody()}
          </div>
        )}
      </div>

      {/* Desktop Left Sidebar: Module Filter & Lesson List */}
      <aside className="hidden lg:block lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4 lg:sticky lg:top-20">
        {renderLessonSidebarBody()}
      </aside>

      {/* Main Lesson Content */}
      <article className="lg:col-span-8 space-y-5 sm:space-y-6 min-w-0">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-8 space-y-6">
          {/* Header & Metadata */}
          <header className="space-y-3 pb-5 sm:pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                {currentLesson.moduleTitle} · Lesson {currentLesson.lessonNumber} ·{' '}
                {currentLesson.sourcePages}
              </div>
              <button
                type="button"
                onClick={() => onToggleReviewed(currentLesson.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                  isReviewed
                    ? 'bg-teal-700 dark:bg-teal-600 border-teal-700 dark:border-teal-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>{isReviewed ? 'Reviewed' : 'Mark as Reviewed'}</span>
              </button>
            </div>

            <h1 className="text-xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 leading-tight">
              {currentLesson.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {currentLesson.summaryLead}
            </p>

            {/* Objectives */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Enabling Objectives
              </div>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                {currentLesson.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono-tabular text-xs text-teal-700 dark:text-teal-400 mt-0.5">
                      {idx + 1}.
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Section Jump Bar */}
            {currentLesson.sections.length > 1 && (
              <div className="pt-2">
                <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Jump to Chapter Section
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  {currentLesson.sections.map((sec, sIdx) => (
                    <a
                      key={sIdx}
                      href={`#lesson-sec-${sIdx}`}
                      className="px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-700 dark:text-slate-300 hover:border-teal-500 hover:text-teal-700 dark:hover:text-teal-300 whitespace-nowrap shrink-0 transition-colors"
                    >
                      {sIdx + 1}. {sec.heading.length > 34 ? `${sec.heading.slice(0, 32)}…` : sec.heading}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </header>

          {/* Visual Vector Diagram */}
          <figure className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3 sm:p-4 space-y-2">
            <div className="sm:hidden text-[11px] text-slate-500 dark:text-slate-400 text-center">
              Swipe diagram horizontally to inspect labels →
            </div>
            <div className="overflow-x-auto pb-1">
              <div className="min-w-[560px] sm:min-w-0">
                <LessonDiagram diagramId={currentLesson.diagramId} />
              </div>
            </div>
            <figcaption className="text-xs text-slate-500 dark:text-slate-400 text-center">
              {currentLesson.diagramCaption}
            </figcaption>
          </figure>

          {/* Additional Textbook Figures (when lesson has multiple diagrams) */}
          {currentLesson.extraDiagrams && currentLesson.extraDiagrams.length > 0 && (
            <div className="space-y-4">
              {currentLesson.extraDiagrams.map((extra) => (
                <figure
                  key={extra.diagramId}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3 sm:p-4 space-y-2"
                >
                  <div className="sm:hidden text-[11px] text-slate-500 dark:text-slate-400 text-center">
                    Swipe diagram horizontally to inspect labels →
                  </div>
                  <div className="overflow-x-auto pb-1">
                    <div className="min-w-[560px] sm:min-w-0">
                      <LessonDiagram diagramId={extra.diagramId} />
                    </div>
                  </div>
                  <figcaption className="text-xs text-slate-500 dark:text-slate-400 text-center">
                    {extra.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Structured Lesson Sections */}
          <div className="space-y-7 sm:space-y-8">
            {currentLesson.sections.map((section, sIdx) => (
              <section
                key={sIdx}
                id={`lesson-sec-${sIdx}`}
                className="space-y-3 scroll-mt-28 md:scroll-mt-24"
              >
                <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <StructuredParagraph key={pIdx} text={p} />
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((b, bIdx) => (
                      <StructuredBulletItem key={bIdx} text={b} />
                    ))}
                  </ul>
                )}
                {section.table && (
                  <div className="pt-2">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                        {section.table.title}
                      </div>
                      <span className="sm:hidden text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                        Swipe table →
                      </span>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                      <table className="w-full min-w-[520px] sm:min-w-0 text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
                            {section.table.headers.map((h, hIdx) => (
                              <th
                                key={hIdx}
                                className="px-3 sm:px-4 py-2.5 font-semibold text-xs text-slate-700 dark:text-slate-200"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="bg-white dark:bg-slate-900 hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3 sm:px-4 py-3 align-top leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-medium text-slate-900 dark:text-slate-100'
                                      : 'text-slate-600 dark:text-slate-300'
                                  }`}
                                >
                                  <StructuredTableCell text={cell} isFirstCol={cIdx === 0} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Concrete Examples */}
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <Lightbulb className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
              <span>Concrete Examples</span>
            </div>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {currentLesson.concreteExamples.map((ex, idx) => (
                <li key={idx}>
                  <StructuredNoteItem text={ex} />
                </li>
              ))}
            </ul>
          </section>

          {/* Common Exam Traps & Exam Focus Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/25 p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-900 dark:text-amber-300">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Common Exam Traps</span>
              </div>
              <ul className="space-y-2 text-sm text-amber-950/90 dark:text-amber-100/90">
                {currentLesson.examTraps.map((trap, idx) => (
                  <li key={idx}>
                    <StructuredNoteItem text={trap} bulletPrefix="•" />
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-teal-300/80 dark:border-teal-800/70 bg-teal-50/70 dark:bg-teal-950/25 p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-teal-900 dark:text-teal-300">
                <Target className="w-4 h-4 shrink-0" />
                <span>Exam Focus</span>
              </div>
              <ul className="space-y-2 text-sm text-teal-950/90 dark:text-teal-100/90">
                {currentLesson.examFocus.map((focus, idx) => (
                  <li key={idx}>
                    <StructuredNoteItem text={focus} bulletPrefix="•" />
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* References */}
          <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold">Module Sources:</span>{' '}
            {currentLesson.references.join(' · ')}
          </div>
        </div>

        {/* Compact Lesson Summary & Backtrack Card */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Lesson Summary &amp; Backtrack
            </h3>
            <button
              type="button"
              onClick={() => onToggleReviewed(currentLesson.id)}
              className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                isReviewed
                  ? 'bg-teal-700 dark:bg-teal-600 border-teal-700 dark:border-teal-600 text-white'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <BookmarkCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{isReviewed ? 'Reviewed' : 'Mark as Reviewed'}</span>
            </button>
          </div>

          <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            {currentLesson.keyTakeaways.map((tk, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-teal-600 dark:text-teal-400 font-semibold">—</span>
                <div className="min-w-0 flex-1">
                  <StructuredNoteItem text={tk} />
                </div>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2">
              <button
                type="button"
                disabled={!prevLesson}
                onClick={() => prevLesson && handleChooseLesson(prevLesson.id)}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium border flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                  prevLesson
                    ? 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    : 'border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                disabled={!nextLesson}
                onClick={() => nextLesson && handleChooseLesson(nextLesson.id)}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-medium border flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 ${
                  nextLesson
                    ? 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                    : 'border-slate-100 dark:border-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                }`}
              >
                <span>Next Lesson</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onPracticeModuleQuiz(currentLesson.moduleId)}
              className="min-h-[44px] px-4 py-2 rounded-lg text-xs font-medium bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white transition-colors whitespace-nowrap shrink-0 text-center"
            >
              Practice Module {currentLesson.moduleId} Quiz
            </button>
          </div>
        </section>
      </article>
    </div>
  );
};
