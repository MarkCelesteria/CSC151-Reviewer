import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HardDrive,
  Pause,
  Play,
  RotateCcw,
  Shield,
} from 'lucide-react';
import { motion } from 'motion/react';
import { LessonItem } from '../types/exam';
import { SchedulingAnimator } from './SchedulingAnimator';

const ANIMATED_CONCEPT_LESSON_IDS = new Set([
  'os-intro',
  'proc',
  'ipc',
  'threads',
  'sync-cs',
  'sync-classic',
]);

export function hasLessonAnimation(lesson: LessonItem): boolean {
  return Boolean(lesson.schedDemo) || ANIMATED_CONCEPT_LESSON_IDS.has(lesson.id);
}

/* ================= 1. Dual-Mode & System Call Animator ================= */
interface SyscallStage {
  zone: 'user' | 'kernel' | 'disk';
  bit: 1 | 0;
  procState: string;
  shortTitle: string;
  headline: string;
  desc: string;
  flowText: string;
}

const SYSCALL_STAGES: SyscallStage[] = [
  {
    zone: 'user',
    bit: 1,
    procState: 'Running (User)',
    shortTitle: 'Call read()',
    headline: '1. User program invokes read(fd, buf, n)',
    desc: 'Your program runs in User Mode (mode bit = 1). It is blocked from touching disk hardware directly, so it calls a C library wrapper.',
    flowText: 'User code prepares fd, buf, and byte count n.',
  },
  {
    zone: 'kernel',
    bit: 0,
    procState: 'Trapped → Kernel',
    shortTitle: 'Trap 1 → 0',
    headline: '2. Trap instruction flips hardware mode bit (1 → 0)',
    desc: 'The CPU saves user registers, flips mode bit from 1 to 0, and jumps via the interrupt vector into the trusted OS kernel.',
    flowText: 'User Space ──(trap instruction)──▶ OS Kernel',
  },
  {
    zone: 'kernel',
    bit: 0,
    procState: 'Waiting (I/O)',
    shortTitle: 'Validate & Issue',
    headline: '3. Kernel validates arguments & starts DMA disk transfer',
    desc: 'Kernel checks that fd is open and buf points to valid user RAM, programs the disk controller, and puts this process in Waiting so CPU can run other jobs.',
    flowText: 'OS Kernel ──(DMA command)──▶ Disk Controller',
  },
  {
    zone: 'disk',
    bit: 0,
    procState: 'Blocked (DMA active)',
    shortTitle: 'DMA + Interrupt',
    headline: '4. Disk transfers block via DMA, then fires hardware interrupt',
    desc: 'Disk controller writes bytes straight into RAM without tying up the CPU. When done, it raises an asynchronous hardware interrupt.',
    flowText: 'Disk Controller ──(hardware interrupt)──▶ CPU / Kernel ISR',
  },
  {
    zone: 'user',
    bit: 1,
    procState: 'Resumed (User)',
    shortTitle: 'Return 0 → 1',
    headline: '5. Kernel restores registers & mode bit (0 → 1)',
    desc: 'Kernel wakes the process, copies data/byte-count result, sets mode bit back to 1 (User), and resumes the instruction right after read().',
    flowText: 'OS Kernel ──(return-from-trap)──▶ User Space',
  },
];

