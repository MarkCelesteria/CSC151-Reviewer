import { ComparisonItem } from '../types/exam';

export const COMPARISONS_BANK: ComparisonItem[] = [
  /* ================= Chapter 1 ================= */
  {
    id: 'cmp-interrupt-trap',
    topic: 'ch1',
    lessonId: 'os-intro',
    title: 'Hardware Interrupt vs. Software Trap (Exception)',
    realDifference:
      'Hardware interrupts arrive asynchronously from external devices over bus lines; traps/exceptions fire synchronously from the instruction currently executing on the CPU.',
    headers: ['Feature', 'Hardware Interrupt', 'Software Trap / Exception'],
    rows: [
      ['Origin', 'Device controller or hardware timer', 'Running CPU instruction (software)'],
      ['Timing', 'Asynchronous (can occur between any instructions)', 'Synchronous (tied strictly to a specific instruction)'],
      ['Maskability', 'Device lines can be maskable (Intel 32–255) or NMI (0–31)', 'Triggered intentionally (syscall) or by fault (divide by 0)'],
    ],
    examTrap:
      'A system call is NEVER a normal user function call—it triggers a synchronous trap that flips the mode bit 1 → 0.',
  },
  {
    id: 'cmp-multiprog-multitask',
    topic: 'ch1',
    lessonId: 'os-ops',
    title: 'Multiprogramming vs. Multitasking (Time Sharing)',
    realDifference:
      'Multiprogramming switches only when the active job waits (for I/O) to keep CPU utilization high; multitasking adds frequent timer preemption so interactive users share responsiveness.',
    headers: ['Dimension', 'Multiprogramming', 'Multitasking (Time Sharing)'],
    rows: [
      ['Primary Goal', 'Maximize CPU utilization (never leave CPU idle)', 'Minimize interactive response time for multiple tasks/users'],
      ['When CPU Switches', 'When running process blocks on I/O or terminates', 'Frequently on hardware timer quantum ticks OR I/O waits'],
      ['Interactive Support', 'Batch-oriented; one long job runs until it waits', 'Human users interact live with multiple apps at once'],
    ],
  },
  {
    id: 'cmp-virt-emu',
    topic: 'ch1',
    lessonId: 'os-ops',
    title: 'Virtualization vs. Instruction Emulation',
    realDifference:
      'Virtualization executes guest OS instructions compiled for the same host CPU natively via a VMM; emulation translates instructions between completely different CPU ISAs.',
    headers: ['Dimension', 'Native Virtualization (VMM)', 'CPU Emulation (e.g., Rosetta)'],
    rows: [
      ['Guest vs. Host ISA', 'Identical CPU architecture (e.g., x86 guest on x86 host)', 'Different CPU architectures (e.g., PowerPC or ARM on x86)'],
      ['Execution Speed', 'Near-native hardware speed', 'Substantially slower due to dynamic instruction translation'],
      ['Typical Use Case', 'Running Linux & Windows VMs side by side on cloud hosts', 'Legacy app migration across processor generations'],
    ],
  },

  /* ================= Chapter 2 ================= */
  {
    id: 'cmp-policy-mechanism',
    topic: 'ch2',
    lessonId: 'os-arch-boot',
    title: 'Policy vs. Mechanism (and API vs. ABI)',
    realDifference:
      'Mechanism determines HOW a capability operates in kernel hardware/code; policy determines WHAT decision rules apply. API gives source portability; ABI gives binary portability.',
    headers: ['Concept Pair', 'Side A (Mechanism / API)', 'Side B (Policy / ABI)'],
    rows: [
      ['Core Question', 'Mechanism: HOW to do something (hardware timer interrupt)', 'Policy: WHAT to do (assign 20 ms vs. 100 ms quantum)'],
      ['Change Frequency', 'Rarely changes once implemented stably in kernel', 'Changes frequently across workloads, users, or priority tuning'],
      ['Portability Scope', 'API (POSIX/Win32): source code recompiles across OSes', 'ABI (calling conventions/ELF): compiled binary runs directly'],
    ],
  },
  {
    id: 'cmp-kernel-archs',
    topic: 'ch2',
    lessonId: 'os-arch-boot',
    title: 'Monolithic vs. Microkernel vs. Loadable Kernel Modules (LKM)',
    realDifference:
      'Monolithic kernels put everything in one privileged space for speed; microkernels isolate services in user space using IPC messages; LKMs load modularly straight into kernel space.',
    headers: ['Attribute', 'Monolithic Kernel', 'Microkernel (e.g., Mach)', 'Loadable Modules (Linux LKMs)'],
    rows: [
      ['Where Drivers/FS Run', 'Inside single kernel address space', 'As isolated user-space servers', 'Dynamically loaded into kernel address space'],
      ['Subsystem Call Cost', 'Fast direct C function calls', 'Slower user↔kernel IPC message passing', 'Fast direct calls after module is loaded'],
      ['Fault Isolation & Flexibility', 'Driver bug crashes kernel; rigid builds', 'High fault containment & easy extension', 'Modular add/remove without reboot; shares kernel trust'],
    ],
    examTrap:
      'Do NOT say LKMs rely on user-space message passing like microkernels—LKMs communicate inside kernel space just like monolithic code.',
  },
  {
    id: 'cmp-dbg-tools',
    topic: 'ch2',
    lessonId: 'os-arch-boot',
    title: 'Core Dump vs. Kernel Crash Dump & Counters vs. Tracing',
    realDifference:
      'Core dumps save failing user process RAM to a regular file; kernel crash dumps write kernel RAM to a raw disk/swap partition because the file system itself may be broken.',
    headers: ['Diagnostic Mechanism', 'User Process Tool', 'Kernel / Whole-System Tool'],
    rows: [
      ['Post-Mortem Failure Capture', 'Core dump saved to user file on app crash', 'Crash dump written to unmounted raw partition on panic'],
      ['Aggregate Metrics vs. Event Trace', 'top / ps / strace (per-process syscall tracing)', 'vmstat / iostat counters vs. BCC/eBPF live kernel probes'],
      ['Kernel Data Exposure', 'gdb inspects user variables & call stack', '/proc pseudo-filesystem exposes live kernel counters safely'],
    ],
  },

  /* ================= Chapter 3 ================= */
  {
    id: 'cmp-fork-exec',
    topic: 'ch3',
    lessonId: 'proc',
    title: 'fork() vs. exec() & Zombie vs. Orphan Processes',
    realDifference:
      'fork() clones an existing process (returning 0 in child, child PID in parent); exec() overwrites the current memory image with a brand-new program. Zombies await parent wait(); orphans lost their parent.',
    headers: ['Concept Pair', 'First Concept (fork / Zombie)', 'Second Concept (exec / Orphan)'],
    rows: [
      ['Process Creation Action', 'fork(): creates duplicate child process (2^n after n calls)', 'exec(): replaces caller’s text/data/heap/stack with new binary'],
      ['Return Value Behavior', 'Returns 0 to child, positive child PID to parent', 'Does NOT return on success (only returns -1 on error)'],
      ['Unusual Child State', 'Zombie: child exited, parent has NOT called wait() yet', 'Orphan: child still runs after parent exited → adopted by init/systemd'],
    ],
    examTrap:
      'Wait-free child exit makes a ZOMBIE (not an orphan!). Parent exit while child lives makes an ORPHAN.',
  },
  {
    id: 'cmp-shm-msg',
    topic: 'ch3',
    lessonId: 'ipc',
    title: 'Shared Memory IPC vs. Message Passing IPC',
    realDifference:
      'Shared memory uses the kernel only during initial setup and runs at direct memory speed afterward; message passing routes every send/receive through kernel system calls.',
    headers: ['Dimension', 'Shared Memory (shm_open + mmap)', 'Message Passing (send / receive)'],
    rows: [
      ['Kernel Intervention', 'Setup only; subsequent reads/writes stay in user space', 'Every message copy requires kernel system call'],
      ['Synchronization Burden', 'App programmers must prevent conflicting concurrent writes', 'Kernel synchronizes queue/copy mechanics cleanly'],
      ['Best Fit Workload', 'Large, frequent data exchange on the same machine', 'Small control messages, fault isolation, distributed nodes'],
    ],
  },
  {
    id: 'cmp-pipes',
    topic: 'ch3',
    lessonId: 'ipc',
    title: 'Ordinary Pipe vs. Named Pipe (FIFO)',
    realDifference:
      'Ordinary pipes connect parent-child processes temporarily while descriptors stay open; named pipes (FIFOs) sit in the file system so unrelated processes can communicate persistently.',
    headers: ['Dimension', 'UNIX Ordinary Pipe (pipe)', 'UNIX Named Pipe (mkfifo)'],
    rows: [
      ['Process Relationship', 'Requires parent-child ancestry (inherited file descriptors)', 'Any unrelated processes on the same machine'],
      ['Directory Presence & Lifetime', 'Anonymous; destroyed once all endpoints close', 'Named file-system entry; persists until deleted'],
      ['Directionality (UNIX vs Win)', 'Strictly unidirectional (fd[0] read, fd[1] write)', 'UNIX FIFO is half-duplex same host; Windows named pipe is full-duplex/network'],
    ],
  },

  /* ================= Chapter 4 ================= */
  {
    id: 'cmp-conc-par',
    topic: 'ch4',
    lessonId: 'threads',
    title: 'Concurrency vs. Parallelism & Data vs. Task Parallelism',
    realDifference:
      'Concurrency allows multiple tasks to make progress (even time-sliced on 1 core); parallelism runs multiple tasks at the exact same physical instant on separate cores.',
    headers: ['Dimension', 'Concurrency / Data Parallelism', 'Parallelism / Task Parallelism'],
    rows: [
      ['Hardware Requirement', 'Concurrency works on 1+ cores via context switching', 'Parallelism requires 2+ cores executing simultaneously'],
      ['Workload Decomposition', 'Data parallelism: split large array across cores (same op)', 'Task parallelism: assign distinct operations to separate threads'],
      ['Scalability Ceiling', "Both remain bounded by Amdahl's serial fraction (limit = 1/S)", 'Adding cores helps parallelizable parts without fixing serial bottlenecks'],
    ],
  },
  {
    id: 'cmp-thread-models',
    topic: 'ch4',
    lessonId: 'threads',
    title: 'Many-to-One vs. One-to-One vs. Many-to-Many Thread Models',
    realDifference:
      'Many-to-One stalls the whole process on a blocking syscall and lacks multicore parallelism; One-to-One enables full parallelism & blocking isolation at the cost of kernel thread overhead.',
    headers: ['Attribute', 'Many-to-One', 'One-to-One (Linux / Win)', 'Many-to-Many'],
    rows: [
      ['User : Kernel Mapping', 'Many user threads → 1 kernel thread', '1 user thread → 1 kernel thread', 'M user threads → N kernel threads (N ≤ M)'],
      ['On Blocking Syscall', 'Blocks ENTIRE process immediately', 'Other threads continue uninterrupted', 'Kernel schedules another thread from pool'],
      ['Multicore Parallelism', 'No (runs on 1 core at a time)', 'Yes (scales cleanly across all cores)', 'Yes (up to N concurrent kernel threads)'],
    ],
  },
  {
    id: 'cmp-cancel-fork',
    topic: 'ch4',
    lessonId: 'thr-lib',
    title: 'Deferred vs. Asynchronous Thread Cancellation',
    realDifference:
      'Asynchronous cancellation kills a thread instantaneously—risking leaked resources or torn data; deferred cancellation sets a pending flag acted upon only at safe cancellation points.',
    headers: ['Property', 'Asynchronous Cancellation', 'Deferred Cancellation (Default)'],
    rows: [
      ['Termination Timing', 'Immediate interruption at arbitrary instruction', 'Delays until thread hits safe point (e.g., pthread_testcancel)'],
      ['Shared Data / Lock Risk', 'High risk of corrupting shared structures or holding resources', 'Safe: thread cleans up resources before exiting'],
      ['API Recommendation', 'Avoid except in tightly controlled stateless loops', 'Default mode in Pthreads and Java interrupt() checks'],
    ],
  },

  /* ================= Chapter 5 ================= */
  {
    id: 'cmp-sched-disp',
    topic: 'ch5',
    lessonId: 'sch-found',
    title: 'CPU Scheduler vs. Dispatcher (and Non-Preemptive vs. Preemptive)',
    realDifference:
      'The scheduler chooses WHICH ready process runs next (policy); the dispatcher performs the context switch, flips mode to user, and jumps to the process PC (mechanism, incurring dispatch latency).',
    headers: ['Role / Mode', 'Scheduler / Non-Preemptive', 'Dispatcher / Preemptive'],
    rows: [
      ['Primary Job', 'Selects next ready process from ready queue', 'Switches PCB state, restores user mode bit, jumps to PC'],
      ['When CPU Yields', 'Voluntarily on Running→Waiting or exit()', 'Timer/arrival interrupts may force Running→Ready preemptively'],
      ['Metric / Latency Cost', 'Low switch overhead; risks convoy/long interactive waits', 'Low response time; incurs dispatch latency & requires shared-data care'],
    ],
  },
  {
    id: 'cmp-fcfs-sjf-srtf-rr',
    topic: 'ch5',
    lessonId: 'sch-rr',
    title: 'FCFS vs. SJF vs. SRTF vs. Round Robin',
    realDifference:
      'FCFS favors arrival order (convoy risk), SJF/SRTF minimize average waiting time (starvation risk), and Round Robin enforces bounded interactive response time using quantum q.',
    headers: ['Algorithm', 'Preemptive?', 'Key Advantage', 'Major Trade-off / Risk'],
    rows: [
      ['FCFS', 'No', 'Simple FIFO, zero starvation', 'Convoy effect: long bursts delay short bursts'],
      ['SJF', 'No', 'Provably optimal avg WT for static batch', 'Requires burst prediction; starves long jobs'],
      ['SRTF', 'Yes (strictly < rem)', 'Even lower avg WT with staggered arrivals', 'Higher context-switch count; starves long bursts'],
      ['Round Robin', 'Yes (timer quantum q)', 'Fast interactive response time, no starvation', 'Small q hurts efficiency q/(q+cs); large q mimics FCFS'],
    ],
  },
  {
    id: 'cmp-mlq-mlfq',
    topic: 'ch5',
    lessonId: 'sch-adv',
    title: 'Multilevel Queue (MLQ) vs. Multilevel Feedback Queue (MLFQ)',
    realDifference:
      'MLQ locks processes permanently into fixed queues by type; MLFQ dynamically demotes CPU hogs downward and promotes waiting/interactive processes via aging.',
    headers: ['Feature', 'Multilevel Queue (MLQ)', 'Multilevel Feedback Queue (MLFQ)'],
    rows: [
      ['Queue Membership', 'Fixed at creation (foreground/background stay separate)', 'Dynamic: processes move between queues by CPU behavior'],
      ['Starvation Risk', 'Lower-priority queues starve unless sliced', 'Solved cleanly by aging promotions upward over time'],
      ['Configurability', 'Simpler queue policy per static job type', 'Most general scheduler (tunes queues, quanta, upgrade/demote rules)'],
    ],
  },
  {
    id: 'cmp-rm-edf',
    topic: 'ch5',
    lessonId: 'sch-adv',
    title: 'Rate-Monotonic (RM) vs. Earliest-Deadline-First (EDF) Real-Time',
    realDifference:
      'Rate-Monotonic fixes static priorities inversely to task periods (capped ~69% utilization); EDF adjusts priorities dynamically to whichever task’s deadline arrives soonest (reaching 100%).',
    headers: ['Property', 'Rate-Monotonic (RM)', 'Earliest-Deadline-First (EDF)'],
    rows: [
      ['Priority Assignment', 'Static: priority = 1 / period (shorter period wins)', 'Dynamic: closest absolute deadline gets CPU immediately'],
      ['Theoretical Utilization Bound', 'N(2^{1/N} − 1) → ln(2) ≈ 69.3% for many tasks', 'Optimal: schedulable up to 100% total CPU utilization'],
      ['Implementation Simplicity', 'Low runtime overhead (priorities never recalculate)', 'Requires dynamic priority re-evaluation at deadline events'],
    ],
  },

  /* ================= Chapter 6 · Topic 2.2 (Synchronization Tools) ================= */
  {
    id: 'cmp-mutex-semaphore-monitor',
    topic: 'ch6',
    lessonId: 'sync-sem-mon',
    title: 'Mutex Spinlock vs. Blocking Semaphore vs. Monitor',
    realDifference:
      'A Mutex/Spinlock enforces simple single-thread ownership; a Semaphore tracks resource counts or ordering (`synch = 0`); a Monitor bundles lock + state + condition variables in the compiler so signal errors are harder.',
    examTrap:
      'In a Mutex, ONLY the acquiring thread may release it; in a Semaphore, Thread B routinely calls `signal()` to wake Thread A.',
    headers: ['Feature', 'Mutex Lock (Spin/Sleep)', 'Counting Semaphore', 'Monitor + Condition Var'],
    rows: [
      ['Ownership & State', 'Single boolean flag owned by acquiring thread', 'Integer count accessed via atomic wait()/signal()', 'Private ADT data guarded automatically by hidden lock'],
      ['Wait Behavior', 'Spinlocks busy-wait (burn CPU); OS mutexes sleep', 'Waiting-list implementation blocks into queue (negative count)', 'wait() releases monitor lock & sleeps in condition queue'],
      ['Best Fit / Pitfall', 'Short critical sections; spinlocks fail on 1 CPU', 'Resource pools & event ordering; wrong order causes deadlock', 'Complex invariants & Dining Philosophers; zero-count signals drop'],
    ],
  },
  {
    id: 'cmp-monitor-signaling',
    topic: 'ch6',
    lessonId: 'sync-sem-mon',
    title: 'Monitor Semantics: Signal-and-Wait vs. Signal-and-Continue',
    realDifference:
      'In Signal-and-Wait (Hoare), the signaler yields the monitor immediately to the woken waiter; in Signal-and-Continue (Mesa / Java / POSIX), the signaler finishes first, forcing the waiter to re-check its condition with `while`.',
    headers: ['Property', 'Signal-and-Wait (Hoare)', 'Signal-and-Continue (Mesa / Java / POSIX)'],
    rows: [
      ['Who Runs Inside Monitor Next?', 'Woken waiting thread runs immediately; signaler pauses', 'Signaling thread keeps monitor lock until it exits or waits'],
      ['Condition Check Loop', 'Single `if (!cond) x.wait()` stays true on resume', 'MUST use `while (!cond) wait()` in case state changed before re-entry'],
      ['Practical Adoption', 'Requires two extra monitor context switches per signal', 'Used in Pthreads (`pthread_cond_wait`) and Java (`synchronized`)'],
    ],
  },
  {
    id: 'cmp-liveness-hazards',
    topic: 'ch6',
    lessonId: 'sync-sem-mon',
    title: 'Deadlock vs. Starvation vs. Priority Inversion',
    realDifference:
      'Deadlock freezes a cycle permanently; Starvation skips a runnable thread indefinitely; Priority Inversion stalls a high-priority lock waiter because a medium-priority task preempts the low-priority lock holder.',
    headers: ['Hazard', 'Root Mechanism', 'Concrete Fix'],
    rows: [
      ['Deadlock', 'Circular wait for locks/semaphores held by blocked partners', 'Consistent lock ordering or deadlock-free monitor test()'],
      ['Starvation', 'Scheduling/queue order lets other threads jump ahead forever (e.g. LIFO stack)', 'FIFO waiting queues or priority aging'],
      ['Priority Inversion', 'Medium task M preempts Low task L while High task H waits for L’s lock', 'Priority Inheritance Protocol (boost L to H’s priority temporarily)'],
    ],
  },

  /* ================= Chapter 7 · Topic 2.2 (Synchronization Examples) ================= */
  {
    id: 'cmp-classic-sync-os',
    topic: 'ch7',
    lessonId: 'sync-impl',
    title: 'POSIX Named vs. Unnamed Semaphores & First vs. Second Readers–Writers',
    realDifference:
      'Unnamed semaphores (`sem_init`) live in shared memory for threads/related processes, whereas Named semaphores (`sem_open`) register in the OS namespace for unrelated processes; First vs. Second RW flips who can starve.',
    headers: ['Comparison Pair', 'Option A', 'Option B'],
    rows: [
      ['POSIX Semaphores', 'Unnamed (`sem_init`): threads or shared memory only', 'Named (`sem_open`): OS path lets unrelated processes attach'],
      ['Readers–Writers Bias', 'First RW: new readers bypass waiting writers (writers starve)', 'Second RW: waiting writer blocks new readers (readers starve)'],
      ['Lock vs. Lock-Free Alternatives', 'Explicit locks (`pthread_mutex`, `ReentrantLock`)', 'STM/HTM Transactional Memory rollback or immutable functional data'],
    ],
  },
];
