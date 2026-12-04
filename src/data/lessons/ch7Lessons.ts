import { LessonItem } from '../../types/exam';

export const CH7_LESSONS: LessonItem[] = [
  {
    id: 'sync-classic',
    number: 18,
    topic: 'ch7',
    title: 'Classic Synchronization Problems: Bounded Buffer, Readers–Writers & Dining Philosophers',
    source: 'OSC Ch 7 (§7.1)',
    summary:
      'Solve all three benchmark synchronization problems from first principles: the 3-semaphore Bounded Buffer (and why flipping wait order causes deadlock), Readers–Writers (who starves in Variation 1 vs. 2), and Dining Philosophers (semaphore cycle deadlock vs. Monitor test() solution).',
    sections: [
      {
        heading: '1. The Bounded-Buffer (Producer–Consumer) Problem (§7.1.1)',
        paragraphs: [
          'A fixed circular buffer of `n` slots sits between Producers adding items and Consumers removing them. We coordinate them using three semaphores with exact initial values:',
        ],
        bullets: [
          {
            term: 'mutex = 1',
            text: 'Binary semaphore ensuring only one thread edits buffer pointers (`in`/`out`) at a time.',
          },
          {
            term: 'empty = n',
            text: 'Counting semaphore tracking how many empty slots remain free (starts at full capacity n).',
          },
          {
            term: 'full = 0',
            text: 'Counting semaphore tracking how many filled slots contain unread items (starts at 0).',
          },
        ],
        code: `// Producer:                         // Consumer:
wait(empty);   // 1. Check free slot  wait(full);    // 1. Check item exists
wait(mutex);   // 2. Lock buffer      wait(mutex);   // 2. Lock buffer
  add_item();                           remove_item();
signal(mutex); // 3. Unlock buffer    signal(mutex); // 3. Unlock buffer
signal(full);  // 4. Incr full count  signal(empty); // 4. Incr empty count`,
        callout: {
          kind: 'warn',
          label: 'Deadlock Trap: Never Reverse wait(empty) & wait(mutex)',
          text: 'If the producer calls `wait(mutex)` FIRST while the buffer is full (`empty = 0`), it sleeps holding `mutex`. Now the consumer calls `wait(full)` and then blocks forever on `wait(mutex)`—unable to remove an item and wake the producer!',
        },
      },
      {
        heading: '2. The Readers–Writers Problem & Reader–Writer Locks (§7.1.2)',
        paragraphs: [
          'Shared databases distinguish Readers (only inspect data—safe for many to read simultaneously) from Writers (modify data—must have exclusive access so nobody else reads or writes concurrently).',
          'Solving this cleanly requires tracking `read_count` guarded by a `mutex` semaphore plus an `rw_mutex` semaphore shared between writers and the first/last reader. Depending on priority policy, two classic variations emerge:',
        ],
        table: {
          headers: ['Variation', 'Scheduling Rule', 'Who Risks Starvation?'],
          rows: [
            ['First Readers–Writers', 'No reader is kept waiting unless a writer already holds the shared object', 'Writers may starve under a steady stream of overlapping readers'],
            ['Second Readers–Writers', 'Once a writer is ready, no NEW readers may start reading before the writer runs', 'Readers may starve if writers arrive continuously'],
          ],
        },
        example: {
          title: 'Modern Reader–Writer Locks',
          text: 'Most OSes build these directly as `rwlock`s supporting shared `acquire_read()` and exclusive `acquire_write()`. Because RW locks cost slightly more overhead than a plain mutex, they pay off specifically when reads vastly outnumber writes.',
        },
      },
      {
        heading: '3. The Dining-Philosophers Problem: Semaphores vs. Monitors (§7.1.3)',
        paragraphs: [
          'Five philosophers sit around a circular table with five shared chopsticks—one between each neighbor. Each philosopher alternates thinking and eating, needing BOTH its left (`i`) and right (`(i + 1) % 5`) chopsticks.',
          'A naive semaphore array `chopstick[5] = {1,1,1,1,1}` where every philosopher executes `wait(chopstick[i]); wait(chopstick[(i+1)%5]);` DEADLOCKS immediately if all five pick up their left chopstick simultaneously—everyone holds 1 and waits forever on their right neighbor!',
        ],
        table: {
          headers: ['Deadlock Remedy', 'How It Works', 'Condition Broken'],
          rows: [
            ['Cap table at ≤ 4 philosophers', 'At most 4 sit, leaving ≥ 1 free chopstick so someone always eats', 'Breaks Circular Wait'],
            ['Atomic pickup (both or none)', 'Acquire both chopsticks together inside a critical section only if both are free', 'Breaks Hold-and-Wait'],
            ['Asymmetric pickup order', 'Odd philosophers grab left then right; even grab right then left', 'Breaks Circular Wait'],
            ['Monitor Solution (THINKING / HUNGRY / EATING)', 'Tracks `state[5]` & `condition self[5]`; `test(i)` grants EATING only if both neighbors != EATING', 'Deadlock-free (no single chopstick held while waiting)'],
          ],
        },
      },
    ],
    walkthroughTitle: 'Trace: Bounded-Buffer (n = 2) & Dining-Philosophers Monitor test()',
    walkthroughSteps: [
      {
        tag: 'Step 1',
        line: 'Buffer starts empty with capacity `n = 2`: `empty = 2, full = 0, mutex = 1`.',
        why: 'Notice `empty + full` always equals capacity 2 whenever no thread is mid-update.',
      },
      {
        tag: 'Step 2',
        line: 'Producer inserts items A and B: `wait(empty)` runs twice → `empty = 0`, `signal(full)` runs twice → `full = 2`.',
        why: 'On a third insert attempt, Producer blocks at `wait(empty)` BEFORE touching `mutex`, leaving `mutex = 1` available.',
      },
      {
        tag: 'Step 3',
        line: 'Consumer wakes up, runs `wait(full)` (`full → 1`), locks `mutex`, removes A, unlocks `mutex`, and calls `signal(empty)` (`empty → 1`).',
        why: 'Because `mutex` was never held by the sleeping producer, the consumer frees a slot and wakes the producer cleanly.',
      },
      {
        tag: 'Step 4',
        line: 'In the Dining-Philosophers monitor, P2 becomes HUNGRY while neighbors P1 and P3 are THINKING → `test(2)` sees both neighbors `!= EATING`, sets `state[2] = EATING`, and signals `self[2]`.',
        why: 'Wait condition: if P1 was eating, `test(2)` does nothing and P2 waits on `self[2]` holding ZERO chopsticks.',
      },
      {
        tag: 'Step 5',
        line: 'When P1 later calls `putdown(1)`, it resets `state[1] = THINKING` and calls `test(0)` and `test(2)`, waking P2 right away!',
        why: 'The monitor avoids deadlock completely (nobody holds one chopstick while waiting), though unfair neighbor alternation could still cause starvation.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'sync-impl',
    number: 19,
    topic: 'ch7',
    title: 'Kernel Locking (Windows / Linux), POSIX & Java Sync APIs, and Lock-Free Alternatives',
    source: 'OSC Ch 7 (§7.2–7.6)',
    summary:
      'Bridge OS theory to real systems: Windows dispatcher objects and Linux kernel spinlocks, POSIX mutexes, named/unnamed semaphores and condition variables, Java monitors (`entry set` vs `wait set`) and `ReentrantLock`, plus Transactional Memory, OpenMP `critical`, and immutable functional languages.',
    sections: [
      {
        heading: '1. Inside the Kernel: Windows vs. Linux Synchronization (§7.2)',
        paragraphs: [
          'Kernels maintain global ready queues, page tables, and open file lists accessed constantly by interrupts and syscalls. On single-processor systems, disabling kernel preemption prevents concurrent kernel corruption; on multiprocessors, kernels protect short sections with spinlocks.',
        ],
        table: {
          headers: ['Platform', 'Kernel Mechanism', 'User-Space / Lightweight Locks'],
          rows: [
            ['Windows (§7.2.1)', 'Spinlocks on multicore; Dispatcher Objects (signaled/nonsignaled states) for mutexes, semaphores, events, timers', 'Critical-Section Object (spins briefly in user mode, then drops to kernel dispatcher if contended) & Slim RW Lock'],
            ['Linux (§7.2.2)', 'Preemptive kernel: spinlocks on SMP (disable/re-enable preemption on 1 CPU), mutexes, rwlocks, seqlocks, memory barriers', 'Futexes / POSIX Pthreads libraries built on top of kernel syscalls'],
          ],
        },
      },
      {
        heading: '2. POSIX Synchronization APIs (§7.3)',
        paragraphs: [
          'POSIX provides portable user-space synchronization primitives across Linux, macOS, and UNIX:',
        ],
        bullets: [
          {
            term: 'POSIX Mutex Locks (`pthread_mutex_t`)',
            text: 'Initialize with `pthread_mutex_init(&m, NULL)`, lock with `pthread_mutex_lock(&m)`, unlock with `pthread_mutex_unlock(&m)`.',
          },
          {
            term: 'POSIX Named vs. Unnamed Semaphores',
            text: 'Named semaphores (`sem_open("NAME", ...)`, `sem_wait()`, `sem_post()`, `sem_close()`, `sem_unlink()`) let UNRELATED processes find the same semaphore via its OS path/name. Unnamed semaphores (`sem_init(&s, pshared, val)`) live in shared memory—`pshared = 0` shares across threads in ONE process, non-zero shares across mapped memory.',
          },
          {
            term: 'POSIX Condition Variables (`pthread_cond_t`)',
            text: 'Always paired with a mutex: `pthread_cond_wait(&cond, &mutex)` atomically unlocks the mutex and sleeps, then re-acquires the mutex before returning. Always wrap waits in a `while (!ready)` loop to guard against spurious wake-ups or state changes!',
          },
        ],
      },
      {
        heading: '3. Java Synchronization: Monitors & `java.util.concurrent` (§7.4)',
        paragraphs: [
          'Every Java object carries a built-in monitor lock acquired by `synchronized` methods or blocks. Threads competing to acquire the object lock wait in the object’s **entry set**; threads inside that call `wait()` release the lock and pause in the **wait set** until another thread invokes `notify()` or `notifyAll()`.',
          'For explicit control, `java.util.concurrent.locks.ReentrantLock` allows the same thread to re-acquire a lock it already owns (always unlock inside a `finally` block so exceptions never leak locks!), `Semaphore` uses `acquire()`/`release()`, and `Condition` objects bind directly to a `Lock` via `newCondition()` with `await()`/`signal()`.',
        ],
      },
      {
        heading: '4. Alternative Approaches Without Manual Locks (§7.5)',
        paragraphs: [
          'Because manual locking risks deadlock, priority inversion, and subtle races, modern compilers and languages explore three lock-avoiding strategies:',
        ],
        bullets: [
          {
            term: 'Transactional Memory (STM & HTM)',
            text: 'Borrows database ACID intuition: wrap shared reads/writes in an atomic transaction block without manual locks. If a conflict occurs, the runtime (STM) or CPU hardware (HTM) rolls back and retries automatically—eliminating lock-based deadlock.',
          },
          {
            term: 'OpenMP `#pragma omp critical`',
            text: 'Lets C/C++ programmers mark a shared update block with a single directive; the compiler inserts the underlying mutex lock/unlock automatically.',
          },
          {
            term: 'Functional Programming Languages (Erlang, Scala)',
            text: 'Make data structures immutable by default: once created, values never mutate in place. Without shared mutable state, race conditions and lock deadlocks disappear by design.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Trace: POSIX Condition Variable Wake-Up Cycle & Java Entry vs. Wait Set',
    walkthroughSteps: [
      {
        tag: 'Step 1',
        line: 'Thread A locks mutex `m` (`pthread_mutex_lock(&m)`), tests `while (!ready)`, sees `ready == 0`, and calls `pthread_cond_wait(&c, &m)`.',
        why: 'Atomically unlocking `m` as Thread A sleeps is essential; otherwise Thread B could never acquire `m` to set `ready = 1`!',
      },
      {
        tag: 'Step 2',
        line: 'Thread B acquires `m`, sets `ready = 1`, calls `pthread_cond_signal(&c)`, and unlocks `m`.',
        why: 'Thread B notifies Thread A and releases ownership of `m`.',
      },
      {
        tag: 'Step 3',
        line: 'Thread A wakes up inside `pthread_cond_wait()`, automatically re-acquires `m`, and loops back to `while (!ready)`.',
        why: 'Using `while` instead of `if` ensures safety if another thread stole the item first or a spurious wake-up occurred.',
      },
      {
        tag: 'Step 4',
        line: 'In Java’s equivalent `synchronized` monitor: threads waiting for the object lock sit in the Entry Set; threads waiting on `wait()` sit in the Wait Set.',
        why: 'Always match `synchronized` + `wait()/notify()` OR `ReentrantLock` + `finally { lock.unlock(); }` + `Condition.await()`.',
        isAnswer: true,
      },
    ],
  },
];
