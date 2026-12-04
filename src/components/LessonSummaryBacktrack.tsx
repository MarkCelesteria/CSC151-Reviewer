import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  History,
  Layers,
  RotateCcw,
  Search,
} from 'lucide-react';
import { CHAPTER_META } from '../data/mcqBank';
import { LessonItem } from '../types/exam';

interface LessonSummaryBacktrackProps {
  currentLesson: LessonItem;
  allLessons: LessonItem[];
  reviewedSet: Set<string>;
  visitHistory: string[];
  onSelectLesson: (lessonId: string) => void;
  onJumpToSection: (sectionIndex: number) => void;
}

function getFirstSentence(text: string): string {
  const clean = text.trim();
  const match = clean.match(/^.*?[.!?](?:\s|$)/);
  if (match && match[0].length <= 180) return match[0].trim();
  return clean.length > 160 ? `${clean.slice(0, 157).trim()}...` : clean;
}

export const LessonSummaryBacktrack: React.FC<LessonSummaryBacktrackProps> = ({
  currentLesson,
  allLessons,
  reviewedSet,
  visitHistory,
  onSelectLesson,
  onJumpToSection,
}) => {
  const [scope, setScope] = useState<'upToCurrent' | 'all'>('upToCurrent');
  const [order, setOrder] = useState<'backtrack' | 'chronological'>('backtrack');
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const currentIdx = useMemo(
    () => allLessons.findIndex((l) => l.id === currentLesson.id),
    [allLessons, currentLesson.id]
  );

  const recentTrail = useMemo(() => {
    const seen = new Set<string>([currentLesson.id]);
    const items: LessonItem[] = [];
    for (let i = visitHistory.length - 1; i >= 0; i--) {
      const id = visitHistory[i];
      if (seen.has(id)) continue;
      const found = allLessons.find((l) => l.id === id);
      if (found) {
        seen.add(id);
        items.push(found);
      }
      if (items.length >= 4) break;
    }
    return items;
  }, [visitHistory, currentLesson.id, allLessons]);

  const currentCallouts = useMemo(
    () =>
      currentLesson.sections
        .map((sec, idx) => (sec.callout ? { idx, callout: sec.callout } : null))
        .filter((item): item is NonNullable<typeof item> => item !== null),
    [currentLesson]
  );

  const finalWalkthroughAnswer = useMemo(
    () => currentLesson.walkthroughSteps.find((s) => s.isAnswer),
    [currentLesson]
  );

  const backtrackLessons = useMemo(() => {
    const base =
      scope === 'upToCurrent' && currentIdx >= 0
        ? allLessons.slice(0, currentIdx + 1)
        : allLessons;

    const q = query.trim().toLowerCase();
    const filtered = q
      ? base.filter((item) => {
          if (
            item.title.toLowerCase().includes(q) ||
            item.summary.toLowerCase().includes(q) ||
            item.source.toLowerCase().includes(q)
          ) {
            return true;
          }
          return item.sections.some(
            (s) =>
              s.heading.toLowerCase().includes(q) ||
              s.bullets?.some((b) => b.term?.toLowerCase().includes(q))
          );
        })
      : base;

    return order === 'backtrack' ? [...filtered].reverse() : filtered;
  }, [allLessons, currentIdx, scope, order, query]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="mt-6 space-y-5 border-t border-slate-200 pt-6 dark:border-slate-800">
      {/* Section Header + Recent Backtrack Trail */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            <History className="h-3.5 w-3.5 shrink-0" />
            <span>End-of-Lesson Summary &amp; Backtrack</span>
          </div>
          <h3 className="mt-0.5 font-display text-base font-bold text-slate-900 sm:text-lg dark:text-slate-50">
            Recap Lesson {currentLesson.number} &amp; Backtrack Everything Covered
          </h3>
        </div>

        {recentTrail.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Recent trail:
            </span>
            {recentTrail.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectLesson(item.id)}
                title={item.title}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[11px] font-semibold text-slate-700 transition-colors hover:border-sky-500 hover:bg-sky-50 hover:text-sky-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-500 dark:hover:bg-sky-950/60 dark:hover:text-sky-300"
              >
                <RotateCcw className="h-3 w-3 shrink-0" />
                <span>L{String(item.number).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Part 1: Current Lesson Quick Summary & Section Jump */}
      <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-900/70 dark:bg-sky-950/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-sky-950 dark:text-sky-200">
            <BookmarkCheck className="h-4 w-4 shrink-0 text-sky-700 dark:text-sky-400" />
            <span>
              Lesson {currentLesson.number} Quick Recap ({currentLesson.sections.length}{' '}
              sections)
            </span>
          </div>
          <span className="font-mono text-[11px] text-sky-800/80 dark:text-sky-300/80">
            Click any section to jump back up
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
          {currentLesson.summary}
        </p>

        {/* Section-by-Section Cards */}
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {currentLesson.sections.map((sec, idx) => {
            const terms =
              sec.bullets
                ?.map((b) => b.term)
                .filter((t): t is string => Boolean(t)) ?? [];
            const fallbackText = sec.paragraphs?.[0]
              ? getFirstSentence(sec.paragraphs[0])
              : sec.bullets?.[0]?.text
                ? getFirstSentence(sec.bullets[0].text)
                : '';

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onJumpToSection(idx)}
                className="group flex flex-col justify-between rounded-md border border-slate-200 bg-white p-3 text-left transition-colors hover:border-sky-500 hover:bg-sky-50/40 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-500 dark:hover:bg-sky-950/30"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold leading-snug text-slate-900 group-hover:text-sky-800 dark:text-slate-100 dark:group-hover:text-sky-300">
                      {sec.heading}
                    </span>
                    <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 transition-colors group-hover:text-sky-600 dark:text-slate-500 dark:group-hover:text-sky-400" />
                  </div>

                  {terms.length > 0 ? (
                    <ul className="mt-2 space-y-1">
                      {terms.slice(0, 4).map((term, tIdx) => (
                        <li
                          key={tIdx}
                          className="flex items-start gap-1.5 text-[11px] leading-snug text-slate-600 dark:text-slate-300"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-500 dark:bg-sky-400" />
                          <span>{term}</span>
                        </li>
                      ))}
                      {terms.length > 4 && (
                        <li className="pl-2.5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
                          +{terms.length - 4} more points
                        </li>
                      )}
                    </ul>
                  ) : fallbackText ? (
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                      {fallbackText}
                    </p>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        {/* Key Callouts / Walkthrough Answer from this lesson */}
        {(currentCallouts.length > 0 || finalWalkthroughAnswer) && (
          <div className="mt-3 space-y-2">
            {currentCallouts.map(({ idx, callout }) => (
              <div
                key={idx}
                className={`rounded-md border px-3 py-2 text-xs leading-relaxed ${
                  callout.kind === 'warn'
                    ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-200'
                    : 'border-sky-200 bg-white text-sky-950 dark:border-sky-800/80 dark:bg-slate-900 dark:text-sky-200'
                }`}
              >
                <strong className="font-semibold">{callout.label}: </strong>
                {callout.text}
              </div>
            ))}
            {finalWalkthroughAnswer && (
              <div className="rounded-md border border-emerald-300 bg-emerald-50/80 px-3 py-2 text-xs leading-relaxed text-emerald-950 dark:border-emerald-800/80 dark:bg-emerald-950/35 dark:text-emerald-200">
                <strong className="font-semibold">Walkthrough Takeaway: </strong>
                <span className="font-mono">{finalWalkthroughAnswer.line}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Part 2: Cumulative Backtrack Map Across All Lessons */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Layers className="h-4 w-4 shrink-0 text-slate-600 dark:text-slate-300" />
              <h4 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                All-Lessons Backtrack Index
              </h4>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                ({backtrackLessons.length})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex rounded-md border border-slate-300 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => setScope('upToCurrent')}
                  className={`rounded px-2 py-1 text-[11px] font-semibold transition-colors ${
                    scope === 'upToCurrent'
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                  }`}
                >
                  Lessons 1–{currentLesson.number}
                </button>
                <button
                  type="button"
                  onClick={() => setScope('all')}
                  className={`rounded px-2 py-1 text-[11px] font-semibold transition-colors ${
                    scope === 'all'
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                  }`}
                >
                  All {allLessons.length}
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  setOrder((prev) =>
                    prev === 'backtrack' ? 'chronological' : 'backtrack'
                  )
                }
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {order === 'backtrack' ? 'Order: Backtrack (Newest First)' : 'Order: 1 → End'}
              </button>
            </div>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter summaries by topic, term, or chapter (e.g. semaphore, DMA, SJF)..."
              className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
            />
          </div>
        </div>

        {backtrackLessons.length === 0 ? (
          <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            No lessons match “{query}”. Clear the search box or switch to All {allLessons.length}.
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            {backtrackLessons.map((item) => {
              const isCurrent = item.id === currentLesson.id;
              const isDone = reviewedSet.has(item.id);
              const isExpanded = Boolean(expandedIds[item.id]);
              const meta = CHAPTER_META[item.topic];

              return (
                <div
                  key={item.id}
                  className={`rounded-md border bg-white transition-colors dark:bg-slate-900 ${
                    isCurrent
                      ? 'border-sky-400 ring-1 ring-sky-200 dark:border-sky-600 dark:ring-sky-900/60'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-col gap-2.5 p-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="font-mono font-bold text-sky-700 tabular-nums dark:text-sky-400">
                          L{String(item.number).padStart(2, '0')}
                        </span>
                        <span className="font-semibold text-slate-500 dark:text-slate-400">
                          {meta.chapterShort} · {item.source}
                        </span>
                        {isCurrent && (
                          <span className="rounded bg-sky-100 px-1.5 py-0.5 font-semibold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                            Current
                          </span>
                        )}
                        {isDone && (
                          <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" />
                            <span>Reviewed</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-1 text-xs font-bold text-slate-900 sm:text-sm dark:text-slate-100">
                        {item.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => toggleExpanded(item.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                      >
                        <span>{isExpanded ? 'Hide Points' : 'Key Points'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )}
                      </button>

                      {!isCurrent && (
                        <button
                          type="button"
                          onClick={() => onSelectLesson(item.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-sky-600 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-900 transition-colors hover:bg-sky-100 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/60"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Backtrack</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="space-y-2 border-t border-slate-100 bg-slate-50/70 px-3 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950/40">
                      {item.sections.map((sec, sIdx) => {
                        const terms =
                          sec.bullets
                            ?.map((b) => b.term)
                            .filter((t): t is string => Boolean(t)) ?? [];
                        return (
                          <div key={sIdx}>
                            <div className="font-semibold text-slate-800 dark:text-slate-200">
                              {sec.heading}
                            </div>
                            {terms.length > 0 && (
                              <div className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                                {terms.join(' · ')}
                              </div>
                            )}
                            {sec.callout && (
                              <div className="mt-1 text-[11px] text-amber-800 dark:text-amber-300">
                                <strong>{sec.callout.label}: </strong>
                                {sec.callout.text}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
