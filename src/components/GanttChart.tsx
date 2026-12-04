import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, GripVertical, Trash2 } from 'lucide-react';
import { GanttSegment } from '../types/exam';

interface GanttChartProps {
  segments: GanttSegment[];
  highlightIndex?: number;
  compact?: boolean;
  interactive?: boolean;
  editable?: boolean;
  onDropNewBlock?: (label: string, insertIndex: number) => void;
  onReorderBlock?: (fromIndex: number, insertIndex: number) => void;
  onRemoveBlock?: (index: number) => void;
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
  editable = false,
  onDropNewBlock,
  onReorderBlock,
  onRemoveBlock,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [dropInsertIdx, setDropInsertIdx] = useState<number | null>(null);
  const [draggingIdx, setDraggingIdx] = useState<number | null>(null);
  const [emptyDragOver, setEmptyDragOver] = useState(false);

  const parseDropData = (e: React.DragEvent): { kind: 'new'; label: string } | { kind: 'move'; index: number } | null => {
    try {
      const raw = e.dataTransfer.getData('application/x-csc-gantt') || e.dataTransfer.getData('text/plain');
      if (!raw) return null;
      if (raw.startsWith('{')) {
        return JSON.parse(raw);
      }
      if (raw.startsWith('move:')) {
        const idx = Number(raw.slice(5));
        return Number.isNaN(idx) ? null : { kind: 'move', index: idx };
      }
      return { kind: 'new', label: raw };
    } catch {
      return null;
    }
  };

  const commitDrop = (e: React.DragEvent, insertIdx: number) => {
    e.preventDefault();
    e.stopPropagation();
    const payload = parseDropData(e);
    setDropInsertIdx(null);
    setDraggingIdx(null);
    setEmptyDragOver(false);
    if (!payload) return;
    if (payload.kind === 'move') {
      onReorderBlock?.(payload.index, insertIdx);
      setSelectedIdx(null);
    } else if (payload.kind === 'new') {
      onDropNewBlock?.(payload.label, insertIdx);
    }
  };

  if (!segments.length) {
    return (
      <div
        onDragOver={
          editable
            ? (e) => {
                e.preventDefault();
                setEmptyDragOver(true);
              }
            : undefined
        }
        onDragLeave={editable ? () => setEmptyDragOver(false) : undefined}
        onDrop={editable ? (e) => commitDrop(e, 0) : undefined}
        className={`rounded-md border-2 border-dashed px-4 py-5 text-center text-xs transition-colors ${
          emptyDragOver
            ? 'border-sky-500 bg-sky-50/70 text-sky-900 dark:border-sky-400 dark:bg-sky-950/40 dark:text-sky-100'
            : 'border-slate-300 bg-slate-50/70 text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400'
        }`}
      >
        {editable
          ? 'Drag any process card here into the timeline (or click a card above) to place at t = 0.'
          : 'Your timeline is empty. Pick a duration and click a process to add the first slice.'}
      </div>
    );
  }

