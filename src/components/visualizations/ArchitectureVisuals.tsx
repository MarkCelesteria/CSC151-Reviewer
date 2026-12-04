import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Cpu,
  HardDrive,
  Layers,
  Play,
  RotateCcw,
  Shield,
  Timer,
} from 'lucide-react';

/* ================= L02 (os-ops): Programmable Timer & SMP/NUMA Visualizer ================= */
export const TimerDualModeVisualizer: React.FC = () => {
  const [tab, setTab] = useState<'timer' | 'numa'>('timer');
  const [quantum, setQuantum] = useState(4);
  const [counter, setCounter] = useState(4);
  const [modeBit, setModeBit] = useState<0 | 1>(1);
  const [activeApp, setActiveApp] = useState<'A (while(true))' | 'B (Editor)' | 'OS Kernel'>(
    'A (while(true))'
  );
  const [log, setLog] = useState(
    'Timer loaded with 4 ms quantum in Kernel Mode (0), then CPU switched to App A in User Mode (1).'
  );
  const [numaSocket, setNumaSocket] = useState<'local' | 'remote'>('local');

  const tickClock = () => {
    if (modeBit === 0 && counter === 0) {
      // Kernel finishes dispatching to App B and reloads timer
      setCounter(quantum);
      setModeBit(1);
      setActiveApp('B (Editor)');
      setLog(
        `Kernel reloaded timer = ${quantum} ms, flipped Mode Bit 0 → 1, and dispatched App B so it cannot starve.`
      );
      return;
    }

    const next = counter - 1;
    if (next <= 0) {
      setCounter(0);
      setModeBit(0);
      setActiveApp('OS Kernel');
      setLog(
        'TIMER HIT 0! Hardware forced Mode Bit 1 → 0 (Kernel) and trapped out of App A’s infinite loop!'
      );
    } else {
      setCounter(next);
      setLog(`Clock ticked: counter = ${next} ms remaining. App A still runs in User Mode (1).`);
    }
  };

  const tryPrivileged = () => {
    if (modeBit === 1) {
      setModeBit(0);
      setActiveApp('OS Kernel');
      setCounter(0);
      setLog(
        'ILLEGAL INSTRUCTION TRAP! App A tried to reset the timer in User Mode (1). Hardware blocked it and trapped to OS Kernel (0).'
      );
    }
  };

  const resetTimer = (q = quantum) => {
    setQuantum(q);
    setCounter(q);
    setModeBit(1);
    setActiveApp('A (while(true))');
    setLog(`Reset: App A running in User Mode (1) with ${q} ms left on the countdown timer.`);
  };

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Dual-Mode Timer &amp; Multicore Memory Explorer
          </div>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
            Test how the hardware timer stops infinite loops and compare SMP vs. NUMA memory paths.
          </p>
        </div>

        <div className="inline-flex shrink-0 rounded-md border border-slate-300 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setTab('timer')}
            className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === 'timer'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Timer &amp; Mode Bit
          </button>
          <button
            type="button"
            onClick={() => setTab('numa')}
            className={`rounded px-2.5 py-1 text-xs font-semibold transition-colors ${
              tab === 'numa'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            SMP vs. NUMA
          </button>
        </div>
      </div>

      {tab === 'timer' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Slice (ms):
              </span>
              {[2, 4, 6].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => resetTimer(q)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${
                    quantum === q
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                      : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {q} ms
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={tickClock}
                className="inline-flex items-center gap-1.5 rounded-md bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
              >
                <Timer className="h-3.5 w-3.5" />
                <span>{modeBit === 0 && counter === 0 ? 'Dispatch App B' : 'Tick 1 ms'}</span>
              </button>
              <button
                type="button"
                disabled={modeBit === 0}
                onClick={tryPrivileged}
                className="rounded-md border border-amber-500 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-950 hover:bg-amber-100 disabled:opacity-40 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
              >
                Try Privileged Op
              </button>
              <button
                type="button"
                onClick={() => resetTimer(quantum)}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div
              className={`rounded-md border-2 p-3 ${
                modeBit === 1
                  ? 'border-sky-500 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/40'
                  : 'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40'
              }`}
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Hardware Mode Bit
              </div>
              <div className="mt-1 font-mono text-xl font-bold text-slate-900 dark:text-slate-100">
                {modeBit} · {modeBit === 1 ? 'USER' : 'KERNEL'}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {modeBit === 1
                  ? 'Privileged instructions locked'
                  : 'Full hardware & timer control'}
              </div>
            </div>

            <div className="rounded-md border-2 border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Countdown Timer
              </div>
              <div className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-slate-100">
                {counter} / {quantum} ms
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className={`h-full transition-all ${
                    counter === 0 ? 'bg-red-500' : 'bg-sky-600'
                  }`}
                  style={{ width: `${(counter / quantum) * 100}%` }}
                />
              </div>
            </div>

            <div className="rounded-md border-2 border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Active on CPU
              </div>
              <div className="mt-1 font-mono text-base font-bold text-slate-900 dark:text-slate-100">
                {activeApp}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {activeApp.startsWith('A')
                  ? 'Stuck in infinite loop—needs timer!'
                  : activeApp.startsWith('B')
                    ? 'Responsive time-sharing achieved'
                    : 'Handling interrupt & scheduling'}
              </div>
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
            <strong className="font-semibold">Hardware Event: </strong>
            {log}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-600 dark:text-slate-300">
              Click where CPU 0 reads memory in a dual-socket NUMA server vs. symmetric SMP bus:
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setNumaSocket('local')}
                className={`rounded-md border px-3 py-1 text-xs font-semibold ${
                  numaSocket === 'local'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                CPU 0 → Local RAM (~60 ns)
              </button>
              <button
                type="button"
                onClick={() => setNumaSocket('remote')}
                className={`rounded-md border px-3 py-1 text-xs font-semibold ${
                  numaSocket === 'remote'
                    ? 'border-amber-600 bg-amber-50 text-amber-950 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                CPU 0 → Remote RAM (~130 ns)
              </button>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-md border-2 border-sky-500 bg-sky-50/60 p-3.5 dark:border-sky-600 dark:bg-sky-950/30">
              <div className="font-mono text-xs font-bold text-sky-900 dark:text-sky-200">
                Socket 0: CPU 0 (Cores 0–3 + L1/L2)
              </div>
              <div className="my-2 flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-300">
                <ArrowDown className="h-4 w-4 text-emerald-600" />
                <span>Fast Local Bus</span>
              </div>
              <div
                className={`rounded border-2 p-2.5 font-mono text-xs font-semibold ${
                  numaSocket === 'local'
                    ? 'border-emerald-600 bg-emerald-100/80 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100'
                    : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                Node 0 Local DRAM {numaSocket === 'local' ? '← ACTIVE (Fastest!)' : ''}
              </div>
            </div>

            <div className="rounded-md border-2 border-slate-300 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/40">
              <div className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200">
                Socket 1: CPU 1 (Cores 4–7 + L1/L2)
              </div>
              <div className="my-2 flex items-center gap-2 font-mono text-xs text-amber-700 dark:text-amber-300">
                <ArrowRight className="h-4 w-4" />
                <span>
                  {numaSocket === 'remote'
                    ? 'Crosses Interconnect from CPU 0 (Slower!)'
                    : 'Cross-Socket Interconnect (Idle)'}
                </span>
              </div>
              <div
                className={`rounded border-2 p-2.5 font-mono text-xs font-semibold ${
                  numaSocket === 'remote'
                    ? 'border-amber-500 bg-amber-100 text-amber-950 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-100'
                    : 'border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                Node 1 Remote DRAM {numaSocket === 'remote' ? '← ACTIVE (Higher Latency)' : ''}
              </div>
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
            <strong>Takeaway: </strong>
            In SMP, every CPU shares one uniform bus (bottleneck at high core counts). In NUMA, CPU
            0 reaches its own local DRAM fast and remote DRAM slower—so OSes schedule threads near
            their allocated pages.
          </div>
        </div>
      )}
    </div>
  );
};

/* ================= L03 (os-syscalls): API → Syscall Table & Build/Link Pipeline ================= */
const SYSCALL_PIPELINE_STEPS = [
  {
    title: '1. User Code Calls API',
    code: 'printf("Hi") / read(fd, buf, 64)',
    detail:
      'Your C/Java program calls a portable user-space API (POSIX libc, Win32, or JVM) instead of hardcoding raw hardware trap numbers.',
    zone: 'app',
  },
  {
    title: '2. RTE Packs Registers & Traps',
    code: 'rax = 0 (sys_read), rdi = fd, rsi = buf, rdx = 64 → syscall',
    detail:
      'The Run-Time Environment places the syscall ID and arguments into CPU registers (or RAM block/stack) and fires the trap instruction (mode bit 1 → 0).',
    zone: 'rte',
  },
  {
    title: '3. Kernel Syscall Dispatch Table',
    code: 'sys_call_table[0] → sys_read(fd, buf, 64)',
    detail:
      'Inside the kernel, index 0 jumps straight to sys_read(), validates permissions and pointers, runs the driver, and returns bytes read (mode bit 0 → 1).',
    zone: 'kernel',
  },
];

export const SyscallPipelineVisualizer: React.FC = () => {
  const [step, setStep] = useState(0);
  const [linkMode, setLinkMode] = useState<'static' | 'dynamic'>('dynamic');
  const cur = SYSCALL_PIPELINE_STEPS[step];

  return (
    <div className="min-w-0 space-y-4 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          API → System-Call Table &amp; Dynamic Linking Visualizer
        </div>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
          Step through how a library call enters the kernel, and compare static vs. dynamic (.so /
          .dll) memory sharing.
        </p>
      </div>

      {/* Part A: API -> RTE -> Kernel Syscall Table */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {SYSCALL_PIPELINE_STEPS.map((st, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStep(idx)}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                step === idx
                  ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {st.title}
            </button>
          ))}
        </div>

        <div className="grid gap-2.5 md:grid-cols-3">
          {[
            { id: 'app', label: 'User App (API)', sub: 'Portable C / Java / Python', Icon: Shield },
            { id: 'rte', label: 'System-Call Interface', sub: 'libc / RTE Wrapper + Trap', Icon: Layers },
            { id: 'kernel', label: 'Kernel Dispatch Table', sub: 'sys_call_table[ID]', Icon: Cpu },
          ].map((box) => {
            const active = cur.zone === box.id;
            const Icon = box.Icon;
            return (
              <div
                key={box.id}
                className={`rounded-md border-2 p-3 transition-colors ${
                  active
                    ? 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100'
                    : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-4 w-4" />
                  <span className="font-mono text-[10px] font-bold">
                    {active ? 'ACTIVE' : 'IDLE'}
                  </span>
                </div>
                <div className="mt-1.5 text-xs font-bold">{box.label}</div>
                <div className="text-[11px] opacity-80">{box.sub}</div>
              </div>
            );
          })}
        </div>

        <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/50">
          <div className="font-mono font-bold text-sky-800 dark:text-sky-300">{cur.code}</div>
          <p className="mt-1 text-slate-700 dark:text-slate-200">{cur.detail}</p>
        </div>
      </div>

      {/* Part B: Static vs Dynamic Linking */}
      <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
            Linker &amp; Loader in RAM: Static vs. Dynamic (.so / .dll)
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setLinkMode('static')}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                linkMode === 'static'
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                  : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              Static Linking
            </button>
            <button
              type="button"
              onClick={() => setLinkMode('dynamic')}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                linkMode === 'dynamic'
                  ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-slate-950'
                  : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              Dynamic Linking (.so / .dll)
            </button>
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
            <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
              Process 1 (App A)
            </div>
            <div className="mt-1 text-slate-600 dark:text-slate-300">
              {linkMode === 'static'
                ? 'Contains its own private copy of libc (~2 MB duplicated)'
                : 'Holds small stub pointing to shared libc in RAM'}
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/40">
            <div className="font-mono font-bold text-slate-900 dark:text-slate-100">
              Process 2 (App B)
            </div>
            <div className="mt-1 text-slate-600 dark:text-slate-300">
              {linkMode === 'static'
                ? 'Contains ANOTHER duplicate copy of libc in RAM!'
                : 'Shares the exact same libc pages in RAM'}
            </div>
          </div>

          <div
            className={`rounded-md border-2 p-3 text-xs ${
              linkMode === 'dynamic'
                ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-100'
                : 'border-dashed border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
            }`}
          >
            <div className="font-mono font-bold">
              {linkMode === 'dynamic' ? 'Shared libc.so in RAM (1 Copy)' : 'No Shared Library Copy'}
            </div>
            <div className="mt-1">
              {linkMode === 'dynamic'
                ? 'Saves disk + RAM, and updating libc patches all apps at once.'
                : 'Larger binaries on disk & wasted RAM if 50 apps run.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ================= L04 (os-arch-boot): 5 Kernel Architectures & Cold Boot Visualizer ================= */
type ArchType = 'monolithic' | 'layered' | 'microkernel' | 'modules' | 'hybrid';

const ARCH_INFO: Record<
  ArchType,
  {
    name: string;
    examples: string;
    userSpace: string[];
    kernelSpace: string[];
    callout: string;
  }
> = {
  monolithic: {
    name: 'Monolithic Kernel',
    examples: 'Original UNIX, Linux core',
    userSpace: ['User Apps & Shell'],
    kernelSpace: ['System Call Interface', 'Scheduler + Memory + VFS + Device Drivers (1 Space)'],
    callout: 'Fast direct function calls inside 1 kernel space, but a buggy driver crashes everything.',
  },
  layered: {
    name: 'Layered Approach',
    examples: 'Historic THE OS',
    userSpace: ['Layer N: User Interface'],
    kernelSpace: ['Layer 3: I/O', 'Layer 2: Memory', 'Layer 1: Scheduling', 'Layer 0: Hardware'],
    callout: 'Clean debugging (layer M calls only M-1), but hard to order cleanly & extra call overhead.',
  },
  microkernel: {
    name: 'Microkernel',
    examples: 'Mach, QNX Neutrino, seL4',
    userSpace: ['User Apps', 'File System Server', 'Device Driver Server'],
    kernelSpace: ['Tiny Kernel: Basic IPC + Scheduling + Memory Basics'],
    callout: 'High isolation & security (crashed driver restarts safely), slower due to IPC message hops.',
  },
  modules: {
    name: 'Loadable Kernel Modules (LKM)',
    examples: 'Modern Linux, Solaris',
    userSpace: ['User Apps'],
    kernelSpace: ['Core Kernel + Dynamically Loaded Modules (USB, ext4, GPU)'],
    callout: 'Best of both worlds: modular plugins loaded at runtime that call directly at monolithic speed.',
  },
  hybrid: {
    name: 'Hybrid System',
    examples: 'macOS/iOS (Darwin), Windows, Android',
    userSpace: ['UI (Aqua/Springboard/Android ART)', 'POSIX / Win32 Subsystems'],
    kernelSpace: ['Mach IPC + BSD + I/O Kit / Windows NT Kernel + Drivers (1 Kernel Space)'],
    callout: 'Packs microkernel & monolithic ideas into one practical kernel space for speed + features.',
  },
};

const BOOT_STEPS = [
  { stage: '1. Power-On & UEFI/BIOS', detail: 'CPU starts in kernel mode; motherboard flash runs POST & picks boot device.' },
  { stage: '2. Boot Loader (GRUB / LK)', detail: 'Loads kernel image (vmlinuz) + temporary initramfs drivers into DRAM.' },
  { stage: '3. Kernel Init & Root "/"', detail: 'Initializes CPU/RAM, uses initramfs drivers to mount real root "/", discards initramfs.' },
  { stage: '4. PID 1 (systemd / init)', detail: 'Spawns system daemons, networking, login prompt, and desktop UI.' },
];

export const KernelArchBootVisualizer: React.FC = () => {
  const [arch, setArch] = useState<ArchType>('microkernel');
  const [bootStep, setBootStep] = useState(0);
  const info = ARCH_INFO[arch];

  return (
    <div className="min-w-0 space-y-5 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          5 Kernel Architectures &amp; Cold Boot Relay Explorer
        </div>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
          Switch architectures to see which components stay in User Space vs. Kernel Space, then
          step through the boot chain.
        </p>
      </div>

      {/* Arch Selector */}
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(ARCH_INFO) as ArchType[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setArch(key)}
            className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
              arch === key
                ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {ARCH_INFO[key].name}
          </button>
        ))}
      </div>

      <div className="space-y-2.5 rounded-md border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/40">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-900 dark:text-slate-100">{info.name}</span>
          <span className="font-mono text-slate-500 dark:text-slate-400">{info.examples}</span>
        </div>

        {/* User Space Box */}
        <div className="rounded-md border border-sky-300 bg-sky-50/80 p-3 dark:border-sky-800 dark:bg-sky-950/35">
          <div className="mb-1.5 font-mono text-[11px] font-bold text-sky-900 dark:text-sky-300">
            USER SPACE (Mode Bit = 1 · Isolated)
          </div>
          <div className="flex flex-wrap gap-2">
            {info.userSpace.map((item) => (
              <span
                key={item}
                className="rounded border border-sky-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 dark:border-sky-800 dark:bg-slate-900 dark:text-slate-100"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Kernel Space Box */}
        <div className="rounded-md border border-emerald-400 bg-emerald-50/80 p-3 dark:border-emerald-700 dark:bg-emerald-950/35">
          <div className="mb-1.5 font-mono text-[11px] font-bold text-emerald-900 dark:text-emerald-300">
            KERNEL SPACE (Mode Bit = 0 · Full Hardware Privilege)
          </div>
          <div className="flex flex-wrap gap-2">
            {info.kernelSpace.map((item) => (
              <span
                key={item}
                className="rounded border border-emerald-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 dark:border-emerald-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          <strong>Trade-off: </strong>
          {info.callout}
        </p>
      </div>

      {/* Cold Boot Relay */}
      <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-slate-100">
            <HardDrive className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>Cold Boot Sequence (Power-On → Shell)</span>
          </span>
          <button
            type="button"
            onClick={() => setBootStep((s) => (s + 1) % BOOT_STEPS.length)}
            className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-700"
          >
            <Play className="h-3 w-3" />
            <span>{bootStep === BOOT_STEPS.length - 1 ? 'Restart Boot' : 'Next Boot Stage'}</span>
          </button>
        </div>

        <div className="grid gap-2 sm:grid-cols-4">
          {BOOT_STEPS.map((st, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setBootStep(idx)}
              className={`rounded-md border p-2.5 text-left text-xs transition-colors ${
                bootStep === idx
                  ? 'border-sky-600 bg-sky-50 text-sky-950 dark:border-sky-400 dark:bg-sky-950/50 dark:text-sky-100'
                  : idx < bootStep
                    ? 'border-emerald-300 bg-emerald-50/50 text-slate-700 dark:border-emerald-800 dark:bg-emerald-950/20 dark:text-slate-300'
                    : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-400'
              }`}
            >
              <div className="font-mono text-[11px] font-bold">{st.stage}</div>
              <div className="mt-1 leading-snug">{st.detail}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
