import { McqQuestion, TopicId } from '../types/exam';

export interface ChapterUnitMeta {
  chapterShort: string;
  chapterTitle: string;
  unitShort: string;
  unitTitle: string;
}

export const CHAPTER_META: Record<TopicId, ChapterUnitMeta> = {
  ch1: {
    chapterShort: 'Ch 1',
    chapterTitle: 'Ch 1 · OS Introduction',
    unitShort: 'Topic 1 · Unit 1',
    unitTitle: 'OS Foundations',
  },
  ch2: {
    chapterShort: 'Ch 2',
    chapterTitle: 'Ch 2 · OS Structures',
    unitShort: 'Topic 1 · Unit 1',
    unitTitle: 'OS Foundations',
  },
  ch3: {
    chapterShort: 'Ch 3',
    chapterTitle: 'Ch 3 · Processes & IPC',
    unitShort: 'Topic 2.1 · Unit 2',
    unitTitle: 'Processes, Threads & Concurrency',
  },
  ch4: {
    chapterShort: 'Ch 4',
    chapterTitle: 'Ch 4 · Threads & Concurrency',
    unitShort: 'Topic 2.1 · Unit 2',
    unitTitle: 'Processes, Threads & Concurrency',
  },
  ch5: {
    chapterShort: 'Ch 5',
    chapterTitle: 'Ch 5 · CPU Scheduling',
    unitShort: 'Topic 3 · Unit 3',
    unitTitle: 'CPU Scheduling',
  },
  ch6: {
    chapterShort: 'Ch 6',
    chapterTitle: 'Ch 6 · Synchronization Tools',
    unitShort: 'Topic 2.2 · Unit 2',
    unitTitle: 'Process Synchronization',
  },
  ch7: {
    chapterShort: 'Ch 7',
    chapterTitle: 'Ch 7 · Synchronization Examples',
    unitShort: 'Topic 2.2 · Unit 2',
    unitTitle: 'Process Synchronization',
  },
};

export const TOPIC_LABELS: Record<TopicId, string> = {
  ch1: 'Ch 1 · OS Introduction (Topic 1 / Unit 1)',
  ch2: 'Ch 2 · OS Structures (Topic 1 / Unit 1)',
  ch3: 'Ch 3 · Processes & IPC (Topic 2.1 / Unit 2)',
  ch4: 'Ch 4 · Threads & Concurrency (Topic 2.1 / Unit 2)',
  ch5: 'Ch 5 · CPU Scheduling (Topic 3 / Unit 3)',
  ch6: 'Ch 6 · Synchronization Tools (Topic 2.2 / Unit 2)',
  ch7: 'Ch 7 · Synchronization Examples (Topic 2.2 / Unit 2)',
};

