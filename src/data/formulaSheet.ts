import { FormulaSection } from '../types/exam';

export const FORMULA_SECTIONS: FormulaSection[] = [
  {
    id: 'ch1-ch2-basics',
    topic: 'Topic 1 (Unit 1) · Ch 1–2 · Foundations & OS Structures',
    title: 'Hardware Protection, Traps & Structures',
    items: [
      {
        label: 'Dual-Mode Bit',
        rule: 'mode bit = 0 → Kernel mode (all instructions allowed) | mode bit = 1 → User mode (privileged instructions trap as illegal)',
      },
      {
        label: 'Interrupt vs Trap',
        rule: 'Interrupt = asynchronous hardware device signal | Trap / Exception = synchronous software error or explicit system-call request',
      },
      {
        label: 'Storage Speed Order',
        rule: 'Registers > SRAM Cache > Main Memory (DRAM, volatile) > NVM / SSD > Hard Disk Drive (HDD) > Optical / Magnetic Tape',
      },
      {
        label: 'System-Call Params',
        rule: '3 methods: (1) CPU registers, (2) memory block/table address in register, (3) pushed/popped on stack',
      },
      {
        label: 'Policy vs Mechanism',
        rule: 'Mechanism = HOW to do something (timer hardware, kernel dispatcher) | Policy = WHAT will be done (priorities, quantum length)',
      },
    ],
  },
  {
    id: 'ch3-proc-ipc',
    topic: 'Topic 2.1 (Unit 2) · Ch 3 · Processes & IPC',
    title: 'fork(), States, Circular Buffer & RPC',
    items: [
      {
        label: 'Sequential fork() Count',
        rule: 'n unconditional fork() calls → 2^n total processes (2^n − 1 child processes). Parent gets child PID > 0; child gets 0.',
      },
      {
        label: '5-State I/O Rule',
        rule: 'Waiting → Ready on I/O or event completion (NEVER directly Waiting → Running!). Timer preempt: Running → Ready.',
      },
      {
        label: 'Zombie vs Orphan',
        rule: 'Zombie = terminated child before parent calls wait() | Orphan = running child whose parent exited (adopted by init/systemd).',
      },
      {
        label: 'Circular Bounded Buffer',
        rule: 'Empty: in == out | Full: (in + 1) % BUFFER_SIZE == out | Max items stored simultaneously = BUFFER_SIZE − 1',
      },
      {
        label: 'Shared Mem vs Message Passing',
        rule: 'Shared mem: fast memory speed after setup, user synchronizes | Message passing: kernel send/receive copies, ideal for small data / distributed systems',
      },
    ],
  },
  {
    id: 'ch4-threads',
    topic: 'Topic 2.1 (Unit 2) · Ch 4 · Threads & Concurrency',
    title: "Thread Sharing & Amdahl's Law",
    items: [
      {
        label: 'Per-Thread Private State',
        rule: 'Thread ID + Program Counter (PC) + Register Set + Private Stack (TLS optional)',
      },
      {
        label: 'Process-Shared State',
        rule: 'Code section (text) + Data/BSS globals + Heap allocations + Open files & signal handlers',
      },
      {
        label: "Amdahl's Law",
        rule: 'speedup ≤ 1 / (S + (1 − S) / N), where S = serial fraction (0..1), N = processing cores | Upper limit as N → ∞ is 1 / S',
      },
      {
        label: 'Thread Mapping Models',
        rule: 'Many-to-One: 1 blocking syscall blocks all, no multicore parallelism | One-to-One (Linux/Windows): full concurrency & parallelism | Many-to-Many: M user → N kernel',
      },
      {
        label: 'Linux clone() Flags',
        rule: 'CLONE_VM (memory), CLONE_FS (filesystem), CLONE_FILES (open FDs), CLONE_SIGHAND (signals) — set for threads, unset for fork()',
      },
    ],
  },
  {
    id: 'ch5-metrics',
    topic: 'Topic 3 (Unit 3) · Ch 5 · CPU Scheduling Metrics',
    title: 'Core Timing Formulas & Averages',
    items: [
      {
        label: 'Turnaround Time (TAT)',
        rule: 'TAT = CT − AT   (Completion Time minus Arrival Time)',
      },
      {
        label: 'Waiting Time (WT)',
        rule: 'WT = TAT − BT = CT − AT − BT   (Ready-queue wait time; never use CT − BT when AT > 0)',
      },
      {
        label: 'Response Time (RT)',
        rule: 'RT = First CPU Start Time − AT   (Measures interactive latency; equals WT in non-preemptive runs)',
      },
      {
        label: 'CPU Utilization',
        rule: 'Utilization = Busy Time / Total Elapsed Time = Σ BT / max(CT)   (idle and cs count in Total, not Busy)',
      },
      {
        label: 'Throughput',
        rule: 'Throughput = Number of Completed Processes / Total Elapsed Time',
      },
      {
        label: 'Sanity Check & WT Shortcuts',
        rule: 'Avg TAT = Avg WT + Avg BT | Preemptive WT shortcut: WT = last_start − executed_before − AT | RR shortcut: WT = last_start − AT − (preemptions × q)',
      },
    ],
  },
  {
    id: 'ch5-rules',
    topic: 'Topic 3 (Unit 3) · Ch 5 · Algorithm Rules & Ties',
    title: 'Paper Tie-Breaking & Scheduling Policies',
    items: [
      {
        label: 'Default Tie-Breaker',
        rule: 'Smallest key first; if keys tie → earlier Arrival Time (AT) wins; if still tied → lower process ID / table index.',
      },
      {
        label: 'SRTF Preemption Rule',
        rule: 'Compare new arrival burst vs. running process remaining time. Preempt ONLY if STRICTLY shorter (<, not ≤).',
      },
      {
        label: 'Priority Convention',
        rule: 'Course default: smaller integer = higher priority (1 beats 2). Ties break by earlier AT, then lower ID.',
      },
      {
        label: 'RR Simultaneous Arrival Tie',
        rule: 'Default: new arrival at tick t queues BEFORE the process whose quantum expired at tick t. Empty ready queue keeps CPU without cs cost.',
      },
      {
        label: 'Switch Cost: Standard cs vs Lecture δ',
        rule: 'Standard cs: ONLY between distinct processes (A → B), never at t = 0 or after idle | Lecture δ style: δ before EVERY dispatch incl. 1st → η = Useful(ΣBT) / Total',
      },
    ],
  },
  {
    id: 'ch5-advanced',
    topic: 'Topic 3 (Unit 3) · Ch 5 · Prediction, Real-Time & Queueing',
    title: 'Burst Prediction, RM/EDF, CFS & Little’s Law',
    items: [
      {
        label: 'Exponential Burst Averaging',
        rule: 'τ_{n+1} = α · t_n + (1 − α) · τ_n   (t_n = last actual burst, τ_n = last prediction, 0 ≤ α ≤ 1; older terms decay geometrically by (1 − α)^j)',
      },
      {
        label: 'RR Bounds & Efficiency',
        rule: 'Max wait per turn ≤ (n − 1) × q | 1 job using k quanta incurs k − 1 switches | Efficiency ≈ q / (q + cs); ~80% of bursts should be < q',
      },
      {
        label: 'Rate-Monotonic (RM) Bound',
        rule: 'Static priority = 1 / period (shorter period = higher priority). Utilization bound = N(2^{1/N} − 1) → ln(2) ≈ 69.3% as N → ∞.',
      },
      {
        label: 'Earliest-Deadline-First (EDF)',
        rule: 'Dynamic priority = closest deadline gets highest priority. Theoretically optimal: can achieve up to 100% CPU utilization.',
      },
      {
        label: "Little's Law (Queueing)",
        rule: 'n = λ × W   (n = average queue length, λ = average arrival rate, W = average waiting time in queue)',
      },
      {
        label: 'Linux CFS',
        rule: 'Tracks weighted virtual runtime (vruntime) in a red-black tree; next task is always the leftmost node (lowest vruntime).',
      },
    ],
  },
  {
    id: 'ch6-sync',
    topic: 'Topic 2.2 (Unit 2) · Ch 6 · Synchronization Tools',
    title: 'Critical Section, Hardware Atomics, Semaphores & Monitors',
    items: [
      {
        label: '3 Critical-Section Rules',
        rule: '(1) Mutual Exclusion (≤ 1 in CS) · (2) Progress (non-remainder contenders decide next entry without delay) · (3) Bounded Waiting (finite bypass limit)',
      },
      {
        label: "Peterson's & Memory Barriers",
        rule: 'flag[i] = true; turn = j; while (flag[j] && turn == j);   | Fails on modern multicore without memory barriers due to instruction/store reordering.',
      },
      {
        label: 'CAS Spinlock Pattern',
        rule: 'while (compare_and_swap(&lock, 0, 1) != 0);   // Atomic: sets lock=1 only if lock==0, returns old value; busy-waits cleanly on multicore short holds.',
      },
      {
        label: 'Blocking Semaphore Meaning',
        rule: 'wait(S): S.value--; if (S.value < 0) block(S.list)   | Negative value −k means EXACTLY k processes are blocked in S.list.',
      },
      {
        label: 'Monitor Wait Re-check Rule',
        rule: 'Signal-and-Continue (Pthreads/Java): ALWAYS wrap wait inside `while (!cond)` rather than `if (!cond)` because state can change before re-entry.',
      },
    ],
  },
  {
    id: 'ch7-patterns',
    topic: 'Topic 2.2 (Unit 2) · Ch 7 · Classic Problems & APIs',
    title: 'Bounded Buffer, Dining Philosophers, POSIX, Java & Lock-Free',
    items: [
      {
        label: 'Bounded Buffer Init & Order',
        rule: 'mutex = 1, empty = n, full = 0   | Producer: wait(empty) → wait(mutex) → add → signal(mutex) → signal(full)   (Reversing waits deadlocks!).',
      },
      {
        label: 'Readers–Writers Variants',
        rule: 'First RW: readers shared freely unless writer holds lock (writers can starve) | Second RW: waiting writer blocks incoming readers (readers can starve).',
      },
      {
        label: 'Dining Philosophers Remedies',
        rule: 'All pick left first → deadlock cycle | Fix: seat ≤ 4 of 5, asymmetric odd/even pickup, atomic both-chopsticks check, or Monitor test(i) + self[i].',
      },
      {
        label: 'POSIX & Java Primitives',
        rule: 'POSIX: pthread_cond_wait(&c, &m) in while + sem_open (named) / sem_init (unnamed) | Java: synchronized (Entry Set + Wait Set) or ReentrantLock + finally.',
      },
    ],
  },
];
