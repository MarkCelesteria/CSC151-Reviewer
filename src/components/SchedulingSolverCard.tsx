import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eraser,
  Eye,
  EyeOff,
  GripVertical,
  Lightbulb,
  ListChecks,
  PlayCircle,
  Plus,
  RotateCcw,
  Undo2,
  XCircle,
} from 'lucide-react';
import { formatNum, SCHED_ALG_LABELS, scheduleProcesses } from '../lib/scheduler';
import { GanttSegment, ProcessInput, SchedOptions } from '../types/exam';
import { GanttChart } from './GanttChart';
import { SchedulingAnimator } from './SchedulingAnimator';

export interface StudentProcessInputs {
  ct: string;
  tat: string;
  wt: string;
  rt: string;
}

export interface StudentSchedAttempt {
  rows: Record<string, StudentProcessInputs>;
  avgTat: string;
  avgWt: string;
  avgRt: string;
  util: string;
  ganttDraft: GanttSegment[];
}

interface SchedulingSolverCardProps {
  problemId: string;
  title: string;
  subtitle?: string;
  focusTip?: string;
  procs: ProcessInput[];
  opt: SchedOptions;
  examMode?: boolean;
  forceReveal?: boolean;
  onAttemptScored?: (problemId: string, allCorrect: boolean, scoreText: string) => void;
}

function emptyAttempt(procs: ProcessInput[]): StudentSchedAttempt {
  const rows: Record<string, StudentProcessInputs> = {};
  procs.forEach((p) => {
    rows[p.id] = { ct: '', tat: '', wt: '', rt: '' };
  });
  return {
    rows,
    avgTat: '',
    avgWt: '',
    avgRt: '',
    util: '',
    ganttDraft: [],
  };
}

function numericMatch(raw: string, expected: number, tolerance = 0.06): boolean {
  const cleaned = raw.trim().replace(/%$/, '');
  if (!cleaned) return false;
  const parsed = Number(cleaned);
  if (Number.isNaN(parsed)) return false;
  return Math.abs(parsed - expected) <= tolerance;
}

function mergeGantt(segs: GanttSegment[]): GanttSegment[] {
  const out: GanttSegment[] = [];
  segs.forEach((seg) => {
    const prev = out[out.length - 1];
    if (prev && prev.p === seg.p && prev.e === seg.s) {
      prev.e = seg.e;
    } else {
      out.push({ ...seg });
    }
  });
  return out;
}

function recomputeContiguous(segs: GanttSegment[]): GanttSegment[] {
  let cursor = 0;
  return segs.map((seg) => {
    const dur = Math.max(1, seg.e - seg.s);
    const next = { p: seg.p, s: cursor, e: cursor + dur };
    cursor += dur;
    return next;
  });
}

function getAlgorithmRule(opt: SchedOptions): string {
  const csNote =
    (opt.cs ?? 0) > 0
      ? ` Context switch costs ${opt.cs} tick${(opt.cs ?? 0) > 1 ? 's' : ''} when changing between different processes.`
      : '';
  const prioText =
    opt.lowNumHigh !== false ? 'smaller # = higher priority' : 'larger # = higher priority';

  switch (opt.alg) {
    case 'FCFS':
      return `Run whichever arrived process has the earliest Arrival Time (AT). Non-preemptive: once a job starts, it runs until finished.${csNote}`;
    case 'SJF':
      return `Among arrived processes, pick the shortest Burst Time (BT). Non-preemptive: finish it before switching. Ties break by earlier AT, then process ID.${csNote}`;
    case 'SRTF':
      return `Always run the arrived process with the smallest remaining burst. Preempt immediately only if a new arrival has strictly less burst than remaining time.${csNote}`;
    case 'PNP':
      return `Among arrived processes, pick highest priority (${prioText}). Non-preemptive: finish before switching. Ties break by earlier AT.${csNote}`;
    case 'PP':
      return `Always run the highest-priority arrived process (${prioText}). Preempt immediately if a strictly higher-priority process arrives.${csNote}`;
    case 'RR': {
      const tie =
        opt.rrArrivalFirst !== false
          ? 'If an arrival and quantum expiration happen at the same tick, queue the new arrival first.'
          : 'If an arrival and quantum expiration happen at the same tick, re-queue the preempted process first.';
      return `Give each ready process up to quantum q = ${opt.q ?? 2} ticks in FIFO order, then rotate to the back. ${tie}${csNote}`;
    }
  }
}

type DurMode = 'rem' | 'custom';

