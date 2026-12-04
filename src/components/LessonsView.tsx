import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Columns2,
  ExternalLink,
  FileText,
  Lightbulb,
  ListChecks,
  PlayCircle,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { COMPARISON_CELL_EXAMPLES } from '../data/comparisonExamples';
import { COMPARISONS_BANK } from '../data/comparisonsBank';
import { LESSONS_BANK } from '../data/lessonsBank';
import { CHAPTER_META, TOPIC_LABELS } from '../data/mcqBank';
import { formatNum, scheduleProcesses } from '../lib/scheduler';
import { SchedAlg, TopicId } from '../types/exam';
import { CustomSelect, CustomSelectOption } from './CustomSelect';
import { GanttChart } from './GanttChart';
import { hasLessonAnimation, LessonAnimationPanel } from './LessonAnimations';
import { LessonSummaryBacktrack } from './LessonSummaryBacktrack';
import { LessonSectionDiagram } from './visualizations/LessonVectorDiagrams';

interface LessonsViewProps {
  reviewedIds: string[];
  initialLessonId?: string;
  onToggleReviewed: (lessonId: string) => void;
  onPracticeTopicQuiz: (topic: TopicId) => void;
  onPracticeSchedulingAlg: (alg: SchedAlg) => void;
}

const TOPIC_ORDER: TopicId[] = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7'];

