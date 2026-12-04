import { LessonItem } from '../../types/exam';

export const CH4_LESSONS: LessonItem[] = [
  {
    id: 'threads',
    number: 7,
    topic: 'ch4',
    title: 'Multithreaded Concurrency, Amdahl’s Law & Mapping Models',
    source: 'OSC Ch 4 (§4.1–4.3)',
    summary:
      'Why processes alone are too heavy when one app needs to juggle multiple jobs at once, what threads share vs. keep private, concurrency vs. parallelism, Amdahl’s ceiling on speedups, and user-to-kernel thread models.',
    sections: [
      {
        heading: '1. Wait—Why Do We Need Threads If We Already Have Processes?',
        paragraphs: [
          'Picture a word processor or web server. While you type a sentence in Word, another part of Word needs to auto-save to disk AND run spellcheck at the same time—or a web server handles 1,000 incoming client requests instead of stalling everyone behind one slow client. If you used separate processes via fork(), creating each copy would duplicate gigabytes of memory, take lots of time, and force slow IPC pipes just so spellcheck can read the words you typed!',
          'A Thread is the basic unit of CPU execution—a lighter "worker" running INSIDE an existing process. Think of a process as a whole workshop building with shared tools, blueprints, and open supply drawers, and threads as multiple carpenters working side by side inside that exact same room! (Single-threaded = 1 worker; Multithreaded = many workers sharing the room.)',
        ],
        example: {
          title: 'Everyday Analogy: Separate Houses (Processes) vs. Roommates in One House (Threads)',
          text: 'Two processes are like two locked houses across the street: if you burn down House 1, House 2 stays safe, but passing groceries back and forth requires walking out the front door (IPC). Two threads inside one process are two roommates sharing one kitchen, fridge, and living room (shared Code, Data, Heap, and Files)—super fast to cooperate! Each roommate only keeps their own private bookmark/steps (Program Counter), scratchpad (Registers), and personal backpack (Stack).',
        },
        bullets: [
          {
            term: 'What Every Thread Keeps PRIVATE',
            text: '1) Thread ID, 2) Program Counter (which line THIS thread is currently executing), 3) CPU Register set, and 4) Its own Call Stack (so Thread A calling foo() does not tangle its local variables with Thread B calling bar()).',
          },
          {
            term: 'What Threads Inside One Process SHARE Automatically',
            text: 'Program instructions (Text), Global variables (Data), dynamic allocations (Heap), open files/sockets, and signal dispositions. Bonus speed—plus warning: because they touch the SAME variables, careless updates must be coordinated carefully.',
          },
          {
            term: 'The 4 Big Benefits of Multithreading',
            text: '1) Responsiveness: if a button-click triggers a 3-second file download on a background thread, the UI thread keeps scrolling smoothly instead of freezing! 2) Resource Sharing: automatic shared RAM without shm_open() or pipes. 3) Economy: creating and switching threads is dozens of times faster and lighter than fork()ing whole processes. 4) Scalability: one multithreaded app can spread work across 4, 8, or 16 CPU cores at once.',
          },
        ],
      },
      {
        heading: '2. Concurrency vs. Parallelism, Multicore Challenges & Amdahl’s Law',
        paragraphs: [
          'People mix up "concurrency" and "parallelism" constantly, yet the difference is super clear once pictured visually:',
        ],
        bullets: [
          {
            term: 'Concurrency vs. Parallelism (1 Juggler vs. 4 Jugglers)',
            text: 'Concurrency means structuring work so multiple tasks make progress over overlapping periods—EVEN ON A SINGLE CPU CORE by rapidly taking turns (T1, T2, T1, T2...). Parallelism means literally running multiple tasks at the exact SAME physical instant on multiple CPU cores (Core 1 runs T1 while Core 2 runs T2). You can have concurrency on 1 core without parallelism; parallelism always implies concurrency!',
          },
          {
            term: 'Data Parallelism vs. Task Parallelism',
            text: 'Data parallelism splits ONE big pile of data into slices and runs the exact SAME operation on each slice across cores (for example, summing a 1-million-element array in 4 quarters across 4 cores). Task parallelism splits DIFFERENT jobs onto separate cores (Thread 1 computes mean while Thread 2 finds max—or video/audio/UI threads working concurrently).',
          },
          {
            term: '5 Real Challenges of Writing Multicore Programs',
            text: 'Programmers have to work harder to split code safely: (1) Identifying independent tasks, (2) Balancing workload equally so one core doesn’t finish early and sit bored, (3) Splitting data cleanly across caches, (4) Respecting data dependencies (you can’t compute Step B before Step A finishes!), and (5) Testing & debugging subtle timing bugs across many interleavings.',
          },
          {
            term: "Amdahl's Law (Why Buying 100 CPU Cores Won't Make Everything 100× Faster)",
            text: 'Almost no program is 100% parallelizable—there is always some strictly sequential portion S (say, reading initial settings from a file or combining final results at the end) that only 1 core can run at a time. Amdahl’s formula proves: Maximum Speedup ≤ 1 / (S + (1 − S) / N), where S is the serial fraction (0..1) and N is the number of cores. Even if you buy INFINITE cores (N → ∞), (1 − S)/N shrinks to 0, leaving an unbreakable ceiling of 1 / S!',
          },
        ],
        callout: {
          kind: 'warn',
          label: 'Watch Out on Amdahl Math!',
          text: 'Always read carefully whether a problem gives you the SERIAL fraction (S) or the PARALLEL fraction (1 − S)! If a problem says "75% of the program runs in parallel," then S = 0.25 (NOT 0.75).',
        },
      },
      {
        heading: '3. How User Threads Connect to Kernel Threads (3 Mapping Models)',
        paragraphs: [
          'Two worlds exist in threading: User Threads live inside your application library (fast to create without asking the kernel), whereas Kernel Threads are what the OS scheduler actually puts onto physical CPU cores. How do we wire your program’s threads onto the OS’s kernel threads?',
        ],
        table: {
          headers: ['Model', 'How It Wires Threads', 'What Happens & Trade-Offs'],
          rows: [
            [
              'Many-to-One',
              'Many user threads funnel onto ONE single kernel thread (early Java green threads)',
              'Super fast switching in user space, BUT a huge flaw: if Thread 1 calls read() and blocks on disk, the SINGLE kernel thread sleeps—freezing T2 and T3 too! Plus, zero multicore parallelism.',
            ],
            [
              'One-to-One',
              'Every user thread gets its OWN dedicated kernel thread (used by Linux & Windows)',
              'Fixes both flaws: if T1 blocks on disk, the kernel runs T2 on another core immediately! Only downside is creating a kernel thread takes OS resources, so apps shouldn’t spawn millions recklessly.',
            ],
            [
              'Many-to-Many & Two-Level',
              'M user threads multiplex across a smaller/equal pool of N kernel threads (N ≤ M)',
              'Apps create as many user threads as needed while the kernel runs up to N in parallel across cores without choking the OS. The Two-Level variation also lets high-priority threads pin directly 1-to-1.',
            ],
          ],
        },
      },
    ],
    walkthroughTitle: "Step-by-Step Amdahl's Law Scaling (25% Serial / 75% Parallel)",
    walkthroughSteps: [
      {
        tag: '1. Identify S vs (1−S)',
        line: 'Suppose a program takes 100 seconds on 1 core: 25s strictly serial (S = 0.25) + 75s parallelizable (1 − S = 0.75)',
        why: 'No matter how many extra CPU cores you buy, that 25-second serial phase can NEVER be split.',
      },
      {
        tag: '2. Try N = 2 Cores',
        line: 'New Time = 25s + (75s / 2) = 25 + 37.5 = 62.5s  →  Speedup = 100 / 62.5 = 1.60×',
        why: 'Check formula: 1 / (0.25 + 0.75/2) = 1 / 0.625 = 1.60×. Doubling cores only sped it up 1.6×!',
      },
      {
        tag: '3. Try N = 4 Cores',
        line: 'New Time = 25s + (75s / 4) = 25 + 18.75 = 43.75s  →  Speedup = 100 / 43.75 ≈ 2.29×',
        why: 'Even with 4× as many cores, speedup barely reaches 2.29× because the un-shrinkable 25s serial block now dominates!',
      },
      {
        tag: '4. Hit the Ceiling (N → ∞)',
        line: 'With infinite cores, parallel 75s shrinks to ~0s, leaving 25s → Max Speedup = 1 / 0.25 = 4.0×',
        why: 'If 25% of work must run single-file, you can NEVER beat 4× speedup even on a supercomputer with 10,000 cores.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'thr-lib',
    number: 8,
    topic: 'ch4',
    title: 'Thread Libraries, Implicit Threading, Cancellation, Upcalls & Linux clone()',
    source: 'OSC Ch 4 (§4.4–4.8)',
    summary:
      'How real code spawns threads in C/Java/Windows, why modern programmers let thread pools/Fork-Join/OpenMP/GCD manage threads automatically, subtle traps when threads fork/cancel/handle signals, scheduler activation upcalls, and Windows vs. Linux thread internals.',
    sections: [
      {
        heading: '1. Explicit Thread APIs: Pthreads, Windows & Java (§4.4)',
        paragraphs: [
          'When programmers create threads manually ("Explicit Threading"), libraries can run purely in user space or with kernel support. Two common patterns exist: Asynchronous Threading (parent launches an independent worker and keeps going without waiting, little shared data) vs. Synchronous / Fork-Join Threading (parent spawns several workers, waits for ALL of them via join(), and merges results—like a main() reading sum only after workers finish).',
        ],
        bullets: [
          {
            term: 'Pthreads (POSIX Specification IEEE 1003.1c)',
            text: 'Crucial trivia: Pthreads is a SPECIFICATION (standard API rulebook), NOT one single implementation—Linux, macOS, BSD, and even Windows libraries implement it! Core calls: pthread_create(&tid, &attr, runner, arg) starts runner(arg), pthread_join(tid, &res) waits, and pthread_exit(0) exits the worker.',
          },
          {
            term: 'Windows Threads & Java Threads',
            text: 'Windows creates 1-to-1 kernel threads via CreateThread() and waits with WaitForSingleObject() (1 thread) or WaitForMultipleObjects() (many). Java’s JVM maps threads onto the host OS library: start with new Thread(runnable).start() + join(), or use the modern Executor framework (Executors.newCachedThreadPool()) returning asynchronous Future<V> handles.',
          },
        ],
        code: `// Simple Pthreads Example: Worker thread adds 1+2+3+4+5 into shared sum
int sum = 0; // lives in shared Data section — visible to both threads!
void *runner(void *param) {
    int upper = atoi((char*)param);
    for (int i = 1; i <= upper; i++) sum += i;
    pthread_exit(0);
}
int main() {
    pthread_t tid; pthread_attr_t attr;
    pthread_attr_init(&attr);
    pthread_create(&tid, &attr, runner, "5"); // spawn worker
    pthread_join(tid, NULL);                 // wait so main doesn't print 0!
    printf("sum = %d\\n", sum);               // prints 15
}`,
      },
      {
        heading: '2. Implicit Threading: Letting the Runtime Manage Threads for You (§4.5)',
        paragraphs: [
          'Writing hundreds of manual pthread_create() calls across a 128-core server is error-prone and can swamp RAM if 10,000 web requests arrive at once. Instead, modern developers describe WHAT work can run concurrently ("Implicit Threading") and let smart libraries, compilers, and runtimes decide how many threads to create and reuse.',
        ],
        table: {
          headers: ['Implicit Tool', 'How It Works in Plain English'],
          rows: [
            ['Thread Pools', 'Keeps pre-warmed waiting workers ready (e.g., Java Executors, Windows pools). 3 benefits: Faster (no thread creation lag), Bounded (caps max threads so servers don’t crash), and Flexible (separates task logic from execution scheduling).'],
            ['Fork–Join Parallelism', 'Splits big problems recursively below a threshold ("fork"), runs pieces in parallel, and merges results ("join"). In Java ForkJoinPool, subclass RecursiveTask (returns a value) or RecursiveAction (returns void); idle threads steal work from busy queues!'],
            ['OpenMP', 'C/C++/Fortran compiler directives! Writing #pragma omp parallel for right above a loop tells the compiler to automatically split loop iterations across cores.'],
            ['Grand Central Dispatch (GCD)', 'Apple’s macOS/iOS runtime where you drop code blocks (closures) onto Serial queues (strictly 1 at a time in order) or Concurrent queues tagged with Quality-of-Service priority.'],
            ['Intel TBB', 'C++ template library (parallel_for) featuring a cache-aware load-balancing scheduler that keeps nearby data on the same CPU core.'],
          ],
        },
      },
      {
        heading: '3. Subtle Multithreading Traps & OS Internals (Windows vs. Linux, §4.6–4.7)',
        paragraphs: [
          'Combining classic UNIX features with multiple threads inside one process creates subtle edge cases every exam tests:',
        ],
        bullets: [
          {
            term: 'The fork() & exec() Trap in Threaded Programs (§4.6.1)',
            text: 'If Thread 1 of a 10-thread app calls fork(), should the child duplicate ALL 10 threads or ONLY the calling thread? Some UNIX OSes offer both! Crucially: if the child is going to call exec() immediately (wiping memory to load a brand-new program anyway), duplicating ONLY the calling thread avoids pointless work!',
          },
          {
            term: 'Signal Delivery Rules (§4.6.2) — kill() vs. pthread_kill()',
            text: 'Synchronous signals (divide by zero, illegal memory) go strictly to the exact thread that caused the bug. Asynchronous external signals (Ctrl+C, timer, kill(pid, sig)) follow one of 4 OS rules: deliver to (1) the relevant thread, (2) every thread, (3) certain designated threads, or (4) one dedicated signal-handling thread. Use pthread_kill(tid, sig) to aim at one specific thread.',
          },
          {
            term: 'Thread Cancellation: 3 Pthreads States (Off, Deferred, Async · §4.6.3)',
            text: 'To stop a worker early, Pthreads defines three cancellation modes: Off (disabled), Deferred (enabled—DEFAULT: polite flag checked safely at a cancellation point like pthread_testcancel() so cleanup finishes first), and Asynchronous (enabled—kills thread immediately on the spot, DANGEROUS if it holds locks or half-written files!).',
          },
          {
            term: 'Thread-Local Storage (TLS) vs. Thread-Safe Functions (§4.6.4)',
            text: 'Unlike local variables (die when function returns) or static variables (one shared copy across all threads), Thread-Local Storage (C11 thread_local, gcc __thread, Java ThreadLocal<T>, pthread_key_*) gives static-like thread-long lifetime WITH one separate private copy per thread! Also remember: libraries must write Thread-Safe Functions (avoiding unprotected shared static state) so multiple threads can call them safely at once.',
          },
          {
            term: 'Scheduler Activations, LWPs & Upcalls (§4.6.5)',
            text: 'On Many-to-Many and Two-Level systems, the kernel and user thread library coordinate through Lightweight Processes (LWPs)—virtual processors bound 1-to-1 to kernel threads. Whenever a kernel thread is about to block on disk I/O, the kernel triggers an Upcall warning the user library ("this LWP is blocking!"), letting the library save that blocked user thread and schedule another ready user thread onto the free LWP.',
          },
          {
            term: 'Windows (ETHREAD/KTHREAD/TEB) vs. Linux Tasks & clone() (§4.7)',
            text: 'Windows splits kernel structures—ETHREAD (Executive Thread Block: start address, parent pointer) and KTHREAD (Kernel Thread Block: scheduling, sync, kernel stack)—from user-space TEB (Thread Environment Block: TID, user stack, TLS). Linux takes a unified task model: BOTH processes and threads are "tasks" with a task_struct created by clone(flags). Call clone() with NO flags and nothing is shared (acts like fork()); pass CLONE_VM (shared memory) | CLONE_FS (filesystem) | CLONE_FILES (open files) | CLONE_SIGHAND (signal handlers) and it acts like a Pthread!',
          },
        ],
      },
    ],
    walkthroughTitle: 'Trace Pthreads Synchronization & Safe Cancellation',
    walkthroughSteps: [
      {
        tag: '1. Setup Shared State',
        line: 'Global int sum = 0; main() calls pthread_create(&tid, &attr, runner, "5")',
        why: 'Because sum is a global variable, both main and the new worker thread read/write the exact same memory address—zero pipe or shm_open needed.',
      },
      {
        tag: '2. Why join() Matters',
        line: 'main() calls pthread_join(tid, NULL)',
        why: 'Without join(), main might sprint straight to printf("sum = %d") BEFORE runner even finishes adding, printing 0 or 3 randomly!',
      },
      {
        tag: '3. Worker Completes',
        line: 'runner computes 1 + 2 + 3 + 4 + 5 = 15 → calls pthread_exit(0)',
        why: 'Notice the worker only updated shared memory and signaled clean completion.',
      },
      {
        tag: '4. What If User Hits Cancel?',
        line: 'Main sets cancel request via pthread_cancel(tid); worker checks pthread_testcancel()',
        why: 'With Deferred Cancellation (the safe default), the worker finishes any delicate cleanup before exiting at its cancellation point instead of leaving half-written data behind.',
        isAnswer: true,
      },
    ],
  },
];