const SyscallModeAnimator: React.FC = () => {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (stage >= SYSCALL_STAGES.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStage((s) => s + 1), 1600);
    return () => window.clearTimeout(id);
  }, [playing, stage]);

  const cur = SYSCALL_STAGES[stage];

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Dual-Mode &amp; System Call Flow
          </div>
          <h4 className="mt-0.5 font-display text-base font-bold text-slate-900 dark:text-slate-100">
            {cur.headline}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={stage === 0}
            onClick={() => {
              setPlaying(false);
              setStage((s) => Math.max(0, s - 1));
            }}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (stage >= SYSCALL_STAGES.length - 1) setStage(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? 'Pause' : stage >= SYSCALL_STAGES.length - 1 ? 'Replay' : 'Play'}</span>
          </button>

          <button
            type="button"
            disabled={stage >= SYSCALL_STAGES.length - 1}
            onClick={() => {
              setPlaying(false);
              setStage((s) => Math.min(SYSCALL_STAGES.length - 1, s + 1));
            }}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStage(0);
            }}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Clickable 5-Stage Progress Strip */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
        {SYSCALL_STAGES.map((st, idx) => {
          const isCurrent = idx === stage;
          const isPast = idx < stage;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setPlaying(false);
                setStage(idx);
              }}
              className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors ${
                isCurrent
                  ? 'border-sky-600 bg-sky-50 font-semibold text-sky-950 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100'
                  : isPast
                    ? 'border-slate-300 bg-slate-50 text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300'
                    : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              <span className="font-mono text-[11px] font-bold opacity-70">{idx + 1}. </span>
              <span>{st.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Three Architectural Zones with Flow */}
      <div className="grid gap-3 md:grid-cols-3">
        {[
          {
            key: 'user',
            label: 'User Space',
            sub: 'Mode Bit = 1 (Restricted)',
            detail: 'Application code & libc wrapper',
            Icon: Shield,
          },
          {
            key: 'kernel',
            label: 'OS Kernel',
            sub: 'Mode Bit = 0 (Privileged)',
            detail: 'Validates pointer, runs ISR & scheduler',
            Icon: Cpu,
          },
          {
            key: 'disk',
            label: 'Disk & DMA Controller',
            sub: 'Hardware Peripheral',
            detail: 'Transfers bytes directly to RAM',
            Icon: HardDrive,
          },
        ].map((zone) => {
          const active = cur.zone === zone.key;
          const Icon = zone.Icon;
          return (
            <div
              key={zone.key}
              className={`rounded-md border-2 p-3.5 transition-colors ${
                active
                  ? 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100'
                  : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <Icon
                  className={`h-4 w-4 ${
                    active ? 'text-sky-700 dark:text-sky-400' : 'text-slate-400 dark:text-slate-500'
                  }`}
                />
                <span className="font-mono text-[11px] font-bold">
                  {active ? 'ACTIVE HERE' : 'STANDBY'}
                </span>
              </div>
              <div className="mt-2 font-display text-sm font-bold">{zone.label}</div>
              <div className="font-mono text-xs">{zone.sub}</div>
              <div className="mt-1 text-xs opacity-80">{zone.detail}</div>
            </div>
          );
        })}
      </div>

      {/* Clear Explanation + Live Hardware Telemetry */}
      <div className="space-y-2 rounded-md border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-800 dark:bg-slate-800/50">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 text-xs font-mono dark:border-slate-700">
          <span className="font-semibold text-sky-800 dark:text-sky-300">{cur.flowText}</span>
          <span className="font-bold text-slate-900 dark:text-slate-100">
            Mode Bit = {cur.bit} ({cur.bit === 1 ? 'USER' : 'KERNEL'}) · Process: {cur.procState}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
          {cur.desc}
        </p>
      </div>
    </div>
  );
};

/* ================= 2. 5-State Process & Fork Tree Animator ================= */
type ProcState = 'New' | 'Ready' | 'Running' | 'Waiting' | 'Terminated';

const STATE_DETAILS: Record<
  ProcState,
  { subtitle: string; explanation: string; actions: { label: string; next: ProcState; msg: string }[] }
> = {
  New: {
    subtitle: 'Created in disk/init',
    explanation:
      'OS just allocated a PID and PCB. It cannot run on the CPU yet until admitted into the Ready Queue.',
    actions: [
      {
        label: 'Admit to Ready Queue',
        next: 'Ready',
        msg: 'Long-term scheduler loaded the program into RAM and placed its PCB in Ready.',
      },
    ],
  },
  Ready: {
    subtitle: 'Waiting for CPU',
    explanation:
      'Process has everything it needs in RAM and is sitting in the Ready Queue waiting for the CPU dispatcher.',
    actions: [
      {
        label: 'Dispatch to CPU',
        next: 'Running',
        msg: 'Short-term scheduler picked this PCB and the dispatcher loaded its registers onto the CPU.',
      },
    ],
  },
  Running: {
    subtitle: 'Executing on CPU',
    explanation:
      'Instructions are actively executing on a CPU core. From here it can finish, wait for I/O, or get preempted by a timer.',
    actions: [
      {
        label: 'Time Slice Expired (Preempt)',
        next: 'Ready',
        msg: 'Hardware timer interrupt preempted the CPU. Because it still wants CPU (not I/O), it goes straight to Ready.',
      },
      {
        label: 'Call read() / sleep() (Wait I/O)',
        next: 'Waiting',
        msg: 'Process requested slow I/O or sleep, so it frees the CPU and moves to the Waiting (Blocked) queue.',
      },
      {
        label: 'Call exit() (Finish)',
        next: 'Terminated',
        msg: 'Process finished executing. It releases memory and stays a Zombie until parent calls wait().',
      },
    ],
  },
  Waiting: {
    subtitle: 'Blocked on I/O',
    explanation:
      'Process is asleep waiting for disk, keyboard, or lock. Even if the CPU is completely idle, it CANNOT run yet.',
    actions: [
      {
        label: 'Disk / Event Interrupt Fires',
        next: 'Ready',
        msg: 'Key Exam Rule: I/O completion moves Waiting → Ready (never straight to Running)! It must wait its turn in Ready Queue.',
      },
    ],
  },
  Terminated: {
    subtitle: 'Exited (Zombie)',
    explanation:
      'Execution has ended. Only its exit status remains in the PCB until parent calls wait().',
    actions: [
      {
        label: 'Start a New Process',
        next: 'New',
        msg: 'Created a fresh process in New state.',
      },
    ],
  },
};

const ALL_STATES: ProcState[] = ['New', 'Ready', 'Running', 'Waiting', 'Terminated'];

const ProcessLifecycleAnimator: React.FC = () => {
  const [state, setState] = useState<ProcState>('New');
  const [lastMsg, setLastMsg] = useState(
    'Click an action button below to move the PCB through the 5 process states.'
  );
  const [forks, setForks] = useState(2);

  const curInfo = STATE_DETAILS[state];
  const totalProcs = Math.pow(2, forks);

  return (
    <div className="space-y-5">
      {/* 5-State Interactive Diagram */}
      <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="min-w-0">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              5-State Process Lifecycle Simulator
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
              Only valid transitions from the current state are shown so you can learn each path
              clearly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setState('New');
              setLastMsg('Reset PCB back to New state.');
            }}
            className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 sm:self-auto dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset to New</span>
          </button>
        </div>

        {/* 5 States Row */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {ALL_STATES.map((st) => {
            const active = state === st;
            const info = STATE_DETAILS[st];
            return (
              <div
                key={st}
                className={`rounded-md border-2 p-3 text-center transition-colors ${
                  active
                    ? 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400'
                }`}
              >
                <div className="font-display text-sm font-bold">{st}</div>
                <div className="mt-0.5 text-[11px]">{info.subtitle}</div>
                <div className="mt-2 min-h-[16px] font-mono text-[10px] font-bold">
                  {active ? (
                    <span className="text-sky-700 dark:text-sky-300">CURRENT STATE</span>
                  ) : (
                    <span className="opacity-40">—</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Current State Explanation + Next Valid Transitions */}
        <div className="rounded-md border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
            In <span className="text-sky-700 dark:text-sky-400">{state}</span>: {curInfo.explanation}
          </div>
          <div className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{lastMsg}</div>

          <div className="mt-3 border-t border-slate-200 pt-3 dark:border-slate-700">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Choose Next Event from {state}:
            </div>
            <div className="flex flex-wrap gap-2">
              {curInfo.actions.map((act) => (
                <button
                  key={act.label}
                  type="button"
                  onClick={() => {
                    setState(act.next);
                    setLastMsg(act.msg);
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
                >
                  <span>{act.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                  <span>{act.next}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Visual Generation-by-Generation fork() Tree */}
      <div className="min-w-0 space-y-3 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="min-w-0">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Sequential fork() Doubling Tree
            </div>
            <div className="mt-0.5 font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-slate-100">
              {forks} fork() call{forks === 1 ? '' : 's'} → 2^{forks} = {totalProcs} processes ({totalProcs - 1} children)
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {[0, 1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setForks(n)}
                className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  forks === n
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {n} fork{n === 1 ? '' : 's'}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Generation Rows */}
        <div className="space-y-2.5">
          {Array.from({ length: forks + 1 }).map((_, gen) => {
            const count = Math.pow(2, gen);
            return (
              <div
                key={gen}
                className="flex flex-col gap-2 rounded-md border border-slate-200 bg-slate-50/70 p-2.5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div className="w-28 shrink-0 font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {gen === 0 ? 'Start (1)' : `After fork #${gen} (${count})`}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: count }).map((__, idx) => (
                    <span
                      key={idx}
                      className={`rounded border px-2 py-1 font-mono text-xs font-semibold ${
                        idx === 0
                          ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                          : idx >= count / 2
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                            : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      {idx === 0 ? 'P0' : `C${idx}`}
                      {gen > 0 && idx >= count / 2 ? ' (new)' : ''}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ================= 3. Circular Bounded Buffer Animator ================= */
const BUF_SIZE = 5;

const CircularBufferAnimator: React.FC = () => {
  const [slots, setSlots] = useState<(string | null)[]>(['A', 'B', null, null, null]);
  const [inIdx, setInIdx] = useState(2);
  const [outIdx, setOutIdx] = useState(0);
  const [seqChar, setSeqChar] = useState(67); // 'C'

  const isEmpty = inIdx === outIdx;
  const isFull = (inIdx + 1) % BUF_SIZE === outIdx;
  const itemCount = (inIdx - outIdx + BUF_SIZE) % BUF_SIZE;

  const produce = () => {
    if (isFull) return;
    const ch = String.fromCharCode(seqChar);
    setSlots((prev) => prev.map((v, i) => (i === inIdx ? ch : v)));
    setInIdx((i) => (i + 1) % BUF_SIZE);
    setSeqChar((c) => (c >= 90 ? 65 : c + 1));
  };

  const consume = () => {
    if (isEmpty) return;
    setSlots((prev) => prev.map((v, i) => (i === outIdx ? null : v)));
    setOutIdx((o) => (o + 1) % BUF_SIZE);
  };

  const reset = () => {
    setSlots(Array(BUF_SIZE).fill(null));
    setInIdx(0);
    setOutIdx(0);
    setSeqChar(65);
  };

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Circular Bounded Buffer (Array Size = {BUF_SIZE}, Max Usable = {BUF_SIZE - 1})
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            One slot always stays empty as a sentinel so the producer never wraps all the way around
            into <span className="font-mono font-semibold">in == out</span> (which means Empty).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={isFull}
            onClick={produce}
            className="shrink-0 whitespace-nowrap rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40 dark:hover:bg-sky-500"
          >
            + Produce ({String.fromCharCode(seqChar)})
          </button>
          <button
            type="button"
            disabled={isEmpty}
            onClick={consume}
            className="shrink-0 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            − Consume
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Empty All</span>
          </button>
        </div>
      </div>

      {/* 5 Slots — spacious responsive grid (scrolls or stacks cleanly) */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
        {slots.map((val, idx) => {
          const isIn = inIdx === idx;
          const isOut = outIdx === idx;
          const isSentinel = isFull && isIn;

          return (
            <div
              key={idx}
              className={`flex items-center justify-between rounded-md border-2 p-3 sm:flex-col sm:text-center ${
                isSentinel
                  ? 'border-red-400 bg-red-50/70 dark:border-red-700 dark:bg-red-950/40'
                  : val
                    ? 'border-sky-500 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/50'
                    : 'border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/40'
              }`}
            >
              <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                slot [{idx}]
              </span>
              <span className="font-mono text-xl font-bold text-slate-900 sm:my-2 dark:text-slate-100">
                {val ?? (isSentinel ? 'LOCKED' : 'empty')}
              </span>
              <div className="flex flex-col items-end gap-0.5 font-mono text-[11px] font-bold sm:items-center">
                {isIn && (
                  <span className={isSentinel ? 'text-red-700 dark:text-red-400' : 'text-sky-700 dark:text-sky-400'}>
                    WRITE (in)
                  </span>
                )}
                {isOut && (
                  <span className="text-emerald-700 dark:text-emerald-400">
                    READ (out)
                  </span>
                )}
                {!isIn && !isOut && <span className="text-slate-400 dark:text-slate-500">—</span>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Formula Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs tabular-nums dark:border-slate-800 dark:bg-slate-800/50">
        <span className="text-slate-700 dark:text-slate-300">
          Stored items = {itemCount}/{BUF_SIZE - 1} · next write in = {inIdx} · next read out = {outIdx}
        </span>
        <strong
          className={
            isFull
              ? 'text-red-700 dark:text-red-400'
              : isEmpty
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-emerald-700 dark:text-emerald-400'
          }
        >
          {isFull
            ? `FULL: (${inIdx} + 1) % 5 == ${outIdx} (out)`
            : isEmpty
              ? `EMPTY: in (${inIdx}) == out (${outIdx})`
              : `Can produce: (${inIdx} + 1) % 5 = ${(inIdx + 1) % BUF_SIZE} ≠ out (${outIdx})`}
        </strong>
      </div>
    </div>
  );
};

/* ================= 4. Multithreading Mapping Animator ================= */
const ThreadMappingAnimator: React.FC = () => {
  const [model, setModel] = useState<'m1' | '11'>('m1');
  const [t1Blocked, setT1Blocked] = useState(false);

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            User Threads → Kernel Threads Mapping
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Block Thread T1 on disk I/O to see why Many-to-One freezes the whole process while
            One-to-One lets T2 and T3 keep running.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setModel('m1')}
            className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              model === 'm1'
                ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            Many-to-One (3 → 1)
          </button>
          <button
            type="button"
            onClick={() => setModel('11')}
            className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              model === '11'
                ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            One-to-One (3 → 3)
          </button>
          <button
            type="button"
            onClick={() => setT1Blocked((b) => !b)}
            className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold text-white transition-colors ${
              t1Blocked ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-amber-600 hover:bg-amber-700'
            }`}
          >
            {t1Blocked ? 'Unblock T1 I/O' : 'Block T1 on read()'}
          </button>
        </div>
      </div>

      {/* 2-Layer Visual Mapping */}
      <div className="space-y-3">
        {/* Top Row: User Threads */}
        <div>
          <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Layer 1 · User-Space Threads
          </div>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {['T1', 'T2', 'T3'].map((name, idx) => {
              const isT1 = idx === 0;
              const frozen = t1Blocked && (isT1 || model === 'm1');
              return (
                <div
                  key={name}
                  className={`rounded-md border-2 p-3 text-xs ${
                    frozen
                      ? 'border-red-400 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/50 dark:text-red-100'
                      : 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono font-bold">
                    <span>User {name}</span>
                    <span>→ {model === 'm1' ? 'K1' : `K${idx + 1}`}</span>
                  </div>
                  <div className="mt-1 font-semibold">
                    {isT1 && t1Blocked
                      ? 'Blocked in read() syscall'
                      : frozen
                        ? 'Frozen! Waiting on K1'
                        : 'Running independently'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Connector Arrows */}
        <div className="flex justify-center">
          <svg
            viewBox="0 0 600 46"
            className="h-10 w-full max-w-xl text-slate-400 dark:text-slate-500"
            aria-hidden="true"
          >
            {model === 'm1' ? (
              <>
                <line x1="100" y1="2" x2="300" y2="42" stroke="currentColor" strokeWidth="2" />
                <line x1="300" y1="2" x2="300" y2="42" stroke="currentColor" strokeWidth="2" />
                <line x1="500" y1="2" x2="300" y2="42" stroke="currentColor" strokeWidth="2" />
              </>
            ) : (
              <>
                <line x1="100" y1="2" x2="100" y2="42" stroke="currentColor" strokeWidth="2" />
                <line x1="300" y1="2" x2="300" y2="42" stroke="currentColor" strokeWidth="2" />
                <line x1="500" y1="2" x2="500" y2="42" stroke="currentColor" strokeWidth="2" />
              </>
            )}
          </svg>
        </div>

        {/* Bottom Row: Kernel Threads */}
        <div>
          <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Layer 2 · OS Kernel Threads (Scheduled onto CPU Cores)
          </div>
          {model === 'm1' ? (
            <div
              className={`mx-auto max-w-md rounded-md border-2 p-3 text-center text-xs ${
                t1Blocked
                  ? 'border-red-500 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/60 dark:text-red-100'
                  : 'border-sky-500 bg-sky-50 text-sky-950 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-100'
              }`}
            >
              <div className="font-mono font-bold">Single Kernel Thread K1 (All 3 user threads share me)</div>
              <div className="mt-1">
                {t1Blocked
                  ? 'BLOCKED by T1 read() — the kernel cannot run T2 or T3 on other CPU cores!'
                  : 'Active on 1 CPU core (no multicore parallelism for T1, T2, T3)'}
              </div>
            </div>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-3">
              {[1, 2, 3].map((k) => {
                const blocked = t1Blocked && k === 1;
                return (
                  <div
                    key={k}
                    className={`rounded-md border-2 p-3 text-center text-xs ${
                      blocked
                        ? 'border-red-500 bg-red-50 text-red-950 dark:border-red-700 dark:bg-red-950/60 dark:text-red-100'
                        : 'border-sky-500 bg-sky-50 text-sky-950 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-100'
                    }`}
                  >
                    <div className="font-mono font-bold">Kernel Thread K{k}</div>
                    <div className="mt-1">
                      {blocked ? 'Waiting on T1 Disk I/O' : `Runnable on CPU Core #${k}`}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ================= 5. Race Condition Interleaving Animator ================= */
interface RaceStep {
  who: 'Init' | 'T1' | 'T2';
  t1Line: number; // -1, 0, 1, 2
  t2Line: number; // -1, 0, 1, 2
  r1: string;
  r2: string;
  mem: number;
  headline: string;
  explain: string;
}

const RACE_STEPS: RaceStep[] = [
  {
    who: 'Init',
    t1Line: -1,
    t2Line: -1,
    r1: '—',
    r2: '—',
    mem: 5,
    headline: 'Initial state: shared count = 5 in RAM',
    explain: 'Both threads plan to execute one update: T1 does count++ (should add 1), T2 does count-- (should subtract 1). Final answer SHOULD be 5.',
  },
  {
    who: 'T1',
    t1Line: 0,
    t2Line: -1,
    r1: '5',
    r2: '—',
    mem: 5,
    headline: 'T1 runs step 1: LOAD r1 = count (reads 5)',
    explain: 'T1 copies 5 from shared RAM into its private CPU register r1.',
  },
  {
    who: 'T1',
    t1Line: 1,
    t2Line: -1,
    r1: '6',
    r2: '—',
    mem: 5,
    headline: 'T1 runs step 2: ADD r1 = r1 + 1 (r1 becomes 6)',
    explain: 'Important: RAM still holds 5! T1 has not saved 6 back to memory yet.',
  },
  {
    who: 'T2',
    t1Line: 1,
    t2Line: 0,
    r1: '6',
    r2: '5',
    mem: 5,
    headline: 'Context switch! T2 runs step 1: LOAD r2 = count (reads STALE 5)',
    explain: 'CPU switches to T2 before T1 stores. T2 loads the old 5 from RAM into r2!',
  },
  {
    who: 'T2',
    t1Line: 1,
    t2Line: 1,
    r1: '6',
    r2: '4',
    mem: 5,
    headline: 'T2 runs step 2: SUB r2 = r2 - 1 (r2 becomes 4)',
    explain: 'T2 computes 5 − 1 = 4 locally in its own register.',
  },
  {
    who: 'T1',
    t1Line: 2,
    t2Line: 1,
    r1: '6',
    r2: '4',
    mem: 6,
    headline: 'T1 runs step 3: STORE count = r1 (writes 6 to RAM)',
    explain: 'Briefly, count is 6 in RAM — but T2 still holds r2 = 4 in its register.',
  },
  {
    who: 'T2',
    t1Line: 2,
    t2Line: 2,
    r1: '6',
    r2: '4',
    mem: 4,
    headline: 'Race Condition Bug! T2 writes count = 4 (overwrites 6!)',
    explain: 'T1’s +1 update is completely lost! Without a mutex/lock making those 3 machine instructions atomic, count ends at 4 instead of 5.',
  },
];

const T1_INSTRUCTIONS = ['1. r1 = count  (LOAD)', '2. r1 = r1 + 1 (ADD)', '3. count = r1  (STORE)'];
const T2_INSTRUCTIONS = ['1. r2 = count  (LOAD)', '2. r2 = r2 - 1 (SUB)', '3. count = r2  (STORE)'];

const RaceConditionAnimator: React.FC = () => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (step >= RACE_STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), 1500);
    return () => window.clearTimeout(id);
  }, [playing, step]);

  const cur = RACE_STEPS[step];
  const isBugStep = step === RACE_STEPS.length - 1;

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Race Condition Trace (Why count++ Needs a Lock)
          </div>
          <h4 className="mt-0.5 font-display text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
            {cur.headline}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => {
              setPlaying(false);
              setStep((s) => Math.max(0, s - 1));
            }}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (step >= RACE_STEPS.length - 1) setStep(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? 'Pause' : isBugStep ? 'Replay' : 'Play'}</span>
          </button>

          <button
            type="button"
            disabled={isBugStep}
            onClick={() => {
              setPlaying(false);
              setStep((s) => Math.min(RACE_STEPS.length - 1, s + 1));
            }}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Side-by-Side T1 Assembly | Shared RAM | T2 Assembly */}
      <div className="grid gap-3 md:grid-cols-3">
        {/* Thread 1 */}
        <div
          className={`rounded-md border-2 p-3 ${
            cur.who === 'T1'
              ? 'border-sky-600 bg-sky-50/70 dark:border-sky-400 dark:bg-sky-950/50'
              : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
            <span>Thread 1 (count++)</span>
            <span className="text-sky-700 dark:text-sky-400">r1 = {cur.r1}</span>
          </div>
          <div className="mt-2.5 space-y-1 font-mono text-xs">
            {T1_INSTRUCTIONS.map((line, i) => (
              <div
                key={line}
                className={`rounded px-2 py-1 ${
                  cur.t1Line === i
                    ? cur.who === 'T1'
                      ? 'bg-sky-600 font-bold text-white'
                      : 'bg-sky-100 font-semibold text-sky-950 dark:bg-sky-900/50 dark:text-sky-100'
                    : cur.t1Line > i
                      ? 'text-slate-400 line-through dark:text-slate-500'
                      : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Shared Memory */}
        <div
          className={`flex flex-col items-center justify-center rounded-md border-2 p-4 text-center font-mono ${
            isBugStep
              ? 'border-red-500 bg-red-50 text-red-950 dark:border-red-600 dark:bg-red-950/50 dark:text-red-100'
              : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100'
          }`}
        >
          <ArrowLeftRight className="mb-1 h-4 w-4 text-slate-400" />
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Shared RAM: count
          </div>
          <div className="my-1.5 text-4xl font-extrabold tabular-nums">{cur.mem}</div>
          <div className="text-xs font-semibold">
            {isBugStep ? 'Expected 5, Got 4!' : 'Correct final target: 5'}
          </div>
        </div>

        {/* Thread 2 */}
        <div
          className={`rounded-md border-2 p-3 ${
            cur.who === 'T2'
              ? 'border-indigo-600 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-950/50'
              : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40'
          }`}
        >
          <div className="flex items-center justify-between font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
            <span>Thread 2 (count--)</span>
            <span className="text-indigo-700 dark:text-indigo-400">r2 = {cur.r2}</span>
          </div>
          <div className="mt-2.5 space-y-1 font-mono text-xs">
            {T2_INSTRUCTIONS.map((line, i) => (
              <div
                key={line}
                className={`rounded px-2 py-1 ${
                  cur.t2Line === i
                    ? cur.who === 'T2'
                      ? 'bg-indigo-600 font-bold text-white'
                      : 'bg-indigo-100 font-semibold text-indigo-950 dark:bg-indigo-900/50 dark:text-indigo-100'
                    : cur.t2Line > i
                      ? 'text-slate-400 line-through dark:text-slate-500'
                      : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`rounded-md border px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
          isBugStep
            ? 'border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200'
            : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200'
        }`}
      >
        <span className="mr-2 font-mono text-xs font-bold">Step {step}/{RACE_STEPS.length - 1}:</span>
        {cur.explain}
      </div>
    </div>
  );
};

/* ================= 6. Dining Philosophers Circular SVG Table ================= */
const DiningPhilosophersAnimator: React.FC = () => {
  const [safeMode, setSafeMode] = useState(false);
  const [phase, setPhase] = useState(0); // 0 = thinking, 1 = grab 1st, 2 = try 2nd

  const reset = (nextSafe: boolean) => {
    setSafeMode(nextSafe);
    setPhase(0);
  };

  // Coordinates around center (180, 145)
  const cx = 180;
  const cy = 145;
  const philR = 96;
  const chopR = 72;

  const phaseHeadline =
    phase === 0
      ? 'Step 0: All 5 philosophers are thinking; all 5 chopsticks sit free on the table.'
      : phase === 1
        ? safeMode
          ? 'Step 1 (Asymmetric): Odd P1, P3 pick left (C1, C3). Even P2, P4 pick right (C3 conflict → P2 waits or P4 grabs C0). P0 tries right (C1) first and waits!'
          : 'Step 1 (Symmetric): Every philosopher grabs their LEFT chopstick C[i] simultaneously.'
        : safeMode
          ? 'Step 2 (No Circular Wait!): P1 secures C1 + C0 and eats! Once done, P1 drops both and neighbors eat.'
          : 'Step 2 (DEADLOCK!): Every philosopher holds 1 chopstick and waits forever for their neighbor’s chopstick.';

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Dining Philosophers · Round Table Simulation
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Each philosopher sits between two shared chopsticks and needs BOTH to eat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => reset(false)}
            className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              !safeMode
                ? 'border-red-600 bg-red-600 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            Symmetric (Deadlocks)
          </button>
          <button
            type="button"
            onClick={() => reset(true)}
            className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
              safeMode
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            Asymmetric (Safe)
          </button>
          <button
            type="button"
            onClick={() => setPhase((p) => (p + 1) % 3)}
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
          >
            {phase === 2 ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restart</span>
              </>
            ) : (
              <>
                <span>Next Step ({phase + 1}/2)</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Round Table SVG + Status List */}
      <div className="grid gap-4 md:grid-cols-12 md:items-center">
        <div className="flex justify-center md:col-span-6">
          <svg
            viewBox="0 0 360 290"
            className="w-full max-w-[340px] select-none"
            role="img"
            aria-label="Dining philosophers circular table"
          >
            {/* Table Circle */}
            <circle
              cx={cx}
              cy={cy}
              r={58}
              className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700"
              strokeWidth="2"
            />
            <text
              x={cx}
              y={cy + 4}
              textAnchor="middle"
              className="fill-slate-500 font-mono text-[11px] font-bold dark:fill-slate-400"
            >
              {phase === 2 && !safeMode
                ? 'DEADLOCK'
                : phase === 2 && safeMode
                  ? 'P1 EATS!'
                  : 'TABLE'}
            </text>

            {/* Chopsticks C0..C4 placed between Pi and P(i-1) */}
            {[0, 1, 2, 3, 4].map((c) => {
              const angle = ((c * 72 - 90 - 36) * Math.PI) / 180;
              const x = cx + Math.cos(angle) * chopR;
              const y = cy + Math.sin(angle) * chopR;
              const heldSymmetric = !safeMode && phase >= 1;
              const heldSafe = safeMode && phase >= 1 && (c === 1 || c === 3 || c === 0);
              const held = heldSymmetric || heldSafe;

              return (
                <g key={`c-${c}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r={12}
                    className={
                      held
                        ? !safeMode && phase === 2
                          ? 'fill-red-100 stroke-red-500 dark:fill-red-950 dark:stroke-red-500'
                          : 'fill-sky-100 stroke-sky-600 dark:fill-sky-950 dark:stroke-sky-400'
                        : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600'
                    }
                    strokeWidth="1.5"
                  />
                  <text
                    x={x}
                    y={y + 3.5}
                    textAnchor="middle"
                    className="fill-slate-800 font-mono text-[10px] font-bold dark:fill-slate-200"
                  >
                    C{c}
                  </text>
                </g>
              );
            })}

            {/* Philosophers P0..P4 */}
            {[0, 1, 2, 3, 4].map((p) => {
              const angle = ((p * 72 - 90) * Math.PI) / 180;
              const x = cx + Math.cos(angle) * philR;
              const y = cy + Math.sin(angle) * philR;
              const eatsSafe = safeMode && phase === 2 && p === 1;
              const deadlocked = !safeMode && phase === 2;

              return (
                <g key={`p-${p}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r={22}
                    className={
                      deadlocked
                        ? 'fill-red-50 stroke-red-500 dark:fill-red-950 dark:stroke-red-500'
                        : eatsSafe
                          ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950 dark:stroke-emerald-400'
                          : phase >= 1
                            ? 'fill-sky-50 stroke-sky-600 dark:fill-sky-950 dark:stroke-sky-400'
                            : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600'
                    }
                    strokeWidth="2"
                  />
                  <text
                    x={x}
                    y={y + 4}
                    textAnchor="middle"
                    className="fill-slate-900 font-mono text-xs font-bold dark:fill-slate-100"
                  >
                    P{p}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-2 md:col-span-6">
          {[0, 1, 2, 3, 4].map((p) => {
            const isOdd = p % 2 === 1;
            const leftC = `C${p}`;
            const rightC = `C${(p + 1) % 5}`;
            const eatsSafe = safeMode && p === 1 && phase === 2;
            const deadlocked = !safeMode && phase === 2;

            const desc =
              phase === 0
                ? `Needs ${leftC} and ${rightC}`
                : !safeMode
                  ? phase === 1
                    ? `Picked left (${leftC}); about to ask for ${rightC}`
                    : `Holds ${leftC}, blocked waiting for ${rightC}`
                  : isOdd
                    ? phase === 1
                      ? `Odd rule: grabbed ${leftC} first`
                      : eatsSafe
                        ? `Grabbed ${leftC} + ${rightC} → EATING!`
                        : `Waiting cleanly for ${rightC}`
                    : phase === 1
                      ? `Even rule: tried ${rightC} first (${p === 0 ? 'blocked on P1' : 'waiting'})`
                      : 'Waits for neighbor to finish and release';

            return (
              <div
                key={p}
                className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs ${
                  deadlocked
                    ? 'border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200'
                    : eatsSafe
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200'
                }`}
              >
                <span className="font-mono font-bold">Phil P{p}</span>
                <span className="text-right">{desc}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Outcome Banner */}
      <div
        className={`flex items-start gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium leading-relaxed sm:text-sm ${
          phase === 2 && !safeMode
            ? 'border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200'
            : phase === 2 && safeMode
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200'
        }`}
      >
        {phase === 2 && !safeMode && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />}
        {phase === 2 && safeMode && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
        <span>{phaseHeadline}</span>
      </div>
    </div>
  );
};

/* ================= Router for Each Lesson ================= */
export const LessonAnimationPanel: React.FC<{ lesson: LessonItem }> = ({ lesson }) => {
  if (lesson.schedDemo) {
    return (
      <SchedulingAnimator
        procs={lesson.schedDemo.procs}
        opt={lesson.schedDemo.opt}
      />
    );
  }

  switch (lesson.id) {
    case 'os-intro':
      return <SyscallModeAnimator />;
    case 'proc':
      return <ProcessLifecycleAnimator />;
    case 'ipc':
      return <CircularBufferAnimator />;
    case 'threads':
      return <ThreadMappingAnimator />;
    case 'sync-cs':
      return <RaceConditionAnimator />;
    case 'sync-classic':
      return <DiningPhilosophersAnimator />;
    default:
      return null;
  }
};