export const SchedulingSolverCard: React.FC<SchedulingSolverCardProps> = ({
  problemId,
  title,
  subtitle,
  focusTip,
  procs,
  opt,
  examMode = false,
  forceReveal = false,
  onAttemptScored,
}) => {
  const [attempt, setAttempt] = useState<StudentSchedAttempt>(() => emptyAttempt(procs));
  const [checked, setChecked] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(true);
  const [walkthroughTab, setWalkthroughTab] = useState<'none' | 'animator' | 'trace'>('none');

  const defaultDurMode: DurMode =
    opt.alg === 'FCFS' || opt.alg === 'SJF' || opt.alg === 'PNP' ? 'rem' : 'custom';
  const defaultSliceDur = opt.alg === 'RR' ? String(opt.q ?? 2) : '1';

  const [durMode, setDurMode] = useState<DurMode>(defaultDurMode);
  const [sliceDur, setSliceDur] = useState<string>(defaultSliceDur);

  useEffect(() => {
    setAttempt(emptyAttempt(procs));
    setChecked(false);
    setShowSolution(false);
    setShowHint(false);
    setWalkthroughTab('none');
    setDurMode(
      opt.alg === 'FCFS' || opt.alg === 'SJF' || opt.alg === 'PNP' ? 'rem' : 'custom'
    );
    setSliceDur(opt.alg === 'RR' ? String(opt.q ?? 2) : '1');
  }, [problemId, procs, opt.alg, opt.q, opt.cs, opt.lowNumHigh, opt.rrArrivalFirst]);

  const solution = useMemo(() => scheduleProcesses(procs, opt), [procs, opt]);
  const isSolutionVisible = forceReveal || (!examMode && showSolution);
  const isGraded = checked || forceReveal;
  const showPriority = opt.alg === 'PNP' || opt.alg === 'PP';

  // Track how much burst each process has left in the student's draft Gantt chart
  const remainingInDraft = useMemo(() => {
    const used: Record<string, number> = {};
    attempt.ganttDraft.forEach((seg) => {
      used[seg.p] = (used[seg.p] || 0) + (seg.e - seg.s);
    });
    const rem: Record<string, number> = {};
    procs.forEach((p) => {
      rem[p.id] = p.bt - (used[p.id] || 0);
    });
    return rem;
  }, [attempt.ganttDraft, procs]);

  const draftEndTick =
    attempt.ganttDraft.length > 0
      ? attempt.ganttDraft[attempt.ganttDraft.length - 1].e
      : 0;

  const updateRowField = (
    pid: string,
    field: keyof StudentProcessInputs,
    value: string
  ) => {
    setAttempt((prev) => ({
      ...prev,
      rows: {
        ...prev.rows,
        [pid]: {
          ...(prev.rows[pid] || { ct: '', tat: '', wt: '', rt: '' }),
          [field]: value,
        },
      },
    }));
  };

  const getDurationForLabel = (label: string, explicitDur?: number) => {
    if (explicitDur) return explicitDur;
    if (durMode === 'rem' && label !== 'idle' && label !== 'cs') {
      const rem = remainingInDraft[label] ?? 1;
      return rem > 0 ? rem : 1;
    }
    return Math.max(1, Math.floor(Number(sliceDur) || 1));
  };

  const addGanttSlice = (label: string, explicitDur?: number) => {
    const dur = getDurationForLabel(label, explicitDur);
    setAttempt((prev) => {
      const start =
        prev.ganttDraft.length > 0
          ? prev.ganttDraft[prev.ganttDraft.length - 1].e
          : 0;
      return {
        ...prev,
        ganttDraft: [...prev.ganttDraft, { p: label, s: start, e: start + dur }],
      };
    });
  };

  const mergedDraft = useMemo(
    () => mergeGantt(attempt.ganttDraft),
    [attempt.ganttDraft]
  );

  const handleDropNewOnGantt = (label: string, insertIndex: number) => {
    if (forceReveal) return;
    const explicitDur =
      label === 'cs'
        ? opt.cs ?? 1
        : label === 'idle' && durMode === 'rem'
          ? 1
          : undefined;
    const dur = getDurationForLabel(label, explicitDur);
    setAttempt((prev) => {
      const base = mergeGantt(prev.ganttDraft);
      const clampedIdx = Math.max(0, Math.min(base.length, insertIndex));
      const next = [...base];
      next.splice(clampedIdx, 0, { p: label, s: 0, e: dur });
      return { ...prev, ganttDraft: recomputeContiguous(next) };
    });
  };

  const handleReorderGantt = (fromIndex: number, insertIndex: number) => {
    if (forceReveal) return;
    setAttempt((prev) => {
      const base = mergeGantt(prev.ganttDraft);
      if (fromIndex < 0 || fromIndex >= base.length) return prev;
      let targetIdx = Math.max(0, Math.min(base.length, insertIndex));
      if (targetIdx > fromIndex) targetIdx -= 1;
      if (targetIdx === fromIndex) return prev;
      const next = [...base];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(targetIdx, 0, moved);
      return { ...prev, ganttDraft: recomputeContiguous(next) };
    });
  };

  const handleRemoveGanttBlock = (index: number) => {
    if (forceReveal) return;
    setAttempt((prev) => {
      const base = mergeGantt(prev.ganttDraft);
      return {
        ...prev,
        ganttDraft: recomputeContiguous(base.filter((_, i) => i !== index)),
      };
    });
  };

  const undoGanttSlice = () => {
    setAttempt((prev) => ({
      ...prev,
      ganttDraft: prev.ganttDraft.slice(0, -1),
    }));
  };

  const clearGantt = () => {
    setAttempt((prev) => ({ ...prev, ganttDraft: [] }));
  };

  const gradeReport = useMemo(() => {
    let right = 0;
    let total = 0;

    solution.rows.forEach((r) => {
      const inp = attempt.rows[r.id] || { ct: '', tat: '', wt: '', rt: '' };
      total += 4;
      if (numericMatch(inp.ct, r.ct, 0.01)) right++;
      if (numericMatch(inp.tat, r.tat, 0.01)) right++;
      if (numericMatch(inp.wt, r.wt, 0.01)) right++;
      if (numericMatch(inp.rt, r.rt, 0.01)) right++;
    });

    total += 4;
    if (numericMatch(attempt.avgTat, solution.avg.tat, 0.15)) right++;
    if (numericMatch(attempt.avgWt, solution.avg.wt, 0.15)) right++;
    if (numericMatch(attempt.avgRt, solution.avg.rt, 0.15)) right++;
    if (numericMatch(attempt.util, solution.util * 100, 0.6)) right++;

    const mergedDraft = mergeGantt(attempt.ganttDraft);
    const ganttExact =
      mergedDraft.length === solution.gantt.length &&
      mergedDraft.every(
        (seg, idx) =>
          seg.p === solution.gantt[idx].p &&
          seg.s === solution.gantt[idx].s &&
          seg.e === solution.gantt[idx].e
      );

    return { right, total, ganttExact };
  }, [attempt, solution]);

  const handleCheck = () => {
    setChecked(true);
    if (onAttemptScored) {
      onAttemptScored(
        problemId,
        gradeReport.right === gradeReport.total,
        `${gradeReport.right}/${gradeReport.total}`
      );
    }
  };

  const handleClear = () => {
    setAttempt(emptyAttempt(procs));
    setChecked(false);
  };

  const renderCellFeedback = (raw: string, expected: number, tol = 0.01) => {
    if (!isGraded) return null;
    const ok = numericMatch(raw, expected, tol);
    if (ok) {
      return (
        <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
          <CheckCircle2 className="h-3 w-3 shrink-0" />
          <span>{formatNum(expected)}</span>
        </span>
      );
    }
    return (
      <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-red-700 tabular-nums dark:text-red-400">
        <XCircle className="h-3 w-3 shrink-0" />
        <span>Ans: {formatNum(expected)}</span>
      </span>
    );
  };

  const inputBorder = (raw: string, expected: number, tol = 0.01) => {
    if (!isGraded) {
      return 'border-slate-300 bg-white text-slate-900 focus:border-sky-600 focus:ring-1 focus:ring-sky-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-400/20';
    }
    return numericMatch(raw, expected, tol)
      ? 'border-emerald-500 bg-emerald-50/40 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-200'
      : 'border-red-400 bg-red-50/40 text-red-950 dark:border-red-600 dark:bg-red-950/30 dark:text-red-200';
  };

  const nProcs = Math.max(1, solution.rows.length);
  const sumTat = solution.rows.reduce((s, r) => s + r.tat, 0);
  const sumWt = solution.rows.reduce((s, r) => s + r.wt, 0);
  const sumRt = solution.rows.reduce((s, r) => s + r.rt, 0);

  const quickDurations = useMemo(() => {
    const nums = new Set<number>([1, 2]);
    if (opt.alg === 'RR' && (opt.q ?? 2) > 0) nums.add(opt.q ?? 2);
    return Array.from(nums).sort((a, b) => a - b);
  }, [opt.alg, opt.q]);

  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      {/* Header & Plain-English Algorithm Rule */}
      <div className="space-y-2.5 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-700 dark:text-sky-400">
              <span className="font-mono">{opt.alg}</span>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span className="text-slate-600 dark:text-slate-300">
                {SCHED_ALG_LABELS[opt.alg]}
              </span>
              {opt.alg === 'RR' && (
                <>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">
                    q = {opt.q ?? 2}
                  </span>
                </>
              )}
              {(opt.cs ?? 0) > 0 && (
                <>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="font-mono text-slate-800 dark:text-slate-200">
                    cs = {opt.cs}
                  </span>
                </>
              )}
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {title}
            </h2>
          </div>

          {!examMode && focusTip && (
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
              <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
            </button>
          )}
        </div>

        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        )}

        <p className="rounded-md bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-slate-800/60 dark:text-slate-200">
          <strong className="font-semibold text-slate-900 dark:text-slate-50">
            Rule:{' '}
          </strong>
          {getAlgorithmRule(opt)}
        </p>

        {!examMode && showHint && focusTip && (
          <p className="rounded-md bg-amber-50/70 px-3.5 py-2 text-xs leading-relaxed text-amber-950 dark:bg-amber-950/40 dark:text-amber-200">
            <strong className="font-semibold">Hint: </strong>
            {focusTip}
          </p>
        )}
      </div>

      {/* Step 1: Interactive Gantt Scratchpad */}
      <div className="border-b border-slate-200 py-5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              Step 1 · Trace the Gantt Timeline
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Choose how many ticks to run, then click a process to place it starting at{' '}
              <span className="font-mono font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                t = {draftEndTick}
              </span>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowScratchpad((s) => !s)}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
          >
            {showScratchpad ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5" />
            )}
            <span>{showScratchpad ? 'Collapse' : 'Open Scratchpad'}</span>
          </button>
        </div>

        {showScratchpad && (
          <div className="mt-3.5 space-y-3">
            {/* Slice length selector + Undo/Clear */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  Slice length:
                </span>

                {quickDurations.map((d) => {
                  const active = durMode === 'custom' && sliceDur === String(d);
                  const isQuantum = opt.alg === 'RR' && d === (opt.q ?? 2);
                  return (
                    <button
                      key={d}
                      type="button"
                      disabled={forceReveal}
                      onClick={() => {
                        setDurMode('custom');
                        setSliceDur(String(d));
                      }}
                      className={`whitespace-nowrap rounded-md border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums transition-colors ${
                        active
                          ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {isQuantum ? `q = ${d}` : `${d} tick${d > 1 ? 's' : ''}`}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={forceReveal}
                  onClick={() => setDurMode('rem')}
                  className={`whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    durMode === 'rem'
                      ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  All remaining
                </button>

                <label className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="sr-only">Custom slice duration</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={50}
                    disabled={forceReveal}
                    value={sliceDur}
                    onFocus={() => setDurMode('custom')}
                    onChange={(e) => {
                      setDurMode('custom');
                      setSliceDur(e.target.value);
                    }}
                    className="w-14 rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-900 tabular-nums focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    title="Custom ticks"
                  />
                </label>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={undoGanttSlice}
                  disabled={!attempt.ganttDraft.length || forceReveal}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Undo2 className="h-3.5 w-3.5" />
                  <span>Undo</span>
                </button>
                <button
                  type="button"
                  onClick={clearGantt}
                  disabled={!attempt.ganttDraft.length || forceReveal}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>

            {/* Draggable Process Cards showing AT & Remaining Burst */}
            <div className="flex flex-wrap gap-2">
              {procs.map((p) => {
                const rem = remainingInDraft[p.id] ?? p.bt;
                const isAllocated = rem <= 0;
                const notArrivedYet = draftEndTick < p.at;
                return (
                  <button
                    key={p.id}
                    type="button"
                    draggable={!forceReveal}
                    onDragStart={(e) => {
                      e.dataTransfer.effectAllowed = 'copy';
                      e.dataTransfer.setData(
                        'application/x-csc-gantt',
                        JSON.stringify({ kind: 'new', label: p.id })
                      );
                      e.dataTransfer.setData('text/plain', p.id);
                    }}
                    disabled={forceReveal}
                    onClick={() => addGanttSlice(p.id)}
                    title="Drag onto the Gantt chart below (even before another block) or click to append"
                    className={`inline-flex cursor-grab items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-50 ${
                      isAllocated
                        ? 'border-emerald-200 bg-emerald-50/50 text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-300'
                        : notArrivedYet
                          ? 'border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-400 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400'
                          : 'border-slate-300 bg-white text-slate-900 hover:border-sky-600 hover:bg-sky-50/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-400'
                    }`}
                  >
                    <GripVertical className="h-3.5 w-3.5 shrink-0 opacity-45" />
                    <Plus className="h-3 w-3 shrink-0" />
                    <span className="font-mono font-bold">{p.id}</span>
                    <span className="font-mono text-[11px] opacity-75 tabular-nums">
                      AT {p.at}
                      {showPriority ? ` · Pr ${p.pr}` : ''} ·{' '}
                      {isAllocated ? '0 left' : `${rem} left`}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                draggable={!forceReveal}
                onDragStart={(e) => {
                  e.dataTransfer.effectAllowed = 'copy';
                  e.dataTransfer.setData(
                    'application/x-csc-gantt',
                    JSON.stringify({ kind: 'new', label: 'idle' })
                  );
                  e.dataTransfer.setData('text/plain', 'idle');
                }}
                disabled={forceReveal}
                onClick={() =>
                  addGanttSlice(
                    'idle',
                    durMode === 'rem' ? 1 : Math.max(1, Math.floor(Number(sliceDur) || 1))
                  )
                }
                className="inline-flex cursor-grab items-center gap-1.5 rounded-md border border-slate-300 bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 hover:border-slate-500 active:cursor-grabbing disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-500"
              >
                <GripVertical className="h-3.5 w-3.5 opacity-45" />
                <span>idle</span>
              </button>

              {(opt.cs ?? 0) > 0 && (
                <button
                  type="button"
                  draggable={!forceReveal}
                  onDragStart={(e) => {
                    e.dataTransfer.effectAllowed = 'copy';
                    e.dataTransfer.setData(
                      'application/x-csc-gantt',
                      JSON.stringify({ kind: 'new', label: 'cs' })
                    );
                    e.dataTransfer.setData('text/plain', 'cs');
                  }}
                  disabled={forceReveal}
                  onClick={() => addGanttSlice('cs', opt.cs ?? 1)}
                  className="inline-flex cursor-grab items-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-3 py-1.5 font-mono text-xs font-medium text-amber-900 hover:border-amber-500 active:cursor-grabbing disabled:opacity-50 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
                >
                  <GripVertical className="h-3.5 w-3.5 opacity-45" />
                  <span>cs ({opt.cs})</span>
                </button>
              )}
            </div>

            {attempt.ganttDraft.length > 0 && !forceReveal && (
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Tip: Drag any block on the Gantt bar directly (e.g., drag{' '}
                <span className="font-mono font-semibold">P2</span> in front of{' '}
                <span className="font-mono font-semibold">P1</span>), or click a block to move or
                remove it.
              </p>
            )}

            <GanttChart
              segments={mergedDraft}
              compact
              interactive
              editable={!forceReveal}
              onDropNewBlock={handleDropNewOnGantt}
              onReorderBlock={handleReorderGantt}
              onRemoveBlock={handleRemoveGanttBlock}
            />

            {isGraded && attempt.ganttDraft.length > 0 && (
              <div
                className={`flex items-center gap-1.5 text-xs font-semibold ${
                  gradeReport.ganttExact
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {gradeReport.ganttExact ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Your Gantt timeline matches the exact schedule.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 shrink-0" />
                    <span>
                      Your Gantt timeline differs from the exact schedule — compare with the
                      answer below.
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Step 2: Timing Table & Averages */}
      <div className="pt-5">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
            Step 2 · Fill Completion, Turnaround, Waiting &amp; Response Times
          </h3>
          <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
            <span>
              <strong className="text-slate-700 dark:text-slate-200">TAT</strong> = CT − AT
            </span>
            <span>
              <strong className="text-slate-700 dark:text-slate-200">WT</strong> = TAT − BT
            </span>
            <span>
              <strong className="text-slate-700 dark:text-slate-200">RT</strong> = 1st Start − AT
            </span>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 sm:hidden">
          {solution.rows.map((r) => {
            const inp = attempt.rows[r.id] || { ct: '', tat: '', wt: '', rt: '' };
            return (
              <div
                key={r.id}
                className="rounded-lg border border-slate-200 bg-slate-50/40 p-3 dark:border-slate-800 dark:bg-slate-800/30"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-2 text-xs dark:border-slate-700">
                  <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                    {r.id}
                  </span>
                  <span className="font-mono text-slate-600 tabular-nums dark:text-slate-300">
                    Arrive {r.at} · Burst {r.bt}
                    {showPriority ? ` · Pr ${r.pr}` : ''}
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 tabular-nums">
                  {[
                    { key: 'ct' as const, label: 'CT (Finish)', expected: r.ct },
                    { key: 'tat' as const, label: 'TAT (CT − AT)', expected: r.tat },
                    { key: 'wt' as const, label: 'WT (TAT − BT)', expected: r.wt },
                    { key: 'rt' as const, label: 'RT (Start − AT)', expected: r.rt },
                  ].map((col) => (
                    <div key={col.key}>
                      <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                        {col.label}
                      </label>
                      <input
                        type="number"
                        inputMode="decimal"
                        step="1"
                        disabled={forceReveal}
                        placeholder="—"
                        value={inp[col.key]}
                        onChange={(e) => updateRowField(r.id, col.key, e.target.value)}
                        className={`mt-1 w-full rounded-md border px-2.5 py-1.5 font-mono text-sm focus:outline-none ${inputBorder(
                          inp[col.key],
                          col.expected
                        )}`}
                      />
                      {renderCellFeedback(inp[col.key], col.expected)}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table */}
        <div className="hidden max-w-full overflow-x-auto rounded-lg border border-slate-200 sm:block dark:border-slate-800">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200">
                <th className="px-3 py-2.5">Process</th>
                <th className="px-3 py-2.5 text-right">
                  <div>Arrive</div>
                  <div className="font-mono text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    AT
                  </div>
                </th>
                <th className="px-3 py-2.5 text-right">
                  <div>Burst</div>
                  <div className="font-mono text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    BT
                  </div>
                </th>
                {showPriority && (
                  <th className="px-3 py-2.5 text-right">
                    <div>Priority</div>
                    <div className="font-mono text-[10px] font-normal text-slate-500 dark:text-slate-400">
                      Pr
                    </div>
                  </th>
                )}
                <th className="border-l border-slate-200 px-3 py-2.5 dark:border-slate-700">
                  <div>Finish (CT)</div>
                  <div className="font-mono text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    last tick
                  </div>
                </th>
                <th className="px-3 py-2.5">
                  <div>Turnaround</div>
                  <div className="font-mono text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    CT − AT
                  </div>
                </th>
                <th className="px-3 py-2.5">
                  <div>Wait (WT)</div>
                  <div className="font-mono text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    TAT − BT
                  </div>
                </th>
                <th className="px-3 py-2.5">
                  <div>Response</div>
                  <div className="font-mono text-[10px] font-normal text-slate-500 dark:text-slate-400">
                    Start − AT
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 tabular-nums dark:divide-slate-800">
              {solution.rows.map((r) => {
                const inp = attempt.rows[r.id] || { ct: '', tat: '', wt: '', rt: '' };
                return (
                  <tr key={r.id} className="bg-white dark:bg-slate-900">
                    <td className="bg-slate-50/40 px-3 py-2.5 font-mono font-bold text-slate-900 dark:bg-slate-800/20 dark:text-slate-100">
                      {r.id}
                    </td>
                    <td className="bg-slate-50/40 px-3 py-2.5 text-right font-mono text-slate-700 dark:bg-slate-800/20 dark:text-slate-300">
                      {r.at}
                    </td>
                    <td className="bg-slate-50/40 px-3 py-2.5 text-right font-mono text-slate-700 dark:bg-slate-800/20 dark:text-slate-300">
                      {r.bt}
                    </td>
                    {showPriority && (
                      <td className="bg-slate-50/40 px-3 py-2.5 text-right font-mono text-slate-700 dark:bg-slate-800/20 dark:text-slate-300">
                        {r.pr}
                      </td>
                    )}
                    <td className="border-l border-slate-200 px-3 py-2 dark:border-slate-800">
                      <input
                        type="number"
                        inputMode="decimal"
                        step="1"
                        disabled={forceReveal}
                        placeholder="—"
                        value={inp.ct}
                        onChange={(e) => updateRowField(r.id, 'ct', e.target.value)}
                        className={`w-20 rounded-md border px-2 py-1 font-mono text-sm focus:outline-none ${inputBorder(
                          inp.ct,
                          r.ct
                        )}`}
                      />
                      {renderCellFeedback(inp.ct, r.ct)}
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        inputMode="decimal"
                        step="1"
                        disabled={forceReveal}
                        placeholder="—"
                        value={inp.tat}
                        onChange={(e) => updateRowField(r.id, 'tat', e.target.value)}
                        className={`w-20 rounded-md border px-2 py-1 font-mono text-sm focus:outline-none ${inputBorder(
                          inp.tat,
                          r.tat
                        )}`}
                      />
                      {renderCellFeedback(inp.tat, r.tat)}
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        inputMode="decimal"
                        step="1"
                        disabled={forceReveal}
                        placeholder="—"
                        value={inp.wt}
                        onChange={(e) => updateRowField(r.id, 'wt', e.target.value)}
                        className={`w-20 rounded-md border px-2 py-1 font-mono text-sm focus:outline-none ${inputBorder(
                          inp.wt,
                          r.wt
                        )}`}
                      />
                      {renderCellFeedback(inp.wt, r.wt)}
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        inputMode="decimal"
                        step="1"
                        disabled={forceReveal}
                        placeholder="—"
                        value={inp.rt}
                        onChange={(e) => updateRowField(r.id, 'rt', e.target.value)}
                        className={`w-20 rounded-md border px-2 py-1 font-mono text-sm focus:outline-none ${inputBorder(
                          inp.rt,
                          r.rt
                        )}`}
                      />
                      {renderCellFeedback(inp.rt, r.rt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary Averages Row */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              label: 'Avg TAT',
              hint: `ΣTAT ÷ ${nProcs}`,
              val: attempt.avgTat,
              expected: solution.avg.tat,
              tol: 0.15,
              step: '0.01',
              onChange: (v: string) => setAttempt((p) => ({ ...p, avgTat: v })),
            },
            {
              label: 'Avg WT',
              hint: `ΣWT ÷ ${nProcs}`,
              val: attempt.avgWt,
              expected: solution.avg.wt,
              tol: 0.15,
              step: '0.01',
              onChange: (v: string) => setAttempt((p) => ({ ...p, avgWt: v })),
            },
            {
              label: 'Avg RT',
              hint: `ΣRT ÷ ${nProcs}`,
              val: attempt.avgRt,
              expected: solution.avg.rt,
              tol: 0.15,
              step: '0.01',
              onChange: (v: string) => setAttempt((p) => ({ ...p, avgRt: v })),
            },
            {
              label: 'CPU Util (%)',
              hint: 'Busy ÷ Total × 100',
              val: attempt.util,
              expected: solution.util * 100,
              tol: 0.6,
              step: '0.1',
              onChange: (v: string) => setAttempt((p) => ({ ...p, util: v })),
            },
          ].map((item) => (
            <div key={item.label} className="min-w-0">
              <div className="flex items-baseline justify-between gap-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {item.label}
                </label>
                <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                  {item.hint}
                </span>
              </div>
              <input
                type="number"
                inputMode="decimal"
                step={item.step}
                disabled={forceReveal}
                placeholder="—"
                value={item.val}
                onChange={(e) => item.onChange(e.target.value)}
                className={`mt-1 w-full rounded-md border px-2.5 py-1.5 font-mono text-sm tabular-nums focus:outline-none ${inputBorder(
                  item.val,
                  item.expected,
                  item.tol
                )}`}
              />
              {renderCellFeedback(item.val, item.expected, item.tol)}
            </div>
          ))}
        </div>
      </div>

      {/* Action Row */}
      {!examMode && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCheck}
              className="whitespace-nowrap shrink-0 rounded-md bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
            >
              Check Answers
            </button>
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {showSolution ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{showSolution ? 'Hide Worked Solution' : 'Show Worked Solution'}</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {isGraded && (
            <div
              className={`inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums ${
                gradeReport.right === gradeReport.total
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              {gradeReport.right === gradeReport.total && (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              )}
              <span>
                Score: {gradeReport.right} / {gradeReport.total} correct
              </span>
            </div>
          )}
        </div>
      )}

      {/* Worked Solution Breakdown */}
      {isSolutionVisible && (
        <div className="mt-6 space-y-6 border-t border-slate-200 pt-5 dark:border-slate-800">
          {/* Exact Gantt Chart + Metrics */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                Exact Gantt Chart
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Click any block to inspect its start, finish, and length
              </span>
            </div>
            <div className="mt-2.5">
              <GanttChart segments={solution.gantt} interactive />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3.5 text-xs tabular-nums sm:grid-cols-5 dark:bg-slate-800/50">
              <div>
                <div className="text-slate-500 dark:text-slate-400">Avg Turnaround</div>
                <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                  {formatNum(solution.avg.tat)}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {sumTat} ÷ {nProcs}
                </div>
              </div>
              <div>
                <div className="text-slate-500 dark:text-slate-400">Avg Waiting</div>
                <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                  {formatNum(solution.avg.wt)}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {sumWt} ÷ {nProcs}
                </div>
              </div>
              <div>
                <div className="text-slate-500 dark:text-slate-400">Avg Response</div>
                <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                  {formatNum(solution.avg.rt)}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {sumRt} ÷ {nProcs}
                </div>
              </div>
              <div>
                <div className="text-slate-500 dark:text-slate-400">CPU Utilization</div>
                <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                  {formatNum(solution.util * 100)}%
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {solution.busy} ÷ {solution.total}
                </div>
              </div>
              <div>
                <div className="text-slate-500 dark:text-slate-400">Throughput</div>
                <div className="mt-0.5 font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                  {formatNum(solution.throughput, 3)}
                </div>
                <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {nProcs} ÷ {solution.total} proc/tick
                </div>
              </div>
            </div>
          </div>

          {/* Worked Arithmetic Breakdown Table */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
              How Every Number Was Computed
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Check each formula step below if any row in your table was off.
            </p>

            <div className="mt-2.5 max-w-full overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                    <th className="px-3 py-2">Process</th>
                    <th className="px-3 py-2 text-right">AT</th>
                    <th className="px-3 py-2 text-right">BT</th>
                    <th className="px-3 py-2 text-right">1st Start</th>
                    <th className="px-3 py-2 text-right">Finish (CT)</th>
                    <th className="px-3 py-2">TAT = CT − AT</th>
                    <th className="px-3 py-2">WT = TAT − BT</th>
                    <th className="px-3 py-2">RT = Start − AT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono dark:divide-slate-800">
                  {solution.rows.map((r) => {
                    const firstStart = r.at + r.rt;
                    return (
                      <tr key={r.id} className="bg-white dark:bg-slate-900">
                        <td className="px-3 py-2 font-bold text-slate-900 dark:text-slate-100">
                          {r.id}
                        </td>
                        <td className="px-3 py-2 text-right text-slate-600 dark:text-slate-400">
                          {r.at}
                        </td>
                        <td className="px-3 py-2 text-right text-slate-600 dark:text-slate-400">
                          {r.bt}
                        </td>
                        <td className="px-3 py-2 text-right text-slate-700 dark:text-slate-300">
                          t = {firstStart}
                        </td>
                        <td className="px-3 py-2 text-right font-semibold text-slate-900 dark:text-slate-100">
                          {r.ct}
                        </td>
                        <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                          {r.ct} − {r.at} ={' '}
                          <strong className="text-slate-900 dark:text-slate-50">
                            {r.tat}
                          </strong>
                        </td>
                        <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                          {r.tat} − {r.bt} ={' '}
                          <strong className="text-slate-900 dark:text-slate-50">
                            {r.wt}
                          </strong>
                        </td>
                        <td className="px-3 py-2 text-slate-700 dark:text-slate-300">
                          {firstStart} − {r.at} ={' '}
                          <strong className="text-slate-900 dark:text-slate-50">
                            {r.rt}
                          </strong>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t border-slate-200 bg-slate-50/70 font-mono text-xs font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
                    <td className="px-3 py-2" colSpan={5}>
                      Totals &amp; Averages (÷ {nProcs})
                    </td>
                    <td className="px-3 py-2">
                      {sumTat} ÷ {nProcs} = {formatNum(solution.avg.tat)}
                    </td>
                    <td className="px-3 py-2">
                      {sumWt} ÷ {nProcs} = {formatNum(solution.avg.wt)}
                    </td>
                    <td className="px-3 py-2">
                      {sumRt} ÷ {nProcs} = {formatNum(solution.avg.rt)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Interactive Playback & Decision Log */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setWalkthroughTab((t) => (t === 'animator' ? 'none' : 'animator'))
                }
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  walkthroughTab === 'animator'
                    ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <PlayCircle className="h-3.5 w-3.5" />
                <span>Tick-by-Tick CPU Playback</span>
              </button>

              <button
                type="button"
                onClick={() => setWalkthroughTab((t) => (t === 'trace' ? 'none' : 'trace'))}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  walkthroughTab === 'trace'
                    ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <ListChecks className="h-3.5 w-3.5" />
                <span>Decision Log ({solution.events.length} steps)</span>
              </button>
            </div>

            {walkthroughTab === 'animator' && (
              <div className="mt-3">
                <SchedulingAnimator procs={procs} opt={opt} />
              </div>
            )}

            {walkthroughTab === 'trace' && (
              <div className="mt-3 max-w-full overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                      <th className="px-3 py-2 font-mono">Tick</th>
                      <th className="px-3 py-2">Decision</th>
                      <th className="px-3 py-2">Ready Queue</th>
                      <th className="px-3 py-2">Why</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {solution.events.map((ev, i) => (
                      <tr key={i} className="bg-white dark:bg-slate-900">
                        <td className="px-3 py-2 font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                          t = {ev.t}
                        </td>
                        <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">
                          {ev.text}
                        </td>
                        <td className="px-3 py-2 font-mono text-slate-600 dark:text-slate-300">
                          {ev.queue.length ? ev.queue.join(', ') : 'empty'}
                        </td>
                        <td className="px-3 py-2 text-slate-600 dark:text-slate-400">
                          {ev.why}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
