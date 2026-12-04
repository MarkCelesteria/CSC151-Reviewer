import React from 'react';
import { GanttSegment } from '../types/exam';

interface GanttChartProps {
  segments: GanttSegment[];
  highlightIndex?: number;
  compact?: boolean;
}

const PROC_PALETTE = [
  'bg-sky-50 border-sky-300 text-sky-900 dark:bg-sky-950/65 dark:border-sky-700 dark:text-sky-200',
  'bg-indigo-50 border-indigo-300 text-indigo-900 dark:bg-indigo-950/65 dark:border-indigo-700 dark:text-indigo-200',
  'bg-emerald-50 border-emerald-300 text-emerald-900 dark:bg-emerald-950/65 dark:border-emerald-700 dark:text-emerald-200',
  'bg-amber-50 border-amber-300 text-amber-900 dark:bg-amber-950/65 dark:border-amber-700 dark:text-amber-200',
  'bg-rose-50 border-rose-300 text-rose-900 dark:bg-rose-950/65 dark:border-rose-700 dark:text-rose-200',
  'bg-cyan-50 border-cyan-300 text-cyan-900 dark:bg-cyan-950/65 dark:border-cyan-700 dark:text-cyan-200',
  'bg-violet-50 border-violet-300 text-violet-900 dark:bg-violet-950/65 dark:border-violet-700 dark:text-violet-200',
];

function colorForLabel(label: string): string {
  if (label === 'idle') {
    return 'gantt-hatch-idle border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-300';
  }
  if (label === 'cs') {
    return 'gantt-hatch-cs border-amber-400 text-amber-900 dark:border-amber-700 dark:text-amber-200';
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
}) => {
  if (!segments.length) {
    return (
      <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-400">
        No Gantt segments yet.
      </div>
    );
  }

  const totalEnd = segments[segments.length - 1].e || 1;
  const pxPerTick = Math.max(compact ? 14 : 18, Math.min(44, 680 / totalEnd));

  return (
    <div className="max-w-full overflow-x-auto pb-7 pt-1">
      <div className="inline-flex min-w-full items-stretch">
        {segments.map((seg, i) => {
          const widthPx = Math.max(36, Math.round((seg.e - seg.s) * pxPerTick));
          const isLast = i === segments.length - 1;
          const isHighlighted = i === highlightIndex;

          return (
            <div
              key={`${seg.p}-${seg.s}-${i}`}
              style={{ width: `${widthPx}px` }}
              className={`relative flex shrink-0 flex-col items-center justify-center border-y border-l ${
                isLast ? 'border-r' : ''
              } ${colorForLabel(seg.p)} ${
                compact ? 'h-10 text-xs' : 'h-12 text-sm'
              } select-none font-mono font-semibold ${
                isHighlighted ? 'z-10 ring-2 ring-sky-600 dark:ring-sky-400' : ''
              }`}
              title={`${seg.p}: t = ${seg.s} to ${seg.e} (${seg.e - seg.s} units)`}
            >
              <span className="truncate px-1">{seg.p}</span>
              <span
                className={`absolute -bottom-5 left-0 -translate-x-1/2 font-mono text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400 ${
                  i === 0 ? 'translate-x-0' : ''
                }`}
              >
                {seg.s}
              </span>
              {isLast && (
                <span className="absolute -bottom-5 right-0 font-mono text-[11px] font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                  {seg.e}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
