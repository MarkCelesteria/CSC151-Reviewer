import { LessonItem } from '../../types/exam';

export const CH3_LESSONS: LessonItem[] = [
  {
    id: 'proc',
    number: 5,
    topic: 'ch3',
    title: 'Process Concept, Queues, 3 Schedulers, PCB, 5 States & fork/exec/wait',
    source: 'OSC Ch 3 (§3.1–3.3)',
    summary:
      'What a living process is vs. a dead file, how its RAM splits into 4 zones, how Job/Ready/Device queues and Short/Long/Medium-term schedulers coordinate I/O-bound vs. CPU-bound jobs, context switching PCBs, and how fork/exec/wait, CreateProcess, zombies, orphans & Android ranks work.',
    sections: [
      {
        heading: '1. Program vs. Process & What Lies Inside a Process’s RAM (§3.1.1)',
        paragraphs: [
          'Think about the file chrome.exe or a compiled C file sitting quietly in your folder on your SSD. While it sits on disk, it is just dead bytes—it cannot compute anything. That passive file is called a Program. The moment you double-click it or run it in the terminal, the OS loads those instructions into DRAM, gives it a current step number (Program Counter), opens files for it, and starts executing it. That living, active instance is called a Process.',
          'Notice a big insight: you can open the SAME program file twice (two Notepad windows). That gives 1 program on disk, yet 2 completely separate processes in RAM—each typing different text and keeping its own private Heap/Stack memory (even if they share read-only Text code)!',
          'When the OS puts a process into RAM, it organizes the process’s memory into four clean sections from bottom (low address) to top (high address):',
        ],
        bullets: [
          {
            term: 'Text Section (Executable Code · Fixed Size, Read-Only)',
            text: 'Holds the compiled machine instructions (your functions and loops). Marked read-only so a bug cannot accidentally overwrite its own code.',
          },
          {
            term: 'Data Section (Globals & Statics · Fixed Size)',
            text: 'Stores global variables and static variables (initialized and uninitialized/BSS) that live for the entire lifetime of the program (e.g., int score = 0; outside any function).',
          },
          {
            term: 'Heap (Dynamic Memory Growing Upward ↑)',
            text: 'Extra workspace you ask for while the program runs—such as malloc() in C or new Object() in Java—whenever you do not know sizes ahead of time.',
          },
          {
            term: 'Stack (Temporary Call Memory Growing Downward ↓)',
            text: 'Whenever you call a function like add(3, 5), the CPU pushes a stack frame holding parameters, local variables, and the return address. When add() ends, its frame pops off. Notice Heap grows UP toward Stack while Stack grows DOWN toward Heap—sharing the free gap in between (stack/heap overflow happens only if they collide!).',
          },
        ],
        example: {
          title: 'Everyday Analogy: Recipe Book vs. Active Cooking Session',
          text: 'A Program is the printed recipe sitting closed on your shelf. A Process is you actively cooking in the kitchen: you have a bookmark showing which step you are on right now (Program Counter), bowls on the counter (Heap/Stack variables), and if two chefs cook the exact same recipe in two kitchens, each has their own separate bookmark and ingredients.',
        },
      },
      {
        heading: '2. The Process Control Block (PCB), Five States & Context Switching (§3.1.2–3.1.3)',
        paragraphs: [
          'Your computer might have only 4 CPU cores, yet 150 processes are open at once. Whenever the OS pauses Process A to run Process B, how does the OS remember EVERY detail of Process A so A picks up mid-equation later without noticing it stopped? For every process, the kernel keeps a dedicated dossier in kernel RAM called a Process Control Block (PCB)—in Linux, the C struct task_struct.',
        ],
        bullets: [
          {
            term: 'What Lives Inside a PCB (And What Triggers a Context Switch)',
            text: '1) Process State & PID. 2) Program Counter (exact next instruction address). 3) CPU Registers. 4) CPU-scheduling info (priority, queue pointers). 5) Memory-management info (base/limit registers, page tables). 6) Accounting info (CPU time used). 7) I/O status (open files, allocated devices). Switching the CPU from Process A to Process B is a Context Switch (triggered by interrupt, syscall trap, or timer expiration): save A’s state into PCB_A, pick B, load B’s saved registers/memory maps from PCB_B, and resume. Context switches do ZERO useful app work—they are pure overhead whose speed depends on RAM speed, register count, and hardware support.',
          },
        ],
        table: {
          headers: ['State', 'Plain-English Meaning & Exact Next Transitions'],
          rows: [
            ['New', 'OS is building the PCB and admitting the job → moves New → Ready.'],
            ['Ready', 'Loaded in RAM with everything needed; waiting in the Ready Queue → Scheduler dispatches Ready → Running.'],
            ['Running', 'Actively executing on a core right now. Leaves via exit() (→ Terminated), timer slice end (→ Ready), or slow I/O / wait() (→ Waiting).'],
            ['Waiting', 'Blocked on slow I/O, sleep(), or a child finishing. Even if the CPU sits 100% idle, a Waiting process CANNOT run until that event finishes (Waiting → Ready).'],
            ['Terminated', 'Finished exit(); resources freed while its small PCB lingers briefly until parent collects status.'],
          ],
        },
        callout: {
          kind: 'warn',
          label: 'Exam Gold Rule: Waiting → Ready (NEVER → Running)',
          text: 'When a slow disk read finishes, the interrupt wakes the blocked process from Waiting straight into the READY QUEUE—NEVER straight onto Running! Even if the CPU is idle, the scheduler still dispatches fairly from Ready.',
        },
      },
      {
        heading: '3. Scheduling Queues, 3 Scheduler Levels & I/O-Bound vs. CPU-Bound Mix (§3.2)',
        paragraphs: [
          'How does the OS keep track of dozens of Ready and Waiting PCBs? It links PCBs into three queues—and coordinates three timescales of schedulers:',
        ],
        table: {
          headers: ['Queue or Scheduler', 'What It Holds / Controls in Plain English'],
          rows: [
            ['Job Queue', 'Every process currently admitted into the entire system.'],
            ['Ready Queue', 'All processes sitting in RAM ready and waiting eagerly for a free CPU core (heart of the queueing diagram!).'],
            ['Device / Wait Queues', 'Separate lines per I/O device (disk queue, printer queue, or child-wait queue); when I/O finishes, PCBs loop right back to Ready.'],
            ['Short-Term (CPU) Scheduler', 'Runs milliseconds apart to pick who runs next from the Ready Queue—must be super fast!'],
            ['Long-Term Scheduler', 'Controls the Degree of Multiprogramming (total count of processes admitted into RAM) and tries to balance a healthy mix of jobs.'],
            ['Medium-Term Scheduler (Swapping)', 'When RAM gets overcrowded, swapping temporarily moves paused processes out to disk and swaps them back later to lower the degree of multiprogramming.'],
          ],
        },
        bullets: [
          {
            term: 'Mixing I/O-Bound vs. CPU-Bound Processes',
            text: 'An I/O-bound process (like a browser or word processor) runs many tiny short CPU bursts before waiting on disk, network, or keyboard—so it needs quick CPU access whenever I/O completes. A CPU-bound process (like 3D rendering or matrix math) runs a few massive long CPU bursts—needing longer uninterrupted turns. Keeping a balanced mix ensures that while CPU-bound jobs crunch numbers, I/O devices stay busy serving I/O-bound jobs simultaneously!',
          },
        ],
      },
      {
        heading: '4. Process Creation, Termination, Zombies, Orphans & Android (§3.3)',
        paragraphs: [
          'Every time you type ls in a terminal (inspect the full process tree on Linux with ps -el or pstree!), an existing parent process spawns a child process rooted back to PID 1 (systemd / init). Designing creation forces three OS choices: (1) Resource sharing (child shares all, some, or zero parent resources), (2) Execution (parent & child run concurrently, or parent waits), and (3) Address space (child clones parent memory vs. loads a brand-new program).',
        ],
        bullets: [
          {
            term: 'UNIX fork() / exec() / wait() vs. Windows CreateProcess()',
            text: 'UNIX splits creation into two steps: fork() clones the parent into a separate private RAM copy—called ONCE, yet returning TWICE (0 inside child, child’s positive PID inside parent!). Immediately calling exec() wipes the child’s memory and loads a brand-new program (if exec() succeeds, code after it never runs). Meanwhile, the parent calls wait(&status) to pause until the child calls exit(status). By contrast, Windows bundles creation + loading into a single CreateProcess() call taking ~10 arguments (program name, command line, security/thread attributes, startup window/handles, and a PROCESS_INFORMATION output struct) and waits with WaitForSingleObject().',
          },
          {
            term: 'Aborting Children, Cascading Termination, Zombies vs. Orphans',
            text: 'A parent can forcibly abort (kill) a child if the child hogs resources, is no longer needed, or when the parent exits—some OSes enforce cascading termination, killing every descendant automatically if a parent ends! Two tricky states happen around exit(): a Zombie is a child that ALREADY exited, yet its alive parent has not called wait() yet—taking up ONLY one tiny process-table slot (zero RAM or CPU!) until wait() reaps it. An Orphan is the opposite: a living child whose parent exited first—adopted automatically by init/systemd (PID 1), which later calls wait().',
          },
          {
            term: 'Real-World Hierarchies: Chrome Sandboxing & Android Ranks',
            text: 'Early single-process browsers crashed completely if one tab crashed; modern Chrome isolates a Browser process, GPU process, and separate sandboxed Renderer processes per tab. On memory-tight phones, Android assigns every process the highest importance rank it qualifies for and kills from bottom to top when RAM runs low: Empty (killed 1st) → Background → Service (e.g., background music) → Visible → Foreground (killed LAST).',
          },
        ],
      },
    ],
    walkthroughTitle: 'Trace fork(), Private Memory Copies & wait() (OSC Fig 3.30)',
    walkthroughSteps: [
      {
        tag: '1. Before fork()',
        line: 'int value = 5;  // Only Parent P0 exists',
        why: 'Right now there is 1 process (P0) with global variable value = 5 sitting in P0’s data section.',
      },
      {
        tag: '2. Call fork()',
        line: 'pid_t pid = fork();',
        why: 'The OS clones P0 into child P1. Both P0 and P1 have value = 5, in SEPARATE private RAM spaces! Now P0 receives pid = P1’s positive PID, while P1 receives pid = 0.',
      },
      {
        tag: '3. Child Runs if(pid == 0)',
        line: 'if (pid == 0) { value += 15; return 0; }',
        why: 'Only P1 enters this if-block. P1 raises its OWN private copy of value to 20, then exits cleanly with code 0.',
      },
      {
        tag: '4. Parent Waits',
        line: 'else if (pid > 0) { wait(NULL); printf("PARENT: value = %d", value); }',
        why: 'P0 pauses at wait() until P1 finishes (preventing P1 from lingering as a Zombie), then prints its own variable value.',
      },
      {
        tag: '5. Final Output',
        line: 'Prints: PARENT: value = 5  (NOT 20!)',
        why: 'Key lesson: child processes created by fork() own isolated memory copies—changes inside P1 never bleed back into P0 unless they explicitly set up IPC!',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'ipc',
    number: 6,
    topic: 'ch3',
    title: 'IPC Models, Circular Buffers, POSIX/Mach/ALPC, Pipes, Sockets & RPC',
    source: 'OSC Ch 3 (§3.4–3.9)',
    summary:
      'Why processes cooperate, shared memory vs. message passing, circular buffer math (SIZE − 1), naming/rendezvous/buffering, concrete OS implementations (POSIX shm_open/mmap, Mach ports, Windows ALPC tiers, ordinary vs. named pipes), sockets, and RPC/Android Binder.',
    sections: [
      {
        heading: '1. Why Processes Cooperate & The Two IPC Models (§3.4)',
        paragraphs: [
          'An Independent process shares zero data—nothing another program does can affect it, so it needs zero communication. By contrast, Cooperating processes affect or are affected by each other (via Interprocess Communication, IPC) for three major reasons: (1) Information sharing (multiple apps/users reading one file), (2) Computation speedup (splitting a huge job into parallel cooperating pieces), and (3) Modularity (splitting UI, network, and database engines cleanly).',
        ],
        example: {
          title: 'Everyday Analogy: Shared Whiteboard vs. Passing Sealed Envelopes',
          text: 'Shared Memory is setting up one shared whiteboard in a hallway. The building manager (OS kernel) unlocks the room ONCE; after that, Alice writes directly on the board and Bob reads it instantly at raw speed—though Alice and Bob must be careful not to scribble over each other at the exact same second! Message Passing is handing sealed letters to the mailroom clerk (the kernel) every time you want to send anything—slower for huge books because the clerk copies every envelope, yet completely safe and works even across different cities (networks).',
        },
        table: {
          headers: ['Feature', 'Shared Memory', 'Message Passing'],
          rows: [
            ['How Often Kernel Runs', 'Only at initial setup! Zero kernel syscalls during normal reads/writes', 'Every single send() and receive() traps into the OS kernel'],
            ['Best Use Case & Speed', 'Fastest speed—ideal for big shared buffers on ONE host', 'Best for smaller messages and distributed systems over networks'],
            ['Hard Part for Programmers', 'Processes must carefully synchronize reads/writes themselves', 'Designing naming, blocking rules, and queue buffering'],
          ],
        },
      },
      {
        heading: '2. Understanding the Circular Bounded vs. Unbounded Buffer (§3.5)',
        paragraphs: [
          'In the classic Producer–Consumer problem, a Producer process creates items and writes them into a shared buffer while a Consumer reads them. An Unbounded Buffer has zero artificial size cap (producer never waits for space, though physical RAM eventually limits it). A Bounded Buffer uses a fixed-size circular array buffer[BUFFER_SIZE] tracked by two wrapping indices: "in" (next free slot to write) and "out" (next full slot to read).',
          'Using modulo wrap-around ((idx + 1) % BUFFER_SIZE) wraps the end of the array seamlessly back to 0 like a clock face! Catch: if you allowed ALL N slots to fill, "in" would land back on "out" (in == out), making a 100%-full buffer look identical to an empty 0-item buffer! Leaving ONE empty sentinel slot fixes this cleanly:',
        ],
        bullets: [
          {
            term: 'Empty Condition: in == out',
            text: 'Both write pointer and read pointer sit on the same slot—zero unread items exist, so Consumer waits.',
          },
          {
            term: 'Full Condition: (in + 1) % BUFFER_SIZE == out (Max Items = SIZE − 1)',
            text: 'The very next step after "in" would land right on top of "out", so Producer stops early! Because 1 sentinel slot stays empty, a 10-slot buffer holds at most 9 items.',
          },
        ],
      },
      {
        heading: '3. Message Passing Rules & Real OS Implementations (§3.6–3.7.3)',
        paragraphs: [
          'Message-passing links rely on three design choices: Naming (Direct names the exact peer send(P, msg)/receive(Q, msg) tightly coupling 1 pair; Indirect names a shared Mailbox/Port decouple senders & receivers), Synchronization (Blocking = synchronous wait; Non-blocking = asynchronous immediate return; putting Blocking Send + Blocking Receive together creates a hand-to-hand Rendezvous), and Capacity (Zero capacity forces rendezvous; Bounded n queues up to n messages; Unbounded lets sender never block).',
        ],
        table: {
          headers: ['Real OS IPC System', 'Exact Calls, Structures & How It Works Under the Hood'],
          rows: [
            [
              'POSIX Shared Memory (§3.7.1)',
              '5-step memory-mapped file flow: 1) shm_open(name, O_CREAT|O_RDWR, 0666) → 2) ftruncate(fd, 4096) → 3) mmap(..., MAP_SHARED, fd, 0) → 4) sprintf/read ptr → 5) shm_unlink(name) (only one process unlinks; older glibc links -lrt).',
            ],
            [
              'Mach Ports (macOS/iOS §3.7.2)',
              'One-way finite mailboxes (many senders, 1 receiver). Each task starts with a Task Self port (talk to kernel) & Notify port (kernel events), created via mach_port_allocate() and used with mach_msg(). If full, sender chooses: wait forever, wait n ms, return immediately, or let OS hold 1 message temporarily.',
            ],
            [
              'Windows ALPC (§3.7.3)',
              'Non-public Advanced Local Procedure Call selects speed tier by size: ≤ 256 bytes copy inline via port message queue; larger messages share a memory Section Object; huge payloads let server read/write directly inside the client’s address space!',
            ],
          ],
        },
      },
      {
        heading: '4. Pipes, Sockets & Remote Procedure Calls (§3.7.4–3.8)',
        paragraphs: [
          'Beyond shared memory and local mailboxes, operating systems support three powerhouse channels used in UNIX terminals, web servers, and mobile apps:',
        ],
        bullets: [
          {
            term: 'Ordinary Pipes vs. Named Pipes (FIFOs)',
            text: 'In a shell pipeline (ls | less), pipe(fd) creates two file descriptors: fd[0] = read end and fd[1] = write end. Parent closes the unused end, child closes the opposite end, and data flows strictly one-way only between related parent–child processes until both exit. By contrast, a Named Pipe (created with mkfifo on UNIX) gets a real path name in the file system—surviving until deleted and letting totally UNRELATED processes communicate two-way (half-duplex on UNIX; full-duplex even across machines on Windows)!',
          },
          {
            term: 'Sockets (TCP, UDP, Multicast & Java Port 6013)',
            text: 'A Socket is an endpoint (IP + 16-bit Port). Servers listen on reserved well-known ports below 1024 (SSH = 22, HTTP = 80), while clients get ports > 1024; 127.0.0.1 is always your own machine’s loopback address. Java provides connection-oriented ordered TCP (e.g., a ServerSocket(6013) blocking in accept(), writing the date string, then calling close()), connectionless UDP, and one-to-many Multicast sockets.',
          },
          {
            term: 'Remote Procedure Calls (RPC), XDR, Semantics & Android Binder',
            text: 'RPC hides networking so calling a remote function looks like a local call. A Client Stub finds the server (binding via fixed port or matchmaker/rendezvous daemon) and packs ("marshals") parameters into machine-independent XDR format (fixing Big-Endian vs. Little-Endian CPU differences), while the Server Stub unpacks them. Because networks drop/duplicate packets, RPC uses timestamps to guarantee "at most once" (rejects duplicates) or adds ACKs for "exactly once". On Android, apps use RPC via the Binder framework, defining service interfaces in AIDL (Android Interface Definition Language) which auto-generates stubs and marshals calls.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Trace a Circular Buffer Step-by-Step (BUFFER_SIZE = 4, Max Usable = 3)',
    walkthroughSteps: [
      {
        tag: '1. Start Empty',
        line: 'in = 0, out = 0  →  buffer = [ _, _, _, _ ]',
        why: 'Initially in == out, which is the exact formula for EMPTY. Zero items are inside.',
      },
      {
        tag: '2. Produce 3 Items',
        line: 'Write A at 0 (in=1), B at 1 (in=2), C at 2 (in=3)  →  [ A, B, C, _ ]',
        why: 'Each time before writing, the producer checks if (in + 1) % 4 == out. Since 1, 2, 3 ≠ 0, all three writes succeed.',
      },
      {
        tag: '3. Hit Sentinel Full Check',
        line: 'Check full: (in + 1) % 4 = (3 + 1) % 4 = 4 % 4 = 0 == out → FULL!',
        why: 'Even though slot [3] looks physically empty, writing there would advance in to 0 == out, fooling the consumer into thinking the buffer is EMPTY! So slot [3] stays sentinel-locked.',
      },
      {
        tag: '4. Consume 1 & Wrap Around',
        line: 'Consume A at out=0 (out becomes 1) → Now (3 + 1) % 4 = 0 ≠ 1, so Produce D at 3 and wrap in → 0!',
        why: 'Consumer freed slot [0], so producer safely drops D into slot [3] and modulo wraps in back to 0. Now [ D, B, C, _ ] holds 3 items again with (0+1)%4 == 1 == out.',
        isAnswer: true,
      },
    ],
  },
];