export const LessonsView: React.FC<LessonsViewProps> = ({
  reviewedIds,
  initialLessonId,
  onToggleReviewed,
  onPracticeTopicQuiz,
  onPracticeSchedulingAlg,
}) => {
  const [viewMode, setViewMode] = useState<'lessons' | 'comparisons'>('lessons');
  const [activeLessonId, setActiveLessonId] = useState<string>(
    initialLessonId || LESSONS_BANK[0].id
  );
  const [innerTab, setInnerTab] = useState<'notes' | 'walkthrough' | 'animation'>('notes');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [pendingSectionIdx, setPendingSectionIdx] = useState<number | null>(null);
  const [visitHistory, setVisitHistory] = useState<string[]>(() => [
    initialLessonId || LESSONS_BANK[0].id,
  ]);
  const [lectureViewer, setLectureViewer] = useState<{
    youtubeId: string;
    mode: 'read' | 'watch';
  } | null>(null);

  // Comparisons directory filter state
  const [cmpTopic, setCmpTopic] = useState<TopicId | 'all'>('all');
  const [cmpQuery, setCmpQuery] = useState('');
  const [activeExamples, setActiveExamples] = useState<
    Record<string, { rIdx: number; cIdx: number } | null>
  >({});

  const activeIdx = useMemo(
    () => Math.max(0, LESSONS_BANK.findIndex((l) => l.id === activeLessonId)),
    [activeLessonId]
  );
  const lesson = LESSONS_BANK[activeIdx];
  const reviewedSet = useMemo(() => new Set(reviewedIds), [reviewedIds]);

  useEffect(() => {
    if (initialLessonId) {
      setActiveLessonId(initialLessonId);
      setVisitHistory((prev) =>
        prev[prev.length - 1] === initialLessonId ? prev : [...prev, initialLessonId]
      );
      setViewMode('lessons');
      setInnerTab('notes');
    }
  }, [initialLessonId]);

  useEffect(() => {
    setStepIdx(0);
    setLectureViewer(null);
  }, [activeLessonId]);

  useEffect(() => {
    if (innerTab === 'animation' && !hasLessonAnimation(lesson)) {
      setInnerTab('notes');
    }
  }, [lesson, innerTab]);

  useEffect(() => {
    if (innerTab === 'notes' && pendingSectionIdx !== null) {
      const el = document.getElementById(`lesson-section-${pendingSectionIdx}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingSectionIdx(null);
    }
  }, [innerTab, pendingSectionIdx, activeLessonId]);

  const showAnimationTab = hasLessonAnimation(lesson);

  const demoResult = useMemo(() => {
    if (!lesson.schedDemo) return null;
    return scheduleProcesses(lesson.schedDemo.procs, lesson.schedDemo.opt);
  }, [lesson]);

  const filteredComparisons = useMemo(() => {
    const q = cmpQuery.trim().toLowerCase();
    return COMPARISONS_BANK.filter((item) => {
      if (cmpTopic !== 'all' && item.topic !== cmpTopic) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.realDifference.toLowerCase().includes(q) ||
        (item.examTrap?.toLowerCase().includes(q) ?? false) ||
        item.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q)))
      );
    });
  }, [cmpTopic, cmpQuery]);

  const totalSteps = lesson.walkthroughSteps.length;

  const selectLesson = (id: string) => {
    setActiveLessonId(id);
    setVisitHistory((prev) => (prev[prev.length - 1] === id ? prev : [...prev, id]));
    setInnerTab('notes');
    setStepIdx(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSection = (sectionIndex: number) => {
    if (innerTab === 'notes') {
      const el = document.getElementById(`lesson-section-${sectionIndex}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    setPendingSectionIdx(sectionIndex);
    setInnerTab('notes');
  };

  const openLessonFromComparison = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setVisitHistory((prev) =>
      prev[prev.length - 1] === lessonId ? prev : [...prev, lessonId]
    );
    setInnerTab('notes');
    setViewMode('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const lessonComparisonCount = useMemo(
    () => COMPARISONS_BANK.filter((c) => c.lessonId === lesson.id).length,
    [lesson.id]
  );

  const openComparisonsForTopic = (topicId: TopicId) => {
    setCmpTopic(topicId);
    setCmpQuery('');
    setViewMode('comparisons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCellExample = (cmpId: string, rIdx: number, cIdx: number) => {
    setActiveExamples((prev) => {
      const current = prev[cmpId];
      if (current && current.rIdx === rIdx && current.cIdx === cIdx) {
        return { ...prev, [cmpId]: null };
      }
      return { ...prev, [cmpId]: { rIdx, cIdx } };
    });
  };

  return (
    <div className="min-w-0 space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Learning Material · {LESSONS_BANK.length} Lessons · {COMPARISONS_BANK.length}{' '}
              Literal Comparisons
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
              Full Course Lessons &amp; Literal Exam Comparisons
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Start from zero OS background with plain-English explanations, everyday analogies,
              side-by-side X vs. Y comparisons, and interactive walkthroughs across Chapters 1–7.
            </p>
          </div>

          <div className="font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
            Reviewed: {reviewedIds.length} / {LESSONS_BANK.length} lessons
          </div>
        </div>

        {/* Top Mode Toggle: Course Lessons vs All Exam Comparisons */}
        <div className="mt-4">
          <div className="grid w-full grid-cols-1 gap-1 rounded-md border border-slate-300 bg-slate-100 p-0.5 sm:inline-flex sm:w-auto sm:flex-wrap dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setViewMode('lessons')}
              className={`inline-flex items-center justify-center gap-1.5 rounded px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                viewMode === 'lessons'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
              }`}
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>Course Lessons ({LESSONS_BANK.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('comparisons')}
              className={`inline-flex items-center justify-center gap-1.5 rounded px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                viewMode === 'comparisons'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
              }`}
            >
              <Columns2 className="h-4 w-4 shrink-0" />
              <span>All Exam Comparisons ({COMPARISONS_BANK.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mode A: All Exam Comparisons Directory */}
      {viewMode === 'comparisons' ? (
        <div className="space-y-5">
          {/* Filter + Search Bar */}
          <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCmpTopic('all')}
                className={`rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
                  cmpTopic === 'all'
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-500'
                }`}
              >
                All ({COMPARISONS_BANK.length})
              </button>
              {TOPIC_ORDER.map((t) => {
                const cnt = COMPARISONS_BANK.filter((c) => c.topic === t).length;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setCmpTopic(t)}
                    className={`rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
                      cmpTopic === t
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-500'
                    }`}
                  >
                    {CHAPTER_META[t].chapterShort} · {CHAPTER_META[t].unitShort.replace(' · ', ' / ')} ({cnt})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                value={cmpQuery}
                onChange={(e) => setCmpQuery(e.target.value)}
                placeholder="Search trap, microkernel, zombie..."
                className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
              />
            </div>
          </div>

          {filteredComparisons.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              No comparisons match “{cmpQuery}”. Clear the search box to see all{' '}
              {COMPARISONS_BANK.length} pairs.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredComparisons.map((cmp, idx) => {
                const selectedCell = activeExamples[cmp.id] ?? null;
                const cellExamples = COMPARISON_CELL_EXAMPLES[cmp.id];
                const selectedExampleText =
                  selectedCell && cellExamples?.[selectedCell.rIdx]?.[selectedCell.cIdx];

                return (
                  <article
                    key={cmp.id}
                    className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {String(idx + 1).padStart(2, '0')} · {TOPIC_LABELS[cmp.topic]}
                        </div>
                        <h2 className="mt-0.5 break-words font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                          {cmp.title}
                        </h2>
                      </div>

                      <button
                        type="button"
                        onClick={() => openLessonFromComparison(cmp.lessonId)}
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-sky-600 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                      >
                        <span>Open Full Lesson</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Literal Core Difference */}
                    <div className="mt-3 break-words rounded-md border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs leading-relaxed text-sky-950 sm:text-sm dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-100">
                      <strong className="font-semibold">What’s the Real Difference? </strong>
                      {cmp.realDifference}
                    </div>

                    {/* Side-by-Side Comparison Table with Per-Cell Relatable Examples */}
                    <div className="mt-3 max-w-full overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                            {cmp.headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-3 py-2 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {cmp.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="bg-white dark:bg-slate-900">
                              {row.map((cell, cIdx) => {
                                const hasExample = Boolean(cellExamples?.[rIdx]?.[cIdx]);
                                const isSelected =
                                  selectedCell?.rIdx === rIdx && selectedCell?.cIdx === cIdx;

                                return (
                                  <td
                                    key={cIdx}
                                    className={`align-top px-3 py-2.5 leading-relaxed transition-colors ${
                                      isSelected
                                        ? 'bg-emerald-50/80 dark:bg-emerald-950/35'
                                        : ''
                                    } ${
                                      cIdx === 0
                                        ? 'font-semibold text-slate-900 dark:text-slate-100'
                                        : 'text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    <div>{cell}</div>
                                    {hasExample && (
                                      <button
                                        type="button"
                                        onClick={() => toggleCellExample(cmp.id, rIdx, cIdx)}
                                        aria-expanded={isSelected}
                                        className={`mt-2 inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                                          isSelected
                                            ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-slate-950'
                                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-emerald-600 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-300'
                                        }`}
                                      >
                                        <Lightbulb className="h-3 w-3 shrink-0" />
                                        <span>{isSelected ? 'Hide Example' : 'Example'}</span>
                                      </button>
                                    )}
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Spotlight Card for Active Cell's Relatable Example */}
                    {selectedCell && selectedExampleText && (
                      <div className="mt-3 rounded-md border border-emerald-300 bg-emerald-50/85 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/40">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                              <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                              <span>Relatable Example</span>
                              <span aria-hidden="true">·</span>
                              <span>{cmp.rows[selectedCell.rIdx][0]}</span>
                              {selectedCell.cIdx > 0 && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{cmp.headers[selectedCell.cIdx]}</span>
                                </>
                              )}
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:text-emerald-100">
                              {selectedExampleText}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveExamples((prev) => ({ ...prev, [cmp.id]: null }))
                            }
                            aria-label="Close relatable example"
                            className="inline-flex shrink-0 items-center justify-center rounded border border-emerald-300 bg-white/90 p-1 text-emerald-800 transition-colors hover:bg-white dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300 dark:hover:bg-slate-800"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {cmp.examTrap && (
                      <div className="mt-3 rounded-md border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs leading-relaxed text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-200">
                        <strong className="font-semibold">Exam Watch-Out: </strong>
                        {cmp.examTrap}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Mode B: Main 2-Column Lessons Layout */
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Mobile Lesson Switcher (< lg) */}
          <div className="min-w-0 lg:hidden">
            <CustomSelect
              id="mobile-lesson-select"
              label={`Select Lesson (${LESSONS_BANK.length})`}
              value={lesson.id}
              onChange={selectLesson}
              options={TOPIC_ORDER.flatMap((topicId): CustomSelectOption[] =>
                LESSONS_BANK.filter((l) => l.topic === topicId).map((item) => ({
                  value: item.id,
                  group: `${CHAPTER_META[topicId].unitShort} · ${CHAPTER_META[topicId].chapterTitle}`,
                  label: `${String(item.number).padStart(2, '0')}. ${item.title}`,
                  sublabel: item.source,
                  badge: reviewedSet.has(item.id) ? '✓ Reviewed' : undefined,
                }))
              )}
            />
          </div>

          {/* Desktop Syllabus Sidebar */}
          <aside className="hidden min-w-0 space-y-5 lg:col-span-4 lg:block">
            {TOPIC_ORDER.map((topicId) => {
              const items = LESSONS_BANK.filter((l) => l.topic === topicId);
              const meta = CHAPTER_META[topicId];
              return (
                <div
                  key={topicId}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="border-b border-slate-200 bg-slate-50 px-3.5 py-2 dark:border-slate-800 dark:bg-slate-800/70">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                      {meta.unitShort} · {meta.unitTitle}
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                      {meta.chapterTitle}
                    </div>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {items.map((item) => {
                      const isActive = item.id === lesson.id;
                      const isDone = reviewedSet.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectLesson(item.id)}
                          className={`flex w-full items-start gap-2.5 px-3.5 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'bg-sky-50/80 text-sky-950 dark:bg-sky-950/60 dark:text-sky-100'
                              : 'bg-white text-slate-700 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <span
                            className={`mt-0.5 font-mono text-xs font-bold tabular-nums ${
                              isActive
                                ? 'text-sky-700 dark:text-sky-400'
                                : 'text-slate-400 dark:text-slate-500'
                            }`}
                          >
                            {String(item.number).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div
                              className={`text-xs font-semibold leading-snug ${
                                isActive
                                  ? 'text-slate-900 dark:text-slate-50'
                                  : 'text-slate-800 dark:text-slate-200'
                              }`}
                            >
                              {item.title}
                            </div>
                            <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                              {item.source}
                            </div>
                          </div>
                          {isDone && (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </aside>

          {/* Active Lesson Content */}
          <section className="min-w-0 space-y-4 lg:col-span-8">
            <div className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              {/* Lesson Title Row */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Lesson {lesson.number} · {TOPIC_LABELS[lesson.topic]} · {lesson.source}
                  </div>
                  <h2 className="mt-1 break-words font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                    {lesson.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {lesson.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleReviewed(lesson.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    reviewedSet.has(lesson.id)
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    {reviewedSet.has(lesson.id) ? 'Reviewed' : 'Mark Reviewed'}
                  </span>
                </button>
              </div>

              {/* Inner Mode Switcher */}
              <div className="mt-4 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setInnerTab('notes')}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    innerTab === 'notes'
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Full Lesson</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInnerTab('walkthrough')}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    innerTab === 'walkthrough'
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>Step-by-Step Walkthrough ({totalSteps})</span>
                </button>
                {showAnimationTab && (
                  <button
                    type="button"
                    onClick={() => setInnerTab('animation')}
                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      innerTab === 'animation'
                        ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    <span>Interactive Visualization</span>
                  </button>
                )}
              </div>

              {/* Notes View */}
              {innerTab === 'notes' && (
                <div className="mt-5 space-y-6">
                  {lesson.sections.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      id={`lesson-section-${sIdx}`}
                      className={`scroll-mt-24 ${
                        sIdx > 0 ? 'border-t border-slate-100 pt-5 dark:border-slate-800' : ''
                      }`}
                    >
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        {sec.heading}
                      </h3>

                      {sec.paragraphs?.map((p, pIdx) => (
                        <p
                          key={pIdx}
                          className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                        >
                          {p}
                        </p>
                      ))}

                      {sec.example && (
                        <div className="mt-3 rounded-md border border-emerald-200 bg-emerald-50/75 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-950 sm:text-sm dark:border-emerald-800/80 dark:bg-emerald-950/35 dark:text-emerald-100">
                          <div className="flex items-center gap-1.5 font-semibold text-emerald-900 dark:text-emerald-300">
                            <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                            <span>{sec.example.title}</span>
                          </div>
                          <p className="mt-1">{sec.example.text}</p>
                        </div>
                      )}

                      {sec.bullets && (
                        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                          {sec.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                              <span>
                                {b.term && (
                                  <strong className="text-slate-900 dark:text-slate-100">
                                    {b.term}:{' '}
                                  </strong>
                                )}
                                {b.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sec.table && (
                        <div className="mt-3 max-w-full overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                                {sec.table.headers.map((h, hIdx) => (
                                  <th key={hIdx} className="px-3 py-2 font-semibold">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                              {sec.table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="bg-white dark:bg-slate-900">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-3 py-2 leading-relaxed ${
                                        cIdx === 0
                                          ? 'font-semibold text-slate-900 dark:text-slate-100'
                                          : 'text-slate-700 dark:text-slate-300'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {sec.code && (
                        <pre className="mt-3 max-w-full overflow-x-auto rounded-md border border-slate-200 bg-slate-900 p-3.5 font-mono text-xs leading-relaxed text-slate-100 dark:border-slate-800 dark:bg-slate-950">
                          {sec.code}
                        </pre>
                      )}

                      <LessonSectionDiagram lessonId={lesson.id} sectionIndex={sIdx} />

                      {sec.callout && (
                        <div
                          className={`mt-3 rounded-md border px-3.5 py-2.5 text-xs leading-relaxed ${
                            sec.callout.kind === 'warn'
                              ? 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-800/80 dark:bg-amber-950/40 dark:text-amber-200'
                              : 'border-sky-200 bg-sky-50 text-sky-950 dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-200'
                          }`}
                        >
                          <strong className="font-semibold">{sec.callout.label}: </strong>
                          {sec.callout.text}
                        </div>
                      )}
                    </div>
                  ))}

                  {lesson.lectures && lesson.lectures.length > 0 && (
                    <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
                      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                          Class Lecture Videos
                        </h3>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Choose to read the full breakdown or watch the video
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                        {lesson.lectures.map((lec) => {
                          const isExpanded = lectureViewer?.youtubeId === lec.youtubeId;
                          const activeMode = isExpanded ? lectureViewer.mode : null;

                          const toggleMode = (mode: 'read' | 'watch') => {
                            setLectureViewer((prev) =>
                              prev?.youtubeId === lec.youtubeId && prev.mode === mode
                                ? null
                                : { youtubeId: lec.youtubeId, mode }
                            );
                          };

                          return (
                            <div
                              key={lec.youtubeId}
                              className={`flex flex-col justify-between gap-3 rounded-lg border p-4 transition-colors ${
                                isExpanded
                                  ? 'border-slate-300 bg-white md:col-span-2 dark:border-slate-700 dark:bg-slate-900'
                                  : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/50'
                              }`}
                            >
                              <div
                                className={`flex flex-col gap-3 ${
                                  isExpanded
                                    ? 'md:flex-row md:items-start md:justify-between md:gap-4'
                                    : 'h-full justify-between'
                                }`}
                              >
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                                    <span className="font-semibold text-amber-700 dark:text-amber-400">
                                      {lec.channel}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono tabular-nums">{lec.duration}</span>
                                  </div>
                                  <h4 className="mt-1 text-sm font-bold leading-snug text-slate-900 dark:text-slate-100">
                                    {lec.title}
                                  </h4>
                                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                    {lec.takeaways}
                                  </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 shrink-0 pt-1">
                                  <button
                                    type="button"
                                    onClick={() => toggleMode('read')}
                                    aria-expanded={activeMode === 'read'}
                                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                      activeMode === 'read'
                                        ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                    }`}
                                  >
                                    <FileText className="h-3.5 w-3.5" />
                                    <span>Read Breakdown</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => toggleMode('watch')}
                                    aria-expanded={activeMode === 'watch'}
                                    className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                      activeMode === 'watch'
                                        ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                    }`}
                                  >
                                    <PlayCircle className="h-3.5 w-3.5" />
                                    <span>Watch Video</span>
                                  </button>

                                  {isExpanded && (
                                    <button
                                      type="button"
                                      onClick={() => setLectureViewer(null)}
                                      aria-label="Close lecture panel"
                                      className="inline-flex shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                                    >
                                      <X className="h-3.5 w-3.5" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              {activeMode === 'read' && (
                                <div className="space-y-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                                    {lec.overview}
                                  </p>

                                  <div className="space-y-4">
                                    {lec.sections.map((section) => (
                                      <div key={section.heading}>
                                        <h5 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                                          {section.heading}
                                        </h5>
                                        <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                                          {section.points.map((pt, idx) => (
                                            <li key={idx} className="flex gap-2">
                                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500" />
                                              <span>{pt}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    ))}
                                  </div>

                                  <div className="flex flex-col gap-2 rounded-md border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs leading-relaxed text-sky-950 sm:flex-row sm:items-center sm:justify-between dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-sky-200">
                                    <div>
                                      <strong className="font-semibold">Exam Takeaway: </strong>
                                      {lec.examTakeaway}
                                    </div>
                                    <a
                                      href={lec.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-sky-800 hover:underline dark:text-sky-300"
                                    >
                                      <span>Open on YouTube</span>
                                      <ExternalLink className="h-3 w-3" />
                                    </a>
                                  </div>
                                </div>
                              )}

                              {activeMode === 'watch' && (
                                <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                                  <div className="aspect-video w-full overflow-hidden rounded-md border border-slate-200 bg-slate-950 dark:border-slate-800">
                                    <iframe
                                      src={`https://www.youtube.com/embed/${lec.youtubeId}`}
                                      title={lec.title}
                                      className="h-full w-full"
                                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                      allowFullScreen
                                    />
                                  </div>
                                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                                    <span>Prefer reading instead? Switch to Read Breakdown above.</span>
                                    <a
                                      href={lec.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-slate-700 hover:text-slate-900 hover:underline dark:text-slate-300 dark:hover:text-slate-100"
                                    >
                                      <span>Open on YouTube</span>
                                      <ExternalLink className="h-3 w-3" />
                                    </a>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {showAnimationTab && (
                    <div className="flex flex-col gap-2.5 rounded-lg border border-sky-200 bg-sky-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-sky-800/80 dark:bg-sky-950/35">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-sky-950 dark:text-sky-200">
                          Interactive Visualization Available
                        </div>
                        <p className="mt-0.5 text-xs text-sky-900/85 dark:text-sky-300/90">
                          Step through this lesson’s interactive simulator and diagram before moving on.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setInnerTab('animation');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-md bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 sm:self-auto dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        <span>Open Visualization</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Step-by-Step Walkthrough View */}
              {innerTab === 'walkthrough' && (
                <div className="mt-5 space-y-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                        {lesson.walkthroughTitle}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Each step shows both what happens and why. Try predicting the next step before advancing.
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                      Step {stepIdx + 1} of {totalSteps}
                    </span>
                  </div>

                  {/* Clickable Step Progress Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {lesson.walkthroughSteps.map((st, idx) => {
                      const isCurrent = idx === stepIdx;
                      const isRevealed = idx <= stepIdx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setStepIdx(idx)}
                          className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                            isCurrent
                              ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                              : isRevealed
                                ? 'border-slate-300 bg-slate-100 text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                                : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                          }`}
                        >
                          <span>Step {idx + 1}</span>
                          {st.isAnswer && isRevealed && <span>✓</span>}
                        </button>
                      );
                    })}
                  </div>

                  {/* Input Table before Gantt (for scheduling walkthroughs) */}
                  {lesson.schedDemo && (
                    <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-slate-800 dark:text-slate-100">
                          Given Process Table ({lesson.schedDemo.opt.alg}
                          {lesson.schedDemo.opt.q ? `, q = ${lesson.schedDemo.opt.q}` : ''})
                        </span>
                        {(lesson.schedDemo.opt.alg === 'PP' || lesson.schedDemo.opt.alg === 'PNP') && (
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            Lower priority # = higher priority
                          </span>
                        )}
                      </div>
                      <div className="max-w-full overflow-x-auto rounded border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                        <table className="w-full border-collapse text-left font-mono text-xs tabular-nums">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                              <th className="px-3 py-1.5">Process</th>
                              <th className="px-3 py-1.5">Arrival (AT)</th>
                              <th className="px-3 py-1.5">Burst (BT)</th>
                              {(lesson.schedDemo.opt.alg === 'PP' || lesson.schedDemo.opt.alg === 'PNP') && (
                                <th className="px-3 py-1.5">Priority</th>
                              )}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {lesson.schedDemo.procs.map((p) => (
                              <tr key={p.id}>
                                <td className="px-3 py-1.5 font-bold text-slate-900 dark:text-slate-100">
                                  {p.id}
                                </td>
                                <td className="px-3 py-1.5 text-slate-700 dark:text-slate-300">{p.at}</td>
                                <td className="px-3 py-1.5 text-slate-700 dark:text-slate-300">{p.bt}</td>
                                {(lesson.schedDemo?.opt.alg === 'PP' || lesson.schedDemo?.opt.alg === 'PNP') && (
                                  <td className="px-3 py-1.5 text-slate-700 dark:text-slate-300">{p.pr}</td>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Revealed Step Cards with Inline Explanations */}
                  <div className="space-y-2.5">
                    {lesson.walkthroughSteps.slice(0, stepIdx + 1).map((st, idx) => {
                      const isCurrent = idx === stepIdx;
                      return (
                        <div
                          key={idx}
                          className={`rounded-md border p-3.5 transition-colors ${
                            st.isAnswer
                              ? 'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/40'
                              : isCurrent
                                ? 'border-sky-500 bg-sky-50/70 dark:border-sky-500 dark:bg-sky-950/40'
                                : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span
                              className={`font-mono font-bold uppercase tracking-wider ${
                                st.isAnswer
                                  ? 'text-emerald-800 dark:text-emerald-300'
                                  : isCurrent
                                    ? 'text-sky-700 dark:text-sky-400'
                                    : 'text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              Step {idx + 1} · {st.tag}
                              {st.isAnswer ? ' · Final Result' : ''}
                            </span>
                          </div>
                          <div className="mt-1.5 break-words font-mono text-xs font-semibold text-slate-900 sm:text-sm dark:text-slate-100">
                            {st.line}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300">
                            {st.why}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Reveal Final Gantt Chart once walkthrough reaches final step */}
                  {demoResult && lesson.schedDemo && stepIdx >= totalSteps - 1 && (
                    <div className="space-y-3 rounded-md border border-emerald-300 bg-emerald-50/40 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/25">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-200">
                        <span className="font-semibold text-emerald-900 dark:text-emerald-300">
                          Final Resulting Gantt Chart
                        </span>
                        <span className="font-mono tabular-nums">
                          Avg TAT = {formatNum(demoResult.avg.tat)} · Avg WT ={' '}
                          {formatNum(demoResult.avg.wt)} · Util ={' '}
                          {formatNum(demoResult.util * 100)}%
                        </span>
                      </div>
                      <GanttChart segments={demoResult.gantt} compact />
                    </div>
                  )}

                  {/* Stepper Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={stepIdx === 0}
                        onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span>Back</span>
                      </button>
                      <button
                        type="button"
                        disabled={stepIdx >= totalSteps - 1}
                        onClick={() =>
                          setStepIdx((i) => Math.min(totalSteps - 1, i + 1))
                        }
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40 dark:hover:bg-sky-500"
                      >
                        <span>
                          {stepIdx >= totalSteps - 1 ? 'Completed' : 'Next Step'}
                        </span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setStepIdx(totalSteps - 1)}
                        className="shrink-0 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        Show All Steps
                      </button>
                      <button
                        type="button"
                        onClick={() => setStepIdx(0)}
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Restart</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Live Animation View */}
              {innerTab === 'animation' && showAnimationTab && (
                <div className="mt-5">
                  <LessonAnimationPanel lesson={lesson} />
                </div>
              )}

              {/* End-of-Lesson Summary & Backtrack Index */}
              <LessonSummaryBacktrack
                currentLesson={lesson}
                allLessons={LESSONS_BANK}
                reviewedSet={reviewedSet}
                visitHistory={visitHistory}
                onSelectLesson={selectLesson}
                onJumpToSection={handleJumpToSection}
              />

              {/* Bottom Actions: Practice Links & Lesson Prev/Next */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onPracticeTopicQuiz(lesson.topic)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-sky-600 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
                  >
                    <ListChecks className="h-3.5 w-3.5" />
                    <span>
                      Practice {CHAPTER_META[lesson.topic].chapterShort} (
                      {CHAPTER_META[lesson.topic].unitShort.replace(' · ', ' / ')}) MCQs
                    </span>
                  </button>

                  {lessonComparisonCount > 0 && (
                    <button
                      type="button"
                      onClick={() => openComparisonsForTopic(lesson.topic)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-emerald-600 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
                    >
                      <Lightbulb className="h-3.5 w-3.5" />
                      <span>Compare + Relatable Examples</span>
                    </button>
                  )}

                  {lesson.linkedAlg && (
                    <button
                      type="button"
                      onClick={() => onPracticeSchedulingAlg(lesson.linkedAlg!)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-sky-600 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/60"
                    >
                      <Calculator className="h-3.5 w-3.5" />
                      <span>Solve {lesson.linkedAlg} Problems</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={activeIdx === 0}
                    onClick={() => selectLesson(LESSONS_BANK[activeIdx - 1].id)}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    disabled={activeIdx >= LESSONS_BANK.length - 1}
                    onClick={() => selectLesson(LESSONS_BANK[activeIdx + 1].id)}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
                  >
                    <span>Next Lesson</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
