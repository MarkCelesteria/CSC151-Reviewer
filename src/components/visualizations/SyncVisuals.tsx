import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  Play,
  RotateCcw,
  ShieldAlert,
  Unlock,
} from 'lucide-react';

/* ================= L16 (sync-tools): Race Condition & Mutex Simulator ================= */
type InterleavePreset = 'serial' | 'lostProducer' | 'lostConsumer';

const INTERLEAVE_SEQUENCES: Record<
  InterleavePreset,
  { label: string; steps: { op: string; actor: 'P' | 'C'; desc: string }[] }
> = {
  serial: {
    label: 'Serial (Correct = 5)',
    steps: [
      { op: 'A1', actor: 'P', desc: 'Producer loads reg1 = count (5)' },
      { op: 'A2', actor: 'P', desc: 'Producer computes reg1 = 5 + 1 = 6' },
      { op: 'A3', actor: 'P', desc: 'Producer stores count = 6' },
      { op: 'B1', actor: 'C', desc: 'Consumer loads reg2 = count (6)' },
      { op: 'B2', actor: 'C', desc: 'Consumer computes reg2 = 6 - 1 = 5' },
      { op: 'B3', actor: 'C', desc: 'Consumer stores count = 5 (Correct!)' },
    ],
  },
  lostProducer: {
    label: 'Race: Lost Producer (= 4)',
    steps: [
      { op: 'A1', actor: 'P', desc: 'Producer loads reg1 = count (5)' },
      { op: 'A2', actor: 'P', desc: 'Producer computes reg1 = 6 (not stored yet!)' },
      { op: 'B1', actor: 'C', desc: 'Context switch! Consumer loads stale count (5)' },
      { op: 'B2', actor: 'C', desc: 'Consumer computes reg2 = 5 - 1 = 4' },
      { op: 'A3', actor: 'P', desc: 'Producer stores count = 6' },
      { op: 'B3', actor: 'C', desc: 'Consumer overwrites count = 4 (Producer lost!)' },
    ],
  },
  lostConsumer: {
    label: 'Race: Lost Consumer (= 6)',
    steps: [
      { op: 'A1', actor: 'P', desc: 'Producer loads reg1 = count (5)' },
      { op: 'B1', actor: 'C', desc: 'Consumer loads stale count (5)' },
      { op: 'B2', actor: 'C', desc: 'Consumer computes reg2 = 4' },
      { op: 'B3', actor: 'C', desc: 'Consumer stores count = 4' },
      { op: 'A2', actor: 'P', desc: 'Producer computes reg1 = 6' },
      { op: 'A3', actor: 'P', desc: 'Producer overwrites count = 6 (Consumer lost!)' },
    ],
  },
};

