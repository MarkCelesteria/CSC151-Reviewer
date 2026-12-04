export const COMPARISON_CELL_EXAMPLES: Record<string, Record<number, Record<number, string>>> = {
  'cmp-interrupt-trap': {
    0: {
      1: 'Your NVMe SSD finishes reading a 4 KB block into RAM and asserts a PCIe interrupt pin to notify the OS kernel.',
      2: 'A C program executes `read(fd, buf, 64)` or divides by zero (`x / 0`), immediately causing the CPU itself to trap.',
    },
    1: {
      1: 'A keyboard press arrives while your browser is midway through rendering JavaScript—unrelated to the instruction on the CPU.',
      2: 'A null-pointer dereference fault happens strictly on the exact `MOV` instruction trying to read address `0x0`.',
    },
    2: {
      1: 'An x86 kernel temporarily masks IRQ 32–255 during a spinlock, while vector 2 (NMI) cannot be masked off on ECC RAM failure.',
      2: 'Linux `syscall` (trap vector) intentionally requests kernel service even though nothing broke.',
    },
  },
  'cmp-multiprog-multitask': {
    0: {
      1: 'Nightly payroll batch server starts Job B whenever Job A waits for a slow tape/disk backup so the CPU stays at 98% busy.',
      2: 'Your laptop swaps between Spotify, VS Code, and Chrome every few milliseconds so typing feels instant.',
    },
    1: {
      1: 'Job A only releases the CPU when it hits `read()` on a database file.',
      2: 'Even if a buggy C++ loop never does I/O, the 4 ms timer tick forces a context switch to keep the desktop responsive.',
    },
  },
  'cmp-virt-emu': {
    0: {
      1: 'Running Ubuntu x86_64 inside VMware/KVM on an Intel x86_64 host—guest instructions execute straight on silicon.',
      2: 'Apple Rosetta translating PowerPC instructions into x86 instructions (or x86 to Apple Silicon M1 ARM) binary-by-binary.',
    },
    1: {
      1: 'Cloud servers achieve ~95–99% native throughput inside Linux KVM virtual machines.',
      2: 'Playing a Nintendo Switch ARM game inside an x86 PC emulator runs slower due to constant dynamic binary translation.',
    },
  },
  'cmp-policy-mechanism': {
    0: {
      1: 'Adding a programmable hardware timer that fires an interrupt every 1 ms (a fixed mechanism).',
      2: 'Choosing to preempt user threads every 20 ms for UI tasks or give real-time audio top priority (a policy decision).',
    },
    2: {
      1: 'POSIX `open()`/`read()`/`pthread_create()` C code compiles cleanly on both Linux and macOS.',
      2: 'A compiled Linux ELF binary fails to execute natively on Windows PE even on the exact same x86 CPU because ABIs differ.',
    },
  },
  'cmp-kernel-archs': {
    0: {
      1: 'Linux places ext4 file system, TCP/IP networking, and NVMe drivers in one shared ring-0 kernel address space.',
      2: 'Mach microkernel moves file servers and device drivers out into ordinary user-space processes.',
      3: 'Inserting `nvidia.ko` or USB drivers at runtime via `insmod` loads directly into ring-0 without message-passing IPC.',
    },
    2: {
      1: 'A null-pointer bug inside an old monolithic kernel driver triggers an immediate kernel panic crashing the whole OS.',
      2: 'If a user-space network server crashes in QNX microkernel, a supervisor restarts that server without rebooting.',
      3: 'Loading/unloading a filesystem module with `modprobe`/`rmmod` adapts a running Linux server without kernel recompilation.',
    },
  },
  'cmp-dbg-tools': {
    0: {
      1: 'Segfaulting C binary leaves a `core` file containing its heap and call stack for post-crash analysis in `gdb`.',
      2: 'When Linux kernel panics while writing to ext4, `kdump` writes kernel RAM to a dedicated raw partition cleanly.',
    },
    1: {
      1: 'Running `strace ls` prints every `openat()`, `getdents64()`, and `write()` syscall the command invokes.',
      2: 'Using eBPF/BCC `execsnoop` monitors every `execve()` across all running containers in production with near-zero overhead.',
    },
  },
  'cmp-fork-exec': {
    0: {
      1: 'Shell calls `fork()`, spawning an identical child shell with `pid == 0` ready to redirect `stdout` to a file.',
      2: 'Child then calls `execlp("/bin/ls", "ls", NULL)`, replacing the cloned shell code cleanly with `/bin/ls`.',
    },
    2: {
      1: 'Buggy server spawns worker children with `fork()`, they finish (`exit(0)`), and accumulate as `Z` (defunct) in `ps` because parent forgot `wait()`.',
      2: 'A background download daemon continues working cleanly after your terminal parent exits; Linux re-parents it to `systemd` (PID 1).',
    },
  },
  'cmp-shm-msg': {
    0: {
      1: 'Video decoder maps a 4K frame buffer once with `shm_open` + `mmap`, then writes 60 FPS pixels without calling the kernel again.',
      2: 'A microservice sends small 128-byte status JSON packets via kernel `msgsnd`/`msgrcv` or Mach ports.',
    },
    1: {
      1: 'Because both processes share raw RAM pointers, modifying shared indexes without careful ordering risks tearing partial reads.',
      2: 'Kernel message passing copies isolated payloads so one bug cannot corrupt the receiver’s private heap.',
    },
  },
  'cmp-pipes': {
    0: {
      1: 'Shell pipeline `cat log.txt | grep ERROR` calls `pipe()` before `fork()`, connecting parent stdout to child stdin anonymously.',
      2: 'Calling `mkfifo /tmp/sensor_pipe` lets an independent Python logger read lines written by an unrelated C daemon.',
    },
    1: {
      1: 'Once `cat` and `grep` close their descriptors, the kernel frees the ordinary pipe immediately.',
      2: '`/tmp/sensor_pipe` stays visible in `ls -l` even after both processes exit until `unlink` / `rm` removes it.',
    },
  },
  'cmp-conc-par': {
    0: {
      1: 'On a single-core microcontroller, an OS juggles UI button scanning and sensor logging rapidly so both progress concurrently.',
      2: 'On a 4-core CPU, four threads literally execute matrix multiplications at the exact same nanosecond on Cores 0–3.',
    },
    1: {
      1: 'Summing a 4-million-element array by giving 1M items to each of 4 threads running the identical loop.',
      2: 'Game engine assigns Thread 1 to physics, Thread 2 to audio mixing, and Thread 3 to AI pathfinding simultaneously.',
    },
  },
  'cmp-thread-models': {
    1: {
      1: 'In early Green Threads (Many-to-One), one thread calling a blocking `read()` stalls every UI animation thread in the entire JVM.',
      2: 'In Linux/Windows (One-to-One), Thread 1 blocking on slow disk I/O leaves Threads 2 and 3 running normally on other cores.',
      3: 'In Many-to-Many, if 100 user tasks stall, only blocked kernel LWPs wait while remaining kernel LWPs keep servicing ready tasks.',
    },
  },
  'cmp-cancel-fork': {
    0: {
      1: 'Pressing instant abort kills a thread mid-`malloc()`, potentially leaking heap metadata locks permanently.',
      2: 'Java `thread.interrupt()` or Pthreads deferred `pthread_cancel()` sets a flag checked cleanly at `pthread_testcancel()` after unlocking.',
    },
  },
  'cmp-sched-disp': {
    0: {
      1: 'Scheduler scans the ready queue red-black tree or SRTF list and chooses P2 as having the smallest key.',
      2: 'Dispatcher saves P1’s registers into P1’s PCB, switches page tables/mode bit, and jumps CPU PC to P2.',
    },
    1: {
      1: 'Classic non-preemptive SJF waits peacefully until P1 finishes or calls `read()` even if a 1 ms job P2 arrived.',
      2: 'Preemptive SRTF cuts P1 off mid-burst the moment a shorter job P2 enters the ready queue.',
    },
  },
  'cmp-fcfs-sjf-srtf-rr': {
    0: {
      2: 'If P1 (BT=24) arrives first at t=0 followed by P2 (BT=3) and P3 (BT=3), FCFS traps P2 & P3 into 24 & 27 tick waits.',
      3: 'Running P1 (BT=8) gets interrupted at t=1 by P2 (BT=4) in SRTF because 4 < 7 remaining.',
      4: 'Typing in an IDE while video encodes stays snappy under Round Robin q=4 because keystrokes wait at most one round.',
    },
  },
  'cmp-mlq-mlfq': {
    0: {
      1: 'Interactive SSH jobs always go into Queue 1; batch nightly backups always stay in Queue 3 permanently.',
      2: 'A new compilation process starts in Q0 (q=8ms); once it exceeds 8 ms and 16 ms without blocking, it drops to batch Q2.',
    },
    1: {
      1: 'If foreground interactive traffic stays at 100%, static-priority batch Queue 3 never executes unless fixed slices exist.',
      2: 'In MLFQ, a CPU job sitting in Q2 for > 5 seconds gets boosted back up to Q0 by aging so it never starves.',
    },
  },
  'cmp-rm-edf': {
    0: {
      1: 'Motor control running every 20 ms gets permanently higher static priority than telemetry running every 100 ms.',
      2: 'If telemetry’s next deadline is 5 ms away while motor control’s deadline is 18 ms away, EDF runs telemetry right now.',
    },
    1: {
      1: 'Two tasks with utilization U1+U2 = 90% fail RM’s 82.8% safe bound test and miss deadlines statically.',
      2: 'EDF cleanly schedules that same 90% utilization workload without missing any deadline as long as total U ≤ 100%.',
    },
  },
  'cmp-mutex-semaphore-monitor': {
    0: {
      1: 'Thread 1 acquires `lock` before inserting into a linked list and is the only thread allowed to call `release()`.',
      2: 'Initializer sets `sem = 5` for 5 database connections; any thread finishing returns a permit via `signal(sem)`.',
      3: 'A `BoundedBuffer` class declares `put()` and `get()` inside a monitor so the compiler inserts entry locks automatically.',
    },
    2: {
      1: 'Spinning on a single-core CPU wastes the whole quantum waiting for a preempted lock holder that cannot run yet.',
      2: 'Calling `wait(mutex)` before `wait(empty)` in a full Bounded Buffer locks out the consumer forever.',
      3: 'Calling `cond.signal()` before any consumer executes `cond.wait()` silently loses that wakeup pulse.',
    },
  },
  'cmp-monitor-signaling': {
    1: {
      1: 'Waiter executes `if (empty) notEmpty.wait();` and assumes an item is guaranteed present the instant it resumes.',
      2: 'Waiter uses `while (count == 0) cond.await();` because another fast thread might consume the item before waiter runs.',
    },
  },
  'cmp-liveness-hazards': {
    0: {
      1: 'P1 holds `mutex` and blocks on `wait(empty)` while P2 holds nothing but needs `mutex` to increment `empty`.',
      2: 'With LIFO semaphore wakeups, newly arriving threads continuously steal the lock ahead of a thread at the bottom.',
      3: 'Mars Pathfinder watchdog rebooted when low-priority meteorological thread held a bus mutex preempted by comms tasks.',
    },
  },
  'cmp-classic-sync-os': {
    0: {
      1: 'Two worker threads inside one C process share a global `sem_t jobs;` initialized via `sem_init(&jobs, 0, 0)`.',
      2: 'Two separate daemon programs attach by name via `sem_open("/db_gate", O_CREAT, 0666, 1)` without sharing parent memory.',
    },
    2: {
      1: 'In Java, forgetting `lock.unlock()` inside `finally` leaves every waiting thread deadlocked after an exception.',
      2: 'Using `atomic { balance += 50; }`, two conflicting threads roll back and automatically retry if cache lines collide.',
    },
  },
};
