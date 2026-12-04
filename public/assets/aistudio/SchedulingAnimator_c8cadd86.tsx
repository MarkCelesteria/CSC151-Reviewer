import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SCHED_ALG_SHORT, simulateSchedulingTicks } from '../lib/scheduler';
import { ProcessInput, SchedOptions } from '../types/exam';
import { CustomSelect } from './CustomSelect';
import { GanttChart } from './GanttChart';

interface SchedulingAnimatorProps {
  procs: ProcessInput[];
  opt: SchedOptions;
}

export const SchedulingAnimator: React.FC<SchedulingAnimatorProps> = ({
  procs,
  opt,
}) => {
  const snapshots = useMemo(() => simulateSchedulingTicks(procs, opt), [procs, opt]);
  const [tickIdx, setTickIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState<number>(800);

  const maxIdx = Math.max(0, snapshots.length - 1);

  useEffect(() => {
    setTickIdx(0);
    setPlaying(false);
  }, [procs, opt.alg, opt.q, opt.cs, opt.lowNumHigh, opt.rrArrivalFirst]);

  useEffect(() => {
    if (!playing) return;
    if (tickIdx >= maxIdx) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setTickIdx((prev) => Math.min(maxIdx, prev + 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [playing, tickIdx, maxIdx, speedMs]);

  if (!snapshots.length) return null;

  const snap = snapshots[Math.min(tickIdx, maxIdx)];
  const showPriority = opt.alg === 'PNP' || opt.alg === 'PP';

  const cpuBoxStyle =
    snap.cpuLabel === 'DONE'
      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100'
      : snap.cpuLabel === 'idle'
        ? 'gantt-hatch-idle border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300'
        : snap.cpuLabel === 'cs'
          ? 'gantt-hatch-cs border-amber-400 text-amber-950 dark:border-amber-700 dark:text-amber-100'
          : 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100';

  const runningProc = procs.find((p) => p.id === snap.cpuLabel);

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      {/* Header & Non-Overlapping Control Toolbar */}
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Live Execution Playback · {SCHED_ALG_SHORT[opt.alg]}
            {opt.alg === 'RR' ? ` (q = ${opt.q ?? 2})` : ''}
            {(opt.cs ?? 0) > 0 ? ` (cs = ${opt.cs})` : ''}
          </div>
          <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Watch one clock tick at a time: arrivals enter the Ready Queue, then the CPU
            executes or preempts.
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setTickIdx((i) => Math.max(0, i - 1));
            }}
            disabled={tickIdx === 0}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            title="Step Back"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (tickIdx >= maxIdx) setTickIdx(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>{tickIdx >= maxIdx ? 'Replay' : 'Play'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setTickIdx((i) => Math.min(maxIdx, i + 1));
            }}
            disabled={tickIdx >= maxIdx}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            title="Step Forward"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setTickIdx(0);
            }}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>

          <div className="shrink-0">
            <CustomSelect
              compact
              align="right"
              ariaLabel="Animation speed"
              value={String(speedMs)}
              onChange={(val) => setSpeedMs(Number(val))}
              options={[
                { value: '1200', label: '0.6x', sublabel: 'Slow pace' },
                { value: '800', label: '1x', sublabel: 'Normal pace' },
                { value: '360', label: '2x', sublabel: 'Fast pace' },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Prominent Decision Narrative */}
      <div
        className={`rounded-md border px-3.5 py-2.5 text-sm leading-relaxed ${
          snap.cpuLabel === 'DONE'
            ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
            : 'border-sky-200 bg-sky-50/70 text-slate-900 dark:border-sky-800/80 dark:bg-sky-950/40 dark:text-slate-100'
        }`}
      >
        <span className="mr-2 font-mono text-xs font-bold uppercase tracking-wider text-sky-700 tabular-nums dark:text-sky-400">
          At t = {snap.t}:
        </span>
        <span className="font-medium">{snap.note}</span>
      </div>

      {/* Tick Scrubber */}
      <div className="flex items-center gap-3 text-xs">
        <span className="shrink-0 font-mono font-bold text-slate-900 tabular-nums dark:text-slate-100">
          Tick {snap.t} / {maxIdx}
        </span>
        <input
          type="range"
          min={0}
          max={maxIdx}
          value={tickIdx}
          onChange={(e) => {
            setPlaying(false);
            setTickIdx(Number(e.target.value));
          }}
          className="h-1.5 flex-1 cursor-pointer accent-sky-600 dark:accent-sky-400"
        />
      </div>

      {/* CPU Core <-- Ready Queue Stage */}
      <div className="grid gap-3 md:grid-cols-12 md:items-stretch">
        {/* CPU Core */}
        <motion.div
          key={`${snap.t}-${snap.cpuLabel}`}
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.14 }}
          className={`flex min-w-0 flex-col justify-between rounded-md border-2 p-3.5 md:col-span-4 ${cpuBoxStyle}`}
        >
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider opacity-85">
            <span className="inline-flex items-center gap-1">
              <Cpu className="h-3.5 w-3.5" />
              <span>CPU Core</span>
            </span>
            {opt.alg === 'RR' && runningProc && (
              <span className="font-mono tabular-nums">q left: {snap.qLeft}</span>
            )}
          </div>

          <div className="my-2 break-words font-mono text-2xl font-extrabold tracking-tight">
            {snap.cpuLabel === 'cs'
              ? 'CONTEXT SWITCH'
              : snap.cpuLabel === 'idle'
                ? 'IDLE'
                : snap.cpuLabel}
          </div>

          <div className="font-mono text-xs opacity-90 tabular-nums">
            {runningProc
              ? `rem: ${snap.remaining[runningProc.id]} → ${snap.remaining[runningProc.id] - 1} in [${snap.t}, ${snap.t + 1})`
              : snap.cpuLabel === 'DONE'
                ? 'All processes completed'
                : `Interval [${snap.t}, ${snap.t + 1})`}
          </div>
        </motion.div>

        {/* Ready Queue */}
        <div className="flex min-w-0 flex-col justify-between rounded-md border border-slate-200 bg-slate-50 p-3.5 md:col-span-8 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              <ArrowLeft className="hidden h-3.5 w-3.5 text-sky-600 md:inline dark:text-sky-400" />
              <span>Ready Queue ({snap.queueIds.length} waiting)</span>
            </span>
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {opt.alg === 'RR'
                ? 'FIFO order (leftmost goes next)'
                : opt.alg === 'SJF' || opt.alg === 'SRTF'
                  ? 'Sorted by shortest remaining burst'
                  : showPriority
                    ? 'Sorted by highest priority'
                    : 'Sorted by arrival time'}
            </span>
          </div>

          <div className="my-2.5 flex min-h-[48px] flex-wrap items-center gap-2">
            {snap.queueIds.length === 0 ? (
              <span className="text-xs italic text-slate-500 dark:text-slate-400">
                No processes waiting in queue at t = {snap.t}
              </span>
            ) : (
              snap.queueIds.map((pid, i) => {
                const pObj = procs.find((p) => p.id === pid);
                return (
                  <div
                    key={`${pid}-${i}`}
                    className={`flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs ${
                      i === 0
                        ? 'border-sky-500 bg-white text-slate-900 ring-1 ring-sky-500/25 dark:border-sky-400 dark:bg-slate-900 dark:text-slate-100'
                        : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <span className="font-bold">{pid}</span>
                    <span className="text-slate-500 tabular-nums dark:text-slate-400">
                      rem:{snap.remaining[pid]}
                    </span>
                    {showPriority && pObj && (
                      <span className="text-slate-500 tabular-nums dark:text-slate-400">
                        pr:{pObj.pr}
                      </span>
                    )}
                    {i === 0 && (
                      <span className="text-[10px] font-bold uppercase text-sky-700 dark:text-sky-400">
                        next
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            Finished so far:{' '}
            <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
              {procs
                .filter((p) => snap.completedAt[p.id] !== null)
                .map((p) => `${p.id} (CT=${snap.completedAt[p.id]})`)
                .join(', ') || 'none yet'}
            </span>
          </div>
        </div>
      </div>

      {/* Per-Process Progress & Status */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {procs.map((p) => {
          const rem = snap.remaining[p.id] ?? p.bt;
          const done = snap.completedAt[p.id] !== null;
          const notArrived = !snap.arrived[p.id];
          const isRunning = snap.cpuLabel === p.id;
          const pctDone = Math.round(((p.bt - rem) / p.bt) * 100);

          const statusLabel = done
            ? `Done @ ${snap.completedAt[p.id]}`
            : isRunning
              ? 'Running'
              : notArrived
                ? `Arrives @ ${p.at}`
                : 'In Queue';

          return (
            <div
              key={p.id}
              className={`min-w-0 rounded-md border px-3 py-2.5 text-xs ${
                isRunning
                  ? 'border-sky-600 bg-sky-50/70 dark:border-sky-400 dark:bg-sky-950/50'
                  : done
                    ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-700 dark:bg-emerald-950/40'
                    : notArrived
                      ? 'border-slate-200 bg-slate-50/60 opacity-75 dark:border-slate-800 dark:bg-slate-800/30'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-1 font-mono">
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {p.id}
                  {showPriority ? ` (pr ${p.pr})` : ''}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 tabular-nums dark:text-slate-400">
                  {rem}/{p.bt} left
                </span>
              </div>

              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-xs bg-slate-200/80 dark:bg-slate-800">
                <div
                  className={`h-full transition-all duration-150 ${
                    done
                      ? 'bg-emerald-500 dark:bg-emerald-400'
                      : isRunning
                        ? 'bg-sky-600 dark:bg-sky-400'
                        : 'bg-slate-400 dark:bg-slate-500'
                  }`}
                  style={{ width: `${pctDone}%` }}
                />
              </div>

              <div
                className={`mt-1.5 font-mono text-[11px] font-semibold ${
                  isRunning
                    ? 'text-sky-700 dark:text-sky-400'
                    : done
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : notArrived
                        ? 'text-slate-400 dark:text-slate-500'
                        : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {statusLabel}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Growing Gantt Chart */}
      <div>
        <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Gantt Chart Drawn up to t = {snap.t}
        </div>
        <GanttChart segments={snap.ganttSoFar} compact />
      </div>
    </div>
  );
};
