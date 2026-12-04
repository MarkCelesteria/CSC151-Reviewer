import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowUp,
  CheckCircle2,
  Cpu,
  Layers,
  Play,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

/* ================= L08 (thr-lib): Linux clone() & Thread Cancellation Visualizer ================= */
export const CloneAndCancelVisualizer: React.FC = () => {
  const [tab, setTab] = useState<'clone' | 'cancel'>('clone');
  const [flags, setFlags] = useState({
    CLONE_VM: true,
    CLONE_FS: true,
    CLONE_FILES: true,
    CLONE_SIGHAND: true,
  });

  const [cancelMode, setCancelMode] = useState<'off' | 'deferred' | 'async'>('deferred');
  const [cancelStep, setCancelStep] = useState<0 | 1 | 2>(0);

  const toggleFlag = (key: keyof typeof flags) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allOn = Object.values(flags).every(Boolean);
  const allOff = Object.values(flags).every((v) => !v);

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Linux clone(flags) &amp; Thread Cancellation Simulator
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Toggle Linux clone() sharing flags or test how Off / Deferred / Async cancellation reacts
            when a worker holds a lock.
          </p>
        </div>

        <div className="inline-flex shrink-0 rounded-md border border-slate-300 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setTab('clone')}
            className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === 'clone'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Linux clone()
          </button>
          <button
            type="button"
            onClick={() => setTab('cancel')}
            className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === 'cancel'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Thread Cancellation
          </button>
        </div>
      </div>

      {tab === 'clone' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(flags) as (keyof typeof flags)[]).map((flag) => (
                <button
                  key={flag}
                  type="button"
                  onClick={() => toggleFlag(flag)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                    flags[flag]
                      ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                      : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {flags[flag] ? '✓ ' : '+ '}
                  {flag}
                </button>
              ))}
            </div>

            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setFlags({
                    CLONE_VM: false,
                    CLONE_FS: false,
                    CLONE_FILES: false,
                    CLONE_SIGHAND: false,
                  })
                }
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Preset: fork()
              </button>
              <button
                type="button"
                onClick={() =>
                  setFlags({
                    CLONE_VM: true,
                    CLONE_FS: true,
                    CLONE_FILES: true,
                    CLONE_SIGHAND: true,
                  })
                }
                className="rounded-md border border-emerald-600 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200"
              >
                Preset: Pthread
              </button>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-800/40">
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                Parent task_struct (Task A)
              </div>
              <ul className="mt-2 space-y-1.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                <li>Memory Space: mm_A (heap, globals)</li>
                <li>Filesystem Root/CWD: fs_A</li>
                <li>Open File Table: files_A (fd 0,1,2,3)</li>
                <li>Signal Handlers: sighand_A</li>
              </ul>
            </div>

            <div className="rounded-md border-2 border-sky-500 bg-sky-50/50 p-3.5 text-xs dark:border-sky-500 dark:bg-sky-950/30">
              <div className="font-mono font-bold text-sky-950 dark:text-sky-100">
                New Child task_struct (Task B)
              </div>
              <ul className="mt-2 space-y-1.5 font-mono text-[11px]">
                <li
                  className={
                    flags.CLONE_VM
                      ? 'font-bold text-emerald-700 dark:text-emerald-300'
                      : 'text-amber-700 dark:text-amber-300'
                  }
                >
                  Memory Space: {flags.CLONE_VM ? 'SHARED → points to mm_A' : 'COPIED → separate mm_B'}
                </li>
                <li
                  className={
                    flags.CLONE_FS
                      ? 'font-bold text-emerald-700 dark:text-emerald-300'
                      : 'text-amber-700 dark:text-amber-300'
                  }
                >
                  Filesystem: {flags.CLONE_FS ? 'SHARED → points to fs_A' : 'COPIED → separate fs_B'}
                </li>
                <li
                  className={
                    flags.CLONE_FILES
                      ? 'font-bold text-emerald-700 dark:text-emerald-300'
                      : 'text-amber-700 dark:text-amber-300'
                  }
                >
                  Open Files: {flags.CLONE_FILES ? 'SHARED → points to files_A' : 'COPIED → separate files_B'}
                </li>
                <li
                  className={
                    flags.CLONE_SIGHAND
                      ? 'font-bold text-emerald-700 dark:text-emerald-300'
                      : 'text-amber-700 dark:text-amber-300'
                  }
                >
                  Signal Handlers: {flags.CLONE_SIGHAND ? 'SHARED → points to sighand_A' : 'COPIED → separate sighand_B'}
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
            <strong>Behavior: </strong>
            {allOn
              ? 'All 4 flags set → Task B shares memory, files, and handlers with Task A (behaves like a POSIX thread!).'
              : allOff
                ? 'Zero flags set → Task B gets independent copies of everything (behaves just like UNIX fork()!).'
                : 'Hybrid Linux task → shares only the checked kernel pointers while copying the unchecked ones.'}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'off' as const, label: 'Disabled (Off)' },
                { id: 'deferred' as const, label: 'Deferred (Default)' },
                { id: 'async' as const, label: 'Asynchronous' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setCancelMode(m.id);
                    setCancelStep(0);
                  }}
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                    cancelMode === m.id
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                      : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={cancelStep >= 2}
                onClick={() => setCancelStep((s) => Math.min(2, s + 1) as 0 | 1 | 2)}
                className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40"
              >
                <Play className="h-3.5 w-3.5" />
                <span>{cancelStep === 0 ? 'Send pthread_cancel()' : 'Advance Worker'}</span>
              </button>
              <button
                type="button"
                onClick={() => setCancelStep(0)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {[
              {
                step: 0,
                title: '1. Worker Acquires Mutex & Writes File',
                body: 'Worker holds mutex lock M and is halfway through updating a shared record.',
              },
              {
                step: 1,
                title: '2. Main Calls pthread_cancel(tid)',
                body:
                  cancelMode === 'async'
                    ? 'DANGER: Worker killed IMMEDIATELY while still holding mutex M!'
                    : cancelMode === 'deferred'
                      ? 'Cancel flag becomes pending; worker finishes critical section & unlocks M first.'
                      : 'Cancellation is disabled; request stays queued until enabled.',
              },
              {
                step: 2,
                title: '3. At pthread_testcancel() / Cleanup',
                body:
                  cancelMode === 'async'
                    ? 'Result: Mutex M is permanently leaked / data half-written — other threads deadlock!'
                    : cancelMode === 'deferred'
                      ? 'Result: Worker reaches cancellation point cleanly with zero leaked locks!'
                      : 'Result: Worker completes task normally until cancellation is turned on.',
              },
            ].map((card) => (
              <div
                key={card.step}
                className={`rounded-md border-2 p-3 text-xs ${
                  cancelStep === card.step
                    ? cancelMode === 'async' && card.step >= 1
                      ? 'border-red-500 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
                      : 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-500 dark:bg-sky-950/40 dark:text-sky-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400'
                }`}
              >
                <div className="font-bold">{card.title}</div>
                <p className="mt-1 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= L14 (sch-adv): MLFQ & Linux CFS vruntime / Real-Time Visualizer ================= */
interface MlfqJob {
  id: string;
  kind: 'Interactive' | 'CPU Hog';
  queue: 0 | 1 | 2;
  age: number;
}

interface CfsTask {
  id: string;
  nice: number;
  weightLabel: string;
  stepInc: number;
  vruntime: number;
}

const INITIAL_CFS: CfsTask[] = [
  { id: 'T1 (Audio)', nice: -5, weightLabel: 'High (ticks 0.5×)', stepInc: 1, vruntime: 4 },
  { id: 'T2 (Browser)', nice: 0, weightLabel: 'Default (ticks 1×)', stepInc: 2, vruntime: 5 },
  { id: 'T3 (Backup)', nice: 5, weightLabel: 'Low (ticks 2×)', stepInc: 4, vruntime: 6 },
];

export const AdvancedSchedVisualizer: React.FC = () => {
  const [tab, setTab] = useState<'mlfq' | 'cfs' | 'rt'>('mlfq');

  // MLFQ State
  const [jobs, setJobs] = useState<MlfqJob[]>([
    { id: 'Editor', kind: 'Interactive', queue: 0, age: 0 },
    { id: 'VideoRender', kind: 'CPU Hog', queue: 0, age: 0 },
  ]);
  const [mlfqMsg, setMlfqMsg] = useState(
    'Both newcomers start in Q0 (q = 8 ms). Step either job to see demotion vs. staying fast.'
  );

  // CFS State
  const [cfsTasks, setCfsTasks] = useState<CfsTask[]>(INITIAL_CFS);
  const [lastPicked, setLastPicked] = useState<string | null>(null);

  // RT State
  const [p1Burst, setP1Burst] = useState(20);
  const [p2Burst, setP2Burst] = useState(35);

  const stepInteractive = () => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === 'Editor'
          ? { ...j, age: 0 }
          : { ...j, age: j.queue === 2 ? j.age + 1 : j.age }
      )
    );
    setMlfqMsg(
      'Editor used only 3 ms of Q0’s 8 ms slice before blocking for keyboard I/O → stays in fast Q0!'
    );
  };

  const stepCpuHog = () => {
    let note = '';
    setJobs((prev) =>
      prev.map((j) => {
        if (j.id !== 'VideoRender') return j;
        const nextQ = Math.min(2, j.queue + 1) as 0 | 1 | 2;
        note =
          j.queue < 2
            ? `VideoRender burned its entire Q${j.queue} quantum → demoted down to Q${nextQ}!`
            : 'VideoRender stays in Q2 (FCFS batch lane) with long time slices.';
        return { ...j, queue: nextQ, age: j.queue === 2 ? j.age + 1 : 0 };
      })
    );
    setMlfqMsg(note || 'VideoRender ran in Q2.');
  };

  const applyAging = () => {
    setJobs((prev) =>
      prev.map((j) => (j.queue > 0 ? { ...j, queue: 0, age: 0 } : j))
    );
    setMlfqMsg('Aging triggered! Long-waiting lower-queue jobs are promoted back to Q0 to prevent starvation.');
  };

  const resetMlfq = () => {
    setJobs([
      { id: 'Editor', kind: 'Interactive', queue: 0, age: 0 },
      { id: 'VideoRender', kind: 'CPU Hog', queue: 0, age: 0 },
    ]);
    setMlfqMsg('Reset both jobs to Q0.');
  };

  const stepCfs = () => {
    const sorted = [...cfsTasks].sort((a, b) => a.vruntime - b.vruntime);
    const leftmost = sorted[0];
    setLastPicked(leftmost.id);
    setCfsTasks((prev) =>
      prev.map((t) =>
        t.id === leftmost.id ? { ...t, vruntime: t.vruntime + t.stepInc } : t
      )
    );
  };

  const sortedCfs = [...cfsTasks].sort((a, b) => a.vruntime - b.vruntime);
  const leftmostId = sortedCfs[0]?.id;

  const utilTotal = p1Burst / 50 + p2Burst / 100;
  const rmBound = 2 * (Math.SQRT2 - 1); // ~0.8284

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            MLFQ, Linux CFS Red-Black Tree &amp; Real-Time Bounds
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Simulate adaptive MLFQ demotion/aging, Linux CFS vruntime picking, and RM vs. EDF limits.
          </p>
        </div>

        <div className="inline-flex shrink-0 flex-wrap rounded-md border border-slate-300 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
          {[
            { id: 'mlfq' as const, label: 'MLFQ Lanes' },
            { id: 'cfs' as const, label: 'Linux CFS Tree' },
            { id: 'rt' as const, label: 'RM vs. EDF' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
                tab === t.id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'mlfq' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={stepInteractive}
              className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Run Editor (3 ms I/O burst)
            </button>
            <button
              type="button"
              onClick={stepCpuHog}
              className="rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
            >
              Run VideoRender (Full Quantum)
            </button>
            <button
              type="button"
              onClick={applyAging}
              className="inline-flex items-center gap-1 rounded-md border border-amber-500 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-950 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Trigger Aging</span>
            </button>
            <button
              type="button"
              onClick={resetMlfq}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>

          <div className="space-y-2">
            {[
              { q: 0 as const, label: 'Q0 · Highest Priority (RR, q = 8 ms)' },
              { q: 1 as const, label: 'Q1 · Medium Priority (RR, q = 16 ms)' },
              { q: 2 as const, label: 'Q2 · Lowest Priority (FCFS Batch)' },
            ].map((lane) => {
              const laneJobs = jobs.filter((j) => j.queue === lane.q);
              return (
                <div
                  key={lane.q}
                  className="flex flex-col gap-2 rounded-md border border-slate-200 bg-slate-50/70 p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                    {lane.label}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {laneJobs.length === 0 ? (
                      <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                        empty
                      </span>
                    ) : (
                      laneJobs.map((j) => (
                        <span
                          key={j.id}
                          className={`rounded border px-2.5 py-1 font-mono text-xs font-semibold ${
                            j.kind === 'Interactive'
                              ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200'
                              : 'border-sky-400 bg-sky-50 text-sky-900 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200'
                          }`}
                        >
                          {j.id} ({j.kind})
                        </span>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
            <strong>Rule: </strong>
            {mlfqMsg}
          </div>
        </div>
      )}

      {tab === 'cfs' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-600 dark:text-slate-300">
              CFS always runs the <strong>leftmost</strong> node (smallest{' '}
              <span className="font-mono">vruntime</span>). Higher priority (negative nice) makes
              vruntime tick slower!
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={stepCfs}
                className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
              >
                <Cpu className="h-3.5 w-3.5" />
                <span>Dispatch Leftmost ({leftmostId})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCfsTasks(INITIAL_CFS);
                  setLastPicked(null);
                }}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {sortedCfs.map((t, idx) => (
              <div
                key={t.id}
                className={`rounded-md border-2 p-3 text-xs transition-colors ${
                  idx === 0
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100'
                    : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                  <span>{idx === 0 ? 'LEFTMOST (NEXT)' : `NODE #${idx + 1}`}</span>
                  <span>nice {t.nice > 0 ? `+${t.nice}` : t.nice}</span>
                </div>
                <div className="mt-1 font-display text-sm font-bold">{t.id}</div>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums">
                  vruntime = {t.vruntime}
                </div>
                <div className="mt-0.5 text-[11px] opacity-80">{t.weightLabel}</div>
              </div>
            ))}
          </div>

          {lastPicked && (
            <div className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
              Last dispatched <strong>{lastPicked}</strong> — notice how T1 (nice −5) only adds +1
              per slice while T3 (nice +5) jumps +4 per slice, giving T1 ~4× more CPU time.
            </div>
          )}
        </div>
      )}

      {tab === 'rt' && (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
              <div className="flex justify-between font-semibold text-slate-800 dark:text-slate-100">
                <span>Task P1 (Period p₁ = 50 ms)</span>
                <span className="font-mono">t₁ = {p1Burst} ms</span>
              </div>
              <input
                type="range"
                min={5}
                max={35}
                step={5}
                value={p1Burst}
                onChange={(e) => setP1Burst(Number(e.target.value))}
                className="mt-2 w-full accent-sky-600"
              />
              <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                CPU share = {p1Burst}/50 = {Math.round((p1Burst / 50) * 100)}% (Higher RM Priority)
              </div>
            </label>

            <label className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
              <div className="flex justify-between font-semibold text-slate-800 dark:text-slate-100">
                <span>Task P2 (Period p₂ = 100 ms)</span>
                <span className="font-mono">t₂ = {p2Burst} ms</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={p2Burst}
                onChange={(e) => setP2Burst(Number(e.target.value))}
                className="mt-2 w-full accent-sky-600"
              />
              <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                CPU share = {p2Burst}/100 = {Math.round((p2Burst / 100) * 100)}%
              </div>
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div
              className={`rounded-md border-2 p-3 text-xs ${
                utilTotal <= rmBound
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                  : 'border-amber-400 bg-amber-50 text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                {utilTotal <= rmBound ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                )}
                <span>Rate-Monotonic (RM Bound for N=2: 82.8%)</span>
              </div>
              <div className="mt-1 font-mono font-bold">
                Total U = {Math.round(utilTotal * 100)}%
              </div>
              <div className="mt-1">
                {utilTotal <= rmBound
                  ? 'Guaranteed schedulable with static priorities!'
                  : utilTotal <= 1
                    ? 'Exceeds 82.8% RM worst-case bound — RM may miss P2’s deadline!'
                    : 'Overloaded (> 100%) — impossible on 1 CPU.'}
              </div>
            </div>

            <div
              className={`rounded-md border-2 p-3 text-xs ${
                utilTotal <= 1
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                  : 'border-red-500 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-100'
              }`}
            >
              <div className="flex items-center gap-1.5 font-bold">
                <ShieldCheck className="h-4 w-4" />
                <span>Earliest-Deadline-First (EDF Limit: 100%)</span>
              </div>
              <div className="mt-1 font-mono font-bold">
                Total U = {Math.round(utilTotal * 100)}%
              </div>
              <div className="mt-1">
                {utilTotal <= 1
                  ? 'EDF dynamically picks soonest deadline — succeeds all the way up to 100%!'
                  : 'Total demand exceeds 100% CPU capacity — even EDF misses deadlines.'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <Layers className="h-3.5 w-3.5" />
            <span>Try dragging sliders so U lands between 85% and 95% to see EDF beat RM!</span>
          </div>
        </div>
      )}
    </div>
  );
};