  const totalEnd = segments[segments.length - 1].e || 1;
  const minBlockWidth = compact ? 46 : 52;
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
      <div
        className="max-w-full overflow-x-auto pb-7 pt-1"
        onDragOver={
          editable
            ? (e) => {
                e.preventDefault();
                setDropInsertIdx(segments.length);
              }
            : undefined
        }
        onDragLeave={
          editable
            ? (e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setDropInsertIdx(null);
                }
              }
            : undefined
        }
        onDrop={
          editable
            ? (e) => {
                commitDrop(e, dropInsertIdx ?? segments.length);
              }
            : undefined
        }
      >
        <div className="inline-flex min-w-full items-stretch">
          {segments.map((seg, i) => {
            const dur = seg.e - seg.s;
            const widthPx = Math.max(minBlockWidth, Math.round(dur * pxPerTick));
            const isLast = i === segments.length - 1;
            const isHighlighted = i === activeIdx;
            const isNoOpInsert =
              draggingIdx !== null &&
              (dropInsertIdx === draggingIdx || dropInsertIdx === draggingIdx + 1);
            const showLeftBar = editable && !isNoOpInsert && dropInsertIdx === i;
            const showRightBar =
              editable && !isNoOpInsert && isLast && dropInsertIdx === segments.length;

            return (
              <div
                key={`${seg.p}-${seg.s}-${i}`}
                style={{ width: `${widthPx}px` }}
                draggable={editable}
                onDragStart={
                  editable
                    ? (e) => {
                        e.dataTransfer.effectAllowed = 'move';
                        const data = JSON.stringify({ kind: 'move', index: i });
                        e.dataTransfer.setData('application/x-csc-gantt', data);
                        e.dataTransfer.setData('text/plain', `move:${i}`);
                        setDraggingIdx(i);
                      }
                    : undefined
                }
                onDragOver={
                  editable
                    ? (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const rect = e.currentTarget.getBoundingClientRect();
                        const isLeftHalf = e.clientX - rect.left < rect.width / 2;
                        setDropInsertIdx(isLeftHalf ? i : i + 1);
                      }
                    : undefined
                }
                onDrop={
                  editable
                    ? (e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const isLeftHalf = e.clientX - rect.left < rect.width / 2;
                        commitDrop(e, isLeftHalf ? i : i + 1);
                      }
                    : undefined
                }
                onDragEnd={
                  editable
                    ? () => {
                        setDropInsertIdx(null);
                        setDraggingIdx(null);
                      }
                    : undefined
                }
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
                className={`group relative flex shrink-0 flex-col items-center justify-center border-y border-l transition-all ${
                  isLast ? 'border-r' : ''
                } ${i === 0 ? 'rounded-l-md' : ''} ${isLast ? 'rounded-r-md' : ''} ${colorForLabel(
                  seg.p
                )} ${compact ? 'h-12 text-xs' : 'h-14 text-sm'} select-none font-mono ${
                  editable
                    ? 'cursor-grab active:cursor-grabbing hover:brightness-[0.98] dark:hover:brightness-110'
                    : interactive
                      ? 'cursor-pointer hover:brightness-[0.98] dark:hover:brightness-110'
                      : ''
                } ${draggingIdx === i ? 'opacity-45' : ''} ${
                  isHighlighted ? 'z-10 ring-2 ring-sky-600 dark:ring-sky-400' : ''
                }`}
                title={
                  editable
                    ? `Drag ${seg.p} left/right to reorder · Click to inspect (t = ${seg.s} to ${seg.e})`
                    : `${seg.p === 'idle' ? 'CPU Idle' : seg.p === 'cs' ? 'Context Switch' : seg.p}: t = ${seg.s} to ${seg.e} (duration ${dur})`
                }
              >
                {showLeftBar && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-1 top-[-4px] bottom-[-4px] z-20 w-1.5 rounded-full bg-sky-600 shadow-sm dark:bg-sky-400"
                  />
                )}
                {showRightBar && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-1 top-[-4px] bottom-[-4px] z-20 w-1.5 rounded-full bg-sky-600 shadow-sm dark:bg-sky-400"
                  />
                )}

                {editable && (
                  <GripVertical className="pointer-events-none absolute left-1 top-1 h-3 w-3 opacity-35 transition-opacity group-hover:opacity-80" />
                )}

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

      {interactive && activeSeg && activeIdx !== null && (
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
          <div className="flex flex-wrap items-center gap-1.5">
            {editable && (
              <>
                <button
                  type="button"
                  disabled={activeIdx === 0}
                  onClick={() => {
                    const prevIdx = activeIdx - 1;
                    onReorderBlock?.(activeIdx, prevIdx);
                    setSelectedIdx(prevIdx);
                  }}
                  className="inline-flex items-center gap-0.5 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <ChevronLeft className="h-3 w-3" />
                  <span>Move Left</span>
                </button>
                <button
                  type="button"
                  disabled={activeIdx >= segments.length - 1}
                  onClick={() => {
                    const nextIdx = activeIdx + 1;
                    onReorderBlock?.(activeIdx, nextIdx + 1);
                    setSelectedIdx(nextIdx);
                  }}
                  className="inline-flex items-center gap-0.5 rounded border border-slate-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <span>Move Right</span>
                  <ChevronRight className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRemoveBlock?.(activeIdx);
                    setSelectedIdx(null);
                  }}
                  className="inline-flex items-center gap-1 rounded border border-red-300 bg-red-50 px-2 py-0.5 text-[11px] font-semibold text-red-700 hover:bg-red-100 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Remove</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="ml-1 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
