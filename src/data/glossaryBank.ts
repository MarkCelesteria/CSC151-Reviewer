import { GlossaryTerm } from '../types/exam';

export const GLOSSARY_BANK: GlossaryTerm[] = [
  /* ================= Chapter 1 · Topic 1 / Unit 1 (OS Introduction) ================= */
  {
    id: 'gl-bootstrap-program',
    term: 'Bootstrap Program (Bootloader)',
    topic: 'ch1',
    category: 'Boot & Startup',
    definition:
      'The initial firmware program stored in ROM or EEPROM (such as BIOS/UEFI plus bootloader) that runs when a computer powers on or reboots, initializes CPU registers and device controllers, and loads the OS kernel into RAM.',
    examTip: 'Firmware must be nonvolatile so it survives power loss before RAM or disk drivers exist.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-cache-coherency',
    term: 'Cache Coherency',
    topic: 'ch1',
    category: 'Memory & Storage',
    definition:
      'The hardware guarantee in multiprocessor and multicore systems that if one core updates a shared variable in its private cache, all other cores reading that address see the most recent value rather than stale cached data.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-clustered-system',
    term: 'Clustered System',
    topic: 'ch1',
    category: 'System Architecture',
    definition:
      'Two or more independent computer systems (nodes) joined together, usually sharing common storage over a local network, to provide high availability (graceful degradation) or high-performance parallel computing.',
    examTip: 'Asymmetric clustering keeps a hot-standby node idle; symmetric clustering runs applications on all nodes while monitoring peers.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-dma',
    term: 'Direct Memory Access (DMA)',
    topic: 'ch1',
    category: 'Hardware & I/O',
    definition:
      'A high-speed I/O transfer mechanism where a device controller moves an entire block of data directly between buffer storage and main memory without CPU intervention per byte, raising only one interrupt when the whole block finishes.',
    examTip: 'Interrupt-driven I/O per byte works for slow keyboards; DMA is essential for disks and NICs.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-dual-mode',
    term: 'Dual-Mode Operation (Mode Bit)',
    topic: 'ch1',
    category: 'Protection',
    definition:
      'Hardware execution protection using a mode bit to separate user mode (bit = 1, restricted instructions) from kernel mode (bit = 0, unrestricted privileged instructions) so buggy or malicious apps cannot corrupt the OS.',
    examTip: 'If user mode tries to execute a privileged instruction (halt, timer load, I/O), hardware traps it as illegal.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-emulation',
    term: 'Emulation',
    topic: 'ch1',
    category: 'Virtualization',
    definition:
      'Translating machine instructions written for one CPU instruction-set architecture (such as ARM or PowerPC) in software so they can execute on a completely different host CPU (such as x86-64).',
    examTip: 'Virtualization runs same-ISA binaries natively; emulation translates across different ISAs (much slower).',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-hardware-interrupt',
    term: 'Hardware Interrupt',
    topic: 'ch1',
    category: 'Interrupts',
    definition:
      'An asynchronous signal sent to the CPU over the system bus by a hardware device (keyboard, disk controller, network card, timer) indicating that an event needs kernel attention.',
    examTip: 'CPU saves the current PC, looks up the interrupt vector table, runs the ISR, and restores state.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-interrupt-vector',
    term: 'Interrupt Vector',
    topic: 'ch1',
    category: 'Interrupts',
    definition:
      'A table of memory addresses stored in low memory (indexed by interrupt number) pointing directly to each specific Interrupt Service Routine (ISR).',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-kernel',
    term: 'Kernel',
    topic: 'ch1',
    category: 'Core OS',
    definition:
      'The single core program running at all times on the computer in privileged mode, managing hardware, memory, processes, and I/O; everything else is a system program, middleware, or application.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-multicore',
    term: 'Multicore Processor',
    topic: 'ch1',
    category: 'System Architecture',
    definition:
      'A single integrated physical chip containing multiple independent computing cores, each with its own architectural state (registers) and private L1/L2 caches while typically sharing an L3 cache and main memory.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-multiprogramming',
    term: 'Multiprogramming',
    topic: 'ch1',
    category: 'CPU Utilization',
    definition:
      'Keeping multiple ready jobs in main memory simultaneously so whenever the running job pauses for I/O, the OS immediately switches the CPU to another job, preventing CPU idleness.',
    examTip: 'Goal is CPU utilization; it does not guarantee quick interactive response times by itself.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-multitasking',
    term: 'Multitasking (Time Sharing)',
    topic: 'ch1',
    category: 'CPU Utilization',
    definition:
      'A logical extension of multiprogramming where the CPU switches rapidly among processes on short timer intervals so every user can interact smoothly with running programs.',
    examTip: 'Requires fast context switching and short response times (typically < 1 second).',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-nmi',
    term: 'Nonmaskable Interrupt (NMI)',
    topic: 'ch1',
    category: 'Interrupts',
    definition:
      'A highest-priority hardware interrupt reserved for critical unrecoverable errors (like memory parity errors) that cannot be turned off or ignored by software masking flags.',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-numa',
    term: 'NUMA (Non-Uniform Memory Access)',
    topic: 'ch1',
    category: 'System Architecture',
    definition:
      'A shared-memory multiprocessor design where each CPU socket has fast local RAM and slower access to remote RAM attached to other CPU sockets across a system interconnect.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-protection-vs-security',
    term: 'Protection vs. Security',
    topic: 'ch1',
    category: 'Protection',
    definition:
      'Protection controls internal access by processes or users to OS-defined resources (file permissions, memory bounds); security defends the system against external and internal attacks (authentication, malware, privilege escalation).',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-smp',
    term: 'Symmetric Multiprocessing (SMP)',
    topic: 'ch1',
    category: 'System Architecture',
    definition:
      'A multiprocessing architecture in which all processors are peers running identical OS responsibilities and sharing main memory without a single master CPU.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-timer',
    term: 'Programmable Hardware Timer',
    topic: 'ch1',
    category: 'Protection',
    definition:
      'A hardware counter decremented by clock ticks that generates an interrupt when reaching zero, ensuring the OS regains CPU control and prevents user infinite loops.',
    examTip: 'Setting or modifying the timer value is a privileged instruction allowed only in kernel mode.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-trap',
    term: 'Trap (Exception)',
    topic: 'ch1',
    category: 'Interrupts',
    definition:
      'A synchronous, software-generated interrupt triggered either by a runtime error (division by zero, illegal memory access) or by an explicit system-call instruction requesting OS service.',
    examTip: 'Hardware interrupts are asynchronous (external device); traps are synchronous (caused by the current instruction).',
    lessonId: 'os-intro',
  },
  {
    id: 'gl-virtualization',
    term: 'Virtualization',
    topic: 'ch1',
    category: 'Virtualization',
    definition:
      'Technology that abstracts a computer’s physical hardware (via a Virtual Machine Manager / hypervisor) into multiple isolated execution environments, each running its own guest operating system natively on matching CPU architecture.',
    lessonId: 'os-ops',
  },
  {
    id: 'gl-volatile-storage',
    term: 'Volatile vs. Nonvolatile Storage',
    topic: 'ch1',
    category: 'Memory & Storage',
    definition:
      'Volatile storage (registers, SRAM cache, DRAM main memory) loses its contents when power turns off; nonvolatile storage (NVMe/SSD, HDD, magnetic tape) retains data persistently without power.',
    lessonId: 'os-intro',
  },

  /* ================= Chapter 2 · Topic 1 / Unit 1 (OS Structures) ================= */
  {
    id: 'gl-abi',
    term: 'ABI (Application Binary Interface)',
    topic: 'ch2',
    category: 'Interfaces',
    definition:
      'The low-level binary contract defining how compiled machine code calls system libraries and the kernel on a specific CPU architecture and OS (register usage, data sizes, calling conventions, system-call numbers).',
    examTip: 'API gives source-code compatibility; ABI gives compiled binary compatibility.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-api',
    term: 'API (Application Programming Interface)',
    topic: 'ch2',
    category: 'Interfaces',
    definition:
      'A standardized set of source-level functions available to programmers (such as POSIX, Win32, or Java API) that wrap lower-level OS system calls for portability and convenience.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-core-vs-crash-dump',
    term: 'Core Dump vs. Crash Dump',
    topic: 'ch2',
    category: 'Debugging',
    definition:
      'A core dump captures the memory image of a failed user-space process for debugger inspection; a crash dump records kernel memory and state when the operating system kernel itself panics or fails.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-dynamic-linking',
    term: 'Dynamic Linking (.so / .dll)',
    topic: 'ch2',
    category: 'Build & Execution',
    definition:
      'Deferring the linking of shared libraries until load time or runtime instead of copying library code into every executable binary, saving disk space and RAM across running programs.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-ebpf',
    term: 'eBPF (Extended Berkeley Packet Filter)',
    topic: 'ch2',
    category: 'Debugging',
    definition:
      'A modern Linux in-kernel virtual machine that verifies and safely executes sandboxed bytecode programs dynamically for live tracing, performance profiling, and network filtering without modifying kernel source.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-hybrid-kernel',
    term: 'Hybrid Kernel',
    topic: 'ch2',
    category: 'Kernel Design',
    definition:
      'An OS architecture combining multiple structural approaches—for example macOS Darwin (Mach microkernel messaging + BSD monolithic kernel + I/O Kit modules) or Windows NT.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-layered-os',
    term: 'Layered Approach',
    topic: 'ch2',
    category: 'Kernel Design',
    definition:
      'Structuring the OS into strict hierarchical layers (Layer 0 hardware up to Layer N user interface) where each layer only invokes operations provided by lower layers.',
    examTip: 'Clean modularity for debugging, but carefully ordering layers is hard and crossing many layers adds performance overhead.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-linker-loader',
    term: 'Linker vs. Loader',
    topic: 'ch2',
    category: 'Build & Execution',
    definition:
      'A linker merges compiler-produced relocatable object files and libraries into one executable binary; a loader places that executable into main memory, performs final address relocation, and starts execution.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-lkm',
    term: 'Loadable Kernel Modules (LKM)',
    topic: 'ch2',
    category: 'Kernel Design',
    definition:
      'An object-oriented kernel structure (used by Linux, Solaris, macOS) where a compact core kernel dynamically loads and unloads device drivers or file systems into kernel space at runtime.',
    examTip: 'Gives microkernel-like modularity without message-passing overhead since modules communicate via direct kernel calls.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-microkernel',
    term: 'Microkernel',
    topic: 'ch2',
    category: 'Kernel Design',
    definition:
      'A minimal kernel architecture keeping only essential services (IPC, basic memory, CPU scheduling) in kernel mode while running device drivers, file systems, and network stacks as isolated user-space processes.',
    examTip: 'Strong fault isolation and security, but higher IPC message-passing overhead between user-space servers.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-monolithic-kernel',
    term: 'Monolithic Kernel',
    topic: 'ch2',
    category: 'Kernel Design',
    definition:
      'An OS design placing virtually all kernel subsystems (file system, memory manager, CPU scheduler, drivers) inside one single address space and binary running in kernel mode.',
    examTip: 'Fast direct function calls inside kernel space, but tighter coupling and harder maintenance.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-policy-vs-mechanism',
    term: 'Policy vs. Mechanism',
    topic: 'ch2',
    category: 'Design Principle',
    definition:
      'Mechanism defines HOW something is implemented (e.g., hardware countdown timer); policy defines WHAT decision is chosen (e.g., allowing 100s timeout vs. 10ms quantum). Separating them lets policies change without rewriting mechanisms.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-procfs',
    term: '/proc Filesystem (procfs)',
    topic: 'ch2',
    category: 'Debugging',
    definition:
      'A virtual pseudo-filesystem in UNIX/Linux residing only in memory that presents live kernel statistics and per-process details (/proc/<pid>) as readable files.',
    lessonId: 'os-arch-boot',
  },
  {
    id: 'gl-shell',
    term: 'Shell (Command Interpreter)',
    topic: 'ch2',
    category: 'User Interfaces',
    definition:
      'A user-space program (like bash, zsh, or PowerShell) that reads typed commands and executes them either via built-in shell logic or by loading and running external system utilities.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-system-call',
    term: 'System Call',
    topic: 'ch2',
    category: 'Interfaces',
    definition:
      'The programmatic entry point into the operating system kernel (typically invoked via a trap instruction using a system-call number in a dispatch table) so user programs can request privileged services.',
    examTip: 'Three parameter-passing methods: CPU registers, memory block/table address in a register, or pushed onto the stack.',
    lessonId: 'os-syscalls',
  },
  {
    id: 'gl-uefi',
    term: 'BIOS vs. UEFI',
    topic: 'ch2',
    category: 'Boot & Startup',
    definition:
      'BIOS is legacy 16-bit PC firmware reading a 512-byte Master Boot Record; UEFI is modern 32/64-bit firmware supporting larger >2 TB GPT partitions, faster multi-stage bootloading, and Secure Boot.',
    lessonId: 'os-arch-boot',
  },

  /* ================= Chapter 3 · Topic 2.1 / Unit 2 (Processes & IPC) ================= */
  {
    id: 'gl-bounded-buffer',
    term: 'Circular Bounded Buffer',
    topic: 'ch3',
    category: 'IPC',
    definition:
      'A fixed-size shared-memory ring buffer used in producer–consumer IPC with write index `in` and read index `out`. Empty when `in == out`; full when `(in + 1) % BUFFER_SIZE == out` (stores at most `BUFFER_SIZE - 1` items).',
    lessonId: 'ipc',
  },
  {
    id: 'gl-cascading-termination',
    term: 'Cascading Termination',
    topic: 'ch3',
    category: 'Process Lifecycle',
    definition:
      'An OS policy (implemented on some systems like VMS) where terminating a parent process automatically forces the operating system to terminate all of its descendant child processes.',
    lessonId: 'proc',
  },
  {
    id: 'gl-context-switch',
    term: 'Context Switch',
    topic: 'ch3',
    category: 'CPU Switching',
    definition:
      'Saving the complete hardware state of the currently running process into its PCB and loading the saved state of the next process from its PCB so the CPU switches execution streams.',
    examTip: 'Context switch time is pure overhead—the CPU does no useful user work during the switch.',
    lessonId: 'proc',
  },
  {
    id: 'gl-exec',
    term: 'exec() System Call',
    topic: 'ch3',
    category: 'Process Creation',
    definition:
      'Replaces the calling process’s current memory image (text, data, heap, stack) with a brand-new program loaded from disk while keeping the same PID; normally does not return unless loading fails.',
    lessonId: 'proc',
  },
  {
    id: 'gl-fork',
    term: 'fork() System Call',
    topic: 'ch3',
    category: 'Process Creation',
    definition:
      'Creates a new child process by duplicating the parent’s address space. Returns 0 to the child process and returns the child’s positive PID to the parent process.',
    examTip: 'n unconditional sequential fork() calls create 2^n total processes (2^n − 1 children).',
    lessonId: 'proc',
  },
  {
    id: 'gl-io-vs-cpu-bound',
    term: 'I/O-Bound vs. CPU-Bound Process',
    topic: 'ch3',
    category: 'Workloads',
    definition:
      'An I/O-bound process spends more time doing I/O with many short CPU bursts; a CPU-bound process spends most of its time performing long, intensive calculations with infrequent I/O waits.',
    examTip: 'A balanced ready-queue mix of both keeps both the CPU and I/O devices busy.',
    lessonId: 'proc',
  },
  {
    id: 'gl-ipc',
    term: 'Interprocess Communication (IPC)',
    topic: 'ch3',
    category: 'IPC',
    definition:
      'Mechanisms allowing independent cooperating processes to exchange data and synchronize actions—fundamentally split into Shared Memory (fast, user-managed sync) and Message Passing (kernel-mediated send/receive).',
    lessonId: 'ipc',
  },
  {
    id: 'gl-marshaling',
    term: 'Parameter Marshaling (XDR)',
    topic: 'ch3',
    category: 'IPC / RPC',
    definition:
      'Packing procedure arguments into a standardized, machine-independent byte representation (such as XDR) during an RPC call so machines with different endianness or word sizes decode values identically.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-message-passing',
    term: 'Message Passing IPC',
    topic: 'ch3',
    category: 'IPC',
    definition:
      'Communication via kernel-managed `send()` and `receive()` calls without shared memory; simpler for small messages and works across networked machines, though each message incurs kernel traps and data copies.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-ordinary-vs-named-pipe',
    term: 'Ordinary Pipe vs. Named Pipe (FIFO)',
    topic: 'ch3',
    category: 'IPC',
    definition:
      'Ordinary pipes are unidirectional conduits accessible only between parent–child related processes while alive; Named Pipes (FIFOs) exist as filesystem entries allowing bidirectional communication among unrelated processes.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-orphan-process',
    term: 'Orphan Process',
    topic: 'ch3',
    category: 'Process Lifecycle',
    definition:
      'A still-executing child process whose parent terminated without calling wait(). UNIX/Linux automatically reparents orphans to `init`/`systemd` (PID 1) so they get properly reaped when finished.',
    lessonId: 'proc',
  },
  {
    id: 'gl-pcb',
    term: 'Process Control Block (PCB)',
    topic: 'ch3',
    category: 'Process Representation',
    definition:
      'The kernel data structure storing everything representing a single process: process state, PID, program counter, CPU registers, scheduling priority, memory-management pointers, accounting info, and open files.',
    lessonId: 'proc',
  },
  {
    id: 'gl-process-memory-layout',
    term: 'Process Memory Layout (Text / Data / Heap / Stack)',
    topic: 'ch3',
    category: 'Process Representation',
    definition:
      'The four standard regions of a process address space: Text (fixed read-only machine code), Data (fixed global/static variables), Heap (dynamic runtime allocations growing upward), and Stack (local variables and call frames growing downward).',
    lessonId: 'proc',
  },
  {
    id: 'gl-process-states',
    term: 'Five Process States',
    topic: 'ch3',
    category: 'Process Lifecycle',
    definition:
      'The lifecycle states a process moves through: New (being created), Running (executing instructions), Waiting (blocked for I/O or event), Ready (in RAM waiting for CPU), and Terminated (finished execution).',
    examTip: 'A process completing I/O transitions Waiting → Ready, NEVER directly Waiting → Running.',
    lessonId: 'proc',
  },
  {
    id: 'gl-rpc',
    term: 'Remote Procedure Call (RPC)',
    topic: 'ch3',
    category: 'IPC / RPC',
    definition:
      'An IPC mechanism abstracting network calls to look like local function calls by using client and server stubs to pack, transmit, and unpack arguments across machines or processes.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-shared-memory-ipc',
    term: 'Shared Memory IPC',
    topic: 'ch3',
    category: 'IPC',
    definition:
      'IPC where the kernel attaches one physical region of RAM into two processes’ address spaces; once mapped, processes read/write at raw memory speed without kernel intervention, though programmers must synchronize access.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-socket',
    term: 'Socket',
    topic: 'ch3',
    category: 'IPC',
    definition:
      'A communication endpoint identified by an IP address plus a port number (e.g., 127.0.0.1:8080), supporting connection-oriented TCP byte streams, connectionless UDP datagrams, or multicast packets.',
    lessonId: 'ipc',
  },
  {
    id: 'gl-zombie-process',
    term: 'Zombie Process',
    topic: 'ch3',
    category: 'Process Lifecycle',
    definition:
      'A process that has already terminated and released its memory, yet its entry remains in the kernel process table holding its exit code until its parent calls wait().',
    lessonId: 'proc',
  },

  /* ================= Chapter 4 · Topic 2.1 / Unit 2 (Threads & Concurrency) ================= */
  {
    id: 'gl-amdahls-law',
    term: "Amdahl's Law",
    topic: 'ch4',
    category: 'Multicore Scaling',
    definition:
      'Formula bounding parallel speedup: speedup ≤ 1 / (S + (1 − S) / N), where S is the strictly serial fraction of a program and N is the number of cores. As N → ∞, speedup converges to 1 / S.',
    examTip: 'Even with 1,000 cores, a 25% serial program can NEVER run faster than 1 / 0.25 = 4×.',
    lessonId: 'threads',
  },
  {
    id: 'gl-async-cancellation',
    term: 'Asynchronous vs. Deferred Cancellation',
    topic: 'ch4',
    category: 'Thread Lifecycle',
    definition:
      'Asynchronous cancellation kills a target thread immediately (risking leaked locks or corrupted shared structures); Deferred cancellation (default) lets the thread terminate only at safe cancellation points.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-clone-syscall',
    term: 'Linux clone() System Call',
    topic: 'ch4',
    category: 'OS Internals',
    definition:
      'Linux’s unified task-creation syscall that spawns either a separate process or a sibling thread sharing VM, file descriptors, filesystem info, and signals depending on flags (CLONE_VM, CLONE_FILES, CLONE_FS, CLONE_SIGHAND).',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-concurrency-vs-parallelism',
    term: 'Concurrency vs. Parallelism',
    topic: 'ch4',
    category: 'Multicore Concepts',
    definition:
      'Concurrency allows multiple tasks to make progress (possible on a single core via rapid time-slicing); Parallelism means multiple tasks physically execute at the exact same instant on multiple cores.',
    lessonId: 'threads',
  },
  {
    id: 'gl-data-vs-task-parallelism',
    term: 'Data Parallelism vs. Task Parallelism',
    topic: 'ch4',
    category: 'Multicore Concepts',
    definition:
      'Data parallelism splits pieces of the same dataset across cores performing the same operation; Task parallelism assigns distinct threads/operations to different cores (possibly operating on the same or different data).',
    lessonId: 'threads',
  },
  {
    id: 'gl-fork-join',
    term: 'Fork–Join Parallelism',
    topic: 'ch4',
    category: 'Implicit Threading',
    definition:
      'An implicit-threading pattern where a parent task recursively splits work ("forks") into smaller subtasks executed by worker pool threads and waits ("joins") for their combined results.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-gcd',
    term: 'Grand Central Dispatch (GCD)',
    topic: 'ch4',
    category: 'Implicit Threading',
    definition:
      'Apple’s macOS/iOS implicit-threading framework where developers submit work units (blocks/closures) to serial or concurrent dispatch queues, and the runtime schedules them onto a managed thread pool.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-lwp',
    term: 'Lightweight Process (LWP)',
    topic: 'ch4',
    category: 'Thread Models',
    definition:
      'An intermediate kernel-scheduled virtual processor sitting between user threads and kernel threads in Many-to-Many or Two-Level implementations.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-many-to-many',
    term: 'Many-to-Many Thread Model',
    topic: 'ch4',
    category: 'Thread Models',
    definition:
      'Multiplexes M user-level threads onto a smaller or equal pool of N kernel threads, allowing multicore parallelism without exhausting kernel resources when creating huge numbers of user threads.',
    lessonId: 'threads',
  },
  {
    id: 'gl-many-to-one',
    term: 'Many-to-One Thread Model',
    topic: 'ch4',
    category: 'Thread Models',
    definition:
      'Maps all user-level threads onto a single kernel thread. Fast user-space switching, but no multicore parallelism and any blocking system call freezes the entire process.',
    lessonId: 'threads',
  },
  {
    id: 'gl-one-to-one',
    term: 'One-to-One Thread Model',
    topic: 'ch4',
    category: 'Thread Models',
    definition:
      'Maps each user thread directly to its own kernel thread (used by Linux and Windows). Supports full multicore parallelism and non-blocking sibling execution, limited only by kernel thread overhead.',
    lessonId: 'threads',
  },
  {
    id: 'gl-openmp',
    term: 'OpenMP',
    topic: 'ch4',
    category: 'Implicit Threading',
    definition:
      'A compiler directive specification (e.g., `#pragma omp parallel for` in C/C++) that instructs the compiler and runtime to automatically parallelize loops across available cores.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-pthreads',
    term: 'Pthreads (POSIX Threads)',
    topic: 'ch4',
    category: 'Thread APIs',
    definition:
      'The IEEE 1003.1c API specification for thread creation and synchronization in C/UNIX systems; it defines the standard behavior (`pthread_create`, `pthread_join`) implemented differently by each OS.',
    examTip: 'Remember: Pthreads is a specification, not a single implementation.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-scheduler-activation',
    term: 'Scheduler Activations & Upcalls',
    topic: 'ch4',
    category: 'Thread Models',
    definition:
      'A coordination scheme for Many-to-Many threading where the kernel allocates LWPs to an app and notifies the user-level thread library via callback events ("upcalls") whenever a thread blocks or unblocks.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-thread-private-vs-shared',
    term: 'Thread Private vs. Shared Resources',
    topic: 'ch4',
    category: 'Thread Anatomy',
    definition:
      'Every thread keeps private its Thread ID, Program Counter (PC), Register Set, and Stack; all threads in the same process share Code (Text), Data (Globals), Heap, and Open Files.',
    examTip: 'Classic exam favorite — never put Heap or Global Data in "private", and never put Stack in "shared"!',
    lessonId: 'threads',
  },
  {
    id: 'gl-thread-pool',
    term: 'Thread Pool',
    topic: 'ch4',
    category: 'Implicit Threading',
    definition:
      'A pool of pre-created worker threads kept ready to service incoming tasks, eliminating per-request thread creation latency and capping maximum concurrent threads.',
    lessonId: 'thr-lib',
  },
  {
    id: 'gl-tls',
    term: 'Thread-Local Storage (TLS)',
    topic: 'ch4',
    category: 'OS Internals',
    definition:
      'A mechanism giving each thread its own private copy of specific global/static variables (e.g., `errno` or transaction IDs) so threads do not overwrite one another without requiring locks.',
    lessonId: 'thr-lib',
  },

  /* ================= Chapter 5 · Topic 3 / Unit 3 (CPU Scheduling) ================= */
  {
    id: 'gl-aging',
    term: 'Aging',
    topic: 'ch5',
    category: 'Scheduling Fixes',
    definition:
      'A technique solving starvation (indefinite blocking) in priority scheduling by gradually raising the priority of processes that wait in the ready queue for a long period of time.',
    lessonId: 'sch-prio',
  },
  {
    id: 'gl-cfs',
    term: 'CFS (Completely Fair Scheduler)',
    topic: 'ch5',
    category: 'Linux Scheduling',
    definition:
      'Linux’s default scheduler that allocates CPU proportion based on nice weights, tracks each task’s weighted virtual runtime (`vruntime`) in a red-black tree, and always dispatches the leftmost node (lowest vruntime).',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-convoy-effect',
    term: 'Convoy Effect',
    topic: 'ch5',
    category: 'FCFS Pathology',
    definition:
      'A performance degradation in non-preemptive FCFS where many short CPU-burst / I/O-bound processes get stuck queuing behind a single long CPU-bound process, inflating average waiting time.',
    lessonId: 'sch-fcfs',
  },
  {
    id: 'gl-cpu-io-burst-cycle',
    term: 'CPU–I/O Burst Cycle',
    topic: 'ch5',
    category: 'Foundations',
    definition:
      'The alternating pattern of every running process: CPU execution burst followed by I/O wait, repeating until the final CPU burst terminates the program. Most workloads have an exponential curve of many short bursts and few long ones.',
    lessonId: 'sch-found',
  },
  {
    id: 'gl-dispatcher',
    term: 'Dispatcher & Dispatch Latency',
    topic: 'ch5',
    category: 'Foundations',
    definition:
      'The kernel module that carries out the scheduler’s decision by switching context, switching to user mode, and jumping to the selected process’s PC. The time required to stop one process and start another is dispatch latency.',
    lessonId: 'sch-found',
  },
  {
    id: 'gl-edf',
    term: 'Earliest-Deadline-First (EDF)',
    topic: 'ch5',
    category: 'Real-Time Scheduling',
    definition:
      'A dynamic-priority real-time scheduling algorithm assigning highest priority to whichever runnable task has the closest upcoming deadline; theoretically optimal up to 100% CPU utilization.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-exp-averaging',
    term: 'Exponential Burst Averaging',
    topic: 'ch5',
    category: 'Burst Prediction',
    definition:
      'SJF prediction formula τ_{n+1} = α·t_n + (1 − α)·τ_n blending the latest actual burst t_n and previous guess τ_n with weight α (0 ≤ α ≤ 1), causing older bursts to fade geometrically by (1 − α)^j.',
    lessonId: 'sch-sjf',
  },
  {
    id: 'gl-fcfs',
    term: 'First-Come, First-Served (FCFS)',
    topic: 'ch5',
    category: 'Classic Algorithms',
    definition:
      'The simplest non-preemptive scheduling algorithm servicing processes strictly in arrival order (FIFO ready queue); trivial to implement, but prone to high average waiting time via the convoy effect.',
    lessonId: 'sch-fcfs',
  },
  {
    id: 'gl-littles-law',
    term: "Little's Law",
    topic: 'ch5',
    category: 'Evaluation',
    definition:
      'Steady-state queueing formula `n = λ × W` linking average queue length `n`, average arrival rate `λ`, and average waiting time `W` in the queue.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-mlfq',
    term: 'Multilevel Feedback Queue (MLFQ)',
    topic: 'ch5',
    category: 'Queue Architectures',
    definition:
      'An adaptive multi-queue scheduler allowing processes to move between priority queues: CPU-heavy jobs demote to lower queues with larger quanta, while interactive/aging jobs stay or promote upward.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-mlq',
    term: 'Multilevel Queue (MLQ)',
    topic: 'ch5',
    category: 'Queue Architectures',
    definition:
      'Partitions the ready queue into permanent separate queues by process type (e.g., real-time, interactive, batch), where processes do not move between queues and each queue runs its own algorithm.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-pcs-vs-scs',
    term: 'PCS vs. SCS Contention Scope',
    topic: 'ch5',
    category: 'Thread Scheduling',
    definition:
      'Process-Contention Scope (PCS) schedules Many-to-One/Many-to-Many user threads competing inside one process on LWPs; System-Contention Scope (SCS) schedules kernel threads competing across the entire system (One-to-One default).',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-preemptive-vs-non',
    term: 'Preemptive vs. Non-Preemptive Scheduling',
    topic: 'ch5',
    category: 'Foundations',
    definition:
      'Non-preemptive scheduling keeps the CPU until a process terminates or voluntarily blocks; preemptive scheduling can interrupt a running process when a timer expires or a higher-priority/shorter process arrives.',
    lessonId: 'sch-found',
  },
  {
    id: 'gl-processor-affinity',
    term: 'Processor Affinity (Soft vs. Hard)',
    topic: 'ch5',
    category: 'Multicore Scheduling',
    definition:
      'Keeping a process running on the same CPU core so its L1/L2 cache stays warm. Soft affinity tries to preserve the same core; hard affinity uses OS bitmasks (`sched_setaffinity`) to forbid migration.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-rate-monotonic',
    term: 'Rate-Monotonic (RM) Scheduling',
    topic: 'ch5',
    category: 'Real-Time Scheduling',
    definition:
      'A static-priority real-time scheduler for periodic tasks assigning higher fixed priority to tasks with shorter periods (`1 / period`). Worst-case utilization guarantee is N(2^{1/N} − 1) → ~69.3%.',
    lessonId: 'sch-adv',
  },
  {
    id: 'gl-response-time',
    term: 'Response Time (RT)',
    topic: 'ch5',
    category: 'Metrics',
    definition:
      'Time elapsed from process arrival until it first receives the CPU (`First Start − AT`). Crucial for interactive responsiveness; differs from total waiting time whenever preempted tasks take multiple turns.',
    lessonId: 'sch-found',
  },
  {
    id: 'gl-round-robin',
    term: 'Round Robin (RR) & Time Quantum',
    topic: 'ch5',
    category: 'Classic Algorithms',
    definition:
      'Preemptive time-sharing scheduling giving each ready process up to one fixed time quantum `q` before rotating it to the back of the FIFO queue. Guarantees max wait per turn ≤ (n − 1) × q.',
    examTip: 'Rule of thumb: choose q so roughly 80% of CPU bursts finish within one quantum without excessive context switches.',
    lessonId: 'sch-rr',
  },
  {
    id: 'gl-sjf-srtf',
    term: 'SJF & SRTF (Shortest-Job-First / Shortest-Remaining-Time-First)',
    topic: 'ch5',
    category: 'Classic Algorithms',
    definition:
      'SJF (non-preemptive) picks the smallest total next CPU burst; SRTF (preemptive) interrupts if a newly arrived burst is strictly shorter than the current process’s remaining time. Both give provably minimum average waiting time.',
    examTip: 'Main challenge in real OS kernels is that exact future CPU burst length is unknown in advance.',
    lessonId: 'sch-sjf',
  },
  {
    id: 'gl-starvation',
    term: 'Starvation (Indefinite Blocking)',
    topic: 'ch5',
    category: 'Scheduling Pathologies',
    definition:
      'A condition in Priority (or SJF/SRTF) scheduling where a low-priority or long-burst process sits ready indefinitely because higher-priority or shorter tasks continuously jump ahead of it.',
    lessonId: 'sch-prio',
  },
  {
    id: 'gl-turnaround-vs-waiting',
    term: 'Turnaround Time (TAT) vs. Waiting Time (WT)',
    topic: 'ch5',
    category: 'Metrics',
    definition:
      'Turnaround Time (`CT − AT`) is total time from arrival until completion; Waiting Time (`TAT − BT = CT − AT − BT`) counts only time spent waiting in the ready queue, excluding actual CPU burst execution.',
    lessonId: 'sch-found',
  },

  /* ================= Chapter 6 · Topic 2.2 / Unit 2 (Synchronization Tools) ================= */
  {
    id: 'gl-atomic-variable',
    term: 'Atomic Variable',
    topic: 'ch6',
    category: 'Hardware Synchronization',
    definition:
      'A specialized integer/boolean data type (such as C11 `atomic_int` or Java `AtomicInteger`) whose increments, stores, and updates run via hardware CAS instructions without explicit mutexes.',
    examTip: 'Great for single shared counters, but cannot atomically guard multi-variable invariants like producer–consumer buffers.',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-binary-vs-counting-sem',
    term: 'Binary vs. Counting Semaphore',
    topic: 'ch6',
    category: 'Synchronization Primitives',
    definition:
      'A counting semaphore ranges over unrestricted integer values (initialized to N available resource instances); a binary semaphore is restricted to 0 and 1 (functionally similar to a mutex without ownership).',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-compare-and-swap',
    term: 'Compare-and-Swap (CAS)',
    topic: 'ch6',
    category: 'Hardware Synchronization',
    definition:
      'An atomic CPU instruction `CAS(&val, expected, new_val)` that updates `*val = new_val` ONLY if `*val == expected`, returning the original value of `*val` in one indivisible hardware cycle.',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-condition-variable',
    term: 'Condition Variable',
    topic: 'ch6',
    category: 'Monitors',
    definition:
      'A monitor synchronization queue supporting `x.wait()` (suspend caller & release monitor lock) and `x.signal()` (wake one waiting thread, doing nothing if the queue is empty).',
    examTip: 'Unlike semaphore `signal()`, condition variable `signal()` has no memory—if nobody is waiting, the signal is simply discarded.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-critical-section-reqs',
    term: 'Critical-Section Requirements (ME, Progress, Bounded Waiting)',
    topic: 'ch6',
    category: 'Foundations',
    definition:
      'Any valid critical-section solution must guarantee: (1) Mutual Exclusion (at most 1 thread inside), (2) Progress (only contenders decide next entry without indefinite delay), and (3) Bounded Waiting (finite cap on bypasses after a request).',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-deadlock',
    term: 'Deadlock',
    topic: 'ch6',
    category: 'Liveness Failures',
    definition:
      'A permanent state where two or more threads wait indefinitely for resources/signals held only by other blocked threads in the same waiting cycle (e.g., acquiring `mutexA` then `mutexB` vs. `mutexB` then `mutexA`).',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-liveness',
    term: 'Liveness',
    topic: 'ch6',
    category: 'Liveness Failures',
    definition:
      'A set of system properties ensuring that processes make forward progress and eventually finish execution—violated by deadlock, livelock, and starvation.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-memory-barrier',
    term: 'Memory Barrier (Memory Fence)',
    topic: 'ch6',
    category: 'Hardware Synchronization',
    definition:
      'A hardware instruction forcing all pending memory loads and stores before the barrier to become visible to all other CPU cores before any subsequent memory operation executes.',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-monitor',
    term: 'Monitor',
    topic: 'ch6',
    category: 'Synchronization Primitives',
    definition:
      'A high-level language Synchronization ADT bundling shared private variables and mutually exclusive operations so the compiler guarantees only one thread is active inside the monitor at a time.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-mutex-spinlock',
    term: 'Mutex Lock & Spinlock',
    topic: 'ch6',
    category: 'Synchronization Primitives',
    definition:
      'A Mutex Lock protects critical sections with `acquire()`/`release()` owned by the acquiring thread. A Spinlock busy-waits in a tight loop until unlocked—efficient for short holds on multicore CPUs, wasteful on a single core.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-petersons-solution',
    term: "Peterson's Solution",
    topic: 'ch6',
    category: 'Software Synchronization',
    definition:
      'A classic two-process software solution combining `flag[2]` (intent) and `turn` (deference). Valid conceptually under sequential consistency, but fails on modern CPUs without memory barriers due to instruction/store reordering.',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-priority-inversion',
    term: 'Priority Inversion & Priority Inheritance',
    topic: 'ch6',
    category: 'Liveness Failures',
    definition:
      'Priority Inversion occurs when a high-priority task H waits for a lock held by low-priority task L, while medium-priority task M preempts L indefinitely. Priority Inheritance fixes it by temporarily raising L’s priority to H’s until L releases the lock.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-race-condition',
    term: 'Race Condition',
    topic: 'ch6',
    category: 'Foundations',
    definition:
      'A bug where multiple threads read and write shared data concurrently and the final result depends on the exact instruction interleaving (e.g., `count++` and `count--` interleaving their load/add/store micro-steps).',
    lessonId: 'sync-tools',
  },
  {
    id: 'gl-semaphore',
    term: 'Semaphore (`wait()` / `signal()`)',
    topic: 'ch6',
    category: 'Synchronization Primitives',
    definition:
      'An integer synchronization tool accessed solely via two atomic operations: `wait()`/`P` (decrement, blocking if ≤ 0) and `signal()`/`V` (increment, waking a waiting process if blocked).',
    examTip: 'In non-busy-waiting blocking-list semaphores, a negative value −k means exactly k processes are waiting on its queue.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-signal-wait-vs-continue',
    term: 'Signal-and-Wait vs. Signal-and-Continue',
    topic: 'ch6',
    category: 'Monitors',
    definition:
      'In a monitor `x.signal()`, Signal-and-Wait immediately suspends the signaler so the woken waiter runs next; Signal-and-Continue lets the signaler finish leaving the monitor first, requiring the waiter to re-check conditions with `while`.',
    lessonId: 'sync-sem-mon',
  },
  {
    id: 'gl-test-and-set',
    term: 'Test-and-Set (`test_and_set`)',
    topic: 'ch6',
    category: 'Hardware Synchronization',
    definition:
      'An atomic hardware instruction that reads a boolean target’s previous value, sets `*target = true`, and returns the old value in one uninterruptible step.',
    lessonId: 'sync-tools',
  },

  /* ================= Chapter 7 · Topic 2.2 / Unit 2 (Synchronization Examples) ================= */
  {
    id: 'gl-bounded-buffer-sync',
    term: 'Bounded-Buffer (Producer–Consumer) Semaphores',
    topic: 'ch7',
    category: 'Classic Problems',
    definition:
      'Classic 3-semaphore pattern using `mutex = 1` (buffer access), `empty = n` (free slots), and `full = 0` (filled items). Producers always call `wait(empty)` BEFORE `wait(mutex)` to prevent deadlock.',
    lessonId: 'sync-classic',
  },
  {
    id: 'gl-dining-philosophers',
    term: 'Dining Philosophers Problem',
    topic: 'ch7',
    category: 'Classic Problems',
    definition:
      'Five philosophers around a table sharing five chopsticks, demonstrating deadlock when everyone grabs their left chopstick first. Solved deadlock-free by monitors (`THINKING/HUNGRY/EATING`), asymmetry, atomic pickup, or seating at most 4.',
    lessonId: 'sync-classic',
  },
  {
    id: 'gl-dispatcher-objects',
    term: 'Windows Dispatcher Objects & Adaptive Locks',
    topic: 'ch7',
    category: 'OS Implementations',
    definition:
      'Windows kernel synchronization objects (mutexes, events, timers, semaphores) toggling between Signaled and Nonsignaled states. User-mode `CRITICAL_SECTION` uses an adaptive mutex (spin briefly on multicore, sleep if contended).',
    lessonId: 'sync-impl',
  },
  {
    id: 'gl-java-synchronized',
    term: 'Java `synchronized`, Entry Set & Wait Set',
    topic: 'ch7',
    category: 'Language APIs',
    definition:
      'Every Java object carries an intrinsic monitor lock with an Entry Set (threads waiting to acquire the lock) and a Wait Set (threads paused via `wait()` until `notify()`/`notifyAll()` moves them back to the Entry Set).',
    lessonId: 'sync-impl',
  },
  {
    id: 'gl-linux-seqlock-rcu',
    term: 'Linux Preemption Disable, Spinlocks & Seqlocks',
    topic: 'ch7',
    category: 'OS Implementations',
    definition:
      'Linux uses spinlocks for short SMP kernel holds (replaces them with `preempt_disable()`/`preempt_enable()` on uniprocessor kernels) plus atomic variables and seqlocks for fast lockless-reader updates.',
    lessonId: 'sync-impl',
  },
  {
    id: 'gl-posix-sync',
    term: 'POSIX Mutexes, Named vs. Unnamed Semaphores & Condvars',
    topic: 'ch7',
    category: 'Language APIs',
    definition:
      'Pthreads provides `pthread_mutex_t`, `pthread_cond_wait(&cond, &mutex)` (always wrapped in a `while` loop), Named Semaphores (`sem_open` shared across unrelated processes), and Unnamed Semaphores (`sem_init` shared among threads/mapped memory).',
    lessonId: 'sync-impl',
  },
  {
    id: 'gl-readers-writers',
    term: 'Readers–Writers Problem (First vs. Second) & RW Locks',
    topic: 'ch7',
    category: 'Classic Problems',
    definition:
      'Shared data allowing concurrent readers OR one exclusive writer. First Readers–Writers favors readers (writers may starve); Second Readers–Writers favors waiting writers once ready (readers may starve). Kernel RW locks implement this directly.',
    lessonId: 'sync-classic',
  },
  {
    id: 'gl-transactional-memory',
    term: 'Transactional Memory (STM & HTM)',
    topic: 'ch7',
    category: 'Lock-Free Alternatives',
    definition:
      'An alternative to explicit locks marking code blocks as atomic transactions that either commit cleanly or roll back and retry on data conflict—implemented in software libraries (STM) or CPU cache hardware (HTM).',
    lessonId: 'sync-impl',
  },
];