export const RaceAndAtomicsVisualizer: React.FC = () => {
  const [preset, setPreset] = useState<InterleavePreset>('lostProducer');
  const [mutexProtected, setMutexProtected] = useState(false);
  const [stepCount, setStepCount] = useState(0);

  const effectivePreset: InterleavePreset = mutexProtected ? 'serial' : preset;
  const seq = INTERLEAVE_SEQUENCES[effectivePreset].steps;

  // Replay state up to stepCount
  let count = 5;
  let reg1: number | null = null;
  let reg2: number | null = null;
  for (let i = 0; i < stepCount; i++) {
    const op = seq[i].op;
    if (op === 'A1') reg1 = count;
    else if (op === 'A2' && reg1 !== null) reg1 += 1;
    else if (op === 'A3' && reg1 !== null) count = reg1;
    else if (op === 'B1') reg2 = count;
    else if (op === 'B2' && reg2 !== null) reg2 -= 1;
    else if (op === 'B3' && reg2 !== null) count = reg2;
  }

  const finished = stepCount === seq.length;

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Race Condition Interleaving Simulator (count++ vs. count−−)
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Watch how interleaving 3 machine instructions breaks shared <span className="font-mono">count = 5</span>, and see how a Mutex lock forces safe serial execution.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setMutexProtected((m) => !m);
            setStepCount(0);
          }}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
            mutexProtected
              ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-slate-950'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          {mutexProtected ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
          <span>{mutexProtected ? 'Mutex Lock: ON (Safe)' : 'Mutex Lock: OFF (Unsafe)'}</span>
        </button>
      </div>

      {/* Preset & Step Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(INTERLEAVE_SEQUENCES) as InterleavePreset[]).map((k) => (
            <button
              key={k}
              type="button"
              disabled={mutexProtected && k !== 'serial'}
              onClick={() => {
                setPreset(k);
                setStepCount(0);
              }}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold disabled:opacity-40 ${
                effectivePreset === k
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                  : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {INTERLEAVE_SEQUENCES[k].label}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            disabled={finished}
            onClick={() => setStepCount((c) => Math.min(seq.length, c + 1))}
            className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{finished ? 'Done' : `Step (${stepCount}/${seq.length})`}</span>
          </button>
          <button
            type="button"
            onClick={() => setStepCount(seq.length)}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Run All
          </button>
          <button
            type="button"
            onClick={() => setStepCount(0)}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Registers + Shared RAM Readout */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-md border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-800 dark:bg-sky-950/35">
          <div className="font-mono text-[11px] font-bold text-sky-900 dark:text-sky-300">
            Producer CPU Register (reg1)
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
            {reg1 === null ? '—' : reg1}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
            A1: load · A2: +1 · A3: store
          </div>
        </div>

        <div
          className={`rounded-md border-2 p-3 ${
            finished
              ? count === 5
                ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40'
                : 'border-red-500 bg-red-50 dark:border-red-600 dark:bg-red-950/40'
              : 'border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50'
          }`}
        >
          <div className="font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300">
            Shared RAM: count
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
            {count}
          </div>
          <div className="mt-0.5 text-[11px] font-semibold">
            {finished
              ? count === 5
                ? '✓ Correct (5 + 1 − 1 = 5)'
                : `✗ Race Lost Update! Expected 5, got ${count}`
              : 'Started at 5'}
          </div>
        </div>

        <div className="rounded-md border border-indigo-200 bg-indigo-50/70 p-3 dark:border-indigo-800 dark:bg-indigo-950/35">
          <div className="font-mono text-[11px] font-bold text-indigo-900 dark:text-indigo-300">
            Consumer CPU Register (reg2)
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
            {reg2 === null ? '—' : reg2}
          </div>
          <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
            B1: load · B2: −1 · B3: store
          </div>
        </div>
      </div>

      {/* Instruction Timeline */}
      <div className="grid gap-1.5 sm:grid-cols-2">
        {seq.map((s, idx) => {
          const done = idx < stepCount;
          const isNext = idx === stepCount;
          return (
            <div
              key={idx}
              className={`flex items-center gap-2 rounded border px-3 py-2 text-xs ${
                done
                  ? s.actor === 'P'
                    ? 'border-sky-300 bg-sky-50 text-sky-950 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-100'
                    : 'border-indigo-300 bg-indigo-50 text-indigo-950 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-100'
                  : isNext
                    ? 'border-amber-400 bg-amber-50/70 text-slate-900 dark:border-amber-600 dark:bg-amber-950/30 dark:text-slate-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-400'
              }`}
            >
              <span className="font-mono font-bold">{s.op}</span>
              <span>{s.desc}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ================= L17 (sync-sem-mon): Blocking Semaphore Queue & Priority Inversion ================= */
export const SemaphorePriorityVisualizer: React.FC = () => {
  const [tab, setTab] = useState<'sem' | 'prio'>('sem');
  const [semVal, setSemVal] = useState(2);
  const [blockedList, setBlockedList] = useState<string[]>([]);
  const [activeHolders, setActiveHolders] = useState<string[]>([]);
  const [nextPid, setNextPid] = useState(1);

  const [inheritance, setInheritance] = useState(false);

  const doWait = () => {
    const pid = `P${nextPid}`;
    setNextPid((n) => n + 1);
    const nextVal = semVal - 1;
    setSemVal(nextVal);
    if (nextVal < 0) {
      setBlockedList((prev) => [...prev, pid]);
    } else {
      setActiveHolders((prev) => [...prev, pid]);
    }
  };

  const doSignal = () => {
    const nextVal = semVal + 1;
    setSemVal(nextVal);
    if (nextVal <= 0 && blockedList.length > 0) {
      const [woken, ...rest] = blockedList;
      setBlockedList(rest);
      setActiveHolders((prev) => [...prev.slice(1), woken]);
    } else if (activeHolders.length > 0) {
      setActiveHolders((prev) => prev.slice(1));
    }
  };

  const resetSem = () => {
    setSemVal(2);
    setBlockedList([]);
    setActiveHolders([]);
    setNextPid(1);
  };

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Blocking Semaphore Queue &amp; Priority Inversion Simulator
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            See what negative semaphore values mean (<span className="font-mono">|S|</span> blocked
            PCBs) and how Priority Inheritance saves High-priority H.
          </p>
        </div>

        <div className="inline-flex shrink-0 rounded-md border border-slate-300 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setTab('sem')}
            className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === 'sem'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Blocking Semaphore
          </button>
          <button
            type="button"
            onClick={() => setTab('prio')}
            className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === 'prio'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Priority Inversion
          </button>
        </div>
      </div>

      {tab === 'sem' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={doWait}
              className="rounded-md bg-sky-600 px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-sky-700"
            >
              wait(S) as P{nextPid}
            </button>
            <button
              type="button"
              disabled={activeHolders.length === 0 && blockedList.length === 0 && semVal >= 2}
              onClick={doSignal}
              className="rounded-md border border-emerald-600 bg-emerald-50 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-40 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
            >
              signal(S)
            </button>
            <button
              type="button"
              onClick={resetSem}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset (S = 2)</span>
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div
              className={`rounded-md border-2 p-3 ${
                semVal > 0
                  ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40'
                  : semVal === 0
                    ? 'border-amber-400 bg-amber-50 dark:border-amber-600 dark:bg-amber-950/40'
                    : 'border-red-500 bg-red-50 dark:border-red-600 dark:bg-red-950/40'
              }`}
            >
              <div className="font-mono text-[11px] font-bold uppercase text-slate-600 dark:text-slate-300">
                S-&gt;value
              </div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {semVal}
              </div>
              <div className="mt-1 text-xs">
                {semVal > 0
                  ? `${semVal} free resource slot${semVal === 1 ? '' : 's'} left`
                  : semVal === 0
                    ? '0 slots left, 0 waiting'
                    : `${Math.abs(semVal)} process${Math.abs(semVal) === 1 ? '' : 'es'} blocked in S->list`}
              </div>
            </div>

            <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="font-mono text-[11px] font-bold uppercase text-slate-600 dark:text-slate-300">
                Active Inside Resource
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeHolders.length === 0 ? (
                  <span className="font-mono text-xs text-slate-400">None</span>
                ) : (
                  activeHolders.map((p) => (
                    <span
                      key={p}
                      className="rounded border border-emerald-400 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-bold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
                    >
                      {p}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="font-mono text-[11px] font-bold uppercase text-slate-600 dark:text-slate-300">
                S-&gt;list (Blocked Queue)
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {blockedList.length === 0 ? (
                  <span className="font-mono text-xs text-slate-400">Empty</span>
                ) : (
                  blockedList.map((p) => (
                    <span
                      key={p}
                      className="rounded border border-red-400 bg-red-50 px-2 py-0.5 font-mono text-xs font-bold text-red-900 dark:border-red-700 dark:bg-red-950/60 dark:text-red-200"
                    >
                      {p} (sleeping)
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-600 dark:text-slate-300">
              Three priorities: <strong>L &lt; M &lt; H</strong>. L holds lock R that H needs;
              Medium-priority M arrives at t = 3.
            </span>
            <button
              type="button"
              onClick={() => setInheritance((v) => !v)}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                inheritance
                  ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-slate-950'
                  : 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
              }`}
            >
              {inheritance ? 'Priority Inheritance: ON (Fixed!)' : 'Priority Inheritance: OFF (Bug!)'}
            </button>
          </div>

          {/* Visual Timeline Strip */}
          <div className="overflow-x-auto rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex min-w-[420px] items-stretch gap-1 font-mono text-xs font-bold">
              <div className="flex-1 rounded border border-slate-300 bg-white p-2 text-center dark:border-slate-700 dark:bg-slate-900">
                <div>t=0..2: L</div>
                <div className="text-[10px] font-normal">grabs lock R</div>
              </div>
              <div className="flex-1 rounded border border-sky-400 bg-sky-50 p-2 text-center text-sky-900 dark:border-sky-600 dark:bg-sky-950/50 dark:text-sky-100">
                <div>t=2..3: H → blocks</div>
                <div className="text-[10px] font-normal">needs lock R</div>
              </div>
              {inheritance ? (
                <>
                  <div className="flex-[1.2] rounded border border-emerald-500 bg-emerald-50 p-2 text-center text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100">
                    <div>t=3..4: L (boosted=H)</div>
                    <div className="text-[10px] font-normal">M cannot preempt L!</div>
                  </div>
                  <div className="flex-1 rounded border border-sky-500 bg-sky-100 p-2 text-center text-sky-950 dark:border-sky-500 dark:bg-sky-900/60 dark:text-sky-100">
                    <div>t=4..6: H runs!</div>
                    <div className="text-[10px] font-normal">before M</div>
                  </div>
                  <div className="flex-1 rounded border border-slate-300 bg-white p-2 text-center dark:border-slate-700 dark:bg-slate-900">
                    <div>t=6..10: M</div>
                    <div className="text-[10px] font-normal">runs after H</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex-[2] rounded border border-red-500 bg-red-50 p-2 text-center text-red-950 dark:border-red-700 dark:bg-red-950/50 dark:text-red-100">
                    <div>t=3..7: M PREEMPTS L!</div>
                    <div className="text-[10px] font-normal">H sits frozen on M (Mars Pathfinder bug)</div>
                  </div>
                  <div className="flex-1 rounded border border-slate-300 bg-white p-2 text-center dark:border-slate-700 dark:bg-slate-900">
                    <div>t=7..8: L</div>
                    <div className="text-[10px] font-normal">releases R</div>
                  </div>
                  <div className="flex-1 rounded border border-sky-400 bg-sky-50 p-2 text-center text-sky-900 dark:border-sky-600 dark:bg-sky-950/50 dark:text-sky-100">
                    <div>t=8..10: H</div>
                    <div className="text-[10px] font-normal">delayed!</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= L18 (sync-classic): Dining Philosophers & Readers-Writers ================= */
type PhilState = 'THINKING' | 'HUNGRY' | 'EATING';

export const ClassicSyncVisualizer: React.FC = () => {
  const [tab, setTab] = useState<'dining' | 'rw'>('dining');
  const [states, setStates] = useState<PhilState[]>([
    'THINKING',
    'EATING',
    'THINKING',
    'THINKING',
    'HUNGRY',
  ]);
  const [deadlocked, setDeadlocked] = useState(false);
  const [diningMsg, setDiningMsg] = useState(
    'Click any philosopher P0–P4 to toggle Eating (Monitor checks neighbors) or test the naive Deadlock!'
  );

  // Readers-Writers state
  const [rwMode, setRwMode] = useState<'first' | 'second'>('first');
  const [activeReaders, setActiveReaders] = useState(2);
  const [writerActive, setWriterActive] = useState(false);
  const [writerWaiting, setWriterWaiting] = useState(false);

  const togglePhil = (i: number) => {
    setDeadlocked(false);
    const left = (i + 4) % 5;
    const right = (i + 1) % 5;
    if (states[i] === 'EATING') {
      setStates((prev) => prev.map((s, idx) => (idx === i ? 'THINKING' : s)));
      setDiningMsg(`P${i} put down both chopsticks (now THINKING), freeing neighbors.`);
    } else if (states[left] !== 'EATING' && states[right] !== 'EATING') {
      setStates((prev) => prev.map((s, idx) => (idx === i ? 'EATING' : s)));
      setDiningMsg(`P${i} checked both neighbors (P${left} & P${right} != EATING) → EATING!`);
    } else {
      setStates((prev) => prev.map((s, idx) => (idx === i ? 'HUNGRY' : s)));
      setDiningMsg(
        `Monitor blocked P${i} in HUNGRY (holding ZERO chopsticks) because a neighbor is EATING.`
      );
    }
  };

  const triggerDeadlock = () => {
    setDeadlocked(true);
    setStates(['HUNGRY', 'HUNGRY', 'HUNGRY', 'HUNGRY', 'HUNGRY']);
    setDiningMsg(
      'DEADLOCK! All 5 grabbed their LEFT chopstick simultaneously — everyone holds 1 and waits forever for RIGHT!'
    );
  };

  const triggerAsymmetric = () => {
    setDeadlocked(false);
    setStates(['EATING', 'THINKING', 'EATING', 'THINKING', 'THINKING']);
    setDiningMsg(
      'Asymmetric / Monitor Solution: P0 and P2 eat safely at the same time with zero circular wait!'
    );
  };

  const philCoords = [
    { x: 140, y: 26 },
    { x: 245, y: 98 },
    { x: 205, y: 215 },
    { x: 75, y: 215 },
    { x: 35, y: 98 },
  ];

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Dining Philosophers &amp; Readers–Writers Interactive Lab
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Test circular wait deadlock at the 5-chopstick table or compare Readers–Writers priority rules.
          </p>
        </div>

        <div className="inline-flex shrink-0 rounded-md border border-slate-300 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setTab('dining')}
            className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === 'dining'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Dining Philosophers
          </button>
          <button
            type="button"
            onClick={() => setTab('rw')}
            className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === 'rw'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Readers–Writers
          </button>
        </div>
      </div>

      {tab === 'dining' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={triggerDeadlock}
              className="inline-flex items-center gap-1 rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>All Grab Left (Deadlock!)</span>
            </button>
            <button
              type="button"
              onClick={triggerAsymmetric}
              className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Safe Parallel Eating</span>
            </button>
          </div>

          <div className="grid items-center gap-4 md:grid-cols-2">
            <div className="flex justify-center rounded-md border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/40">
              <svg viewBox="0 0 280 250" className="h-56 w-64">
                <circle
                  cx="140"
                  cy="128"
                  r="64"
                  className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
                  strokeWidth="2"
                />
                <text
                  x="140"
                  y="132"
                  textAnchor="middle"
                  className="fill-slate-500 font-mono text-[11px] font-bold dark:fill-slate-400"
                >
                  {deadlocked ? 'DEADLOCK' : 'TABLE'}
                </text>
                {philCoords.map((pos, idx) => {
                  const st = states[idx];
                  const fill =
                    deadlocked
                      ? 'fill-red-100 stroke-red-600 dark:fill-red-950 dark:stroke-red-500'
                      : st === 'EATING'
                        ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950 dark:stroke-emerald-500'
                        : st === 'HUNGRY'
                          ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-950 dark:stroke-amber-500'
                          : 'fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600';
                  return (
                    <g
                      key={idx}
                      onClick={() => togglePhil(idx)}
                      className="cursor-pointer"
                    >
                      <circle cx={pos.x} cy={pos.y} r="24" className={fill} strokeWidth="2.5" />
                      <text
                        x={pos.x}
                        y={pos.y - 2}
                        textAnchor="middle"
                        className="fill-slate-900 font-mono text-xs font-bold dark:fill-slate-100"
                      >
                        P{idx}
                      </text>
                      <text
                        x={pos.x}
                        y={pos.y + 11}
                        textAnchor="middle"
                        className="fill-slate-600 font-mono text-[8px] font-bold dark:fill-slate-300"
                      >
                        {deadlocked ? '1 STICK' : st}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="space-y-2">
              {states.map((st, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => togglePhil(idx)}
                  className="flex w-full items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs hover:border-sky-500 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    Philosopher P{idx}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold ${
                      deadlocked
                        ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                        : st === 'EATING'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : st === 'HUNGRY'
                            ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {deadlocked ? 'HELD LEFT, WAITING RIGHT' : st}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
            {diningMsg}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setRwMode('first')}
                className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                  rwMode === 'first'
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                First RW (Reader Priority)
              </button>
              <button
                type="button"
                onClick={() => setRwMode('second')}
                className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                  rwMode === 'second'
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                Second RW (Writer Priority)
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                disabled={writerActive || (rwMode === 'second' && writerWaiting)}
                onClick={() => setActiveReaders((r) => r + 1)}
                className="rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40"
              >
                + Reader Enter
              </button>
              <button
                type="button"
                disabled={activeReaders === 0}
                onClick={() => {
                  const next = Math.max(0, activeReaders - 1);
                  setActiveReaders(next);
                  if (next === 0 && writerWaiting) {
                    setWriterWaiting(false);
                    setWriterActive(true);
                  }
                }}
                className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                − Reader Exit
              </button>
              <button
                type="button"
                onClick={() => {
                  if (writerActive) {
                    setWriterActive(false);
                  } else if (activeReaders === 0) {
                    setWriterActive(true);
                    setWriterWaiting(false);
                  } else {
                    setWriterWaiting(true);
                  }
                }}
                className="rounded-md bg-amber-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-amber-700"
              >
                {writerActive ? 'Writer Release' : 'Writer Request'}
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
                Inside Shared Database
              </div>
              <div className="mt-2 font-mono text-base font-bold">
                {writerActive
                  ? '1 Exclusive Writer (0 Readers allowed)'
                  : `${activeReaders} Concurrent Reader${activeReaders === 1 ? '' : 's'} (read_count = ${activeReaders})`}
              </div>
            </div>

            <div className="rounded-md border border-amber-300 bg-amber-50/70 p-3 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-100">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span>Starvation Risk</span>
              </div>
              <div className="mt-1">
                {rwMode === 'first'
                  ? writerWaiting
                    ? 'Writer is blocked! Under First RW, new readers keep entering ahead of it → Writer may starve!'
                    : 'First RW lets new readers join immediately → Writers risk starvation.'
                  : writerWaiting
                    ? 'Second RW blocks NEW readers while Writer waits — once active readers exit, Writer runs next!'
                    : 'Second RW prioritizes waiting writers → Readers risk starvation.'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= L19 (sync-impl): Java Monitor Entry Set vs Wait Set ================= */
type JavaThreadLoc = 'outside' | 'entry' | 'owner' | 'wait';

export const MonitorJavaPosixVisualizer: React.FC = () => {
  const [locs, setLocs] = useState<Record<'T1' | 'T2' | 'T3', JavaThreadLoc>>({
    T1: 'owner',
    T2: 'entry',
    T3: 'wait',
  });
  const [note, setNote] = useState(
    'T1 holds the synchronized object monitor; T2 waits in the Entry Set; T3 called wait() and sleeps in the Wait Set.'
  );

  const owner = (['T1', 'T2', 'T3'] as const).find((t) => locs[t] === 'owner') ?? null;

  const enterMonitor = (t: 'T1' | 'T2' | 'T3') => {
    if (!owner) {
      setLocs((p) => ({ ...p, [t]: 'owner' }));
      setNote(`${t} acquired the monitor lock immediately!`);
    } else if (owner !== t) {
      setLocs((p) => ({ ...p, [t]: 'entry' }));
      setNote(`${owner} owns the monitor, so ${t} is placed in the Entry Set.`);
    }
  };

  const callWait = () => {
    if (!owner) return;
    const nextEntry = (['T1', 'T2', 'T3'] as const).find((t) => locs[t] === 'entry');
    setLocs((p) => {
      const copy = { ...p, [owner]: 'wait' as JavaThreadLoc };
      if (nextEntry) copy[nextEntry] = 'owner';
      return copy;
    });
    setNote(
      `${owner} called wait(): released the lock and entered Wait Set.${
        nextEntry ? ` ${nextEntry} moved from Entry Set → Owner.` : ''
      }`
    );
  };

  const callNotify = (all: boolean) => {
    const waiters = (['T1', 'T2', 'T3'] as const).filter((t) => locs[t] === 'wait');
    if (waiters.length === 0) {
      setNote('Wait Set is empty — notify() does nothing (unlike a semaphore!).');
      return;
    }
    const toMove = all ? waiters : [waiters[0]];
    setLocs((p) => {
      const copy = { ...p };
      toMove.forEach((w) => {
        copy[w] = 'entry';
      });
      return copy;
    });
    setNote(
      `${all ? 'notifyAll()' : 'notify()'} moved ${toMove.join(', ')} from Wait Set → Entry Set (must still re-acquire lock & re-check while loop!).`
    );
  };

  const exitMonitor = () => {
    if (!owner) return;
    const nextEntry = (['T1', 'T2', 'T3'] as const).find((t) => locs[t] === 'entry');
    setLocs((p) => {
      const copy = { ...p, [owner]: 'outside' as JavaThreadLoc };
      if (nextEntry) copy[nextEntry] = 'owner';
      return copy;
    });
    setNote(
      `${owner} exited synchronized block.${
        nextEntry ? ` ${nextEntry} entered from Entry Set.` : ' Monitor is now free.'
      }`
    );
  };

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Java Monitor (Entry Set vs. Wait Set) &amp; Condition Variable Flow
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Trigger <span className="font-mono">wait()</span>, <span className="font-mono">notify()</span>, and monitor exit to watch threads move between sets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setLocs({ T1: 'owner', T2: 'entry', T3: 'wait' });
            setNote('Reset: T1 owns monitor, T2 in Entry Set, T3 in Wait Set.');
          }}
          className="inline-flex shrink-0 items-center gap-1 self-start rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2">
        {(['T1', 'T2', 'T3'] as const).map(
          (t) =>
            locs[t] === 'outside' && (
              <button
                key={t}
                type="button"
                onClick={() => enterMonitor(t)}
                className="rounded-md border border-sky-600 bg-sky-50 px-2.5 py-1 font-mono text-xs font-semibold text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200"
              >
                {t} enter synchronized
              </button>
            )
        )}
        <button
          type="button"
          disabled={!owner}
          onClick={callWait}
          className="rounded-md bg-amber-600 px-3 py-1 font-mono text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-40"
        >
          {owner ? `${owner}.wait()` : 'wait()'}
        </button>
        <button
          type="button"
          disabled={!owner}
          onClick={() => callNotify(false)}
          className="rounded-md bg-sky-600 px-3 py-1 font-mono text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40"
        >
          notify()
        </button>
        <button
          type="button"
          disabled={!owner}
          onClick={() => callNotify(true)}
          className="rounded-md border border-sky-600 bg-white px-3 py-1 font-mono text-xs font-semibold text-sky-800 hover:bg-sky-50 disabled:opacity-40 dark:border-sky-500 dark:bg-slate-800 dark:text-sky-300"
        >
          notifyAll()
        </button>
        <button
          type="button"
          disabled={!owner}
          onClick={exitMonitor}
          className="rounded-md bg-emerald-600 px-3 py-1 font-mono text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-40"
        >
          {owner ? `${owner} exit()` : 'exit()'}
        </button>
      </div>

      {/* 3 Zones */}
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { key: 'entry' as const, title: 'Entry Set (Waiting for Lock)', tone: 'sky' },
          { key: 'owner' as const, title: 'Inside Monitor (Lock Owner)', tone: 'emerald' },
          { key: 'wait' as const, title: 'Wait Set (Paused on wait())', tone: 'amber' },
        ].map((zone) => {
          const threads = (['T1', 'T2', 'T3'] as const).filter((t) => locs[t] === zone.key);
          return (
            <div
              key={zone.key}
              className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {zone.title}
              </div>
              <div className="mt-2 flex min-h-[36px] flex-wrap gap-1.5">
                {threads.length === 0 ? (
                  <span className="font-mono text-xs text-slate-400">Empty</span>
                ) : (
                  threads.map((t) => (
                    <span
                      key={t}
                      className={`rounded border px-2.5 py-1 font-mono text-xs font-bold ${
                        zone.tone === 'emerald'
                          ? 'border-emerald-500 bg-emerald-100 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : zone.tone === 'amber'
                            ? 'border-amber-400 bg-amber-100 text-amber-950 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-100'
                            : 'border-sky-400 bg-sky-100 text-sky-950 dark:border-sky-600 dark:bg-sky-950/60 dark:text-sky-100'
                      }`}
                    >
                      {t}
                    </span>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
        {note}
      </div>
    </div>
  );
};
