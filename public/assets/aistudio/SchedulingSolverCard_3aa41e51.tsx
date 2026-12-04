import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eraser,
  Eye,
  PlayCircle,
  Plus,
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
  const [showTrace, setShowTrace] = useState(false);
  const [showAnimator, setShowAnimator] = useState(false);

  // Gantt scratchpad builder state
  const [sliceDur, setSliceDur] = useState<string>('2');

  useEffect(() => {
    setAttempt(emptyAttempt(procs));
    setChecked(false);
    setShowSolution(false);
    setShowTrace(false);
    setShowAnimator(false);
  }, [problemId, procs, opt.alg, opt.q, opt.cs, opt.lowNumHigh, opt.rrArrivalFirst]);

  const solution = useMemo(() => scheduleProcesses(procs, opt), [procs, opt]);

  const isSolutionVisible = forceReveal || (!examMode && showSolution);
  const isGraded = checked || forceReveal;

  const showPriority = opt.alg === 'PNP' || opt.alg === 'PP';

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

  const addGanttSlice = (label: string) => {
    const dur = Math.max(1, Math.floor(Number(sliceDur) || 1));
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
        <span className="mt-0.5 block text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
          ✓ {formatNum(expected)}
        </span>
      );
    }
    return (
      <span className="mt-0.5 block text-[11px] font-semibold text-red-700 tabular-nums dark:text-red-400">
        ✕ {formatNum(expected)}
      </span>
    );
  };

  const inputBorder = (raw: string, expected: number, tol = 0.01) => {
    if (!isGraded) {
      return 'border-slate-300 bg-white text-slate-900 focus:border-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400';
    }
    return numericMatch(raw, expected, tol)
      ? 'border-emerald-500 bg-emerald-50/50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200'
      : 'border-red-400 bg-red-50/50 text-red-950 dark:border-red-600 dark:bg-red-950/40 dark:text-red-200';
  };

  return (
    <div className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
              {opt.alg}
            </span>
            <span>·</span>
            <span>{SCHED_ALG_LABELS[opt.alg]}</span>
            {opt.alg === 'RR' && (
              <>
                <span>·</span>
                <span className="font-mono text-slate-700 dark:text-slate-300">
                  q = {opt.q ?? 2}
                </span>
              </>
            )}
            {(opt.cs ?? 0) > 0 && (
              <>
                <span>·</span>
                <span className="font-mono text-slate-700 dark:text-slate-300">
                  cs = {opt.cs}
                </span>
              </>
            )}
          </div>
          <h2 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
          )}
        </div>

        <div className="text-left text-xs text-slate-500 sm:text-right dark:text-slate-400">
          {showPriority && (
            <div>
              Convention:{' '}
              <strong className="text-slate-700 dark:text-slate-200">
                {opt.lowNumHigh !== false
                  ? 'Lower # = Higher Priority'
                  : 'Higher # = Higher Priority'}
              </strong>
            </div>
          )}
          {opt.alg === 'RR' && (
            <div>
              Tie at t:{' '}
              <strong className="text-slate-700 dark:text-slate-200">
                {opt.rrArrivalFirst !== false
                  ? 'Arrival before Preempted'
                  : 'Preempted before Arrival'}
              </strong>
            </div>
          )}
          {(opt.alg === 'SJF' || opt.alg === 'SRTF' || showPriority) && (
            <div>Tie-break: Earlier AT → Lower ID</div>
          )}
        </div>
      </div>

      {focusTip && (
        <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-slate-100">Exam Focus: </strong>
          {focusTip}
        </div>
      )}

      {/* Interactive Gantt Timeline Scratchpad */}
      <div className="mt-4 min-w-0 rounded-md border border-slate-200 bg-slate-50/60 p-3 sm:p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              1. Gantt Timeline Scratchpad (Optional Check)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Pick slice length then click a process to append from t ={' '}
              <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                {attempt.ganttDraft.length > 0
                  ? attempt.ganttDraft[attempt.ganttDraft.length - 1].e
                  : 0}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <label className="text-xs text-slate-600 dark:text-slate-300">
              Duration:
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={30}
                value={sliceDur}
                onChange={(e) => setSliceDur(e.target.value)}
                className="ml-1.5 w-14 rounded border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </label>
            <button
              type="button"
              onClick={undoGanttSlice}
              disabled={!attempt.ganttDraft.length || forceReveal}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Undo2 className="h-3 w-3" />
              <span>Undo</span>
            </button>
            <button
              type="button"
              onClick={clearGantt}
              disabled={!attempt.ganttDraft.length || forceReveal}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Eraser className="h-3 w-3" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {procs.map((p) => (
            <button
              key={p.id}
              type="button"
              disabled={forceReveal}
              onClick={() => addGanttSlice(p.id)}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 hover:border-sky-600 hover:text-sky-700 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
            >
              <Plus className="h-3 w-3" />
              <span>{p.id}</span>
            </button>
          ))}
          <button
            type="button"
            disabled={forceReveal}
            onClick={() => addGanttSlice('idle')}
            className="inline-flex items-center gap-1 rounded border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 hover:border-slate-500 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-slate-500"
          >
            <Plus className="h-3 w-3" />
            <span>idle</span>
          </button>
          {(opt.cs ?? 0) > 0 && (
            <button
              type="button"
              disabled={forceReveal}
              onClick={() => addGanttSlice('cs')}
              className="inline-flex items-center gap-1 rounded border border-amber-300 bg-amber-50 px-2.5 py-1 font-mono text-xs font-medium text-amber-900 hover:border-amber-500 disabled:opacity-50 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300 dark:hover:border-amber-500"
            >
              <Plus className="h-3 w-3" />
              <span>cs</span>
            </button>
          )}
        </div>

        <div className="mt-3">
          <GanttChart segments={mergeGantt(attempt.ganttDraft)} compact />
        </div>

        {isGraded && attempt.ganttDraft.length > 0 && (
          <div
            className={`mt-1 flex items-center gap-1.5 text-xs font-semibold ${
              gradeReport.ganttExact
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            {gradeReport.ganttExact ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Gantt sequence matches the exact schedule.</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4" />
                <span>
                  Your Gantt sequence differs from the exact schedule (compare against answer below).
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Answer Table */}
      <div className="mt-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            2. Compute CT, TAT, WT, RT &amp; Averages
          </h3>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            TAT = CT − AT · WT = TAT − BT · RT = Start − AT
          </span>
        </div>

        {/* Mobile Cards (< sm) */}
        <div className="space-y-2.5 sm:hidden">
          {solution.rows.map((r) => {
            const inp = attempt.rows[r.id] || { ct: '', tat: '', wt: '', rt: '' };
            return (
              <div
                key={r.id}
                className="rounded-md border border-slate-200 bg-slate-50/50 p-3 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="flex items-center justify-between border-b border-slate-200 pb-2 text-xs dark:border-slate-700">
                  <span className="font-mono text-sm font-bold text-slate-900 dark:text-slate-100">
                    {r.id}
                  </span>
                  <span className="font-mono text-slate-600 tabular-nums dark:text-slate-300">
                    AT {r.at} · BT {r.bt}
                    {showPriority ? ` · Pr ${r.pr}` : ''}
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 tabular-nums">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      CT (Finish)
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="1"
                      disabled={forceReveal}
                      placeholder="CT"
                      value={inp.ct}
                      onChange={(e) => updateRowField(r.id, 'ct', e.target.value)}
                      className={`mt-1 w-full rounded border px-2.5 py-1.5 font-mono text-sm focus:outline-none ${inputBorder(
                        inp.ct,
                        r.ct
                      )}`}
                    />
                    {renderCellFeedback(inp.ct, r.ct)}
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      TAT
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="1"
                      disabled={forceReveal}
                      placeholder="TAT"
                      value={inp.tat}
                      onChange={(e) => updateRowField(r.id, 'tat', e.target.value)}
                      className={`mt-1 w-full rounded border px-2.5 py-1.5 font-mono text-sm focus:outline-none ${inputBorder(
                        inp.tat,
                        r.tat
                      )}`}
                    />
                    {renderCellFeedback(inp.tat, r.tat)}
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      WT
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="1"
                      disabled={forceReveal}
                      placeholder="WT"
                      value={inp.wt}
                      onChange={(e) => updateRowField(r.id, 'wt', e.target.value)}
                      className={`mt-1 w-full rounded border px-2.5 py-1.5 font-mono text-sm focus:outline-none ${inputBorder(
                        inp.wt,
                        r.wt
                      )}`}
                    />
                    {renderCellFeedback(inp.wt, r.wt)}
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                      RT
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="1"
                      disabled={forceReveal}
                      placeholder="RT"
                      value={inp.rt}
                      onChange={(e) => updateRowField(r.id, 'rt', e.target.value)}
                      className={`mt-1 w-full rounded border px-2.5 py-1.5 font-mono text-sm focus:outline-none ${inputBorder(
                        inp.rt,
                        r.rt
                      )}`}
                    />
                    {renderCellFeedback(inp.rt, r.rt)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table (>= sm) */}
        <div className="hidden max-w-full overflow-x-auto rounded-md border border-slate-200 sm:block dark:border-slate-800">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                <th className="px-3 py-2">Process</th>
                <th className="px-3 py-2 text-right">AT</th>
                <th className="px-3 py-2 text-right">BT</th>
                {showPriority && <th className="px-3 py-2 text-right">Priority</th>}
                <th className="px-3 py-2">CT (Finish)</th>
                <th className="px-3 py-2">TAT</th>
                <th className="px-3 py-2">WT</th>
                <th className="px-3 py-2">RT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 tabular-nums dark:divide-slate-800">
              {solution.rows.map((r) => {
                const inp = attempt.rows[r.id] || { ct: '', tat: '', wt: '', rt: '' };
                return (
                  <tr key={r.id} className="bg-white dark:bg-slate-900">
                    <td className="px-3 py-2 font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {r.id}
                    </td>
                    <td className="px-3 py-2 text-right font-mono text-slate-700 dark:text-slate-300">
                      {r.at}
                    </td>
                    <td className="px-3 py-2 text-right font-mono text-slate-700 dark:text-slate-300">
                      {r.bt}
                    </td>
                    {showPriority && (
                      <td className="px-3 py-2 text-right font-mono text-slate-700 dark:text-slate-300">
                        {r.pr}
                      </td>
                    )}
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        inputMode="decimal"
                        step="1"
                        disabled={forceReveal}
                        placeholder="CT"
                        value={inp.ct}
                        onChange={(e) => updateRowField(r.id, 'ct', e.target.value)}
                        className={`w-20 rounded border px-2 py-1 font-mono text-sm focus:outline-none ${inputBorder(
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
                        placeholder="TAT"
                        value={inp.tat}
                        onChange={(e) => updateRowField(r.id, 'tat', e.target.value)}
                        className={`w-20 rounded border px-2 py-1 font-mono text-sm focus:outline-none ${inputBorder(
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
                        placeholder="WT"
                        value={inp.wt}
                        onChange={(e) => updateRowField(r.id, 'wt', e.target.value)}
                        className={`w-20 rounded border px-2 py-1 font-mono text-sm focus:outline-none ${inputBorder(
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
                        placeholder="RT"
                        value={inp.rt}
                        onChange={(e) => updateRowField(r.id, 'rt', e.target.value)}
                        className={`w-20 rounded border px-2 py-1 font-mono text-sm focus:outline-none ${inputBorder(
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

        {/* Averages Row */}
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Avg TAT
            </label>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              disabled={forceReveal}
              placeholder="e.g. 13"
              value={attempt.avgTat}
              onChange={(e) => setAttempt((p) => ({ ...p, avgTat: e.target.value }))}
              className={`mt-1 w-full rounded border px-2.5 py-1 font-mono text-sm tabular-nums focus:outline-none ${inputBorder(
                attempt.avgTat,
                solution.avg.tat,
                0.15
              )}`}
            />
            {renderCellFeedback(attempt.avgTat, solution.avg.tat, 0.15)}
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Avg WT
            </label>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              disabled={forceReveal}
              placeholder="e.g. 6.5"
              value={attempt.avgWt}
              onChange={(e) => setAttempt((p) => ({ ...p, avgWt: e.target.value }))}
              className={`mt-1 w-full rounded border px-2.5 py-1 font-mono text-sm tabular-nums focus:outline-none ${inputBorder(
                attempt.avgWt,
                solution.avg.wt,
                0.15
              )}`}
            />
            {renderCellFeedback(attempt.avgWt, solution.avg.wt, 0.15)}
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Avg RT
            </label>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              disabled={forceReveal}
              placeholder="e.g. 4.25"
              value={attempt.avgRt}
              onChange={(e) => setAttempt((p) => ({ ...p, avgRt: e.target.value }))}
              className={`mt-1 w-full rounded border px-2.5 py-1 font-mono text-sm tabular-nums focus:outline-none ${inputBorder(
                attempt.avgRt,
                solution.avg.rt,
                0.15
              )}`}
            />
            {renderCellFeedback(attempt.avgRt, solution.avg.rt, 0.15)}
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              CPU Util (%)
            </label>
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              disabled={forceReveal}
              placeholder="e.g. 100"
              value={attempt.util}
              onChange={(e) => setAttempt((p) => ({ ...p, util: e.target.value }))}
              className={`mt-1 w-full rounded border px-2.5 py-1 font-mono text-sm tabular-nums focus:outline-none ${inputBorder(
                attempt.util,
                solution.util * 100,
                0.6
              )}`}
            />
            {renderCellFeedback(attempt.util, solution.util * 100, 0.6)}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {!examMode && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCheck}
              className="rounded-md bg-sky-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
            >
              Check My Solution
            </button>
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Eye className="h-4 w-4" />
              <span>{showSolution ? 'Hide Exact Solution' : 'Reveal Gantt & Solution'}</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Reset Inputs
            </button>
          </div>

          {isGraded && (
            <div
              className={`text-sm font-semibold tabular-nums ${
                gradeReport.right === gradeReport.total
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              {gradeReport.right === gradeReport.total ? '✓ ' : ''}
              Score: {gradeReport.right} / {gradeReport.total} fields correct
            </div>
          )}
        </div>
      )}

      {/* Exact Worked Solution */}
      {isSolutionVisible && (
        <div className="mt-5 space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                Exact Gantt Chart
              </h3>
              <div className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                Busy = {solution.busy} / Total = {solution.total} → Utilization ={' '}
                {formatNum(solution.util * 100)}% · Throughput ={' '}
                {formatNum(solution.throughput, 3)} proc/tick
              </div>
            </div>
            <div className="mt-2">
              <GanttChart segments={solution.gantt} />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowAnimator((a) => !a)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <PlayCircle className="h-4 w-4" />
              <span>
                {showAnimator
                  ? 'Hide Tick-by-Tick CPU Animation'
                  : 'Watch Tick-by-Tick CPU Animation'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowTrace((t) => !t)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
            >
              {showTrace ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              <span>
                Step-by-Step Dispatch &amp; Ready-Queue Trace ({solution.events.length} events)
              </span>
            </button>
          </div>

          {showAnimator && <SchedulingAnimator procs={procs} opt={opt} />}

          <div className="min-w-0">
            {showTrace && (
              <div className="mt-2.5 max-w-full overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                      <th className="px-3 py-2 font-mono">Tick</th>
                      <th className="px-3 py-2">Decision</th>
                      <th className="px-3 py-2">Ready Queue Snapshot</th>
                      <th className="px-3 py-2">Rule Reason</th>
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
