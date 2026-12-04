import { DirectAnswerQuestion } from '../types/exam';

export const DIRECT_ANSWER_BANK: DirectAnswerQuestion[] = [
  /* ================= Chapter 1 · Topic 1 / Unit 1 (9 Direct MCQs) ================= */
  {
    id: 'da-ch1-1',
    topic: 'ch1',
    subtopic: 'Dual-Mode Operation',
    question:
      'What is the special 1-bit hardware indicator that tells the CPU whether it is running in kernel mode or user mode?',
    options: ['Mode bit', 'Dirty bit', 'Carry flag', 'Status mask'],
    correctIndex: 0,
    explanation:
      'The hardware mode bit distinguishes kernel mode (0) from user mode (1) so privileged instructions are blocked in user space.',
  },
  {
    id: 'da-ch1-2',
    topic: 'ch1',
    subtopic: 'Dual-Mode Values',
    question:
      'In Silberschatz dual-mode architecture, which binary value of the mode bit represents kernel (supervisor) mode?',
    options: ['0', '1', '−1', '2'],
    correctIndex: 0,
    explanation:
      'Mode bit = 0 indicates kernel mode (all instructions allowed); mode bit = 1 indicates user mode.',
  },
  {
    id: 'da-ch1-3',
    topic: 'ch1',
    subtopic: 'System Booting',
    question:
      'What is the initial firmware program in ROM/EEPROM that initializes hardware and loads the OS kernel at startup?',
    options: [
      'Bootstrap program',
      'Interrupt dispatcher',
      'Process scheduler',
      'Dynamic linker',
    ],
    correctIndex: 0,
    explanation:
      'The bootstrap program (bootloader) initializes registers and controllers, locates the kernel on storage, and loads it into RAM.',
  },
  {
    id: 'da-ch1-4',
    topic: 'ch1',
    subtopic: 'Interrupts & Exceptions',
    question:
      'What is a synchronous, software-generated interrupt caused by an error (like divide-by-zero) or an OS service request?',
    options: ['Trap (exception)', 'Hardware IRQ', 'DMA burst', 'Context fault'],
    correctIndex: 0,
    explanation:
      'A trap (or exception) is triggered synchronously by executing an instruction, unlike asynchronous hardware interrupts from devices.',
  },
  {
    id: 'da-ch1-5',
    topic: 'ch1',
    subtopic: 'High-Speed I/O',
    question:
      'Which mechanism transfers an entire data block between an I/O controller and RAM without interrupting the CPU per byte?',
    options: [
      'Direct Memory Access (DMA)',
      'Programmed polling I/O',
      'Interrupt vector chaining',
      'Virtual memory paging',
    ],
    correctIndex: 0,
    explanation:
      'DMA lets the controller transfer whole blocks directly to/from main memory and issue just one interrupt at completion.',
  },
  {
    id: 'da-ch1-6',
    topic: 'ch1',
    subtopic: 'CPU Protection',
    question:
      'Which hardware component prevents a user program from staying in an infinite loop and hogging the CPU forever?',
    options: [
      'Programmable timer',
      'Interrupt vector',
      'Cache controller',
      'Memory fence',
    ],
    correctIndex: 0,
    explanation:
      'The kernel sets a hardware countdown timer before running a user process; reaching zero interrupts back to the OS.',
  },
  {
    id: 'da-ch1-7',
    topic: 'ch1',
    subtopic: 'Multiprocessor Architecture',
    question:
      'Which architecture treats all CPUs as equal peers running the OS and sharing main memory with no master CPU?',
    options: [
      'Symmetric Multiprocessing (SMP)',
      'Asymmetric Multiprocessing',
      'Emulated Multithreading',
      'Clustered Standby Node',
    ],
    correctIndex: 0,
    explanation:
      'In Symmetric Multiprocessing (SMP), every processor performs OS and user tasks as peers sharing physical memory.',
  },
  {
    id: 'da-ch1-8',
    topic: 'ch1',
    subtopic: 'Storage Hierarchy',
    question:
      'Which term describes storage media (such as DRAM main memory and SRAM cache) that lose all contents when power turns off?',
    options: ['Volatile', 'Nonvolatile', 'Persistent', 'Sequential'],
    correctIndex: 0,
    explanation:
      'Volatile storage loses data upon power loss, whereas nonvolatile storage (SSD, HDD, NVRAM) retains data without power.',
  },
  {
    id: 'da-ch1-9',
    topic: 'ch1',
    subtopic: 'Core OS Definition',
    question:
      'What is the single core program running at all times on the computer while everything else is a system program or app?',
    options: ['Kernel', 'Shell', 'Daemon', 'Hypervisor'],
    correctIndex: 0,
    explanation:
      'Silberschatz defines the OS operationally as the one program running at all times—the kernel.',
  },

  /* ================= Chapter 2 · Topic 1 / Unit 1 (9 Direct MCQs) ================= */
  {
    id: 'da-ch2-1',
    topic: 'ch2',
    subtopic: 'Program-to-Kernel Bridge',
    question:
      'What provides the controlled programming interface allowing user programs to request privileged services from the OS kernel?',
    options: ['System call', 'Dynamic linker', 'Interrupt mask', 'Bootstrap stub'],
    correctIndex: 0,
    explanation:
      'System calls cross the user-to-kernel boundary cleanly so the OS performs privileged I/O, process, or file work safely.',
  },
  {
    id: 'da-ch2-2',
    topic: 'ch2',
    subtopic: 'Developer Interface',
    question:
      'What set of standard library functions (like POSIX, Win32, or Java) do developers call instead of raw system calls?',
    options: ['API', 'ABI', 'ISR', 'PCB'],
    correctIndex: 0,
    explanation:
      'Application Programming Interfaces (APIs) provide portable high-level functions that invoke underlying OS system calls.',
  },
  {
    id: 'da-ch2-3',
    topic: 'ch2',
    subtopic: 'User Interfaces',
    question:
      'What user-space command interpreter fetches typed user commands and launches system utilities (such as bash or PowerShell)?',
    options: ['Shell', 'Kernel', 'Loader', 'Scheduler'],
    correctIndex: 0,
    explanation:
      'The shell (command interpreter) parses user commands and either executes built-ins or forks external utilities.',
  },
  {
    id: 'da-ch2-4',
    topic: 'ch2',
    subtopic: 'OS Design Principle',
    question:
      'Which design principle distinguishes HOW something is implemented from WHAT decision is chosen?',
    options: [
      'Mechanism vs. policy',
      'User vs. kernel mode',
      'Paging vs. swapping',
      'Shared vs. message IPC',
    ],
    correctIndex: 0,
    explanation:
      'Separating mechanism (how, e.g., hardware timer) from policy (what, e.g., slice length) makes OS behavior flexible.',
  },
  {
    id: 'da-ch2-5',
    topic: 'ch2',
    subtopic: 'Kernel Architectures',
    question:
      'Which kernel design removes nonessential services from the kernel and runs them as user-space servers using message passing?',
    options: [
      'Microkernel',
      'Monolithic kernel',
      'Layered kernel',
      'Unikernel image',
    ],
    correctIndex: 0,
    explanation:
      'A microkernel keeps only minimal IPC, scheduling, and basic memory management in kernel mode, isolating drivers in user space.',
  },
  {
    id: 'da-ch2-6',
    topic: 'ch2',
    subtopic: 'Build & Load Pipeline',
    question:
      'Which build tool combines relocatable object modules (.o) and libraries into a single binary executable file?',
    options: ['Linker', 'Loader', 'Compiler', 'Assembler'],
    correctIndex: 0,
    explanation:
      'Compilers emit relocatable object files; the linker resolves symbols into an executable; the loader maps it into RAM.',
  },
  {
    id: 'da-ch2-7',
    topic: 'ch2',
    subtopic: 'Kernel Extensibility',
    question:
      'Which kernel architecture lets drivers and filesystems be dynamically inserted into kernel space without recompiling?',
    options: [
      'Loadable Kernel Modules',
      'Strict Layered Kernel',
      'Pure Microkernel Servers',
      'Emulated Guest Kernel',
    ],
    correctIndex: 0,
    explanation:
      'Loadable Kernel Modules (LKMs), used by Linux and Solaris, combine modularity with direct in-kernel function speed.',
  },
  {
    id: 'da-ch2-8',
    topic: 'ch2',
    subtopic: 'Failure Analysis',
    question:
      'What file saves a memory snapshot of a crashed user-space process so a debugger can inspect the failure?',
    options: ['Core dump', 'Crash dump', 'Swap file', 'Trace buffer'],
    correctIndex: 0,
    explanation:
      'User-process failures generate a core dump; OS kernel failures generate a kernel crash dump.',
  },
  {
    id: 'da-ch2-9',
    topic: 'ch2',
    subtopic: 'Linux Kernel Inspection',
    question:
      'Which Linux virtual pseudo-filesystem exposes live per-process and kernel metrics as readable files?',
    options: ['/proc', '/dev', '/etc', '/boot'],
    correctIndex: 0,
    explanation:
      'The /proc filesystem resides purely in memory and lets utilities like ps and top inspect running processes and kernel stats.',
  },

  /* ================= Chapter 3 · Topic 2.1 / Unit 2 (9 Direct MCQs) ================= */
  {
    id: 'da-ch3-1',
    topic: 'ch3',
    subtopic: 'Process Representation',
    question:
      'Which kernel data structure stores a process’s state, program counter, registers, scheduling info, and open files?',
    options: [
      'Process Control Block (PCB)',
      'Interrupt Vector Table (IVT)',
      'Memory Segment Header',
      'Virtual File Descriptor',
    ],
    correctIndex: 0,
    explanation:
      'The Process Control Block (PCB) represents each process inside the OS kernel and is updated on every context switch.',
  },
  {
    id: 'da-ch3-2',
    topic: 'ch3',
    subtopic: 'Process Memory Layout',
    question:
      'Which section of a process’s memory layout stores dynamically allocated memory (e.g., via malloc/new) and grows upward?',
    options: ['Heap', 'Stack', 'Text', 'Data'],
    correctIndex: 0,
    explanation:
      'The heap holds dynamic runtime allocations growing upward toward the downward-growing stack.',
  },
  {
    id: 'da-ch3-3',
    topic: 'ch3',
    subtopic: '5-State Diagram',
    question:
      'Which process state means a process is loaded in memory and runnable, waiting only for CPU assignment?',
    options: ['Ready', 'Waiting', 'Running', 'New'],
    correctIndex: 0,
    explanation:
      'Ready processes are prepared to execute immediately as soon as the short-term CPU scheduler dispatches them.',
  },
  {
    id: 'da-ch3-4',
    topic: 'ch3',
    subtopic: 'UNIX fork()',
    question:
      'After a successful UNIX fork() system call, what value does fork() return inside the newly created child process?',
    options: ['0', 'Child PID (> 0)', 'Parent PID', '−1'],
    correctIndex: 0,
    explanation:
      'fork() returns 0 to the child process and returns the child’s positive PID to the parent process.',
  },
  {
    id: 'da-ch3-5',
    topic: 'ch3',
    subtopic: 'Process Termination',
    question:
      'What is a terminated child process called while its exit status waits in the process table before the parent calls wait()?',
    options: [
      'Zombie process',
      'Orphan process',
      'Daemon process',
      'Idle task',
    ],
    correctIndex: 0,
    explanation:
      'A zombie process has finished running and freed memory, keeping only its PCB exit entry until wait() reaps it.',
  },
  {
    id: 'da-ch3-6',
    topic: 'ch3',
    subtopic: 'Process Termination',
    question:
      'What is a still-running child process called after its parent exits without wait(), causing init/systemd to adopt it?',
    options: [
      'Orphan process',
      'Zombie process',
      'Forked thread',
      'Swapped process',
    ],
    correctIndex: 0,
    explanation:
      'Orphan processes stay alive after their parent dies and get reparented to init/systemd (PID 1).',
  },
  {
    id: 'da-ch3-7',
    topic: 'ch3',
    subtopic: 'Circular Bounded Buffer',
    question:
      'In a circular shared-memory buffer of capacity BUFFER_SIZE, how many items can be stored simultaneously?',
    options: [
      'BUFFER_SIZE − 1',
      'BUFFER_SIZE',
      'BUFFER_SIZE + 1',
      'BUFFER_SIZE / 2',
    ],
    correctIndex: 0,
    explanation:
      'Leaving one slot unused prevents the full condition `(in + 1) % BUFFER_SIZE == out` from looking identical to empty (`in == out`).',
  },
  {
    id: 'da-ch3-8',
    topic: 'ch3',
    subtopic: 'IPC Endpoints',
    question:
      'Which network IPC abstraction identifies a communication endpoint by combining an IP address and a port number?',
    options: ['Socket', 'Ordinary pipe', 'Shared region', 'FIFO queue'],
    correctIndex: 0,
    explanation:
      'A socket pairs an IP address with a port number to exchange TCP streams or UDP datagrams across hosts.',
  },
  {
    id: 'da-ch3-9',
    topic: 'ch3',
    subtopic: 'Client-Server IPC',
    question:
      'Which IPC mechanism uses client/server stubs and XDR parameter marshaling so remote functions feel local?',
    options: [
      'Remote Procedure Call (RPC)',
      'Ordinary UNIX Pipe',
      'POSIX Shared Memory',
      'Interrupt Vector Call',
    ],
    correctIndex: 0,
    explanation:
      'RPC hides network serialization and messaging behind generated client and server stubs.',
  },

  /* ================= Chapter 4 · Topic 2.1 / Unit 2 (9 Direct MCQs) ================= */
  {
    id: 'da-ch4-1',
    topic: 'ch4',
    subtopic: 'Concurrency vs. Parallelism',
    question:
      'Which term describes multiple tasks executing simultaneously at the exact same physical instant on multiple cores?',
    options: [
      'Parallelism',
      'Concurrency',
      'Time slicing',
      'Multiprogramming',
    ],
    correctIndex: 0,
    explanation:
      'Parallelism requires multiple hardware execution units running simultaneously; concurrency can interleave tasks on a single core.',
  },
  {
    id: 'da-ch4-2',
    topic: 'ch4',
    subtopic: 'Thread Resources',
    question:
      'Which memory segment does each thread inside a multithreaded process keep private rather than sharing?',
    options: ['Stack', 'Heap', 'Data section', 'Text (code)'],
    correctIndex: 0,
    explanation:
      'Threads share code, global data, heap, and open files, while each keeps its own thread ID, PC, registers, and stack.',
  },
  {
    id: 'da-ch4-3',
    topic: 'ch4',
    subtopic: 'Multicore Scaling',
    question:
      'Which law bounds maximum multicore speedup via `1 / (S + (1 − S) / N)` given serial fraction S and N cores?',
    options: [
      "Amdahl's Law",
      "Little's Law",
      "Moore's Law",
      "Peterson's Proof",
    ],
    correctIndex: 0,
    explanation:
      "Amdahl's Law shows that the serial portion S puts an absolute 1 / S ceiling on parallel speedup regardless of core count.",
  },
  {
    id: 'da-ch4-4',
    topic: 'ch4',
    subtopic: 'Thread Models',
    question:
      'In which thread mapping model does one thread making a blocking system call freeze the entire process?',
    options: ['Many-to-One', 'One-to-One', 'Many-to-Many', 'Two-Level'],
    correctIndex: 0,
    explanation:
      'In Many-to-One, the kernel knows only one kernel thread, so any blocking syscall blocks all user threads.',
  },
  {
    id: 'da-ch4-5',
    topic: 'ch4',
    subtopic: 'Thread Models',
    question:
      'Which thread mapping model used by Linux and Windows pairs every user thread with its own dedicated kernel thread?',
    options: ['One-to-One', 'Many-to-One', 'Many-to-Many', 'Cooperative FIFO'],
    correctIndex: 0,
    explanation:
      'One-to-One grants true multicore parallelism and prevents a single blocking call from halting sibling threads.',
  },
  {
    id: 'da-ch4-6',
    topic: 'ch4',
    subtopic: 'Implicit Threading',
    question:
      'Which implicit-threading pattern keeps pre-created worker threads waiting to handle queued tasks repeatedly?',
    options: [
      'Thread pool',
      'Fork-join tree',
      'Upcall handler',
      'Thread-local storage',
    ],
    correctIndex: 0,
    explanation:
      'Thread pools reuse pre-spawned threads to cut creation latency and cap maximum active thread count.',
  },
  {
    id: 'da-ch4-7',
    topic: 'ch4',
    subtopic: 'Thread Cancellation',
    question:
      'Which Pthreads cancellation setting pauses termination until the target reaches a safe cleanup checkpoint?',
    options: [
      'Deferred cancellation',
      'Asynchronous cancellation',
      'Immediate abort',
      'Cascading exit',
    ],
    correctIndex: 0,
    explanation:
      'Deferred cancellation (the Pthreads default) avoids orphaned locks or corrupted structures left by asynchronous termination.',
  },
  {
    id: 'da-ch4-8',
    topic: 'ch4',
    subtopic: 'Many-to-Many Architecture',
    question:
      'In scheduler activations, what virtual-processor structure sits between the user thread library and kernel threads?',
    options: [
      'Lightweight Process (LWP)',
      'Thread Environment Block',
      'Process Control Block',
      'Kernel Interrupt Vector',
    ],
    correctIndex: 0,
    explanation:
      'An LWP serves as a virtual processor onto which the user-level thread scheduler dispatches user threads.',
  },
  {
    id: 'da-ch4-9',
    topic: 'ch4',
    subtopic: 'Linux Tasks',
    question:
      'Which Linux system call creates either a child process or a sibling thread depending on passed sharing flags?',
    options: ['clone()', 'pthread_join()', 'execve()', 'waitpid()'],
    correctIndex: 0,
    explanation:
      'clone() creates a task sharing VM, files, FS, and signals when CLONE_* flags are set, or acts like fork() when omitted.',
  },

  /* ================= Chapter 5 · Topic 3 / Unit 3 (9 Direct MCQs) ================= */
  {
    id: 'da-ch5-1',
    topic: 'ch5',
    subtopic: 'CPU Switching Module',
    question:
      'Which module switches context, returns to user mode, and jumps to the newly selected process’s program counter?',
    options: ['Dispatcher', 'Long-term scheduler', 'Swapper', 'Interrupt vector'],
    correctIndex: 0,
    explanation:
      'The scheduler chooses WHO runs next; the dispatcher performs the actual context switch and control transfer.',
  },
  {
    id: 'da-ch5-2',
    topic: 'ch5',
    subtopic: 'Scheduling Metric',
    question:
      'Which scheduling metric equals Completion Time minus Arrival Time (CT − AT)?',
    options: [
      'Turnaround time (TAT)',
      'Waiting time (WT)',
      'Response time (RT)',
      'Dispatch latency',
    ],
    correctIndex: 0,
    explanation:
      'Turnaround Time measures the total elapsed interval from submission/arrival until process completion.',
  },
  {
    id: 'da-ch5-3',
    topic: 'ch5',
    subtopic: 'Scheduling Metric',
    question:
      'Which scheduling metric counts ONLY the total time a process sits waiting inside the ready queue (TAT − BT)?',
    options: [
      'Waiting time (WT)',
      'Turnaround time (TAT)',
      'Response time (RT)',
      'CPU throughput',
    ],
    correctIndex: 0,
    explanation:
      'Waiting Time excludes CPU burst execution and measures solely ready-queue delay (CT − AT − BT).',
  },
  {
    id: 'da-ch5-4',
    topic: 'ch5',
    subtopic: 'Scheduling Metric',
    question:
      'Which interactive metric measures elapsed time from arrival until a process first receives the CPU (First Start − AT)?',
    options: [
      'Response time (RT)',
      'Turnaround time (TAT)',
      'Waiting time (WT)',
      'CPU utilization',
    ],
    correctIndex: 0,
    explanation:
      'Response Time tracks how fast interactive users see initial execution start, rather than final completion.',
  },
  {
    id: 'da-ch5-5',
    topic: 'ch5',
    subtopic: 'FCFS Pathology',
    question:
      'What problem occurs in FCFS when short I/O-bound processes get trapped behind one long CPU-bound process?',
    options: [
      'Convoy effect',
      'Priority inversion',
      'Spinlock deadlock',
      'Cache thrashing',
    ],
    correctIndex: 0,
    explanation:
      'The convoy effect sharply raises average waiting time and hurts device utilization under FCFS.',
  },
  {
    id: 'da-ch5-6',
    topic: 'ch5',
    subtopic: 'Preemptive Shortest Job',
    question:
      'What is the preemptive counterpart to SJF that always executes whichever process has the smallest remaining burst?',
    options: [
      'SRTF (Shortest-Remaining-Time-First)',
      'Round Robin (Time Quantum)',
      'Preemptive Priority (Aging)',
      'Multilevel Queue (Fixed)',
    ],
    correctIndex: 0,
    explanation:
      'SRTF compares a newly arrived burst against the running task’s remaining burst and preempts if strictly smaller.',
  },
  {
    id: 'da-ch5-7',
    topic: 'ch5',
    subtopic: 'Starvation Remedy',
    question:
      'Which technique prevents starvation in priority scheduling by steadily increasing the priority of long-waiting processes?',
    options: [
      'Aging',
      'Load balancing',
      'Hard affinity',
      'Exponential averaging',
    ],
    correctIndex: 0,
    explanation:
      'Aging gradually raises waiting processes’ priority so low-priority jobs eventually run.',
  },
  {
    id: 'da-ch5-8',
    topic: 'ch5',
    subtopic: 'Linux Default Scheduler',
    question:
      'Which Linux default scheduler stores tasks by weighted vruntime in a red-black tree and runs the leftmost node?',
    options: [
      'CFS (Completely Fair Scheduler)',
      'EDF (Earliest Deadline First)',
      'MLFQ (Feedback Queue)',
      'RM (Rate-Monotonic)',
    ],
    correctIndex: 0,
    explanation:
      'Linux CFS allocates proportional CPU shares by picking the runnable task with the smallest vruntime.',
  },
  {
    id: 'da-ch5-9',
    topic: 'ch5',
    subtopic: 'Queueing Evaluation',
    question:
      'Which queueing-theory law `n = λ × W` connects queue length n, arrival rate λ, and average wait W?',
    options: [
      "Little's Law",
      "Amdahl's Law",
      "Moore's Law",
      "Peterson's Rule",
    ],
    correctIndex: 0,
    explanation:
      "Little's Law applies universally to steady-state queues regardless of arrival or service time distributions.",
  },

  /* ================= Chapter 6 · Topic 2.2 / Unit 2 (9 Direct MCQs) ================= */
  {
    id: 'da-ch6-1',
    topic: 'ch6',
    subtopic: 'Concurrency Hazard',
    question:
      'What occurs when multiple processes access and modify shared data concurrently so the outcome depends on instruction order?',
    options: [
      'Race condition',
      'Priority inversion',
      'Convoy effect',
      'Spurious wake-up',
    ],
    correctIndex: 0,
    explanation:
      'A race condition happens whenever interleaved reads and writes on shared state alter the final result based on execution timing.',
  },
  {
    id: 'da-ch6-2',
    topic: 'ch6',
    subtopic: 'Critical-Section Guarantee',
    question:
      'Which critical-section rule guarantees that no two processes can execute inside their critical sections simultaneously?',
    options: [
      'Mutual exclusion',
      'Bounded waiting',
      'Progress',
      'Priority inheritance',
    ],
    correctIndex: 0,
    explanation:
      'Mutual exclusion permits at most one process inside its critical section at any moment.',
  },
  {
    id: 'da-ch6-3',
    topic: 'ch6',
    subtopic: 'Critical-Section Guarantee',
    question:
      'Which rule caps how many times other processes may enter before a waiting requester gets its turn?',
    options: [
      'Bounded waiting',
      'Mutual exclusion',
      'Progress',
      'Busy waiting',
    ],
    correctIndex: 0,
    explanation:
      'Bounded waiting prevents starvation by limiting how often others bypass a pending request.',
  },
  {
    id: 'da-ch6-4',
    topic: 'ch6',
    subtopic: 'Memory Ordering',
    question:
      'Which hardware instruction forces all earlier loads and stores to become visible before any later loads or stores start?',
    options: [
      'Memory barrier',
      'Software trap',
      'Context switch',
      'Timer interrupt',
    ],
    correctIndex: 0,
    explanation:
      'Memory barriers (fences) enforce ordering on weakly ordered CPUs where compilers/hardware reorder memory operations.',
  },
  {
    id: 'da-ch6-5',
    topic: 'ch6',
    subtopic: 'Atomic Locks',
    question:
      'What type of mutex lock waits for ownership by continuously looping instead of blocking the thread?',
    options: [
      'Spinlock',
      'Monitor',
      'Counting semaphore',
      'Condition variable',
    ],
    correctIndex: 0,
    explanation:
      'A spinlock uses busy waiting (`while (!available);`), saving context-switch overhead for very short multicore waits.',
  },
  {
    id: 'da-ch6-6',
    topic: 'ch6',
    subtopic: 'Hardware Synchronization',
    question:
      'Which atomic instruction updates `*value` to `new_value` ONLY when `*value == expected` and returns the old value?',
    options: [
      'compare_and_swap()',
      'test_and_set()',
      'signal()',
      'acquire()',
    ],
    correctIndex: 0,
    explanation:
      'compare_and_swap() (CAS) performs an atomic check-and-write, powering both locks and lock-free atomic variables.',
  },
  {
    id: 'da-ch6-7',
    topic: 'ch6',
    subtopic: 'Semaphores',
    question:
      'In a blocking semaphore with a waiting list, what does a negative integer value like −2 signify?',
    options: [
      'Two processes are blocked waiting',
      'Two resources are currently free',
      'Two signal calls were lost',
      'Deadlock occurred twice',
    ],
    correctIndex: 0,
    explanation:
      'When value < 0, its absolute value |value| equals the number of processes waiting in that semaphore’s queue.',
  },
  {
    id: 'da-ch6-8',
    topic: 'ch6',
    subtopic: 'High-Level Synchronization',
    question:
      'Which high-level ADT lets the compiler enforce automatic mutual exclusion so only one thread runs inside at once?',
    options: [
      'Monitor',
      'Binary semaphore',
      'Spinlock',
      'Atomic integer',
    ],
    correctIndex: 0,
    explanation:
      'A monitor encapsulates shared data and procedures with compiler-enforced mutual exclusion plus condition variables.',
  },
  {
    id: 'da-ch6-9',
    topic: 'ch6',
    subtopic: 'Liveness Anomaly',
    question:
      'What occurs when a high-priority task waits on a low-priority lock holder that keeps getting preempted by a medium-priority task?',
    options: [
      'Priority inversion',
      'Convoy effect',
      'Bounded waiting',
      'Deferred cancellation',
    ],
    correctIndex: 0,
    explanation:
      'Priority inversion indirectly stalls H behind medium-priority M; Priority Inheritance fixes it by temporarily raising L to H.',
  },

  /* ================= Chapter 7 · Topic 2.2 / Unit 2 (9 Direct MCQs) ================= */
  {
    id: 'da-ch7-1',
    topic: 'ch7',
    subtopic: 'Bounded Buffer Semaphores',
    question:
      'In the n-slot Bounded-Buffer problem, what are the correct initial values for `(mutex, empty, full)`?',
    options: [
      '(1, n, 0)',
      '(0, n, 1)',
      '(1, 0, n)',
      '(n, 1, 0)',
    ],
    correctIndex: 0,
    explanation:
      'mutex starts at 1 (unlocked), empty starts at n (all slots empty), and full starts at 0 (no items stored yet).',
  },
  {
    id: 'da-ch7-2',
    topic: 'ch7',
    subtopic: 'Readers–Writers',
    question:
      'Which variation of the Readers–Writers problem can cause WRITERS to starve under continuous reader arrivals?',
    options: [
      'First variation',
      'Second variation',
      'Monitor variation',
      'FIFO strict variation',
    ],
    correctIndex: 0,
    explanation:
      'In the First Readers–Writers problem, no reader waits unless a writer currently holds the lock, potentially starving queued writers.',
  },
  {
    id: 'da-ch7-3',
    topic: 'ch7',
    subtopic: 'Dining Philosophers',
    question:
      'In Dining Philosophers, allowing at most 4 philosophers at a 5-seat table prevents deadlock by breaking which condition?',
    options: [
      'Circular wait',
      'Mutual exclusion',
      'No preemption',
      'Priority inversion',
    ],
    correctIndex: 0,
    explanation:
      'Capping at four guarantees at least one extra chopstick remains free, preventing a full 5-seat circular wait cycle.',
  },
  {
    id: 'da-ch7-4',
    topic: 'ch7',
    subtopic: 'Windows Kernel Sync',
    question:
      'What kernel synchronization primitive does Windows use with signaled and nonsignaled states for waiting threads?',
    options: [
      'Dispatcher object',
      'Wait set monitor',
      'Seqlock counter',
      'Named FIFO pipe',
    ],
    correctIndex: 0,
    explanation:
      'Windows uses dispatcher objects (mutexes, semaphores, events, timers) whose signaled/nonsignaled state wakes waiting threads.',
  },
  {
    id: 'da-ch7-5',
    topic: 'ch7',
    subtopic: 'POSIX Semaphores',
    question:
      'Which POSIX semaphore kind allows unrelated processes to open and share the same semaphore via a string name?',
    options: [
      'Named semaphore',
      'Unnamed semaphore',
      'Condition variable',
      'Reentrant lock',
    ],
    correctIndex: 0,
    explanation:
      'POSIX named semaphores (`sem_open()`) share across unrelated processes by name, whereas unnamed (`sem_init()`) live in shared RAM.',
  },
  {
    id: 'da-ch7-6',
    topic: 'ch7',
    subtopic: 'Java Monitors',
    question:
      'Inside a Java synchronized object, where are threads placed after they invoke `wait()` on the monitor?',
    options: [
      'Wait set',
      'Entry set',
      'Ready queue',
      'Transaction log',
    ],
    correctIndex: 0,
    explanation:
      'Threads waiting to acquire the object lock queue in the Entry Set; threads that called wait() move to the Wait Set until notify()/notifyAll().',
  },
  {
    id: 'da-ch7-7',
    topic: 'ch7',
    subtopic: 'Java Explicit Locks',
    question:
      'Which explicit Java lock allows the thread currently owning it to call `lock()` again without blocking itself?',
    options: [
      'ReentrantLock',
      'Binary Semaphore',
      'Spinlock Mutex',
      'Condition Queue',
    ],
    correctIndex: 0,
    explanation:
      'ReentrantLock supports re-entrant acquisition by the owning thread and should always be unlocked in a `finally` block.',
  },
  {
    id: 'da-ch7-8',
    topic: 'ch7',
    subtopic: 'Lock-Free Alternatives',
    question:
      'Which synchronization alternative runs memory updates as atomic blocks that automatically roll back and retry on conflict?',
    options: [
      'Transactional memory',
      'POSIX mutexes',
      'Priority inheritance',
      'Bounded-waiting CAS',
    ],
    correctIndex: 0,
    explanation:
      'Transactional memory (STM/HTM) removes explicit locks by rolling back conflicting transactions instead of blocking.',
  },
  {
    id: 'da-ch7-9',
    topic: 'ch7',
    subtopic: 'Functional Concurrency',
    question:
      'Why do pure functional languages (such as Erlang or Scala) eliminate shared-memory data races by design?',
    options: [
      'Data is immutable',
      'Loops spin forever',
      'Every call uses CAS',
      'Cores never switch',
    ],
    correctIndex: 0,
    explanation:
      'Because immutable values never change after creation, threads cannot corrupt shared state with conflicting writes.',
  },
];
