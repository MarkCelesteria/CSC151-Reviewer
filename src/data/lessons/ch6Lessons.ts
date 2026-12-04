import { LessonItem } from '../../types/exam';

export const CH6_LESSONS: LessonItem[] = [
  {
    id: 'sync-tools',
    number: 16,
    topic: 'ch6',
    title: 'Race Conditions, Critical Sections, Peterson, Hardware Atomics & Mutexes',
    source: 'OSC Ch 6 (§6.1–6.5)',
    summary:
      'Learn why two threads updating a single variable like count++ can lose updates, the 3 mandatory rules of every critical-section solution, why Peterson’s clever software proof breaks on modern out-of-order CPUs, and how memory barriers, test_and_set(), CAS, atomics, and mutex spinlocks fix it.',
    sections: [
      {
        heading: '1. Why Shared Memory Breaks Without Coordination: Race Conditions (§6.1)',
        paragraphs: [
          'If two threads only ever read shared data, nothing breaks. Problems explode the moment two concurrent processes or threads read and modify the same variable at overlapping times. A race condition occurs when the final outcome depends on the exact order (interleaving) in which instructions execute.',
          'Take a single innocent-looking line in C: `count++`. Even though it looks like one action in source code, the CPU executes it as three separate machine steps: (1) load `count` into a register, (2) add 1 to that register, (3) store the register back to `count`. If a Producer runs `count++` while a Consumer runs `count--` starting from `count = 5`, interleaving those six machine steps can overwrite one thread’s update—producing 4 or 6 instead of the mathematically correct 5!',
        ],
        example: {
          title: 'Everyday Analogy: Two Clerks Updating One Sticky-Note Bank Balance',
          text: 'Imagine a joint account holding $500 written on a sticky note. Clerk A reads $500 and walks to a calculator to add $100 ($600). Before Clerk A writes it down, Clerk B also reads $500 and subtracts $100 ($400). Clerk A writes $600, then Clerk B writes $400 right on top—losing Clerk A’s deposit completely.',
        },
        code: `Producer (count++):           Consumer (count--):
A1: reg1 = count              B1: reg2 = count
A2: reg1 = reg1 + 1           B2: reg2 = reg2 - 1
A3: count = reg1              B3: count = reg2`,
        table: {
          headers: ['Interleaving Order', 'Who Writes Last?', 'Final count (from 5)'],
          rows: [
            ['A1 → A2 → A3 → B1 → B2 → B3 (Serial)', 'Consumer updates after Producer finishes', '5 (Correct)'],
            ['A1 → A2 → B1 → B2 → A3 → B3', 'Consumer writes reg2 = 4 last', '4 (Producer lost!)'],
            ['A1 → B1 → B2 → B3 → A2 → A3', 'Producer writes reg1 = 6 last', '6 (Consumer lost!)'],
          ],
        },
      },
      {
        heading: '2. The Critical-Section Problem & Its Three Rules (§6.2)',
        paragraphs: [
          'Every process/thread that touches shared state splits its code into four regions: the entry section (asking permission), the critical section (touching shared data), the exit section (releasing permission), and the remainder section (everything else).',
          'A preemptive kernel allows a process running inside kernel mode to be interrupted and switched out—making kernel race conditions possible unless protected by locks (unlike nonpreemptive kernels). Any valid critical-section protocol must satisfy three non-negotiable guarantees:',
        ],
        bullets: [
          {
            term: '1. Mutual Exclusion',
            text: 'If process P_i is executing inside its critical section, NO other process can enter its critical section at the same time.',
          },
          {
            term: '2. Progress',
            text: 'If no process is inside its critical section and some processes wish to enter, only processes NOT in their remainder sections participate in deciding who enters next, and this selection cannot be postponed indefinitely (prevents deadlock).',
          },
          {
            term: '3. Bounded Waiting',
            text: 'After process P_i requests entry, there must be a fixed upper bound on how many times other processes are allowed into their critical sections before P_i gets its turn (prevents starvation).',
          },
        ],
      },
      {
        heading: '3. Peterson’s Software Solution — And Why Modern CPUs Break It (§6.3)',
        paragraphs: [
          'Peterson’s algorithm solves the critical section purely in software for TWO processes using `boolean flag[2]` (expressing "I want in") and `int turn` (acting as the polite tie-breaker: "you go first if you also want in").',
          'Notice the beauty of `turn = j`: if both processes set `flag` to true at the exact same time, whoever writes `turn` LAST overwrites `turn` to yield to the other, so only ONE process slips past `while (flag[j] && turn == j);`. Each process waits at most one turn.',
        ],
        code: `// For process Pi (where j = 1 - i is the other process)
flag[i] = true;                  // Announce intent to enter
turn = j;                        // Politely yield tie-break to Pj
while (flag[j] && turn == j) ;   // Spin only if Pj wants in AND has the turn
/* ---- critical section ---- */
flag[i] = false;                 // Clear intent on exit`,
        callout: {
          kind: 'warn',
          label: 'Why Peterson Fails Without Memory Barriers',
          text: 'Compilers and modern CPUs reorder independent loads/stores for speed! If hardware makes `turn = j` or `flag[i] = true` visible out of order—or reorders shared writes after releasing the flag—two processes can sneak in simultaneously. Peterson is taught for its proof logic, not modern hardware.',
        },
      },
      {
        heading: '4. Hardware Support: Memory Barriers, test_and_set, CAS & Mutex Spinlocks (§6.4–6.5)',
        paragraphs: [
          'Disabling interrupts protects a critical section on a single-core CPU, but FAILS on multicore processors because another core keeps executing shared code (and letting user programs disable interrupts breaks security). Modern OSes therefore rely on hardware atomic instructions and memory barriers.',
        ],
        bullets: [
          {
            term: 'Memory Barriers (Fences)',
            text: 'In weakly ordered memory systems, a memory barrier guarantees all loads and stores issued BEFORE the barrier become visible to other cores before any loads or stores AFTER it execute (e.g., `x = 100; memory_barrier(); flag = true;`).',
          },
          {
            term: 'test_and_set(&lock)',
            text: 'Reads the current boolean value of `*target`, sets `*target = true`, and returns the OLD value—all as ONE indivisible hardware instruction. Only the thread receiving `false` enters; others spin. Adding a `waiting[]` circular scan adds bounded waiting.',
          },
          {
            term: 'compare_and_swap(&val, expected, newVal) [CAS]',
            text: 'Checks whether `*val == expected`; only if equal does it write `newVal`, returning the original value atomically. Also powers lock-free atomic variables (e.g., incrementing a single shared integer in a retry loop).',
          },
          {
            term: 'Mutex Locks & Spinlocks (§6.5)',
            text: 'Higher-level software API wrapping hardware atomics into `acquire()` and `release()`. A lock that spins in a tight `while (!available);` loop is a spinlock (busy waiting): ideal on MULTICORE systems when locks are held very briefly (avoids costly context switches), terrible on a SINGLE CPU because the spinner blocks the lock holder from ever running to release it!',
          },
        ],
      },
    ],
    walkthroughTitle: 'Step-by-Step Trace: CAS Retry Loop & test_and_set Spinlock',
    walkthroughSteps: [
      {
        tag: 'Setup',
        line: 'Shared boolean `lock = false` (meaning free). Thread T0 and Thread T1 both call `while (test_and_set(&lock)) ;`.',
        why: 'test_and_set executes atomically on the memory bus, so hardware serializes T0 and T1 even on separate CPU cores.',
      },
      {
        tag: 'Step 1',
        line: 'T0 runs test_and_set(&lock): reads old value `false`, writes `true`, returns `false`.',
        why: 'The `while (false)` loop terminates immediately—T0 now owns the critical section.',
      },
      {
        tag: 'Step 2',
        line: 'T1 runs test_and_set(&lock): reads `true`, writes `true`, returns `true`.',
        why: 'T1 stays trapped in the spinning while loop; neither thread can enter together.',
      },
      {
        tag: 'Step 3',
        line: 'Suppose we also increment an atomic counter `val` (currently 5) with CAS: T0 reads old=5, computes new=6, but T1 updates `val` to 9 first.',
        why: 'Between reading `old` and running CAS, concurrent modification occurred.',
      },
      {
        tag: 'Step 4',
        line: 'T0 executes `compare_and_swap(&val, 5, 6)` → returns 9 (since `val != 5`, it does NOT write 6). Loop retries with `old = 9, new = 10` → succeeds!',
        why: 'Atomic variables avoid heavy locks for single-variable updates, whereas multi-step critical sections still require mutex locks or monitors.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'sync-sem-mon',
    number: 17,
    topic: 'ch6',
    title: 'Semaphores, Monitors, Condition Variables & Liveness (Deadlock / Priority Inversion)',
    source: 'OSC Ch 6 (§6.6–6.10)',
    summary:
      'Master counting and binary semaphores (including ordering from 0 and non-busy-waiting blocking queues), compiler-enforced monitors (`signal-and-wait` vs. `signal-and-continue`), and the three deadly liveness failures: deadlock, starvation, and priority inversion.',
    sections: [
      {
        heading: '1. Counting & Binary Semaphores + The Ordering Trick (§6.6.1)',
        paragraphs: [
          'A semaphore `S` is an integer variable accessed ONLY through two indivisible atomic operations: `wait(S)` (decrements/acquires, traditionally `P()`) and `signal(S)` (increments/releases, traditionally `V()`).',
          'A counting semaphore ranges over any unrestricted integer domain to track multiple identical resources (e.g., `S = 3` for three printers). A binary semaphore ranges only between 0 and 1, functioning just like a mutex lock when initialized to 1.',
        ],
        code: `// Ordering Trick: guarantee statement S1 ALWAYS finishes before S2
semaphore synch = 0;       // Notice initial value is 0, NOT 1!

// Process P1:              // Process P2:
S1;                        wait(synch);   // blocks until P1 signals
signal(synch);             S2;`,
        callout: {
          kind: 'info',
          label: 'Exam Favorite: Starting Value 0 vs. 1',
          text: 'Initialize a binary semaphore to 1 for mutual exclusion (first arrival enters immediately). Initialize it to 0 for ordering/synchronization (the consumer/follower blocks until the producer signals).',
        },
      },
      {
        heading: '2. Blocking Semaphores Without Busy Waiting & Negative Values (§6.6.2)',
        paragraphs: [
          'Simple spin-loop semaphores waste CPU during long waits. Real operating systems pair each semaphore with a waiting list (queue) of PCBs: when `wait()` decrements `S->value` below 0, the process blocks (`block()` moves it out of the ready queue into `S->list`). When `signal()` increments `S->value` and sees `<= 0`, it removes one waiting process and calls `wakeup()`.',
        ],
        table: {
          headers: ['Semaphore Value', 'Exact Meaning in Blocking Implementation'],
          rows: [
            ['S > 0 (e.g. +2)', '2 free resource instances remain; next 2 wait() calls pass immediately'],
            ['S == 0', '0 free instances left and 0 processes currently waiting'],
            ['S < 0 (e.g. −3)', 'Magnitude |S| = 3 processes are currently blocked inside S->list waiting for signal()'],
          ],
        },
      },
      {
        heading: '3. Monitors & Condition Variables (§6.7)',
        paragraphs: [
          'Semaphores are error-prone: one flipped `signal()`/`wait()` or forgotten call corrupts data or causes deadlock. A monitor is a high-level language Abstract Data Type (ADT) where the compiler automatically enforces mutual exclusion: only ONE thread can be active inside any monitor procedure at a time.',
          'To pause inside a monitor until a state becomes true without holding the monitor locked, monitors provide condition variables (`condition x`) with `x.wait()` (suspends caller and releases monitor lock) and `x.signal()` (wakes exactly one suspended process—and unlike a semaphore, does NOTHING if nobody is waiting!). Conditional wait `x.wait(c)` orders the queue so the lowest priority number `c` resumes first.',
        ],
        table: {
          headers: ['Resumption Policy after x.signal()', 'Who Runs Immediately Next?', 'Programmer Requirement'],
          rows: [
            ['Signal-and-Wait (Hoare style)', 'Signaler sleeps; woken process enters immediately', 'Condition is guaranteed still true when woken process resumes'],
            ['Signal-and-Continue (Mesa / Java style)', 'Signaler keeps running until exiting monitor', 'Woken process MUST re-check condition inside a `while` loop upon re-entry'],
          ],
        },
      },
      {
        heading: '4. Liveness Failures: Deadlock, Starvation & Priority Inversion (§6.8–6.9)',
        paragraphs: [
          'Mutual exclusion protects safety ("bad state never happens"), while liveness protects progress ("good execution eventually finishes"). Synchronization bugs break liveness in three classic ways:',
        ],
        bullets: [
          {
            term: 'Deadlock',
            text: 'Two or more processes wait indefinitely for an event only one of the waiting processes can trigger (e.g., P0 holds S and waits for Q, while P1 holds Q and waits for S → a cycle P0 → P1 → P0). Fix: always acquire locks/semaphores in the same strict global order.',
          },
          {
            term: 'Starvation (Indefinite Blocking)',
            text: 'A process waits forever because scheduling or LIFO semaphore queues keep letting others go ahead—no circular wait cycle is needed.',
          },
          {
            term: 'Priority Inversion & Priority Inheritance',
            text: 'Occurs when three priorities satisfy L < M < H: Low-priority L holds a lock needed by High-priority H, so H blocks. Meanwhile, Medium-priority M becomes ready and keeps preempting L—meaning H ends up stuck waiting on M! Fix: Priority Inheritance temporarily promotes L to H’s priority until L releases the lock (famous 1997 Mars Pathfinder bug).',
          },
        ],
      },
    ],
    walkthroughTitle: 'Timeline Trace: Priority Inversion (L < M < H) & Priority Inheritance Fix',
    walkthroughSteps: [
      {
        tag: 't = 0..2',
        line: 'Low-priority L starts alone and acquires shared mutex lock R.',
        why: 'No higher-priority thread needs the CPU yet.',
      },
      {
        tag: 't = 2..3',
        line: 'High-priority H arrives, preempts L, and attempts to acquire lock R → H blocks waiting for L.',
        why: 'H cannot proceed until L releases lock R.',
      },
      {
        tag: 'Problem at t = 3',
        line: 'Medium-priority M arrives. WITHOUT inheritance: M has higher priority than L, so M preempts L and runs for 4 ms while H sits frozen!',
        why: 'Even though M has lower priority than H, M delays H indirectly by starving lock-holder L.',
      },
      {
        tag: 'Fix at t = 3',
        line: 'WITH Priority Inheritance: the moment H blocks on lock R held by L, the OS temporarily boosts L’s priority to match H’s priority.',
        why: 'Now M (medium) CANNOT preempt L (effectively running at High priority).',
      },
      {
        tag: 't = 4',
        line: 'L quickly finishes its critical section, releases lock R, drops back to Low priority, and H runs immediately—before M!',
        why: 'Priority inheritance restores proper urgency ordering and saved NASA’s 1997 Mars Pathfinder mission remotely.',
        isAnswer: true,
      },
    ],
  },
];
