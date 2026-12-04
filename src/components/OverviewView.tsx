import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardCheck,
  FilePenLine,
  GraduationCap,
  ListChecks,
} from 'lucide-react';
import { DIRECT_ANSWER_BANK } from '../data/directAnswerBank';
import { ESSAY_BANK } from '../data/essayBank';
import { GLOSSARY_BANK } from '../data/glossaryBank';
import { LESSONS_BANK } from '../data/lessonsBank';
import { CHAPTER_META, MCQ_BANK } from '../data/mcqBank';
import { SCHED_PRESET_PROBLEMS } from '../data/schedProblems';
import { SCHED_ALG_SHORT } from '../lib/scheduler';
import { SchedAlg, TopicId } from '../types/exam';
import { NavSection } from './Header';

interface OverviewViewProps {
  reviewedLessonIds: string[];
  mcqStats: { attempted: number; correct: number };
  missedCount: number;
  directStats: { attempted: number; correct: number };
  solvedSchedIds: string[];
  essayDrafts: Record<string, string>;
  onNavigate: (section: NavSection) => void;
  onOpenDirectDrill: () => void;
}

const TOPICS_OVERVIEW: { id: TopicId; chapters: string; focus: string }[] = [
  {
    id: 'ch1',
    chapters: 'OSC Ch 1 · Introduction',
    focus:
      'User vs. system views, hardware interrupts vs. traps, Intel interrupt vectors, storage hierarchy & cache coherency, DMA, SMP/NUMA/clustering, dual-mode (0/1) & timer, virtualization, kernel data structures, and FOSS.',
  },
  {
    id: 'ch2',
    chapters: 'OSC Ch 2 · OS Structures',
    focus:
      'OS services, API vs. system call, 3 parameter-passing methods, 6 syscall categories, linkers/loaders, monolithic/layered/microkernel/LKM/hybrid kernels, UEFI/GRUB/systemd boot, core dumps, /proc, and eBPF.',
  },
  {
    id: 'ch3',
    chapters: 'OSC Ch 3 · Processes',
    focus:
      'Process memory layout (text/data/heap/stack), PCB, 5-state lifecycle & context switches, fork()/exec()/wait()/exit(), zombie vs. orphan, Android & Chrome process models, shared memory circular buffer, pipes, sockets & RPC.',
  },
  {
    id: 'ch4',
    chapters: 'OSC Ch 4 · Threads & Concurrency',
    focus:
      'Per-thread private vs. shared state, concurrency vs. parallelism, Amdahl’s Law, Many-to-One/One-to-One/Many-to-Many mappings, Pthreads/Windows/Java APIs, thread pools/Fork-Join/OpenMP/GCD, fork() in threads, cancellation, TLS & clone().',
  },
  {
    id: 'ch5',
    chapters: 'OSC Ch 5 · CPU Scheduling',
    focus:
      'CPU–I/O bursts, dispatcher latency, FCFS & convoy effect, SJF/SRTF & exponential burst averaging, Priority & aging, Round Robin & context-switch overhead, MLQ/MLFQ, PCS/SCS, affinity, RM/EDF, Linux CFS, and Little’s Law.',
  },
  {
    id: 'ch6',
    chapters: 'OSC Ch 6 · Synchronization Tools',
    focus:
      'Race conditions, critical-section problem (mutual exclusion, progress, bounded waiting), Peterson reordering, memory barriers, test_and_set & CAS, atomic variables, mutex spinlocks, counting/binary semaphores, monitors, condition variables, and priority inheritance.',
  },
  {
    id: 'ch7',
    chapters: 'OSC Ch 7 · Synchronization Examples',
    focus:
      'Bounded-Buffer (mutex/empty/full & wait ordering), First vs. Second Readers–Writers, Dining Philosophers deadlock & monitor solution, Windows dispatcher objects, Linux spinlocks & seqlocks, POSIX named/unnamed semaphores & condvars, Java synchronized & ReentrantLock, and STM/HTM.',
  },
];

const ALGS: SchedAlg[] = ['FCFS', 'SJF', 'SRTF', 'PNP', 'PP', 'RR'];

