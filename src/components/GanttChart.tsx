import React, { useState } from 'react';
import { GanttSegment } from '../types/exam';

interface GanttChartProps {
  segments: GanttSegment[];
  highlightIndex?: number;
  compact?: boolean;
  interactive?: boolean;
}

const PROC_PALETTE = [
  'bg-sky-50 border-sky-300 text-sky-950 dark:bg-sky-950/65 dark:border-sky-700 dark:text-sky-100',
  'bg-indigo-50 border-indigo-300 text-indigo-950 dark:bg-indigo-950/65 dark:border-indigo-700 dark:text-indigo-100',
  'bg-emerald-50 border-emerald-300 text-emerald-950 dark:bg-emerald-950/65 dark:border-emerald-700 dark:text-emerald-100',
  'bg-amber-50 border-amber-300 text-amber-950 dark:bg-amber-950/65 dark:border-amber-700 dark:text-amber-100',
  'bg-rose-50 border-rose-300 text-rose-950 dark:bg-rose-950/65 dark:border-rose-700 dark:text-rose-100',
  'bg-cyan-50 border-cyan-300 text-cyan-950 dark:bg-cyan-950/65 dark:border-cyan-700 dark:text-cyan-100',
  'bg-violet-50 border-violet-300 text-violet-950 dark:bg-violet-950/65 dark:border-violet-700 dark:text-violet-100',
];

function colorForLabel(label: string): string {
  if (label === 'idle') {
    return 'gantt-hatch-idle border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-300';
  }
  if (label === 'cs') {
    return 'gantt-hatch-cs border-amber-400 text-amber-950 dark:border-amber-700 dark:text-amber-100';
  }
  let hash = 0;
  for (let i = 0; i < label.length; i++) {
    hash = label.charCodeAt(i) + ((hash << 5) - hash);
  }
  const numMatch = label.match(/\d+/);
  const idx = numMatch
    ? Math.max(0, parseInt(numMatch[0], 10) - 1) % PROC_PALETTE.length
    : Math.abs(hash) % PROC_PALETTE.length;
  return PROC_PALETTE[idx];
}

export const GanttChart: React.FC<GanttChartProps> = ({
  segments,
  highlightIndex = -1,
  compact = false,
  interactive = false,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  if (!segments.length) {
    return (
      <div className="rounded-md border border-dashed border-slate-300 bg-slate-50/70 px-4 py-4 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
        Your timeline is empty. Pick a duration and click a process to add the first slice.
      </div>
    );
  }

  const totalEnd = segments[segments.length - 1].e || 1;
  const minBlockWidth = compact ? 38 : 44;
  const pxPerTick = Math.max(compact ? 16 : 20, Math.min(46, 700 / totalEnd));

  const activeIdx =
    selectedIdx !== null && selectedIdx >= 0 && selectedIdx < segments.length
      ? selectedIdx
      : highlightIndex >= 0 && highlightIndex < segments.length
        ? highlightIndex
        : null;
  const activeSeg = activeIdx !== null ? segments[activeIdx] : null;

  return (
    <div className="min-w-0">
      <div className="max-w-full overflow-x-auto pb-7 pt-1">
        <div className="inline-flex min-w-full items-stretch">
          {segments.map((seg, i) => {
            const dur = seg.e - seg.s;
            const widthPx = Math.max(minBlockWidth, Math.round(dur * pxPerTick));
            const isLast = i === segments.length - 1;
            const isHighlighted = i === activeIdx;

            return (
              <div
                key={`${seg.p}-${seg.s}-${i}`}
                style={{ width: `${widthPx}px` }}
                onClick={
                  interactive
                    ? () => setSelectedIdx((cur) => (cur === i ? null : i))
                    : undefined
                }
                role={interactive ? 'button' : undefined}
                tabIndex={interactive ? 0 : undefined}
                onKeyDown={
                  interactive
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedIdx((cur) => (cur === i ? null : i));
                        }
                      }
                    : undefined
                }
                className={`relative flex shrink-0 flex-col items-center justify-center border-y border-l transition-shadow ${
                  isLast ? 'border-r' : ''
                } ${i === 0 ? 'rounded-l-md' : ''} ${isLast ? 'rounded-r-md' : ''} ${colorForLabel(
                  seg.p
                )} ${compact ? 'h-11 text-xs' : 'h-14 text-sm'} select-none font-mono ${
                  interactive ? 'cursor-pointer hover:brightness-[0.98] dark:hover:brightness-110' : ''
                } ${isHighlighted ? 'z-10 ring-2 ring-sky-600 dark:ring-sky-400' : ''}`}
                title={`${seg.p === 'idle' ? 'CPU Idle' : seg.p === 'cs' ? 'Context Switch' : seg.p}: t = ${seg.s} to ${seg.e} (duration ${dur})`}
              >
                <span className="truncate px-1 font-bold leading-tight">{seg.p}</span>
                {!compact && (
                  <span className="mt-0.5 text-[10px] font-medium opacity-75 tabular-nums">
                    {dur}u
                  </span>
                )}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-1.5 w-px bg-slate-400 dark:bg-slate-500"
                />
                <span
                  className={`pointer-events-none absolute -bottom-6 left-0 font-mono text-[11px] font-medium text-slate-600 tabular-nums dark:text-slate-400 ${
                    i === 0 ? 'translate-x-0' : '-translate-x-1/2'
                  }`}
                >
                  {seg.s}
                </span>

                {isLast && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-1.5 right-0 h-1.5 w-px bg-slate-600 dark:bg-slate-400"
                    />
                    <span className="pointer-events-none absolute -bottom-6 right-0 font-mono text-[11px] font-bold text-slate-900 tabular-nums dark:text-slate-100">
                      {seg.e}
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {interactive && activeSeg && (
        <div className="mt-1 flex flex-wrap items-center justify-between gap-2 rounded-md bg-slate-50 px-3 py-1.5 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
          <span className="font-mono">
            <strong className="text-slate-900 dark:text-slate-100">
              {activeSeg.p === 'idle'
                ? 'CPU Idle'
                : activeSeg.p === 'cs'
                  ? 'Context Switch'
                  : activeSeg.p}
            </strong>{' '}
            ran from <strong className="tabular-nums">t = {activeSeg.s}</strong> to{' '}
            <strong className="tabular-nums">t = {activeSeg.e}</strong> (duration{' '}
            <strong className="tabular-nums">{activeSeg.e - activeSeg.s}</strong>)
          </span>
          <button
            type="button"
            onClick={() => setSelectedIdx(null)}
            className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
};
