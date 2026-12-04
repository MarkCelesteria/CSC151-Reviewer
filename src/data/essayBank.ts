import { EssayPrompt } from '../types/exam';

export const ESSAY_BANK: EssayPrompt[] = [
  {
    id: 'essay-ch1-dualmode',
    topic: 'ch1',
    subtopic: 'Dual-Mode Protection, Interrupts & DMA',
    title: 'How Hardware Mode Bit, Timer, and DMA Protect and Speed Up the OS',
    prompt:
      'Suppose a user program executes read(fd, buf, 4096) and then runs an infinite loop doing pure arithmetic without calling any I/O.',
    subquestions: [
      'Trace what happens across user mode and kernel mode during read(), referencing mode bit values (1 vs 0) and privileged instructions.',
      'Explain why DMA is used for the disk transfer instead of CPU byte-by-byte polling.',
      'Explain how the operating system prevents the subsequent infinite loop from permanently monopolizing the CPU.',
    ],
    rubricPoints: [
      'States mode bit = 1 in user mode and flips to 0 (kernel mode) synchronously via a trap/system call instruction.',
      'Notes the kernel validates parameters (open fd, valid user-space buf address) before issuing privileged I/O.',
      'Explains DMA transfers whole blocks directly between device controller and DRAM, raising one interrupt on block completion.',
      'Notes I/O completion interrupt triggers an ISR that moves the process from Waiting → Ready.',
      'Explains the programmable hardware timer generates periodic interrupts in kernel mode so the OS can preempt infinite loops.',
    ],
    modelAnswer: [
      'When the user program invokes read(fd, buf, 4096), it starts in user mode (hardware mode bit = 1) and cannot access disk hardware directly. The C library wrapper places the system-call number and arguments in registers and executes a trap instruction, which switches the hardware mode bit from 1 to 0 (kernel mode) and jumps through the interrupt vector to the OS kernel.',
      'In kernel mode, the OS validates that fd refers to an open file and that buf lies inside the process’s legal address space. Rather than copying 4096 bytes one byte at a time through CPU registers, the kernel programs the disk DMA controller. DMA moves the entire block straight into main memory while the CPU runs another ready process, interrupting the CPU only once when the full block transfer completes.',
      'To guard against an infinite CPU loop afterward, the kernel sets a hardware timer before returning to user mode (flipping the mode bit back to 1). Even if the process never yields voluntarily, the timer decrements to zero and raises a hardware interrupt, returning control to kernel mode so the scheduler can preempt the process and dispatch another.',
    ],
  },
  {
    id: 'essay-ch1-hierarchy',
    topic: 'ch1',
    subtopic: 'Multiprogramming, Multitasking & Storage Coherency',
    title: 'Multiprogramming vs. Multitasking and Cache Coherency Challenges',
    prompt:
      'Contrast how multiprogramming and multitasking share the CPU, and explain why caching across multiple storage tiers introduces consistency problems.',
    subquestions: [
      'Distinguish multiprogramming from multitasking (time sharing) in terms of switching trigger and user goal.',
      'Rank the storage hierarchy (registers through tape) by speed, size, and volatility.',
      'Explain the cache coherency problem when multiple CPU cores cache copies of the same main-memory variable.',
    ],
    rubricPoints: [
      'Defines multiprogramming as switching when a running job waits for I/O to maximize CPU utilization.',
      'Defines multitasking as rapid timer-driven switching so interactive users feel all programs run concurrently.',
      'Ranks registers > SRAM cache > DRAM main memory (volatile) > NVM/SSD > HDD > optical/tape (nonvolatile).',
      'Explains that in a multiprocessor, Core A updating its private cache creates stale cached copies on Core B unless hardware/cache coherency protocols synchronize or invalidate copies.',
    ],
    modelAnswer: [
      'Multiprogramming keeps several runnable jobs in memory so that whenever the running process stalls on I/O, the OS switches the CPU to another ready job rather than letting the processor sit idle. Multitasking (time sharing) builds on multiprogramming by using frequent timer interrupts to rotate the CPU among jobs rapidly enough that interactive users receive sub-second response times.',
      'Because fast memory is expensive per byte, computers layer storage from fastest/smallest/volatile to slowest/largest/nonvolatile: CPU registers, SRAM caches, DRAM main memory, flash nonvolatile memory (SSDs), magnetic hard drives, optical media, and magnetic tape.',
      'Because copies of data migrate upward into caches for speed, a multiprocessor with per-core private caches faces the cache-coherency problem: if Core A modifies shared variable X in its L1 cache, Core B’s cached copy of X becomes stale. Hardware cache-coherency protocols ensure an update in one cache automatically invalidates or updates copies held by other cores.',
    ],
  },
  {
    id: 'essay-ch2-structures',
    topic: 'ch2',
    subtopic: 'Kernel Architecture Trade-offs',
    title: 'Comparing Monolithic, Microkernel, Loadable Modules, and Hybrid OS Designs',
    prompt:
      'Compare how monolithic kernels, microkernels, and Loadable Kernel Modules (LKMs) organize OS services, and explain why real-world systems adopt hybrid structures.',
    subquestions: [
      'Contrast monolithic kernels and microkernels on fault isolation, extensibility, and communication overhead.',
      'Explain how Loadable Kernel Modules (used in Linux) bridge modularity and raw performance.',
      'Describe how macOS/iOS (Darwin) or Android blends multiple architectural approaches.',
    ],
    rubricPoints: [
      'Identifies monolithic kernels as placing all services in one kernel address space (fast direct calls, poor isolation/maintainability).',
      'Identifies microkernels (e.g., Mach) as keeping minimal IPC/memory/scheduling in kernel space and moving drivers/FS to user space (high modularity/security, extra IPC message overhead).',
      'Explains LKMs load dynamically into kernel space without recompilation and call core interfaces directly without message passing.',
      'Gives an accurate hybrid example: Darwin (Mach + BSD + I/O Kit in one kernel address space) or Android (Linux kernel + HAL + Binder IPC + Bionic + ART).',
    ],
    modelAnswer: [
      'A monolithic kernel places process management, file systems, device drivers, and networking inside one shared kernel address space. Calling between subsystems takes a fast direct function call, but a single buggy driver can crash the entire OS and maintenance grows complex.',
      'A microkernel (such as Mach) moves file systems, drivers, and networking out into isolated user-space server processes, leaving only essential IPC, basic memory management, and CPU scheduling in the kernel. This isolates crashes and simplifies porting, but servicing requests incurs extra user-kernel mode switches and message-passing overhead.',
      'Modern Linux resolves part of this tension via Loadable Kernel Modules (LKMs): drivers stay modular in separate object files and can be loaded dynamically at runtime via insmod/rmmod, yet execute inside kernel space via direct calls rather than message passing. Commercial OSes adopt hybrid designs—for instance, Apple Darwin combines the Mach microkernel, a BSD UNIX layer, and I/O Kit within a single kernel address space for performance, while Android pairs a modified Linux kernel with Binder IPC, a Hardware Abstraction Layer (HAL), Bionic libc, and the ART ahead-of-time runtime.',
    ],
  },
  {
    id: 'essay-ch2-policy-boot',
    topic: 'ch2',
    subtopic: 'Policy vs Mechanism & System Boot',
    title: 'Separating Policy from Mechanism and Tracing System Boot to init/systemd',
    prompt:
      'Explain why Silberschatz emphasizes separating policy from mechanism during OS design, and trace the steps from power-on until user processes can start.',
    subquestions: [
      'Define mechanism and policy with a concrete CPU scheduling or timer example.',
      'Describe the roles of BIOS/UEFI firmware, boot loader (GRUB), compressed kernel, initramfs, and init/systemd.',
    ],
    rubricPoints: [
      'Defines mechanism as HOW to enforce a capability and policy as WHAT rule/decision to apply.',
      'Provides a concrete scheduling/timer example (e.g., timer interrupt enables preemption = mechanism; quantum duration or priority rule = policy).',
      'Explains power-on firmware (BIOS/UEFI) executes bootstrap POST checks and locates the boot loader (e.g., GRUB).',
      'Explains boot loader loads kernel image and initramfs, kernel mounts the real root file system, and spawns PID 1 (systemd/init).',
    ],
    modelAnswer: [
      'Mechanism determines how to accomplish an operation, whereas policy decides what will be done. For example, a programmable timer and context-switch dispatcher provide the mechanism to interrupt and swap running processes, while choosing a 20 ms Round Robin quantum or favoring interactive jobs represents policy. Keeping them separate ensures that shifting workload goals later only requires adjusting policy logic rather than redesigning low-level kernel mechanics.',
      'When a system powers on, non-volatile UEFI or BIOS firmware runs hardware diagnostics and executes the bootstrap program to locate and launch the boot loader (such as GRUB on Linux). GRUB loads the compressed kernel (vmlinuz) and a temporary in-memory root file system (initramfs) into RAM.',
      'The kernel initializes hardware drivers using initramfs so it can mount the permanent root disk partition, initializes kernel subsystems, and launches the first user-space process (systemd/init, PID 1) to start system daemons and user sessions.',
    ],
  },
  {
    id: 'essay-ch3-fork-states',
    topic: 'ch3',
    subtopic: 'Process Lifecycle & fork/exec/wait',
    title: 'Tracing Process States and Explaining fork(), exec(), wait(), Zombies, and Orphans',
    prompt:
      'Explain how UNIX/POSIX creates and runs a new command from a shell using fork(), exec(), and wait(), and contrast zombie and orphan processes.',
    subquestions: [
      'State why UNIX separates fork() and exec() instead of combining them, and track the return values of fork().',
      'Trace the parent and child through the 5 process states (New, Ready, Running, Waiting, Terminated), noting the I/O completion rule.',
      'Differentiate a zombie process from an orphan process and explain how each is cleaned up.',
    ],
    rubricPoints: [
      'Explains fork() duplicates the calling process (returning 0 to child, child PID > 0 to parent) so the child can adjust FDs/redirection before exec() replaces the memory image.',
      'Notes parent calls wait(), placing parent in Waiting state until child calls exit().',
      'Traces Waiting → Ready upon child exit/event or I/O completion (explicitly not Waiting → Running).',
      'Defines zombie (terminated child whose parent has not yet called wait()) vs orphan (running child whose parent exited, re-parented to init/systemd).',
    ],
    modelAnswer: [
      'A UNIX shell spawns a command in two steps: first fork() creates a child process duplicating the parent’s address space, returning 0 to the child and the child’s positive PID to the parent. Having a separate fork() lets the child adjust open file descriptors (such as I/O redirection or pipes) before calling exec() to overwrite its memory image with the new program.',
      'Meanwhile, the parent calls wait(), transitioning from Running to Waiting until a child finishes. As the child runs, any blocking I/O puts it in Waiting; once the disk interrupt arrives, the child transitions strictly from Waiting → Ready (never straight to Running) until the scheduler dispatches it.',
      'When the child calls exit(), it enters Terminated and stays a zombie—keeping its PID and exit status in the kernel process table—until the parent invokes wait() to reap it. Conversely, if a parent exits first without waiting, the still-running child becomes an orphan and is adopted by init/systemd (PID 1), which periodically calls wait() to clean it up once it finishes.',
    ],
  },
  {
    id: 'essay-ch3-ipc-pipes',
    topic: 'ch3',
    subtopic: 'IPC Models: Shared Memory vs Message Passing & Pipes',
    title: 'Shared Memory Circular Buffers vs. Kernel Message Passing and Pipes',
    prompt:
      'Compare shared-memory IPC and message-passing IPC, analyze the circular bounded buffer condition, and contrast ordinary pipes with named pipes (FIFOs).',
    subquestions: [
      'Compare shared memory and message passing on kernel involvement, speed, and synchronization responsibility.',
      'Explain why a circular buffer of size N can hold only N − 1 items under the textbook in/out rules.',
      'Contrast UNIX ordinary pipes with named pipes (FIFOs) regarding relationship, lifetime, and usage.',
    ],
    rubricPoints: [
      'Contrasts setup-only kernel involvement + fast memory speed (shared memory) against per-message syscalls/copies + simpler distributed model (message passing).',
      'States Empty is (in == out) and Full is ((in + 1) % N == out), leaving one sentinel slot free so Full and Empty never collide.',
      'Explains ordinary pipes work only between related parent-child processes and disappear on close; FIFOs live in the file system, connect unrelated processes, and persist.',
    ],
    modelAnswer: [
      'In shared-memory IPC, two processes ask the kernel once (via shm_open/mmap) to map a common memory segment into both virtual address spaces; afterward they read and write at RAM speed with zero kernel overhead, though they must handle synchronization themselves. In message-passing IPC, processes invoke kernel send()/receive() system calls so the kernel copies messages between address spaces—slower on a single machine, but safer against accidental races and naturally extensible across networks.',
      'In Silberschatz’s circular bounded buffer of size N, in == out indicates an empty buffer. If the producer filled all N slots, in would wrap around to equal out again, making a completely full buffer indistinguishable from an empty one. Reserving one slot as empty makes (in + 1) % N == out unambiguously signal full at N − 1 stored items.',
      'Similarly, UNIX ordinary pipes created with pipe(fd) connect related processes (typically parent and child inheriting descriptors) one-way and vanish once all processes close them, whereas named pipes (mkfifo) have file-system paths, can be opened by unrelated processes on the same machine, and persist until explicitly removed.',
    ],
  },
  {
    id: 'essay-ch4-models-amdahl',
    topic: 'ch4',
    subtopic: 'Multithreading Models & Amdahl’s Law',
    title: 'Trade-offs of Multithreading Models and Parallel Speedup Limits',
    prompt:
      'Evaluate why commercial operating systems use the One-to-One threading model instead of Many-to-One, and use Amdahl’s Law to explain diminishing multicore returns.',
    subquestions: [
      'List what threads share vs. own privately inside a process.',
      'Contrast Many-to-One, One-to-One, and Many-to-Many models when a thread performs a blocking I/O system call on a 4-core CPU.',
      'Write Amdahl’s Law and explain how a 20% serial fraction caps speedup even on 64 or 1,000 cores.',
    ],
    rubricPoints: [
      'Separates private per-thread state (TID, PC, registers, stack) from shared state (code, global data, heap, open files).',
      'Explains Many-to-One freezes all threads on one blocking syscall and cannot exploit multiple cores.',
      'Explains One-to-One (Linux/Windows) runs other threads during I/O blocks and achieves true multicore parallelism, bounded only by kernel-thread overhead.',
      'States Speedup ≤ 1 / (S + (1 − S)/N) and shows for S = 0.20, maximum speedup approaches 1/0.20 = 5× regardless of core count.',
    ],
    modelAnswer: [
      'All threads within a process share its code segment, global data, heap, and open files, while each thread keeps a private thread ID, program counter, register set, and call stack. Sharing memory eliminates IPC overhead and makes thread creation and context switching far cheaper than creating whole processes.',
      'In the Many-to-One model, the kernel sees only one schedulable entity per process; thus if any user thread executes a blocking system call, the entire process freezes and multiple CPU cores cannot execute sibling user threads concurrently. By contrast, One-to-One (used by Linux and Windows) gives each user thread its own kernel thread, allowing true multicore parallelism and uninterrupted progress by other threads when one blocks—even though creating huge numbers of kernel threads adds memory overhead. Many-to-Many attempts to combine both by multiplexing M user threads over a pool of N kernel threads.',
      'Even with One-to-One parallelism, Amdahl’s Law shows speedup is bounded by 1 / (S + (1 − S)/N). If 20% of a workload is inherently serial (S = 0.20), scaling to 4 cores yields at most 1 / (0.20 + 0.80/4) = 2.5×, and adding cores toward infinity can never surpass 1 / 0.20 = 5×.',
    ],
  },
  {
    id: 'essay-ch4-implicit-issues',
    topic: 'ch4',
    subtopic: 'Implicit Threading & Cancellation/fork() Issues',
    title: 'Managing Thread Complexity with Implicit Threading and Safe Termination',
    prompt:
      'As core counts grow, manual thread creation via Pthreads or CreateThread becomes error-prone. Discuss implicit threading solutions and two subtle multithreaded OS issues.',
    subquestions: [
      'Compare Thread Pools, Fork-Join parallelism, OpenMP, and Apple GCD dispatch queues.',
      'Explain the semantic ambiguity of fork() inside a multithreaded program.',
      'Contrast asynchronous vs. deferred thread cancellation.',
    ],
    rubricPoints: [
      'Describes Thread Pools (reusing bounded pre-created worker threads from a task queue to eliminate startup latency and cap thread count).',
      'Describes Fork-Join (divide-and-conquer recursive splitting + work stealing), OpenMP (compiler #pragma parallel directives), and GCD (closure blocks submitted to serial/concurrent queues).',
      'Identifies the fork() dilemma: duplicate all threads vs. duplicate only the calling thread (especially if exec() follows immediately).',
      'Explains why deferred cancellation at safe cancellation points (e.g., pthread_testcancel) avoids corrupting shared structures or leaking resources compared to immediate asynchronous kill.',
    ],
    modelAnswer: [
      'Implicit threading delegates thread creation and lifecycle management to compilers and run-time libraries while programmers focus on independent tasks. Thread pools maintain a bounded pool of pre-created workers pulling from a task queue, cutting startup latency and avoiding resource exhaustion. Recursive divide-and-conquer frameworks like Java’s ForkJoinPool fork subtasks and balance work via work-stealing queues, OpenMP parallelizes loops cleanly with compiler #pragma directives, and Apple’s Grand Central Dispatch schedules closure blocks onto serial or concurrent queues prioritized by Quality of Service.',
      'Multithreaded programs introduce tricky kernel-level issues. First, calling fork() forces a choice: duplicate all threads in the child or duplicate only the invoking thread—most UNIX variants clone only the caller when exec() will immediately replace the image anyway. Second, terminating a thread requires choosing between asynchronous cancellation (killing it immediately, which risks orphaned locks or half-written shared data) and deferred cancellation, where the target thread sets a flag and terminates cleanly only upon reaching a safe cancellation point.',
    ],
  },
  {
    id: 'essay-ch5-classic',
    topic: 'ch5',
    subtopic: 'FCFS, SJF, SRTF, Priority & Round Robin Trade-offs',
    title: 'Comparing Classical Single-Core Scheduling Policies and Starvation Remedies',
    prompt:
      'No single CPU scheduling algorithm optimizes all five criteria simultaneously. Compare FCFS, SJF/SRTF, Priority, and Round Robin across throughput, waiting time, response time, and fairness.',
    subquestions: [
      'Explain why FCFS suffers from the convoy effect while SJF achieves optimal average waiting time for a fixed set of ready jobs.',
      'Contrast SRTF and Round Robin on interactive response time and context-switch overhead.',
      'Define starvation in SJF/Priority scheduling and explain how aging solves it.',
    ],
    rubricPoints: [
      'Explains convoy effect in FCFS when a long CPU burst delays short bursts behind it.',
      'Notes SJF/SRTF minimizes average waiting time by running short bursts first, though true burst lengths are unknown and require exponential averaging.',
      'Explains Round Robin prioritizes low interactive response time using quantum q, trading off against context-switch overhead if q is too small (or degenerating to FCFS if q is too large).',
      'Identifies indefinite postponement (starvation) of long/low-priority jobs and explains aging incrementally boosts priority over waiting time.',
    ],
    modelAnswer: [
      'FCFS is simple and free of starvation, yet placing one long CPU-bound burst at the front traps shorter bursts behind it—the convoy effect—inflating average waiting and turnaround times. Moving shorter bursts ahead via SJF (non-preemptive) or SRTF (preemptive) provably yields the minimum possible average waiting time for a batch of processes, though the OS must predict future bursts using exponential averaging (τ_{n+1} = α·t_n + (1 − α)·τ_n).',
      'For interactive time-sharing, Round Robin guarantees bounded response time by capping each CPU slice to quantum q. However, q creates a sharp trade-off: making q too small wastes CPU cycles in context-switch overhead, while making q larger than every burst collapses Round Robin back into FCFS. Silberschatz suggests sizing q so roughly 80% of CPU bursts finish within a single quantum.',
      'Both SJF/SRTF and Priority scheduling risk starvation, where a long or low-priority job waits forever under a steady stream of short or higher-priority arrivals. Adding aging fixes starvation by steadily raising the effective priority of any waiting job as time passes, ensuring eventual execution.',
    ],
  },
  {
    id: 'essay-ch5-modern',
    topic: 'ch5',
    subtopic: 'MLFQ, Multicore Affinity, Real-Time & Linux CFS',
    title: 'Multilevel Feedback Queues, Multicore Affinity, Real-Time Bounds, and Linux CFS',
    prompt:
      'Modern operating systems go beyond single queues to handle multicore caches, interactive I/O workloads, and timing deadlines. Explain how MLFQ, multiprocessor schedulers, real-time algorithms, and Linux CFS solve these problems.',
    subquestions: [
      'Explain how a Multilevel Feedback Queue separates I/O-bound interactive jobs from CPU-bound batch jobs automatically.',
      'Describe the tension between processor affinity (including NUMA awareness) and load balancing across multicore CPUs.',
      'Compare Rate-Monotonic and Earliest-Deadline-First real-time scheduling and explain how Linux CFS uses vruntime.',
    ],
    rubricPoints: [
      'Explains MLFQ demotes CPU-bound tasks that exhaust their quantum to lower queues with larger quanta, while keeping short I/O-bound tasks in high-priority queues (and uses aging to prevent starvation).',
      'Explains warm L1/L2 caches and NUMA local RAM favor processor affinity, whereas push/pull load balancing migrates threads to keep cores busy.',
      'Contrasts static-priority RM (1/period, ~69% utilization bound) with dynamic-priority EDF (closest deadline, 100% theoretical bound).',
      'Explains Linux CFS tracks weighted virtual runtime (vruntime) in a red-black tree and runs the leftmost task.',
    ],
    modelAnswer: [
      'A Multilevel Feedback Queue (MLFQ) infers job behavior dynamically: processes start in the highest-priority queue with a tight time quantum. Short interactive I/O-bound jobs block before consuming their quantum and remain at high priority, while long CPU-bound jobs burn their slice and drop into lower queues with longer quanta; periodic aging promotes long-waiting jobs upward to prevent starvation.',
      'On multicore and NUMA systems with per-core ready queues, schedulers weigh processor affinity against load balancing. Keeping a thread on the same core preserves warm cache lines and fast local NUMA memory access, whereas push or pull load balancing evens out idle and overloaded cores at the expense of cold-cache misses after migration.',
      'For soft and hard real-time tasks, Rate-Monotonic assigns static priorities inversely proportional to period (capped near 69% utilization as task counts grow), whereas Earliest-Deadline-First dynamically favors the nearest deadline and can utilize up to 100% of CPU capacity. Finally, Linux’s Completely Fair Scheduler replaces fixed slices with weighted virtual runtime (vruntime) stored in a red-black tree, continuously picking the leftmost task that has received the least CPU share relative to its nice priority.',
    ],
  },
  {
    id: 'essay-ch6-cs-hw',
    topic: 'ch6',
    subtopic: 'Race Conditions, Critical-Section Criteria & Hardware Synchronization',
    title: 'Critical-Section Requirements, Peterson Reordering, and CAS/Spinlocks',
    prompt:
      'Explain why concurrent updates like count++ produce race conditions, state the three requirements of a valid critical-section solution, and evaluate software vs. hardware synchronization.',
    subquestions: [
      'Trace how count++ and count-- interleave at the machine-instruction level to corrupt shared state.',
      'Define Mutual Exclusion, Progress, and Bounded Waiting cleanly.',
      'Explain why Peterson’s solution can fail on modern multicore hardware and how memory barriers, compare_and_swap(), and spinlocks solve hardware-level synchronization.',
    ],
    rubricPoints: [
      'Shows that high-level count++/count-- expand to load-register, add/sub, and store-register micro-steps whose interleaving overwrites one update.',
      'Accurately defines Mutual Exclusion, Progress (only eligible contenders decide without indefinite delay), and Bounded Waiting (upper bound on bypasses).',
      'Explains that compiler/CPU out-of-order execution can reorder flag/turn stores in Peterson’s solution unless memory barriers enforce visibility.',
      'Explains atomic hardware CAS (`compare_and_swap`), bounded-waiting lock extensions, and why spinlocks suit short multicore holds rather than single-CPU systems.',
    ],
    modelAnswer: [
      'Even a seemingly single-line statement like `count++` compiles into three machine instructions: load `count` into a register, increment the register, and write it back to memory. If two threads execute `count++` and `count--` concurrently without synchronization, the CPU can interleave those micro-steps so the second store overwrites the first, leaving `count` off by one—a classic race condition. Any sound solution to this critical-section problem must guarantee three properties: Mutual Exclusion (at most one thread executes inside its critical section at once), Progress (only non-remainder threads decide who enters next, without postponing indefinitely), and Bounded Waiting (after a thread requests entry, only a bounded number of other threads may enter ahead of it).',
      'Pure software algorithms like Peterson’s solution guarantee all three properties in theory, yet fail on modern multicore CPUs because processors and compilers reorder independent memory writes (`turn` vs. `flag`) for performance. Inserting memory barriers forces all pending writes to become visible across cores, while modern kernels rely directly on indivisible atomic instructions like `test_and_set()` and `compare_and_swap()`. On multicore machines, spinlocks built from these atomic primitives avoid context-switch overhead for sub-microsecond holds, though spinning wastes CPU cycles on single-core processors where blocking mutexes or semaphores are required.',
    ],
  },
  {
    id: 'essay-ch6-sem-mon-liveness',
    topic: 'ch6',
    subtopic: 'Semaphores, Monitors, Condition Variables & Priority Inversion',
    title: 'Semaphores vs. Monitors and Resolving Deadlock and Priority Inversion',
    prompt:
      'Compare non-busy-waiting semaphores with high-level monitors and condition variables, and analyze how synchronization errors cause deadlock and priority inversion.',
    subquestions: [
      'Explain how waiting-list semaphores eliminate busy waiting and what a negative semaphore value represents.',
      'Contrast Signal-and-Wait vs. Signal-and-Continue monitor condition variables and explain why POSIX/Java mandate `while` loops around `wait()`.',
      'Describe priority inversion using a three-priority scenario (L, M, H) and explain how Priority Inheritance resolves it.',
    ],
    rubricPoints: [
      'Explains `block()`/`wakeup()` waiting lists avoid spin loops and notes negative semaphore integer −k equals k blocked threads.',
      'Contrasts Signal-and-Wait (waiter runs immediately) vs. Signal-and-Continue (signaler keeps monitor; waiter must re-check condition with `while`).',
      'Illustrates Priority Inversion when low-priority L holds a lock needed by high-priority H while medium-priority M keeps preempting L.',
      'Explains Priority Inheritance temporarily elevates L’s priority to H’s until L releases the contested lock.',
    ],
    modelAnswer: [
      'To eliminate wasteful busy waiting, practical OS semaphores maintain an integer value plus a waiting queue of blocked PCBs: decrementing below zero invokes `block()` to move the caller off the ready queue, leaving a negative integer −k that records exactly k queued processes until `signal()` invokes `wakeup()`. Still, raw `wait()`/`signal()` calls scatter across code and invite mistakes like inverted ordering deadlocks or accidentally omitting `signal()`. Monitors solve this by enclosing shared data and mutually exclusive procedures inside one language ADT, using condition variables (`x.wait()`, `x.signal()`) to suspend cleanly inside the monitor.',
      'Because Signal-and-Continue monitors (used by Pthreads and Java) let the signaling thread keep running until it exits, another thread may alter shared state before the woken waiter re-acquires the lock; thus waiters must re-test their predicate in a `while` loop. Beyond monitor semantics, priority scheduling introduces priority inversion: a high-priority task H blocks waiting on a mutex held by low-priority L, yet medium-priority M repeatedly preempts L and indirectly stalls H indefinitely. Priority Inheritance cures this by temporarily boosting L’s priority to H’s level until L unlocks.',
    ],
  },
  {
    id: 'essay-ch7-classic-impl',
    topic: 'ch7',
    subtopic: 'Bounded Buffer, Readers–Writers, Dining Philosophers & OS Synchronization APIs',
    title: 'Classic Synchronization Patterns and Kernel/API Implementations',
    prompt:
      'Using Bounded-Buffer, Readers–Writers, and Dining Philosophers, show how synchronization primitives prevent race conditions while introducing subtle deadlock or starvation hazards.',
    subquestions: [
      'Explain the roles of `mutex`, `empty`, and `full` in Bounded-Buffer and why calling `wait(mutex)` before `wait(empty)` deadlocks.',
      'Contrast First vs. Second Readers–Writers starvation rules and explain how Dining Philosophers avoids deadlock using monitors.',
      'Compare how Linux/Windows kernels and POSIX/Java APIs implement locks and lock-free alternatives like Transactional Memory.',
    ],
    rubricPoints: [
      'Accurately initializes `mutex = 1, empty = n, full = 0` and traces the nested-wait circular hold deadlock when `mutex` precedes `empty`/`full`.',
      'Explains First RW (readers never wait unless writer active → writer starvation) vs. Second RW (waiting writer blocks incoming readers → reader starvation).',
      'Explains how the Monitor Dining Philosophers checks both neighbors in `test(i)` and atomically grabs both chopsticks.',
      'Summarizes real-world OS/API tools (POSIX `pthread_cond_wait` + `while`, Java `synchronized` entry/wait sets + `ReentrantLock`, Linux spinlocks/seqlocks, STM/HTM transactional memory).',
    ],
    modelAnswer: [
      'The Bounded-Buffer problem separates mutual exclusion (`mutex = 1`) from slot availability (`empty = n`, `full = 0`). Crucially, producers must call `wait(empty)` before `wait(mutex)`: reversing those waits lets a producer lock `mutex` on a full buffer and sleep inside `wait(empty)`, trapping every consumer outside `wait(mutex)` forever. Similarly, Readers–Writers highlights fairness trade-offs: First Readers–Writers lets concurrent readers share immediately, starving waiting writers, whereas Second Readers–Writers halts new readers once a writer waits, risking reader starvation.',
      'In Dining Philosophers, letting five philosophers each grab a left chopstick creates an unbreakable deadlock cycle. A monitor prevents this by forcing a philosopher to pick up both chopsticks atomically only when `state[(i+4)%5] != EATING && state[(i+1)%5] != EATING`, calling `self[i].wait()` otherwise. Real systems apply these patterns across layers: Linux disables kernel preemption on one core or uses SMP spinlocks and seqlocks; Windows adapts critical sections from brief spins to dispatcher waits; Java pairs `synchronized` entry/wait sets with explicit `ReentrantLock`; and Transactional Memory lets threads execute lock-free blocks that commit or automatically roll back on conflict.',
    ],
  },
];