export const OverviewView: React.FC<OverviewViewProps> = ({
  reviewedLessonIds,
  mcqStats,
  missedCount,
  directStats,
  solvedSchedIds,
  essayDrafts,
  onNavigate,
  onOpenDirectDrill,
}) => {
  const accuracy =
    mcqStats.attempted > 0
      ? Math.round((mcqStats.correct / mcqStats.attempted) * 100)
      : 0;
  const draftedEssays = Object.values(essayDrafts).filter((v) => v.trim().length > 0).length;

  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Silberschatz Operating System Concepts (10th Ed.) · Topics 1, 2.1, 2.2 &amp; 3 (Units 1–3) · Chapters 1–7
        </p>
        <div className="mt-2 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
              Lessons, Practice &amp; Exam Prep Across Chapters 1–7
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Start from zero prior OS knowledge with all {LESSONS_BANK.length} full plain-English
              lessons (complete with analogies and step-by-step traces), then test mastery with
              close-distractor MCQs, essay prompts, and CPU scheduling practice.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('lessons')}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Study Lessons</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mock')}
              className="inline-flex items-center gap-2 rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-600 dark:hover:bg-sky-500"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Take Full Mock Exam</span>
            </button>
          </div>
        </div>

        {/* Readiness Strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Lessons Reviewed
            </div>
            <div className="mt-1 flex items-baseline justify-between tabular-nums">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {reviewedLessonIds.length}/{LESSONS_BANK.length}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Full lessons + traces
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              MCQs &amp; Direct Recall
            </div>
            <div className="mt-1 flex items-baseline justify-between tabular-nums">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {mcqStats.attempted > 0 ? `${accuracy}%` : '—'}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {mcqStats.attempted} MCQs ({missedCount} missed) · {directStats.attempted}/
                {DIRECT_ANSWER_BANK.length} direct
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Scheduling Presets Solved
            </div>
            <div className="mt-1 flex items-baseline justify-between tabular-nums">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {solvedSchedIds.length}/{SCHED_PRESET_PROBLEMS.length}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                6 algorithms + generator
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Essay Prompts Drafted
            </div>
            <div className="mt-1 flex items-baseline justify-between tabular-nums">
              <span className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                {draftedEssays}/{ESSAY_BANK.length}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Rubrics + model answers
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Learning & Exam Modules */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <GraduationCap className="h-4 w-4" />
              <span>Learn · Material</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {LESSONS_BANK.length} Course Lessons
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Plain-English explanations from first principles, real-world analogies, comparison
              tables, code traces, and walkthroughs across Chapters 1–7.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('lessons')}
            className="mt-5 inline-flex items-center justify-between rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800/80"
          >
            <span>Open Lessons</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <ListChecks className="h-4 w-4" />
              <span>Exam · Concepts</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {MCQ_BANK.length} Concept + {DIRECT_ANSWER_BANK.length} Direct ID MCQs
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Practice close-distractor multiple-choice scenarios or fast &ldquo;what is
              this?&rdquo; direct-identification multiple-choice drills across Chapters 1–7.
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center justify-between rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800/80"
            >
              <span>Open All Quizzes ({MCQ_BANK.length + DIRECT_ANSWER_BANK.length})</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onOpenDirectDrill}
              className="inline-flex items-center justify-between rounded-md border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-sky-700 hover:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-sky-400 dark:hover:border-sky-500"
            >
              <span>Open Direct ID Multiple Choice ({DIRECT_ANSWER_BANK.length})</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <Calculator className="h-4 w-4" />
              <span>Exam · Scheduling</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              Every CPU Algorithm
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Interactive Gantt builder and CT/TAT/WT/RT solver across all six algorithms,
              plus burst prediction, Amdahl, fork(), and Little’s Law drills.
            </p>
            <div className="mt-3 flex flex-wrap gap-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
              {ALGS.map((a) => (
                <span
                  key={a}
                  className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 dark:border-slate-700 dark:bg-slate-800"
                >
                  {SCHED_ALG_SHORT[a]}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('scheduling')}
            className="mt-5 inline-flex items-center justify-between rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800/80"
          >
            <span>Open Scheduling Solver</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              <FilePenLine className="h-4 w-4" />
              <span>Exam · Essays</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {ESSAY_BANK.length} Essay Prompts
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Practice realistic exam essays across Chapters 1–7 with auto-saved drafts, rubric
              checkpoints, and revealable model answers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('essay')}
            className="mt-5 inline-flex items-center justify-between rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800/80"
          >
            <span>Open Essay Prompts</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Syllabus Map */}
      <section className="rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
            Exam Coverage Blueprint (Units 1–3 · Chapters 1–7)
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('glossary')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Key Terms Glossary ({GLOSSARY_BANK.length})</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('formulas')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>View Formula Sheet</span>
            </button>
          </div>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {TOPICS_OVERVIEW.map((item) => {
            const mcqCount = MCQ_BANK.filter((q) => q.topic === item.id).length;
            const lessonCount = LESSONS_BANK.filter((l) => l.topic === item.id).length;
            const meta = CHAPTER_META[item.id];
            return (
              <div
                key={item.id}
                className="grid gap-2 px-5 py-3.5 sm:grid-cols-12 sm:items-start"
              >
                <div className="min-w-0 sm:col-span-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    {meta.unitShort} · {meta.unitTitle}
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                    {meta.chapterTitle}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.chapters} · {lessonCount} lessons · {mcqCount} MCQs
                  </div>
                </div>
                <p className="min-w-0 text-sm leading-relaxed text-slate-600 sm:col-span-8 dark:text-slate-300">
                  {item.focus}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