export const MCQ_BANK: McqQuestion[] = [
  /* ================= Chapter 1 · Introduction (10 MCQs) ================= */
  {
    id: 'ch1-q1',
    topic: 'ch1',
    subtopic: 'Interrupts vs Traps',
    question:
      'Which statement accurately distinguishes a hardware interrupt from a software trap (exception)?',
    options: [
      'A hardware interrupt is asynchronous from a device; a trap is synchronous from an instruction or error.',
      'A hardware interrupt executes inside user space; a trap clears the firmware interrupt vector table.',
      'A hardware interrupt is raised synchronously by a C call; a trap arrives asynchronously from disk DMA.',
      'A hardware interrupt disables memory protection; a trap switches the CPU permanently into user mode.',
    ],
    correctIndex: 0,
    explanation:
      'In OSC Ch 1 (§1.2.1), devices assert asynchronous hardware interrupts via the interrupt controller, whereas traps/exceptions are synchronous events caused by software errors (e.g., division by zero) or explicit system-call requests.',
  },
  {
    id: 'ch1-q2',
    topic: 'ch1',
    subtopic: 'Interrupt Vectors',
    question:
      'On an Intel processor architecture described in OSC Ch 1, how are interrupt vector numbers 0–31 and 32–255 partitioned?',
    options: [
      'Vectors 0–31 serve nonmaskable critical errors; vectors 32–255 handle maskable device interrupts.',
      'Vectors 0–31 handle maskable network and USB requests; vectors 32–255 hold user signal callbacks.',
      'Vectors 0–31 hold virtual page-table bases; vectors 32–255 dispatch nonmaskable hardware traps.',
      'Vectors 0–31 serve user-mode library wrappers; vectors 32–255 run BIOS and UEFI startup diagnostics.',
    ],
    correctIndex: 0,
    explanation:
      'Silberschatz Ch 1 notes that Intel reserves vectors 0–31 for nonmaskable interrupts and critical exception conditions, while 32–255 serve maskable device interrupts.',
  },
  {
    id: 'ch1-q3',
    topic: 'ch1',
    subtopic: 'Storage Hierarchy & DMA',
    question:
      'Why does Direct Memory Access (DMA) improve I/O efficiency compared with programmed interrupt-driven I/O for large transfers?',
    options: [
      'The controller moves a whole block directly to memory and raises only one interrupt per block.',
      'The CPU bypasses DRAM entirely and copies each byte straight from disk sectors into integer registers.',
      'The controller caches dirty pages in L1 SRAM so the OS never allocates buffers in DRAM.',
      'The CPU polls each byte across the PCIe bus without registering an interrupt handler.',
    ],
    correctIndex: 0,
    explanation:
      'DMA lets the device controller move whole data blocks directly between buffer storage and DRAM without CPU intervention, interrupting the CPU only once per block instead of once per byte.',
  },
  {
    id: 'ch1-q4',
    topic: 'ch1',
    subtopic: 'Storage Hierarchy',
    question:
      'Ordered strictly from fastest access time (and smallest typical capacity) to slowest, which storage hierarchy is correct?',
    options: [
      'CPU registers → SRAM cache → main memory (DRAM) → SSD → magnetic hard disk → tape.',
      'SRAM cache → CPU registers → main memory (DRAM) → magnetic hard disk → SSD → tape.',
      'CPU registers → main memory (DRAM) → SRAM cache → SSD → magnetic tape → hard disk.',
      'CPU registers → SRAM cache → SSD → main memory (DRAM) → magnetic hard disk → tape.',
    ],
    correctIndex: 0,
    explanation:
      'OSC Fig 1.6 Storage-Device Hierarchy orders registers (fastest), SRAM cache, DRAM main memory, NVM/SSD, magnetic HDD, optical disk, and magnetic tape (slowest).',
  },
  {
    id: 'ch1-q5',
    topic: 'ch1',
    subtopic: 'Multiprogramming vs Multitasking',
    question:
      'What is the key behavioral difference between batch multiprogramming and interactive multitasking (time sharing)?',
    options: [
      'Multiprogramming switches when a job waits for I/O; multitasking switches frequently via timer interrupts.',
      'Multiprogramming keeps one job in RAM; multitasking avoids context switching by assigning one core per user.',
      'Multiprogramming needs asymmetric hardware; multitasking runs solely on single-user microcontrollers.',
      'Multiprogramming targets sub-second keystrokes; multitasking forces jobs to run without ready queues.',
    ],
    correctIndex: 0,
    explanation:
      'Multiprogramming increases CPU utilization by keeping multiple jobs in memory and switching when one waits for I/O. Multitasking extends this by switching frequently enough (via timer) for direct user interaction.',
  },
  {
    id: 'ch1-q6',
    topic: 'ch1',
    subtopic: 'Dual-Mode Operation & Timer',
    question:
      'When the hardware mode bit equals 0 in a dual-mode CPU architecture, what execution capability is active?',
    options: [
      'Kernel mode is active, enabling privileged instructions and timer updates.',
      'User mode is active, restricting execution strictly to unprivileged arithmetic.',
      'DMA bypass mode is active, preventing kernel vectors from catching page faults.',
      'Trap-masking mode is active, pausing all ready processes until debugger attach.',
    ],
    correctIndex: 0,
    explanation:
      'In Silberschatz §1.5.1, mode bit 0 denotes kernel mode (privileged) and mode bit 1 denotes user mode (unprivileged). Attempting a privileged instruction in user mode traps to the OS as illegal.',
  },
  {
    id: 'ch1-q7',
    topic: 'ch1',
    subtopic: 'Multiprocessor & Clustered Systems',
    question:
      'In symmetric multiprocessing (SMP) versus asymmetric hot-standby clustering, which pairing is accurate?',
    options: [
      'SMP peers share memory; asymmetric clustering keeps one standby host watching an active node.',
      'SMP assigns one master CPU to schedule tasks; asymmetric clustering runs jobs on every node at once.',
      'SMP links CPUs strictly over Ethernet SANs; asymmetric clustering shares private L1 caches coherently.',
      'SMP runs an independent OS kernel per core; asymmetric clustering forbids shared disk storage.',
    ],
    correctIndex: 0,
    explanation:
      'SMP gives each processor peer status sharing physical memory under one OS instance (§1.3.2). Asymmetric clustering keeps one machine in hot-standby monitoring mode to take over if the active server fails (§1.3.3).',
  },
  {
    id: 'ch1-q8',
    topic: 'ch1',
    subtopic: 'Virtualization vs Emulation',
    question:
      'How does native virtualization differ from CPU instruction emulation (such as Apple Rosetta)?',
    options: [
      'Virtualization runs code built for the host ISA; emulation translates across differing ISAs.',
      'Virtualization interprets every guest opcode in user space; emulation runs foreign code on bare metal.',
      'Virtualization works without any VMM hypervisor; emulation requires Intel VT-x or AMD-V rings.',
      'Virtualization converts ELF binaries to PE format; emulation swaps the kernel scheduler for green threads.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §1.10.2 contrasts emulation (needed when source and target CPUs differ, e.g., PowerPC to x86, incurring heavy translation cost) with virtualization (guest OS natively compiled for the same host CPU under a VMM).',
  },
  {
    id: 'ch1-q9',
    topic: 'ch1',
    subtopic: 'Kernel Data Structures',
    question:
      'Why does the Linux kernel store virtual-memory area descriptors and CPU scheduler runqueues using balanced binary search trees (such as red-black trees)?',
    options: [
      'Balanced trees guarantee O(lg N) worst-case lookup, insert, and delete.',
      'Balanced trees avoid dynamic pointers and preserve strict FIFO queue order.',
      'Balanced trees store one bit per frame so bitmaps fit in integer registers.',
      'Balanced trees prevent cache invalidation across NUMA nodes without locking.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §1.9 notes that balanced binary search trees (specifically red-black trees in Linux) keep depth logarithmic so lookups/inserts stay O(lg N) rather than degrading to O(N).',
  },
  {
    id: 'ch1-q10',
    topic: 'ch1',
    subtopic: 'Security & Privilege Escalation',
    question:
      'In UNIX/Linux systems, how does the setuid attribute enable a regular user to temporarily run a privileged utility such as changing a password?',
    options: [
      'It sets the process effective UID to the file owner while keeping its real UID unchanged.',
      'It rewrites /etc/passwd permanently so every future login shell inherits root UID 0.',
      'It disables the hardware mode-bit check for all threads sharing the same session group.',
      'It loads the executable directly into kernel ring 0 as a driver module without traps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §1.8 explains that when a program with the setuid bit set executes, its effective UID becomes the owner of the file (often root) rather than the launching user’s real UID.',
  },

  /* ================= Chapter 2 · OS Structures (10 MCQs) ================= */
  {
    id: 'ch2-q1',
    topic: 'ch2',
    subtopic: 'OS Services',
    question:
      'Which triad of operating-system services exists specifically to ensure efficient operation of the system itself rather than direct user convenience?',
    options: [
      'Resource allocation, logging, and protection/security.',
      'User interface, program execution, and file manipulation.',
      'Command interpretation, error checks, and communication.',
      'Batch spooling, window compositing, and text formatting.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.1 splits OS services into user-facing services (UI, program execution, I/O, file system, comms, error detection) and system-efficiency services (resource allocation, accounting/logging, protection and security).',
  },
  {
    id: 'ch2-q2',
    topic: 'ch2',
    subtopic: 'API vs System Call',
    question:
      'Why do application programmers typically invoke a standard API (such as POSIX libc or Windows API) instead of coding raw system-call traps directly?',
    options: [
      'APIs provide cross-platform portability and hide low-level trap/register details.',
      'API functions execute inside kernel mode and skip pointer checks in the syscall table.',
      'Raw system calls take zero arguments while API wrappers add variadic argument stacks.',
      'Raw system calls cannot return numeric error codes unless built as shared Windows DLLs.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.3 emphasizes two main reasons: program portability across compliant systems and hiding messy low-level trap and register details behind user-friendly wrappers.',
  },
  {
    id: 'ch2-q3',
    topic: 'ch2',
    subtopic: 'System Call Parameter Passing',
    question:
      'When a system call needs to pass more parameters than fit in CPU registers, what two mechanisms does an OS commonly use?',
    options: [
      'Passing a memory block address in a register, or pushing arguments onto the stack.',
      'Packing arguments into the 8-bit interrupt vector, or writing them to the boot sector.',
      'Spawning setuid helper workers, or writing ASCII strings to /proc status counters.',
      'Flipping the mode bit in user code, or masking interrupts while mutating global heaps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.3 lists three ways to pass parameters: (1) registers directly, (2) a block/table in memory with its address passed in a register (Linux/Solaris), and (3) pushing onto and popping off the stack.',
  },
  {
    id: 'ch2-q4',
    topic: 'ch2',
    subtopic: 'Policy vs Mechanism',
    question:
      'According to OSC design principles (§2.6.2), what is the practical benefit of separating mechanism ("how") from policy ("what")?',
    options: [
      'Policies can change later without rewriting low-level kernel enforcement mechanisms.',
      'Drivers can run in user space without ever needing message passing or pointer checks.',
      'Windows PE binaries automatically achieve full ABI compatibility on Linux ELF kernels.',
      'Bootloaders can skip loading initramfs by reading scheduling flags from CPU registers.',
    ],
    correctIndex: 0,
    explanation:
      'Separating mechanism (e.g., timer hardware enabling preemption or priority scheduling engine) from policy (e.g., how long the quantum is or who gets priority) keeps kernels flexible as workloads or goals change.',
  },
  {
    id: 'ch2-q5',
    topic: 'ch2',
    subtopic: 'Monolithic vs Microkernel',
    question:
      'What is the classic architectural trade-off when moving from a monolithic kernel to a pure microkernel (such as Mach)?',
    options: [
      'Microkernels gain modularity and isolation, at the cost of extra message-passing overhead.',
      'Microkernels pack all user services into one kernel space so kernel crashes recover easily.',
      'Monolithic kernels route every file call through two user-space switches, lowering speed.',
      'Monolithic kernels omit pointer validation on traps, whereas microkernels forbid IPC ports.',
    ],
    correctIndex: 0,
    explanation:
      'In a microkernel (§2.7.3), only minimal IPC, basic memory, and scheduling remain in kernel space; moving services to user space improves reliability/security/extensibility but adds message-passing and context-switch overhead.',
  },
  {
    id: 'ch2-q6',
    topic: 'ch2',
    subtopic: 'Loadable Kernel Modules & Hybrid Systems',
    question:
      'How do modern Linux Loadable Kernel Modules (LKMs) combine advantages of both layered/microkernel modularity and monolithic speed?',
    options: [
      'Modules load at runtime into kernel space and use direct calls without IPC overhead.',
      'Modules run isolated inside unprivileged user processes via Mach message ports.',
      'Modules require recompiling the entire kernel image whenever a USB device attaches.',
      'Modules translate Java bytecode ahead-of-time into native ARM machine instructions.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.7.4 explains that LKMs (e.g., Linux insmod/rmmod) look modular like microkernels/layers (clean interfaces, dynamic loading), yet run in kernel space via direct calls like monolithic kernels without message-passing penalty.',
  },
  {
    id: 'ch2-q7',
    topic: 'ch2',
    subtopic: 'macOS, iOS & Android Architectures',
    question:
      'Which combination accurately describes the kernel architecture of macOS/iOS (Darwin) versus Android?',
    options: [
      'Darwin merges Mach, BSD, and I/O Kit in kernel space; Android pairs modified Linux with Binder and ART.',
      'Darwin runs as a pure user-space microkernel; Android relies on the Windows NT kernel and ALPC ports.',
      'Darwin replaces BSD APIs with Windows Pico processes; Android builds C libraries with Mach-O linkers.',
      'Darwin boots exclusively from EEPROM flash; Android runs Java apps solely via JIT without AOT code.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.7.5 details Darwin (Mach microkernel + BSD subsystem + I/O Kit/kexts integrated in a single kernel address space) and Android (modified Linux kernel + HAL + Binder IPC + Bionic + ART AOT native compilation).',
  },
  {
    id: 'ch2-q8',
    topic: 'ch2',
    subtopic: 'Linkers, Loaders & Object Formats',
    question:
      'Why does dynamically linked code (e.g., libc.so or kernel32.dll) avoid bloating every executable binary on disk and in memory?',
    options: [
      'Stubs resolve shared routines at load or run time so processes share one copy.',
      'Static linkers drop function prologues and store arguments in the MBR partition.',
      'Relocatable object files execute inside CPU registers without virtual addresses.',
      'An ABI wrapper translates Mach-O instructions to ASCII scripts before ELF loading.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.4 explains that dynamic linking (DLLs / shared libraries) defers linking until load or run time and lets multiple processes share one copy of the library code in memory.',
  },
  {
    id: 'ch2-q9',
    topic: 'ch2',
    subtopic: 'System Boot Sequence',
    question:
      'In a standard Linux boot sequence (UEFI + GRUB), what role does initramfs play before the real root file system is mounted?',
    options: [
      'It supplies a temporary in-memory root with drivers to mount the real root disk.',
      'It writes user crash core dumps into raw swap space whenever a panic happens.',
      'It replaces UEFI firmware so the motherboard skips power-on self-test hardware init.',
      'It operates as the user-space systemd daemon that launches graphical login shells.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.9 describes how GRUB loads both the compressed kernel (vmlinuz) and initramfs into memory; the kernel uses initramfs to load storage drivers before mounting the actual root file system and starting systemd.',
  },
  {
    id: 'ch2-q10',
    topic: 'ch2',
    subtopic: 'Debugging & Tracing',
    question:
      'Which Linux tool uses user-space system-call interposition to trace every system call a single command makes, versus sampling/instrumenting kernel events with minimal overhead?',
    options: [
      'strace records a process’s system calls; eBPF/BCC attaches live kernel probes.',
      'core dump captures live packets with tcpdump; gdb boots the UEFI firmware loader.',
      'insmod reads CPU metrics from /proc; strace compiles relocatable ELF objects.',
      'iostat logs user-space heap allocations; vmstat injects hardware traps into apps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §2.10 contrasts per-process system-call tracing (strace) and dynamic kernel tracing/performance tools like DTrace and Linux BCC/eBPF.',
  },

  /* ================= Chapter 3 · Processes & IPC (10 MCQs) ================= */
  {
    id: 'ch3-q1',
    topic: 'ch3',
    subtopic: 'Process Memory Layout',
    question:
      'Inside a process’s virtual address space, which two dynamic sections grow toward one another across unused address space?',
    options: [
      'The heap grows upward toward higher addresses while the stack grows downward.',
      'The text segment grows upward while global variables in data grow downward.',
      'The process control block grows upward while interrupt vectors grow downward.',
      'The BSS segment expands downward into argv while code pages shrink upward.',
    ],
    correctIndex: 0,
    explanation:
      'OSC Fig 3.1 shows text (code) and data fixed at the bottom, while the heap (dynamic malloc/new allocations) grows upward and the call stack grows downward.',
  },
  {
    id: 'ch3-q2',
    topic: 'ch3',
    subtopic: 'Process States',
    question:
      'When a process blocked on disk read() receives its completion interrupt from the disk controller, which state transition occurs immediately?',
    options: [
      'Waiting → Ready (enters ready queue for CPU dispatch).',
      'Waiting → Running (registers are restored straight to CPU).',
      'Waiting → New (long-term scheduler reloads it from disk).',
      'Running → Waiting (stays blocked until its slice ends).',
    ],
    correctIndex: 0,
    explanation:
      'OSC Fig 3.2 strictly enforces Waiting → Ready on I/O or event completion; a process can never jump straight from Waiting to Running because the CPU scheduler must dispatch it from Ready.',
  },
  {
    id: 'ch3-q3',
    topic: 'ch3',
    subtopic: 'PCB & Context Switch',
    question:
      'Which statement accurately characterizes a CPU context switch between two processes?',
    options: [
      'It saves current state to its PCB and loads the next PCB; it is pure overhead.',
      'It runs in user mode while reusing the outgoing process’s heap and global pages.',
      'It cuts dispatch latency to zero if both processes share the same effective UID.',
      'It leaves the outgoing program counter untouched so registers never need reloading.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.2.3 defines context switching as saving old process state into its PCB and reloading new process state from its PCB; the system does no useful user work during this time.',
  },
  {
    id: 'ch3-q4',
    topic: 'ch3',
    subtopic: 'fork(), exec(), wait(), exit()',
    question:
      'In UNIX/POSIX process creation, what is the return value behavior of fork() and the typical effect of calling execlp() right after?',
    options: [
      'fork() returns 0 to child and child PID to parent; execlp() replaces memory and does not return.',
      'fork() returns parent PID to child and 0 to parent; execlp() returns 0 to continue the next line.',
      'fork() shares writable global variables by default; execlp() spawns a sibling before wait().',
      'fork() creates only a new stack inside the parent; execlp() passes an exit code straight to systemd.',
    ],
    correctIndex: 0,
    explanation:
      'fork() returns 0 to the newly created child and the child’s positive PID to the parent. Calling exec() overwrites the process’s address space with the new program, never returning unless an error occurs.',
  },
  {
    id: 'ch3-q5',
    topic: 'ch3',
    subtopic: 'Zombie vs Orphan Processes',
    question:
      'How does a zombie process differ from an orphan process in UNIX/Linux?',
    options: [
      'A zombie exited before parent wait(); an orphan keeps running and is adopted by PID 1.',
      'A zombie keeps running after its parent dies; an orphan exited and keeps heap memory.',
      'A zombie can never be reaped by wait(); an orphan triggers cascading child termination.',
      'A zombie has no process-table entry; an orphan stays permanently in Waiting for I/O.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.3.2 defines a zombie as a terminated process whose parent hasn’t yet invoked wait() (so its process-table entry remains to hold exit status), whereas an orphan is a living child whose parent terminated, reassigned to init/systemd (PID 1).',
  },
  {
    id: 'ch3-q6',
    topic: 'ch3',
    subtopic: 'fork() Process Count',
    question:
      'Suppose a C program executes: fork(); fork(); fork(); with no conditional checks around any fork() call. How many processes exist afterward (including the original parent)?',
    options: [
      '8 total processes (1 parent + 7 children).',
      '6 total processes (1 parent + 5 children).',
      '4 total processes (1 parent + 3 children).',
      '7 total processes (1 parent + 6 children).',
    ],
    correctIndex: 0,
    explanation:
      'Each unconditional fork() doubles the number of active processes: 1 → 2 → 4 → 8 = 2^3 total processes (2^3 − 1 = 7 children).',
  },
  {
    id: 'ch3-q7',
    topic: 'ch3',
    subtopic: 'IPC: Shared Memory vs Message Passing',
    question:
      'Why is shared-memory IPC generally faster for large, frequent data exchanges on one machine than kernel-mediated message passing?',
    options: [
      'After setup, reads and writes happen at memory speed with no kernel traps per transfer.',
      'Shared memory enforces hardware mutual exclusion automatically without synchronization.',
      'Shared memory compresses buffers in L1 cache while messages flush packets to disk.',
      'Message passing cannot run on one host without routing across 127.0.0.1 TCP sockets.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.4 explains that shared memory needs kernel help only to establish the shared segment; subsequent accesses are routine memory reads/writes, whereas message passing typically incurs system-call and kernel-copy overhead per message.',
  },
  {
    id: 'ch3-q8',
    topic: 'ch3',
    subtopic: 'Circular Bounded Buffer',
    question:
      'In OSC’s circular bounded-buffer array of size BUFFER_SIZE = 6 (with in == out for Empty and (in + 1) % 6 == out for Full), what is the maximum number of items the buffer can hold simultaneously?',
    options: [
      '5 items (one slot stays free to tell Full from Empty).',
      '6 items (all slots fill when in wraps around to out).',
      '4 items (two sentinel slots protect producer and consumer).',
      '7 items (an extra kernel ring holds the overflow item).',
    ],
    correctIndex: 0,
    explanation:
      'Because in == out signifies empty, leaving one slot unused lets (in + 1) % BUFFER_SIZE == out unambiguously mean full, giving a capacity of BUFFER_SIZE − 1 = 5 items.',
  },
  {
    id: 'ch3-q9',
    topic: 'ch3',
    subtopic: 'Pipes: Ordinary vs Named (FIFO)',
    question:
      'Which comparison between UNIX ordinary pipes and named pipes (FIFOs) is accurate?',
    options: [
      'Ordinary pipes require parent-child ancestry and close on exit; FIFOs link unrelated processes.',
      'Ordinary pipes are full-duplex over TCP; FIFOs work strictly between parent and child tasks.',
      'Ordinary pipes persist on disk after reboot; FIFOs exist only in registers during fork().',
      'Ordinary pipes allow bidirectional concurrent writes on one fd; FIFOs support only kernel threads.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.7.4 notes UNIX ordinary pipes require producer-consumer relationships (typically parent-child) and cease when both ends close, while UNIX FIFOs have file-system names, allow unrelated processes on the same machine, and outlive their creators.',
  },
  {
    id: 'ch3-q10',
    topic: 'ch3',
    subtopic: 'Sockets & RPC',
    question:
      'During Remote Procedure Calls (RPC), why must stubs perform parameter marshaling with a format such as XDR (External Data Representation)?',
    options: [
      'To pack arguments in neutral byte order, resolving endianness differences.',
      'To run client and server inside one shared memory map via shm_open().',
      'To replace ports under 1024 with dynamic UDP matchmaker broadcasts.',
      'To guarantee exact-once delivery without acknowledgments or timestamps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §3.8.2 explains that client/server machines may represent integers/floats differently (big-endian vs little-endian), so RPC stubs marshal parameters into a neutral XDR representation before network transmission.',
  },

  /* ================= Chapter 4 · Threads & Concurrency (10 MCQs) ================= */
  {
    id: 'ch4-q1',
    topic: 'ch4',
    subtopic: 'Thread Private vs Shared State',
    question:
      'Which set of resources belongs privately to each individual thread rather than being shared among sibling threads of the same process?',
    options: [
      'Thread ID, program counter, register set, and stack.',
      'Code section, global data, heap, and open files.',
      'Malloc buffers, signal handlers, globals, and env.',
      'Mmap regions, page tables, and working directory.',
    ],
    correctIndex: 0,
    explanation:
      'OSC Fig 4.1 explicitly separates per-thread state (thread ID, program counter, register set, stack) from process-wide shared state (code, data, files).',
  },
  {
    id: 'ch4-q2',
    topic: 'ch4',
    subtopic: 'Concurrency vs Parallelism',
    question:
      'How does concurrency differ from parallelism on computer hardware?',
    options: [
      'Concurrency lets tasks make interleaved progress; parallelism runs tasks simultaneously across cores.',
      'Concurrency needs at least two physical cores; parallelism interleaves slices on one hardware thread.',
      'Concurrency splits code into distinct tasks; parallelism maps user threads strictly via Many-to-One.',
      'Concurrency guarantees linear N× speedup; parallelism degrades whenever serial fraction S nears zero.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.2 distinguishes concurrency (supporting more than one task making progress via time slicing on one or more cores) from parallelism (truly simultaneous execution on multiple cores).',
  },
  {
    id: 'ch4-q3',
    topic: 'ch4',
    subtopic: 'Data vs Task Parallelism',
    question:
      'Splitting a 10-million-element array into four slices so four threads sum their respective slices concurrently exemplifies which form of parallelism?',
    options: [
      'Data parallelism: running the same operation across subsets of data.',
      'Task parallelism: running different independent operations across cores.',
      'Cooperative multiplexing: mapping kernel threads onto one user stack.',
      'Asymmetric multiprocessing: routing I/O interrupts to worker cores.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.2.2 contrasts data parallelism (same operation on subsets of the same data across cores) with task parallelism (distinct threads performing unique operations).',
  },
  {
    id: 'ch4-q4',
    topic: 'ch4',
    subtopic: "Amdahl's Law",
    question:
      'An application is 80% parallel and 20% serial (S = 0.20). Using Amdahl’s Law, what are the speedup with N = 4 cores and the theoretical upper limit as N → ∞?',
    options: [
      '2.5× speedup on 4 cores; 5× maximum limit.',
      '3.2× speedup on 4 cores; 8× maximum limit.',
      '2.0× speedup on 4 cores; 4× maximum limit.',
      '4.0× speedup on 4 cores; unbounded maximum limit.',
    ],
    correctIndex: 0,
    explanation:
      'Speedup ≤ 1 / (S + (1 − S)/N) = 1 / (0.20 + 0.80/4) = 1 / 0.40 = 2.5×. As N → ∞, the limit is 1 / S = 1 / 0.20 = 5×.',
  },
  {
    id: 'ch4-q5',
    topic: 'ch4',
    subtopic: 'Multithreading Models',
    question:
      'What are the two major drawbacks of the Many-to-One multithreading model?',
    options: [
      'One blocking syscall stalls the process, and threads cannot run in parallel on multicores.',
      'Thread creation costs as much as fork(), and kernel thread tables quickly overflow RAM.',
      'Every thread needs its own heap and page table, blocking shared global variables.',
      'User thread libraries cannot switch contexts without trapping to the kernel on yields.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.3.1 highlights both drawbacks of Many-to-One: (1) any blocking syscall freezes the whole process because the kernel sees only one thread, and (2) multiple user threads cannot execute in parallel across multiple cores.',
  },
  {
    id: 'ch4-q6',
    topic: 'ch4',
    subtopic: 'One-to-One vs Many-to-Many',
    question:
      'Why do Windows and Linux adopt the One-to-One threading model despite higher per-thread creation overhead than Many-to-One?',
    options: [
      'It enables multicore parallelism and keeps other threads active during blocking calls.',
      'It removes kernel thread control blocks completely from CPU scheduling.',
      'It supports unlimited user threads on chips without kernel stack RAM.',
      'It relies on scheduler activations and upcalls for every blocking read.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.3.2 states that One-to-One provides greater concurrency (other threads run during a blocking syscall) and true multicore parallelism; Linux and Windows both implement One-to-One.',
  },
  {
    id: 'ch4-q7',
    topic: 'ch4',
    subtopic: 'Implicit Threading: Pools, Fork-Join, OpenMP, GCD',
    question:
      'Which pairing correctly matches an implicit-threading technology with its execution model?',
    options: [
      'Thread pools reuse bounded workers; OpenMP marks parallel regions with #pragma directives.',
      'Thread pools spawn an unlimited kernel thread per task; GCD forbids closures on concurrent queues.',
      'OpenMP restricts tasks to user green threads; Java ForkJoinPool disables work-stealing.',
      'Apple GCD runs only on Linux ELF binaries; Windows pools block callers using fork().',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.5 covers Thread Pools (bounded pre-created threads taking queued tasks), Fork-Join (divide-and-conquer + work stealing), OpenMP (C/C++ compiler #pragma directives), and Apple GCD (blocks placed onto serial/concurrent dispatch queues).',
  },
  {
    id: 'ch4-q8',
    topic: 'ch4',
    subtopic: 'fork() & exec() in Multithreaded Programs',
    question:
      'If one thread in a multithreaded process calls fork() followed immediately by exec(), why do many UNIX systems provide a fork() variant that duplicates only the calling thread?',
    options: [
      'Since exec() replaces the entire address space immediately, copying other threads is wasted work.',
      'POSIX forbids a child process from running exec() while it shares descriptors with sibling threads.',
      'Duplicating every thread forces the parent to switch from One-to-One to Many-to-One scheduling.',
      'Child processes created by fork() keep the parent PID until exec() clears their thread stacks.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.6.1 explains the two fork() semantics: duplicate all threads vs. duplicate only the calling thread. If exec() runs immediately after fork(), copying all other threads wastes work since exec() replaces the entire process.',
  },
  {
    id: 'ch4-q9',
    topic: 'ch4',
    subtopic: 'Thread Cancellation & TLS',
    question:
      'Why is deferred thread cancellation preferred over asynchronous cancellation in production thread libraries such as Pthreads?',
    options: [
      'It terminates at safe cancellation points rather than mid-update with held locks.',
      'Asynchronous cancellation delays exit until every sibling returns from main().',
      'Deferred cancellation moves heap allocations into Thread-Local Storage safely.',
      'Asynchronous cancellation works only when signals arrive into private registers.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.6.3 notes asynchronous cancellation terminates a thread immediately even while updating shared data or holding system resources, whereas deferred cancellation checks cancellation flags safely at cancellation points.',
  },
  {
    id: 'ch4-q10',
    topic: 'ch4',
    subtopic: 'Linux clone() & Windows Threads',
    question:
      'How does the Linux clone() system call blur the traditional distinction between processes and threads?',
    options: [
      'Bitmask flags let clone() specify exactly which memory, file, and signal state two tasks share.',
      'clone() forces every new task to copy the parent address space eagerly without copy-on-write.',
      'clone() maps user coroutines onto one kernel task using hardware scheduler activations.',
      'clone() builds a Windows TEB block inside user space rather than allocating task_struct.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §4.7.2 describes Linux’s uniform task representation (task_struct): fork() calls clone() with minimal sharing, whereas pthread creation invokes clone() with CLONE_VM, CLONE_FS, CLONE_FILES, and CLONE_SIGHAND set.',
  },

  /* ================= Chapter 5 · CPU Scheduling (10 MCQs) ================= */
  {
    id: 'ch5-q1',
    topic: 'ch5',
    subtopic: 'Preemptive vs Non-Preemptive Scheduling',
    question:
      'Among the four CPU scheduling decision points in OSC §5.1.3, which two occur only under preemptive (and not strictly non-preemptive) scheduling?',
    options: [
      'Running → Ready (timer interrupt) and Waiting → Ready (I/O wake-up).',
      'Running → Waiting (blocking I/O) and Running → Terminated (exit).',
      'New → Ready (job admission) and Terminated → Orphan (parent exit).',
      'Waiting → Terminated (abort) and Idle → Running (cold bootstrap).',
    ],
    correctIndex: 0,
    explanation:
      'In OSC §5.1.3, circumstances (1) Running → Waiting and (4) Terminates are non-preemptive (process yields voluntarily). Circumstances (2) Running → Ready and (3) Waiting → Ready invoke scheduling only in preemptive kernels.',
  },
  {
    id: 'ch5-q2',
    topic: 'ch5',
    subtopic: 'Scheduling Metrics',
    question:
      'A process arrives at AT = 3, first starts on the CPU at t = 7, has CPU burst BT = 6, and finishes at CT = 18. What are its TAT, WT, and RT?',
    options: [
      'TAT = 15, WT = 9, RT = 4.',
      'TAT = 18, WT = 12, RT = 7.',
      'TAT = 15, WT = 11, RT = 4.',
      'TAT = 11, WT = 5, RT = 3.',
    ],
    correctIndex: 0,
    explanation:
      'TAT = CT − AT = 18 − 3 = 15. WT = TAT − BT = 15 − 6 = 9. RT = first CPU start − AT = 7 − 3 = 4.',
  },
  {
    id: 'ch5-q3',
    topic: 'ch5',
    subtopic: 'FCFS & Convoy Effect',
    question:
      'What causes the convoy effect in First-Come, First-Served (FCFS) scheduling?',
    options: [
      'One long CPU-bound process at the queue head delays many shorter jobs behind it.',
      'Tiny time quanta cause rapid context switches before short bursts finish.',
      'High-priority bursts continually preempt long jobs, causing permanent starvation.',
      'Timer interrupts double-count dispatch latency when the ready queue sits empty.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.3.1 illustrates the convoy effect with CPU bursts (24, 3, 3): putting the 24-tick job first raises average waiting time from 3 to 17 ticks.',
  },
  {
    id: 'ch5-q4',
    topic: 'ch5',
    subtopic: 'SJF, SRTF & Burst Prediction',
    question:
      'Given α = 0.5, previous estimate τ₀ = 10 ms, and measured bursts t₀ = 6 ms then t₁ = 4 ms, what are the exponential-averaging predictions τ₁ and τ₂?',
    options: [
      'τ₁ = 8 ms, then τ₂ = 6 ms.',
      'τ₁ = 6 ms, then τ₂ = 5 ms.',
      'τ₁ = 8 ms, then τ₂ = 4 ms.',
      'τ₁ = 7 ms, then τ₂ = 5.5 ms.',
    ],
    correctIndex: 0,
    explanation:
      'Using τ_{n+1} = α·t_n + (1 − α)·τ_n: τ₁ = 0.5(6) + 0.5(10) = 8 ms; τ₂ = 0.5(4) + 0.5(8) = 6 ms.',
  },
  {
    id: 'ch5-q5',
    topic: 'ch5',
    subtopic: 'Round Robin & Time Quantum',
    question:
      'In Round Robin scheduling, what happens if the time quantum q is chosen very small versus much larger than every process’s CPU burst?',
    options: [
      'Tiny q adds heavy context-switch overhead; huge q reduces Round Robin to FCFS.',
      'Tiny q turns Round Robin into non-preemptive SJF; huge q ends all starvation.',
      'Tiny q cuts dispatch latency to zero; huge q beats SRTF average waiting time.',
      'Tiny q doubles CPU throughput; huge q stops Waiting → Ready transitions.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.3.4 shows the classic quantum trade-off and recommends keeping roughly 80% of CPU bursts shorter than q: too small wastes CPU on switches; too large reduces RR to FCFS.',
  },
  {
    id: 'ch5-q6',
    topic: 'ch5',
    subtopic: 'Priority Starvation & MLFQ',
    question:
      'How do Priority scheduling and Multilevel Feedback Queue (MLFQ) scheduling prevent low-priority or long CPU-bound processes from starving?',
    options: [
      'Aging gradually boosts the priority of processes waiting a long time.',
      'Hard affinity locks every runnable task permanently onto one NUMA core.',
      'Timer interrupts are disabled whenever low-priority batch queues fill.',
      'The dispatcher forces FCFS mode after two consecutive I/O burst cycles.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.3.3 & §5.3.6 identify aging as the standard remedy for indefinite blocking (starvation), ensuring any long-waiting process eventually reaches top priority.',
  },
  {
    id: 'ch5-q7',
    topic: 'ch5',
    subtopic: 'Thread & Multiprocessor Scheduling',
    question:
      'In multiprocessor systems, how do Processor Affinity and Load Balancing pull scheduling decisions in opposite directions?',
    options: [
      'Affinity keeps threads on one core for warm caches; load balancing moves them to balance queues.',
      'Affinity moves threads across NUMA nodes; load balancing reserves one core strictly for interrupts.',
      'Affinity applies solely to Many-to-One threads; load balancing removes single-core dispatch latency.',
      'Affinity lowers warm cache hits intentionally; load balancing stops pull migration on idle cores.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.5.4 notes that migrating a busy thread to balance per-core runqueues invalidates warm cache/NUMA affinity benefits, so systems balance carefully between keeping affinity and correcting imbalances.',
  },
  {
    id: 'ch5-q8',
    topic: 'ch5',
    subtopic: 'Real-Time CPU Scheduling',
    question:
      'Compare Rate-Monotonic (RM) scheduling and Earliest-Deadline-First (EDF) scheduling for periodic real-time tasks:',
    options: [
      'RM uses static 1/period priorities (~69% bound); EDF uses dynamic deadline priorities (100%).',
      'RM updates dynamic priorities on every deadline up to 100%; EDF uses static priorities near 69%.',
      'RM guarantees every task set meets deadlines at any load; EDF bans preemption during bursts.',
      'RM allocates fixed lottery tickets per task; EDF ignores task deadlines in favor of FCFS.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.6 contrasts Rate-Monotonic (static priorities, shorter period = higher priority, worst-case bound N(2^{1/N}−1) → ln 2 ≈ 0.69) with EDF (dynamic priorities, earlier deadline = higher priority, theoretically optimal up to 100% utilization).',
  },
  {
    id: 'ch5-q9',
    topic: 'ch5',
    subtopic: 'OS Examples: Linux CFS',
    question:
      'How does the Linux Completely Fair Scheduler (CFS) choose which runnable task executes next?',
    options: [
      'It picks the leftmost task in a red-black tree with the lowest vruntime.',
      'It cycles round-robin across 140 priority arrays in a global FIFO list.',
      'It assigns equal 100 ms slices ignoring nice values and averages bursts.',
      'It schedules user threads via PCS inside glibc without kernel preemption.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §5.7.1 details Linux CFS: each task accumulates vruntime weighted by its nice value (lower nice → slower vruntime growth), and the scheduler picks the leftmost node (lowest vruntime) in a red-black tree.',
  },
  {
    id: 'ch5-q10',
    topic: 'ch5',
    subtopic: "Evaluation & Little's Law",
    question:
      "Using Little's Law (n = λ × W) on a steady-state ready queue where 8 processes arrive per second (λ = 8 proc/s) and stay in the queue an average of W = 2.5 seconds, how many processes are in the queue on average?",
    options: [
      '20 processes on average (n = 8 × 2.5).',
      '3.2 processes on average (n = 8 / 2.5).',
      '10.5 processes on average (n = 8 + 2.5).',
      '5.5 processes on average (n = 8 − 2.5).',
    ],
    correctIndex: 0,
    explanation:
      "OSC §5.8.2 states Little's Formula: n = λ × W = (8 processes/sec) × (2.5 sec) = 20 processes in the queue on average.",
  },

  /* ================= Chapter 6 · Synchronization Tools (Topic 2.2 · 10 MCQs) ================= */
  {
    id: 'ch6-q1',
    topic: 'ch6',
    subtopic: 'Race Conditions',
    question:
      'Starting from count = 5, why can concurrent count++ and count-- produce final values of 4 or 6?',
    options: [
      'Each increment/decrement compiles into separate load, add/sub, and store machine steps.',
      'The C compiler executes count++ twice whenever two threads access stack local frames.',
      'Hardware timers automatically reset shared integer counters during preemption ticks.',
      'The linker maps shared variables into read-only text pages that ignore late writes.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.1 shows count++ and count-- each translate into three low-level register instructions. Interleaving loads and stores overwrites whichever update writes first.',
  },
  {
    id: 'ch6-q2',
    topic: 'ch6',
    subtopic: 'Critical-Section Requirements',
    question:
      'Which description accurately matches the Progress requirement for a critical-section solution?',
    options: [
      'When nobody is inside, waiting processes decide next entry without indefinite delay.',
      'Only one process at a time can modify shared variables inside the remainder section.',
      'Every thread automatically receives identical CPU time slices inside kernel routines.',
      'Higher-priority threads preempt any process sleeping inside an I/O wait list.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.2 defines Progress: if no process is in its critical section and some wish to enter, only non-remainder processes decide who enters next, and selection cannot be postponed indefinitely.',
  },
  {
    id: 'ch6-q3',
    topic: 'ch6',
    subtopic: "Peterson's Solution",
    question:
      "Why can Peterson's software solution violate mutual exclusion on modern multicore CPUs?",
    options: [
      'Processors and compilers may reorder independent loads and stores across cores.',
      'It requires disabling maskable interrupts across every thread inside user space.',
      'Its shared turn array overflows whenever three user threads spin on one semaphore.',
      'Each call to turn = j triggers a full context switch into kernel supervisor mode.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.3 explains that modern architectures and optimizing compilers can reorder flag/turn memory operations unless explicit memory barriers enforce ordering.',
  },
  {
    id: 'ch6-q4',
    topic: 'ch6',
    subtopic: 'Memory Barriers & Atomics',
    question:
      'What does a hardware memory barrier guarantee when placed between writing data and setting a ready flag?',
    options: [
      'Prior stores finish globally before any subsequent load or store executes.',
      'Competing threads enter a kernel blocking list until the critical section completes.',
      'All other CPU cores immediately flush their register files and disable preemption.',
      'A multi-step critical section executes without losing its OS time quantum.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.4.1 defines a memory barrier (fence) as ensuring all loads and stores before the barrier complete before any loads and stores after it.',
  },
  {
    id: 'ch6-q5',
    topic: 'ch6',
    subtopic: 'Hardware Instructions',
    question:
      'How do test_and_set() and compare_and_swap() differ when building bounded-waiting locks?',
    options: [
      'Both are atomic; CAS updates only on expected match, and both need waiting[] for bounds.',
      'test_and_set() swaps two pointers unconditionally; CAS sleeps inside a wait queue.',
      'CAS automatically prevents starvation alone; test_and_set() only works on single cores.',
      'test_and_set() handles floating-point values; CAS disables hardware interrupts first.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.4.2 proves basic test_and_set() and CAS loops guarantee mutual exclusion but can starve a waiter unless paired with a circular waiting[] array.',
  },
  {
    id: 'ch6-q6',
    topic: 'ch6',
    subtopic: 'Spinlocks vs. Blocking',
    question:
      'When is a spinlock mutex typically BETTER than a blocking lock, and when is it WORSE?',
    options: [
      'Better for very short holds on multicore; worse on single-CPU or long holds.',
      'Better on single-CPU systems during disk I/O; worse during brief multicore updates.',
      'Better whenever priority inversion occurs; worse for updating single atomic counters.',
      'Better when threads share no memory; worse when all threads execute in user mode.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.5 notes spinlocks avoid context-switch cost when held briefly on multicore systems, but waste an entire slice on a single CPU because the holder cannot run while another thread spins.',
  },
  {
    id: 'ch6-q7',
    topic: 'ch6',
    subtopic: 'Semaphore Ordering',
    question:
      'To force statement S1 in process P1 to ALWAYS execute before S2 in P2 using semaphore synch, how should synch be initialized and used?',
    options: [
      'Init synch = 0; P1 runs S1 then signal(synch); P2 runs wait(synch) then S2.',
      'Init synch = 1; P1 runs wait(synch) then S1; P2 runs signal(synch) then S2.',
      'Init synch = 0; P1 runs wait(synch) then S1; P2 runs S2 then signal(synch).',
      'Init synch = 2; both run wait(synch) first and call signal(synch) upon completion.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.6.1 uses synch = 0 for ordering: P2 blocks on wait(synch) until P1 finishes S1 and calls signal(synch). Starting at 1 would allow S2 to run first.',
  },
  {
    id: 'ch6-q8',
    topic: 'ch6',
    subtopic: 'Blocking Semaphores',
    question:
      'In the non-busy-waiting semaphore implementation (§6.6.2), what does a value of −3 indicate?',
    options: [
      'Three processes are currently blocked and waiting in that semaphore’s list.',
      'Three free resource instances remain available for immediate acquisition.',
      'Three context switches occurred since the semaphore was initialized to zero.',
      'The semaphore overflowed three times because signal() ran before wait().',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.6.2 decrements value on every wait(); when value < 0, its magnitude |value| equals the exact number of processes blocked on S->list.',
  },
  {
    id: 'ch6-q9',
    topic: 'ch6',
    subtopic: 'Monitors & Condition Variables',
    question:
      'How do Signal-and-Wait and Signal-and-Continue differ when x.signal() wakes a thread inside a monitor?',
    options: [
      'Signal-and-Wait pauses the signaler immediately; Signal-and-Continue lets it finish.',
      'Signal-and-Wait discards empty signals; Signal-and-Continue increments a counter.',
      'Signal-and-Wait runs both threads concurrently; Signal-and-Continue kills the waiter.',
      'Signal-and-Wait requires a while re-check; Signal-and-Continue skips entry locking.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.7.1 contrasts Hoare Signal-and-Wait (signaler yields to the woken waiter right away) with Mesa/Java Signal-and-Continue (signaler continues until exiting/waiting, so waiters re-check conditions in a while loop).',
  },
  {
    id: 'ch6-q10',
    topic: 'ch6',
    subtopic: 'Liveness & Priority Inversion',
    question:
      'With priorities L < M < H, L holds a lock needed by H while M is ready to run. How does priority inheritance resolve the delay?',
    options: [
      'L temporarily inherits H’s priority so M cannot preempt L before releasing the lock.',
      'H drops down to L’s priority until M finishes all of its remaining CPU bursts.',
      'M forcibly steals the lock from L and hands ownership directly to waiting process H.',
      'The kernel converts the mutex into a counting semaphore shared by M and H.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §6.8.2 explains Priority Inheritance: raising L to H’s priority while holding the contested resource prevents medium-priority M from preempting L and indirectly delaying H.',
  },

  /* ================= Chapter 7 · Synchronization Examples (Topic 2.2 · 10 MCQs) ================= */
  {
    id: 'ch7-q1',
    topic: 'ch7',
    subtopic: 'Bounded-Buffer Semaphores',
    question:
      'In the n-slot Bounded-Buffer semaphore solution (§7.1.1), what happens if the producer swaps wait(empty) and wait(mutex) when the buffer is full?',
    options: [
      'Producer sleeps holding mutex, blocking the consumer from removing an item (deadlock).',
      'Consumer empties two slots simultaneously, causing empty to exceed capacity n.',
      'Buffer pointers overwrite slot 0 without modifying the full semaphore counter.',
      'Producer busy-waits harmlessly until the timer switches to the consumer thread.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.1.1 emphasizes ordering: if producer calls wait(mutex) first on a full buffer, it holds mutex while sleeping on wait(empty), deadlocking any consumer trying to acquire mutex.',
  },
  {
    id: 'ch7-q2',
    topic: 'ch7',
    subtopic: 'Readers–Writers Variations',
    question:
      'Compare starvation risks between the First and Second Readers–Writers variations (§7.1.2):',
    options: [
      'First variation can starve writers; second variation can starve readers.',
      'First variation can starve readers; second variation can starve writers.',
      'Both variations guarantee zero starvation by strictly alternating reader/writer turns.',
      'First allows one reader at a time; second lets multiple writers edit concurrently.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.1.2: First Readers–Writers lets new readers join whenever reading is active (starving waiting writers). Second Readers–Writers blocks new readers once a writer waits (starving readers).',
  },
  {
    id: 'ch7-q3',
    topic: 'ch7',
    subtopic: 'Reader–Writer Locks',
    question:
      'When are Reader–Writer locks most advantageous compared to a standard mutex lock?',
    options: [
      'When shared data is read far more frequently than it is modified.',
      'When nearly every operation mutates shared records inside short critical sections.',
      'When threads execute on a single core and spend most time blocked on sockets.',
      'When unrelated processes need mutual exclusion across separate virtual memory maps.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.1.2 explains that because RW locks have higher overhead than plain mutexes, they shine when many readers can run concurrently and writes are rare.',
  },
  {
    id: 'ch7-q4',
    topic: 'ch7',
    subtopic: 'Dining Philosophers Remedies',
    question:
      'Which Dining-Philosophers remedy prevents deadlock specifically by breaking the hold-and-wait condition?',
    options: [
      'Require a philosopher to pick up both chopsticks only if both are free together.',
      'Allow at most four philosophers to sit simultaneously around a five-seat table.',
      'Have odd philosophers grab left first and even philosophers grab right first.',
      'Assign each philosopher a strictly smaller integer priority number before eating.',
    ],
    correctIndex: 0,
    explanation:
      'Acquiring both chopsticks atomically inside a critical section (or via the DiningPhilosophers monitor test()) ensures no philosopher holds one chopstick while waiting on another.',
  },
  {
    id: 'ch7-q5',
    topic: 'ch7',
    subtopic: 'Dining-Philosophers Monitor',
    question:
      'In the OSC monitor solution to Dining Philosophers, how does putdown(i) resume hungry neighbors?',
    options: [
      'It sets state[i] = THINKING and runs test() on both left and right neighbors.',
      'It calls signalAll() on a global condition variable shared by all five seats.',
      'It passes chopstick[i] directly to neighbor (i + 1) % 5 regardless of hunger.',
      'It sets both neighbors to EATING immediately even if their far neighbors are eating.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.1.3.2 resets state[i] = THINKING and invokes test((i + 4) % 5) and test((i + 1) % 5) so either hungry neighbor transitions to EATING if both of its neighbors are idle.',
  },
  {
    id: 'ch7-q6',
    topic: 'ch7',
    subtopic: 'Windows & Linux Kernel Locks',
    question:
      'How does a Windows user-mode critical-section object handle contention on a multiprocessor system?',
    options: [
      'It spins briefly in user space first, then allocates a kernel event object if still held.',
      'It immediately disables interrupts on all cores via a privileged BIOS instruction.',
      'It enters the kernel wait set automatically using a JVM synchronized monitor lock.',
      'It converts into a POSIX named semaphore linked inside the /proc directory tree.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.2.1 explains Windows critical-section objects use adaptive user-space spinning on multicore systems and fall back to a kernel dispatcher event only when the lock remains busy.',
  },
  {
    id: 'ch7-q7',
    topic: 'ch7',
    subtopic: 'POSIX Semaphores',
    question:
      'When choosing between a POSIX named semaphore and an unnamed semaphore, which statement is accurate?',
    options: [
      'Named semaphores work across unrelated processes via sem_open(); unnamed use shared RAM.',
      'Named semaphores spin without blocking; unnamed semaphores only run inside kernel code.',
      'Unnamed semaphores require sem_unlink() cleanup; named semaphores initialize via pshared=0.',
      'Named semaphores limit waits to one thread; unnamed semaphores ignore initial counts.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.3.2 distinguishes sem_open() named semaphores (discoverable by string name across unrelated processes) from sem_init() unnamed semaphores placed in shared process/thread memory.',
  },
  {
    id: 'ch7-q8',
    topic: 'ch7',
    subtopic: 'POSIX Condition Variables',
    question:
      'Why does POSIX pthread_cond_wait(&cond, &mutex) take the mutex as a parameter and sit inside a while loop?',
    options: [
      'It atomically releases mutex to sleep, reacquires it on wake, and re-checks for spurious wakes.',
      'It locks mutex permanently for the signaler so no other condition variable can be created.',
      'It decrements a counting semaphore first and skips re-checking once signal() executes.',
      'It promotes the caller above real-time priority until pthread_cond_destroy() finishes.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.3.3 notes pthread_cond_wait() atomically unlocks mutex while sleeping and reacquires it upon waking; wrapping it in while (!predicate) guards against stolen conditions and spurious wake-ups.',
  },
  {
    id: 'ch7-q9',
    topic: 'ch7',
    subtopic: 'Java Monitors & ReentrantLock',
    question:
      'Inside a Java synchronized object, what separates the Entry Set from the Wait Set?',
    options: [
      'Entry set holds threads waiting to acquire the lock; wait set holds threads after wait().',
      'Entry set holds daemon background threads; wait set holds high-priority GUI threads.',
      'Entry set releases locks in finally blocks; wait set counts permits via Semaphore.',
      'Entry set spins via CAS instructions; wait set stores immutable Erlang message tuples.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.4.1 diagrams Java monitors: threads blocked trying to enter a synchronized method stay in the Entry Set, whereas the owner calling wait() drops the lock and moves to the Wait Set until notify()/notifyAll().',
  },
  {
    id: 'ch7-q10',
    topic: 'ch7',
    subtopic: 'Lock-Free Alternatives',
    question:
      'How do Transactional Memory and functional languages (like Erlang/Scala) avoid traditional mutex deadlocks?',
    options: [
      'Transactions roll back conflicts without locks; functional languages keep state immutable.',
      'Transactions disable multicore preemption; functional languages mandate global spinlocks.',
      'Transactions assign odd/even lock orders; functional languages wrap every call in wait().',
      'Transactions convert mutexes to binary semaphores; functional languages require /proc.',
    ],
    correctIndex: 0,
    explanation:
      'OSC §7.5 explains Transactional Memory executes atomic read/write blocks with rollback/retry on conflicts (zero locks → zero lock deadlock), while pure functional languages use immutable data so shared races cannot occur.',
  },
];
