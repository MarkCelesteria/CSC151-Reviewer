import { LessonItem } from '../../types/exam';

export const CH1_LESSONS: LessonItem[] = [
  {
    id: 'os-intro',
    number: 1,
    topic: 'ch1',
    title: 'OS Roles, Computer Organization, Interrupts, Storage & DMA',
    source: 'OSC Ch 1 (§1.1–1.2)',
    summary:
      'Start from scratch: what happens inside a computer without an OS, the 4-component stack, von Neumann vs. Harvard hardware, how devices talk to the CPU using interrupts, why memory is layered into tiers, and how DMA frees the CPU.',
    sections: [
      {
        heading: '1. Why Do We Even Need an Operating System?',
        paragraphs: [
          'Imagine buying raw computer parts: a CPU chip (which can only add numbers and run simple machine instructions), sticks of RAM (fast temporary memory), a keyboard, a screen, and a hard drive. On its own, raw hardware does not know what a "file," a "window," a "browser tab," or a "mouse click" is. Every program you wrote would have to manually send electrical signals to the disk motor just to save a single essay.',
          'An Operating System (OS)—like Linux, Windows, macOS, or Android—sits directly between you/your apps and that raw hardware. Textbook authors compare a computer system to four stacked components: Users → Application Programs → Operating System → Computer Hardware (with permanent motherboard Firmware right above raw silicon). Silberschatz also compares the OS to a government: by itself it produces nothing useful directly, yet it creates the safe, orderly environment where applications can do useful work.',
        ],
        example: {
          title: 'Everyday Analogy: The Restaurant Kitchen Manager',
          text: 'Hardware is the stoves, refrigerators, and knives. Applications (your browser, Spotify, game) are the customers ordering meals. The Operating System is the kitchen manager: it hides messy appliance wiring behind a clean menu ("Abstract Machine": compile once, run anywhere), and coordinates who gets each burner fairly without letting anyone grab knives illegally ("Resource Manager").',
        },
        bullets: [
          {
            term: 'Two Core OS Roles (Abstract Machine + Resource Manager)',
            text: 'First, as an Abstract Machine (extended machine), the OS hides ugly hardware quirks behind simple ideas like files, folders, and sockets so app developers do not rewrite disk logic for every brand of SSD. Second, as a Resource Manager (allocator & control program), it referees CPU time, RAM, files, and I/O fairly and catches bugs before one app wrecks another.',
          },
          {
            term: 'User View (Depends on What Device You Hold)',
            text: 'On a personal laptop, one user owns the whole screen, so the OS focuses on making things fast and easy to use for you—not squeezing 100% efficiency out of every CPU cycle. On a phone or tablet, it focuses on touch/voice friendliness and saving battery life. Inside a car engine or microwave (an embedded computer), there is no desktop at all—the OS quietly runs controls in the background.',
          },
          {
            term: 'The Kernel, System Programs & Middleware',
            text: 'People often say "OS" loosely, but technically the one core program that stays loaded in RAM and runs continuously from power-on to power-off is the kernel. Helpful utilities bundled with the OS (like a file explorer, cp/ls commands, or terminal shell) are system programs—they run as user programs, not inside the kernel. Middleware (databases, graphics, messaging frameworks on Android/iOS) sits between the OS and user applications.',
          },
        ],
      },
      {
        heading: '2. How Hardware Devices Signal the CPU: Interrupts vs. Traps',
        paragraphs: [
          'Inside a computer, the CPU and multiple device controllers (small helper chips built into your keyboard, SSD, GPU, and Wi-Fi card) are connected along a shared electrical highway called a system bus, which also leads to main memory (RAM). These devices work at the same time as the CPU, each handling its own local buffer and special-purpose registers, while a matching piece of OS software called a device driver speaks each controller’s dialect.',
          'Wait—when you press a key or when the disk finishes loading a photo, how does the CPU find out? One bad approach would be having the CPU stop every millisecond to ask, "Keyboard, anything yet? Disk, done yet?" (called busy polling). Instead, hardware uses an alert bell called an interrupt: the CPU works on normal math/apps, and a device taps the CPU on the shoulder ONLY when an event actually needs attention.',
        ],
        example: {
          title: 'Everyday Analogy: Doorbell vs. Calling the Doctor',
          text: 'A Hardware Interrupt is like a pizza delivery driver ringing your doorbell while you are reading a book: the event comes from OUTSIDE at an unpredictable moment (asynchronous). A Trap (or Exception) is like YOU deciding to pause mid-sentence to call customer service because you hit a problem or need help (synchronous—tied directly to the exact step you were reading).',
        },
        table: {
          headers: ['Mechanism', 'Where It Comes From', 'Timing Relative to Code', 'Real-World Examples'],
          rows: [
            [
              'Hardware Interrupt',
              'External device controller or hardware timer over the system bus',
              'Asynchronous — can arrive between any two instructions at any moment',
              'You press a key, mouse moves, network packet arrives, disk finishes reading, timer ticks',
            ],
            [
              'Trap / Exception',
              'Generated internally by the CPU instruction currently executing',
              'Synchronous — triggered directly by a specific line/instruction',
              'Dividing by zero, accessing illegal memory, or intentionally asking the OS for a service (system call)',
            ],
          ],
        },
        bullets: [
          {
            term: 'How the CPU Handles an Interrupt (Step by Step)',
            text: '1) The CPU immediately finishes its current instruction, pauses the running program, and saves where it left off (the Program Counter and CPU registers). 2) It reads the interrupt number and uses it as an array index into a low-memory lookup table called the Interrupt Vector (O(1) instant jump—no searching!). 3) It jumps to the small kernel handler function (the Interrupt Service Routine, or ISR) for that device. 4) When the ISR finishes, the CPU restores the saved registers and resumes the interrupted program right where it stopped.',
          },
          {
            term: 'Interrupt Chaining',
            text: 'Modern computers have thousands of devices but a limited table of vector slots (for example, 256 on classic Intel x86). When several devices share a vector number, the OS links their handlers in a list (chaining) and checks each device one by one until the culprit answers.',
          },
          {
            term: 'Maskable vs. Nonmaskable Interrupts (NMI)',
            text: 'Sometimes the kernel is updating delicate internal lists and cannot be safely interrupted for a few microseconds, so it temporarily tells the CPU to ignore routine device alerts—those ignorable alerts are maskable interrupts. Unrecoverable hardware emergencies (like failing RAM parity) use Nonmaskable Interrupts (NMI), which can NEVER be blocked. On Intel architectures, vectors 0–31 are reserved for nonmaskable critical errors/exceptions, while vectors 32–255 handle maskable devices.',
          },
        ],
      },
      {
        heading: '3. Computer Memory Architecture & Storage Hierarchy (Registers → RAM → SSD → Tape)',
        paragraphs: [
          'How does a CPU actually fetch program instructions and data from memory? Classic desktop/server computers follow the von Neumann architecture: both machine instructions AND data variables share the same single main memory (RAM). Wait—having one memory means the CPU cannot easily fetch the next instruction and read data over the exact same wire simultaneously ("von Neumann bottleneck"). Pure Harvard architecture splits instruction memory and data memory completely (common in tiny signal chips). Modern laptops use a clever blend called Modified Harvard architecture: main RAM stays unified, while the super-fast L1 CPU cache splits into an Instruction Cache (L1i) and a Data Cache (L1d)!',
          'Why don’t computers just use one giant super-fast memory for everything? Because physics and cost force a strict trade-off: memory that can run at CPU speeds (billions of operations per second) is tiny and expensive per gigabyte, and loses everything when power goes off (volatile). Meanwhile, cheap terabyte storage that keeps your files forever without electricity (nonvolatile) is thousands or millions of times slower. Computers solve this with a pyramid called the storage hierarchy.',
        ],
        example: {
          title: 'Everyday Analogy: Your Hand, Desk, Filing Cabinet & Warehouse',
          text: 'CPU Registers are the 2 numbers currently in your head/hands—instant access, tiny capacity. SRAM Cache is sticky notes right beside your keyboard. Main Memory (DRAM) is your physical desk surface—huge enough for open textbooks, cleared off at night when power goes out (volatile). Your SSD/HDD is the locked filing cabinet—keeps files safely for years (nonvolatile), even though walking over to open a drawer takes much longer.',
        },
        table: {
          headers: ['Tier (Fastest → Slowest)', 'Lost on Power Off?', 'What It Actually Holds & Why It Exists'],
          rows: [
            ['CPU Registers', 'Yes (Volatile)', 'Built right inside CPU cores; holds the few values being added/compared right this nanosecond (managed by compiler)'],
            ['SRAM Cache (L1/L2/L3)', 'Yes (Volatile)', 'Automatic hardware buffer keeping copies of hot DRAM lines so the CPU does not stall'],
            ['Main Memory (DRAM / RAM)', 'Yes (Volatile)', 'Holds currently running programs and data; wiped clean when you shut down (managed by OS)'],
            ['Nonvolatile Memory (NVM / SSD)', 'No (Nonvolatile)', 'Solid-state flash chips storing your OS, apps, and files permanently; much faster than spinning disks'],
            ['Hard Disk Drive (HDD)', 'No (Nonvolatile)', 'Spinning magnetic platters with moving read/write arms; cheap bulk storage, slower mechanical seek'],
            ['Optical Discs & Magnetic Tape', 'No (Nonvolatile)', 'Sequential archival backups kept off-machine for years (tertiary storage)'],
          ],
        },
        bullets: [
          {
            term: 'Caching & Why Cache Coherency Matters',
            text: 'Caching means keeping a temporary copy of frequently used data in a faster tier (hardware automatically caches DRAM into L1/L2/L3 SRAM; OSes also cache disk blocks in DRAM). That works great on 1 core—until Core A and Core B on a multicore chip both cache variable score = 10. If Core A updates score = 50 in its private L1 cache, hardware Cache Coherency protocols must immediately notify or invalidate Core B’s stale copy so Core B never reads an outdated 10.',
          },
        ],
        callout: {
          kind: 'warn',
          label: 'Zero-Confusion Rule',
          text: 'Never confuse RAM (Main Memory, DRAM) with storage (SSD/HDD). Even fast NVMe SSDs are much slower than DRAM, and the CPU cannot run programs straight off an SSD without loading code into DRAM first.',
        },
      },
      {
        heading: '4. Direct Memory Access (DMA) & Switch Matrices',
        paragraphs: [
          'Suppose a video player wants to load a 4-kilobyte (4,096-byte) chunk of a movie from your SSD into RAM. If the CPU handled this manually via Programmed I/O, the CPU would ask the disk for byte #1, interrupt everything, copy 1 byte into RAM, ask for byte #2, interrupt again—4,096 separate interruptions for one tiny chunk! The CPU would spend all its time acting like a delivery clerk instead of running your apps.',
          'Direct Memory Access (DMA) fixes this cleanly. Instead of moving bytes one by one, the OS gives the device controller a single order: "Here is the starting address in RAM and here is how many bytes to move—go transfer the entire block yourself and ring my doorbell ONLY when all 4,096 bytes are done."',
        ],
        bullets: [
          {
            term: 'How DMA Works Under the Hood',
            text: 'The device driver sets up memory buffers, pointers, and byte counters in the DMA controller. While the DMA chip transfers whole blocks straight between the device controller and main memory (DRAM), the CPU is completely free to keep running other programs. When the final byte lands in RAM, the DMA controller fires just ONE hardware interrupt for the whole block.',
          },
          {
            term: 'Switch Matrix vs. Shared Bus (High-End Systems)',
            text: 'On a simple computer, one shared bus wire lets only one component talk at a time—meaning a busy DMA disk transfer can compete with the CPU for memory access. High-end servers replace the single shared bus with a fast internal switch matrix so the CPU, memory, and multiple DMA controllers can communicate in parallel simultaneously.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Trace read(fd, buf, n) From Scratch: App → Trap → DMA → Return',
    walkthroughSteps: [
      {
        tag: '1. User App Starts',
        line: 'Application calls read(fd, buf, n) in User Mode (mode bit = 1)',
        why: 'Suppose an app wants 4,096 bytes from a file (fd) placed into its RAM array (buf). Because user apps are untrusted, hardware blocks them from touching disk wires directly.',
      },
      {
        tag: '2. Pack Request',
        line: 'C library wrapper loads the syscall ID and arguments (fd, buf, n)',
        why: 'Think of filling out a request slip before handing it across the security counter to the kernel.',
      },
      {
        tag: '3. Trap Into Kernel',
        line: 'CPU runs trap/syscall instruction → jumps via Interrupt Vector into Kernel (mode bit 1 → 0)',
        why: 'Unlike a normal function call, a synchronous trap flips the hardware privilege switch from 1 (User) to 0 (Kernel) and lands strictly on approved OS entry code.',
      },
      {
        tag: '4. Security Check',
        line: 'Kernel verifies fd is legitimately open and buf belongs to this process’s RAM',
        why: 'Without checking buf, a buggy or malicious app could trick the disk into overwriting the OS kernel’s own memory!',
      },
      {
        tag: '5. Launch DMA & Yield',
        line: 'Kernel programs Disk DMA controller, puts app in Waiting, runs another ready app',
        why: 'Disk access takes milliseconds—an eternity to a gigahertz CPU. While DMA copies bytes straight to buf, another program stays productive on the CPU.',
      },
      {
        tag: '6. DMA Interrupt',
        line: 'DMA finishes all 4,096 bytes and fires ONE hardware interrupt to the CPU',
        why: 'Notice the contrast: synchronous trap started the request; asynchronous hardware interrupt announces DMA finished. The ISR moves our app Waiting → Ready.',
      },
      {
        tag: '7. Back to User App',
        line: 'Kernel returns byte count read, flips mode bit 0 → 1, app continues',
        why: 'The app now safely owns its 4,096 bytes in buf and resumes normal unprivileged execution.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'os-ops',
    number: 2,
    topic: 'ch1',
    title: 'Hardware Architectures, Dual-Mode Timers, OS Duties, Environments & FOSS',
    source: 'OSC Ch 1 (§1.3–1.11)',
    summary:
      'Build from single-CPU machines to multicore/NUMA/clustered servers, multiprogramming vs. multitasking, dual-mode & timer math, all 6 OS resource duties, protection vs. security, the 6 computing environments, virtualization, and open-source OS history.',
    sections: [
      {
        heading: '1. Single-Processor, Multicore, NUMA, Blades & Clustered Systems',
        paragraphs: [
          'Computers are classified by how many general-purpose processors they contain. Careful vocabulary prevents common exam traps: a CPU executes general instructions; a core is one individual computation unit; a processor is the physical silicon chip holding one or more cores; and a multicore processor packs several cores onto that single chip. Important distinction: a single-processor laptop still contains special-purpose helper chips (keyboard or disk controllers)—those do NOT make it a multiprocessor because they cannot run general user processes.',
        ],
        bullets: [
          {
            term: 'Asymmetric vs. Symmetric Multiprocessing (SMP) & Multicore',
            text: 'In Asymmetric Multiprocessing, one "boss" (master) processor schedules and assigns tasks to "worker" processors. Modern machines instead use Symmetric Multiprocessing (SMP), where every CPU core is an equal peer running the same OS and sharing physical RAM over a common bus (which limits scaling once too many CPUs contend for that bus, so N processors achieve less than N× speedup). Multicore chips place several cores on one piece of silicon—each core keeps a fast private L1 cache while sharing an L2 cache, cutting power and wire delay.',
          },
          {
            term: 'NUMA (Non-Uniform Memory Access) & Blade Servers',
            text: 'In huge multi-socket servers, wiring every CPU equally to every RAM stick hits a bus bottleneck. NUMA gives each CPU fast "local" RAM over a local bus, while letting it reach "remote" RAM attached to another CPU over a slower interconnect—so smart OSes place a thread near its own memory. Meanwhile, Blade Servers slide multiple independent circuit boards into one chassis; unlike SMP peers, each blade boots independently and runs its own OS.',
          },
          {
            term: 'Clustered Systems, DLM, Graceful Degradation & Fault Tolerance',
            text: 'Clustering links two or more complete, independent machines (nodes) over a LAN or high-speed InfiniBand interconnect, sharing a Storage-Area Network (SAN) pool for high availability. Asymmetric clustering keeps one node as a passive hot standby; Symmetric clustering runs real work on all nodes while monitoring each other. Parallel clusters let multiple nodes access shared data simultaneously using a Distributed Lock Manager (DLM) so edits never collide. Notice two key reliability terms: Graceful Degradation means a system keeps operating at reduced capacity when parts fail; Fault Tolerance means it survives ANY single component failure with zero service loss.',
          },
        ],
      },
      {
        heading: '2. Multiprogramming vs. Multitasking (Time Sharing)',
        paragraphs: [
          'Picture an old 1960s computer that could only hold ONE program in memory at a time. Whenever that program paused to wait for a slow tape drive or printer, the expensive CPU sat 100% idle doing nothing! Engineers solved this with two big evolutionary leaps.',
        ],
        example: {
          title: 'Everyday Analogy: Cooking One Dish vs. Managing Three Burners',
          text: 'Single-job execution is standing motionless for 20 minutes staring at boiling pasta before chopping vegetables. Multiprogramming is putting pasta on to boil, and WHILE it boils (I/O wait), chopping onions for the salad so you are never idle. Multitasking (Time Sharing) is a chef rapidly tasting and stirring 5 dishes every few seconds so EVERY guest feels actively served right now.',
        },
        bullets: [
          {
            term: 'Multiprogramming (Keeping the CPU Busy)',
            text: 'Load several jobs into RAM at once. Job A runs until it pauses for slow I/O (like reading a disk); immediately, the OS switches the CPU to Job B. The goal is pure CPU utilization—even if one program sits waiting 90% of the time, the CPU stays productive.',
          },
          {
            term: 'Multitasking / Time Sharing (Fast Human Interaction)',
            text: 'Multiprogramming alone has a snag: if Job A does pure math with zero I/O, Job B (your text editor) never gets a turn! Multitasking fixes that by interrupting programs dozens of times per second so every user/app gets fast interactive response time. Full multitasking requires CPU scheduling, memory management, virtual memory (letting programs larger than physical RAM run), file systems, protection, synchronization, and deadlock handling.',
          },
        ],
      },
      {
        heading: '3. Dual-Mode Protection & Hardware Timer Math',
        paragraphs: [
          'Once multiple programs share one computer, safety becomes critical. What stops a buggy student program from turning off interrupts, erasing the disk, or trapping itself inside while(true) {} so nobody else ever gets the CPU again? CPUs build a 1-bit hardware lock directly into silicon: the Mode Bit (starting in kernel mode at power-on).',
        ],
        bullets: [
          {
            term: 'Mode Bit: 0 = Kernel (Boss) vs. 1 = User (Guest) + Multimode Rings',
            text: 'When the kernel runs, hardware sets mode bit = 0 (Kernel/Supervisor Mode), unlocking every instruction. When user apps run, hardware sets mode bit = 1 (User Mode), blocking dangerous privileged instructions (I/O hardware access, changing memory maps, managing interrupts, setting the timer, flipping the mode bit). If user code tries one, silicon refuses and traps straight to the OS! Some CPUs go further: Intel x86 uses 4 protection rings (Ring 0 = kernel, Ring 3 = user), ARMv8 has 7 modes, and virtualization adds an extra root/non-root mode for a VMM.',
          },
          {
            term: 'Programmable Timer Math & Linux jiffies (§1.4.3)',
            text: 'Before giving the CPU to a user program, the OS loads a countdown register driven by a fixed-rate clock (changing this timer is privileged!). A variable timer pairs a clock with a counter: for instance, a 10-bit counter (2¹⁰ = 1,024 values) with a 1 ms clock produces programmable intervals from 1 ms to 1,024 ms in 1 ms steps. When the counter hits 0, hardware triggers an interrupt, flips mode bit → 0, and hands control back to the OS—defeating infinite loops. In Linux, kernel parameter HZ sets ticks per second (e.g., HZ = 250 fires one tick every 4 ms), and jiffies counts total timer ticks since boot.',
          },
        ],
        callout: {
          kind: 'warn',
          label: 'Remember the Bit Numbers',
          text: 'In Silberschatz OSC, Mode Bit 0 = Kernel Mode (privileged) and Mode Bit 1 = User Mode (restricted). Switching User → Kernel happens strictly through traps/interrupts to fixed vector addresses—a user app can never set its own mode bit to 0.',
        },
      },
      {
        heading: '4. What Resources Does the OS Manage? (6 Duties + Protection vs. Security)',
        paragraphs: [
          'If someone asks you on an exam to summarize "everything an OS manages," Chapter 1 (§1.5–1.6) organizes the entire operating system around six core management jobs plus safety rules:',
        ],
        table: {
          headers: ['OS Responsibility (§1.5)', 'What It Actually Controls in Plain English'],
          rows: [
            ['1. Process Management', 'A program on disk is passive; a process in RAM is active (has a Program Counter, 1 per thread). 5 duties: create/delete processes, schedule onto CPUs, suspend/resume, synchronize, and enable IPC communication.'],
            ['2. Memory Management', 'Main memory (DRAM) is the only large storage the CPU addresses directly byte-by-byte. 3 duties: track which bytes each process owns, allocate/free space, and decide what moves in/out of RAM.'],
            ['3. File-System Management', 'Hides messy disk sectors behind a clean logical unit—the file—plus folders (directories). Duties: create/delete files & dirs, access primitives, map onto physical disks, permissions, and backups.'],
            ['4. Mass-Storage Management', 'Manages on-line HDDs/SSDs: mounting/unmounting drives, free-space tracking, storage allocation, disk scheduling (cutting seek time), partitioning, and moving archival data to tertiary storage (optical/tape).'],
            ['5. Cache Management', 'Software/OS manages disk-block & distributed file replicas while CPU hardware maintains L1/L2 cache coherency; limited cache size requires smart replacement policies.'],
            ['6. I/O Subsystem (3 Parts)', 'Hides raw device quirks using: (a) a memory-management layer for buffering, caching, and spooling; (b) a general device-driver interface; and (c) device-specific drivers.'],
          ],
        },
        bullets: [
          {
            term: 'Protection vs. Security (§1.6) + UID / GID / SID & setuid',
            text: 'Protection is INTERNAL access control inside the computer (memory fences, timers, file permissions stopping Process A from snooping on Process B). Security defends against EXTERNAL and malicious attacks (viruses, worms, Denial-of-Service / DoS floods, identity/service theft). Think carefully: if a hacker steals your password, internal protection thinks they ARE you—so stolen credentials bypass protection unless security stops them! UNIX attaches numeric User IDs (UID) and Group IDs (GID) (Windows: SIDs) to every process; trusted UNIX utilities like passwd use the setuid bit to temporarily escalate effective rights to the file owner (root) only for that single controlled job.',
          },
        ],
      },
      {
        heading: '5. Virtualization, Distributed Systems, Data Structures & Computing Environments',
        paragraphs: [
          'Operating systems run across wildly different hardware setups today—from smart lightbulbs to global cloud data centers:',
        ],
        bullets: [
          {
            term: 'Virtualization vs. Emulation (§1.7) & Distributed Systems (§1.8)',
            text: 'Emulation translates instructions in software when the guest CPU differs from the host CPU (slow—like Rosetta running old PowerPC Mac apps on Intel). Virtualization runs a guest OS compiled for the SAME native CPU directly under a Virtual Machine Manager (VMM, like VMware ESX or KVM) at near-native speed. Across networks (PAN a few feet via Bluetooth, LAN a building, MAN a city, WAN across continents via TCP/IP), a Network OS connects independent machines that share files autonomously, whereas a Distributed OS blends them so closely they feel like one unified machine.',
          },
          {
            term: 'Kernel Data Structures (§1.9)',
            text: 'Kernels rely on singly/doubly/circular linked lists (O(n) search), LIFO stacks (function calls), FIFO queues (ready/print queues), balanced binary search trees / Linux red-black trees (O(lg n) lookup vs. O(n) worst-case unbalanced), hash maps (O(1) key-to-slot lookup with collision chaining), and bitmaps (1 bit per disk block—8× smaller than 1 byte booleans!).',
          },
        ],
        table: {
          headers: ['Environment (§1.10)', 'Key Idea, Hardware Reality & Real Examples'],
          rows: [
            ['Traditional Computing', 'Evolved from batch jobs → interactive → time-sharing. Modern offices add web portals and thin clients (browser-only terminals); homes add firewalls and networked printers.'],
            ['Mobile Computing', 'Smartphones/tablets prioritize battery life: smaller RAM/storage and fewer, slower CPU cores, compensated by GPS, accelerometers & gyroscopes (enabling AR) plus Wi-Fi 802.11 / cellular (iOS, Android).'],
            ['Client–Server', 'Compute servers execute actions (e.g., SQL queries); File servers offer CRUD file access (e.g., web servers). Main weakness: the central server becomes a single bottleneck under heavy load.'],
            ['Peer-to-Peer (P2P)', 'No fixed server—every peer acts as both client and server, eliminating bottlenecks. Service discovery uses centralized lookup (Napster), broadcast discovery protocol (Gnutella), or hybrid login + peer calls (Skype).'],
            ['Cloud Computing', 'Built on virtualization (public, private, or hybrid). Delivers SaaS (finished apps like Google Docs), PaaS (databases/stacks), or IaaS (raw virtual servers/storage like AWS EC2).'],
            ['Real-Time Embedded', 'Most common computers (microwaves, car fuel injection, factory robot arms). Defined by strict fixed time deadlines—a late answer is a failure! Runs embedded Linux/RTOS, or zero-OS ASIC chips.'],
          ],
        },
      },
      {
        heading: '6. Free & Open-Source OS History (GNU/Linux, BSD, Solaris & Licenses)',
        paragraphs: [
          'In the 1950s–1970s, computer makers shipped readable source code freely (like DEC’s DECUS user group). By 1980, proprietary closed binaries dominated—sparking the free and open-source movement you rely on today:',
        ],
        bullets: [
          {
            term: 'Free Software vs. Open Source & Copyleft GPL (§1.11.1–1.11.2)',
            text: 'Free Software (started by Richard Stallman in 1984 with GNU, the 1985 GNU Manifesto, and the Free Software Foundation / FSF) means four freedoms—run, study/modify, and redistribute with or without changes—not zero price! Copyleft licenses like GNU GPL require anyone distributing modified binaries to keep those same freedoms open in source form. Note the subset rule: ALL free software is open source, yet NOT all open-source licenses include those strict redistribution freedoms.',
          },
          {
            term: 'GNU/Linux, BSD UNIX & Solaris (§1.11.3–1.11.6)',
            text: 'By 1991 GNU had compilers, editors, and libraries, yet lacked a kernel—until Finnish student Linus Torvalds released the Linux kernel (1991) under the GPL (1992). Technically, Linux is ONLY the kernel; the complete OS is GNU/Linux (Ubuntu, Fedora, Debian). Meanwhile, UC Berkeley’s BSD UNIX emerged from AT&T UNIX and—after a lawsuit settled—shipped completely open as 4.4BSD-lite (1994, source under /usr/src/), spawning FreeBSD, OpenBSD, NetBSD, and Apple’s open-source Darwin kernel. Sun Microsystems open-sourced Solaris as OpenSolaris (2005); after Oracle bought Sun (2009), the community continued development as Illumos.',
          },
        ],
      },
    ],
    walkthroughTitle: 'Classify Real Scenarios: Mode Bit, Timer Math, Clusters, Environments & FOSS',
    walkthroughSteps: [
      {
        tag: 'Scenario 1 · Programmable Timer Math',
        line: 'A 10-bit countdown register ticks on a 1 ms hardware clock before interrupting the CPU.',
        why: 'Because 2¹⁰ = 1,024, the OS can program CPU time slices anywhere from 1 ms to 1,024 ms in 1 ms steps—and user code in mode bit = 1 cannot tamper with the register.',
      },
      {
        tag: 'Scenario 2 · Shared Password Theft',
        line: 'An attacker steals Alice’s real password and logs in to delete her files.',
        why: 'Internal OS Protection sees valid UID = Alice and allows access; preventing password theft and DoS floods is the job of Security, not Protection alone!',
      },
      {
        tag: 'Scenario 3 · P2P vs. Client–Server',
        line: 'Skype uses a central login server, then streams live voice directly peer-to-peer.',
        why: 'Pure Client–Server bottlenecks at the server; pure Gnutella broadcasts discovery everywhere; Skype uses the classic hybrid discovery model.',
      },
      {
        tag: 'Scenario 4 · GPL vs. Proprietary',
        line: 'Why is "Linux" technically called GNU/Linux, and how does macOS differ?',
        why: 'Linus Torvalds wrote the kernel (1991, GPL 1992) paired with Stallman’s GNU userland tools. Windows is closed proprietary software, whereas macOS is hybrid—combining open-source Darwin (BSD + Mach) with proprietary upper layers.',
        isAnswer: true,
      },
    ],
  },
];
