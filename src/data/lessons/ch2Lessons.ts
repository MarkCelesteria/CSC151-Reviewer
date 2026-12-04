import { LessonItem } from '../../types/exam';

export const CH2_LESSONS: LessonItem[] = [
  {
    id: 'os-syscalls',
    number: 3,
    topic: 'ch2',
    title: 'OS Services, UI History, System Calls, Utilities, Linkers & Portability',
    source: 'OSC Ch 2 (§2.1–2.6)',
    summary:
      'What concrete services an OS provides to users vs. the machine itself, how shells/GUIs actually run commands, how API calls turn into kernel system calls, the 7 categories of bundled system utilities, linking/loading binaries, and why apps are OS-specific.',
    sections: [
      {
        heading: '1. The Two Sides of Operating-System Services & User Interfaces (§2.1–2.2)',
        paragraphs: [
          'If you ask "what does an OS actually do all day?", Silberschatz splits OS services into two groups. The first group makes life convenient and safe for human users and app developers. The second group does not help one individual app run prettier—it keeps the overall machine fair, secure, and accounted for when many users and apps share one computer.',
        ],
        table: {
          headers: ['Services Designed to Help Users & Apps', 'Services Designed for System Efficiency & Safety'],
          rows: [
            ['User Interface: Command-line shells (bash/zsh), graphical desktops (GUI), or touch/voice UIs', 'Resource Allocation: Deciding which process gets CPU cycles, memory pages, or disk bandwidth'],
            ['Program Execution: Loading your app into RAM, running it, and cleanly ending it on success or crash', 'Logging & Accounting: Tracking CPU hours, disk quotas, and telemetry for tuning or billing'],
            ['I/O Operations: Safely talking to printers, screens, disks, and networks on an app’s behalf', 'Protection & Security: Checking permissions between processes and verifying passwords/tokens at login'],
            ['File-System Manipulation: Creating, reading, searching, renaming, and deleting files/folders', '—'],
            ['Communications: Letting separate programs exchange data on one host or across a network', '—'],
            ['Error Detection: Spotting bad RAM bits, unplugged cables, divide-by-zero, or stuck jobs', '—'],
          ],
        },
        bullets: [
          {
            term: 'CLI Shells (Built-In Commands vs. UNIX External Programs)',
            text: 'A Command-Line Interface (shell like csh, bash, or zsh) reads typed text commands—ideal for quick automation via interpreted shell scripts. Notice a super clever UNIX design: instead of hardcoding every command inside the shell itself, typing "rm file.txt" tells the shell to locate and run a separate program binary (/bin/rm) with "file.txt" as its argument! That means programmers can add 100 new commands without touching a single line of the shell itself.',
          },
          {
            term: 'GUI Origins (Desktop Metaphor) & Touch-Screen Interfaces',
            text: 'A GUI uses windows, icons, folders, and menus clicked by a mouse—pioneered at Xerox PARC on the Xerox Alto (1973), popularized by the 1980s Apple Macintosh and Microsoft Windows 1.0 (which sat atop MS-DOS), with KDE/GNOME bringing GUIs to UNIX. On phones and tablets with no space for a mouse, touch screens replace hardware keyboards with simulated keyboards and swipe gestures (such as Apple iOS Springboard). Choosing CLI vs. GUI is simply user preference—the UI sits outside the core OS architecture.',
          },
        ],
      },
      {
        heading: '2. Wait—What Is the Difference Between an API and a System Call? (§2.3)',
        paragraphs: [
          'Suppose you are writing a C program and type printf("Hi\\n") or read(fd, buf, 100), or in Java you call FileInputStream.read(). Beginners often think printf() itself talks to the screen hardware directly. In reality, your code calls a normal user-space helper library called an API (Application Programming Interface)—such as POSIX/libc on UNIX/Linux/macOS, the Windows API, or the Java API.',
          'Inside that Run-Time Environment (RTE) sits the System-Call Interface, which executes the tiny trap instruction that rings the OS kernel’s doorbell: the System Call! Why add an API wrapper in the middle? Two huge reasons: (1) Portability—calling POSIX open() lets your C code recompile cleanly on Linux, macOS, and BSD even though their internal hardware trap numbers differ; and (2) Simplicity—raw kernel traps require packing obscure binary register codes.',
        ],
        example: {
          title: 'Everyday Analogy: Ordering Through Waiters (API) vs. Kitchen Ticket Numbers (Syscall)',
          text: 'You (the app) read the printed English menu (the API: open, read, printf) rather than shouting raw code numbers into the kitchen. The waiter (libc / Run-Time Environment) translates your order into Ticket #5 ("read file"), walks through the swinging kitchen door (the trap instruction, flipping mode bit 1 → 0), and hands it to the System-Call Table inside the kernel kitchen.',
        },
        bullets: [
          {
            term: 'System-Call Interface & Dispatch Table (One Entry Point)',
            text: 'Every system call in an OS has a unique ID number (e.g., read = 0, write = 1, open = 2). The kernel maintains an array of function pointers called the System-Call Table indexed by those numbers. When the library triggers a trap with syscall #0, the kernel looks up index 0, verifies parameters, executes sys_read(), and returns only the byte count/status code back to user mode.',
          },
          {
            term: 'Method 1 to Pass Parameters — CPU Registers',
            text: 'Put arguments right inside fast CPU registers before trapping. Fastest approach, though limited if a syscall needs more parameters than the CPU has available registers.',
          },
          {
            term: 'Method 2 to Pass Parameters — Block / Table in RAM',
            text: 'Put all parameters neatly into a structured block in RAM, and pass just ONE CPU register holding that block’s starting memory address. There is no limit on parameter count or length—Linux uses registers for ≤ 5 arguments and a memory block beyond that.',
          },
          {
            term: 'Method 3 to Pass Parameters — Push onto the Stack',
            text: 'Your program pushes arguments onto its call stack, and the kernel pops them off. Like Method 2, stack passing imposes no practical limit on parameter count or size.',
          },
        ],
      },
      {
        heading: '3. The Six Categories of System Calls (Plus Arduino vs. UNIX)',
        paragraphs: [
          'Even though Linux has 300+ system calls and Windows has over a thousand, nearly every single one falls cleanly into six logical jobs. Notice also how OS design changes execution: a single-tasking microcontroller like an Arduino compiles one sketch onto flash memory and runs straight to completion, whereas multitasking UNIX/FreeBSD uses shell fork() + exec() calls to run many independent programs simultaneously (while exit(0) signals clean success).',
        ],
        table: {
          headers: ['Category', 'Plain-English Purpose', 'Classic Examples (POSIX / Windows)'],
          rows: [
            ['1. Process Control', 'Start, wait for, pause, lock, or abort running programs', 'fork(), exec(), exit(), wait(), abort() · Windows: CreateProcess()'],
            ['2. File Management', 'Create, open, read, write, reposition (seek), inspect, or delete files', 'open(), read(), write(), close(), lseek() · Windows: CreateFile(), ReadFile()'],
            ['3. Device Management', 'Request exclusive device access, configure settings, read/write, release', 'ioctl(), read(), write() · Windows: SetConsoleMode(), DeviceIoControl()'],
            ['4. Info Maintenance', 'Ask/set time, OS version, PID, or trace/profile execution', 'getpid(), alarm(), sleep(), strace · Windows: GetCurrentProcessId()'],
            ['5. Communications', 'Exchange bytes locally (shared mem) or across hosts (message passing)', 'pipe(), shm_open(), mmap(), socket(), send() · Windows: CreatePipe()'],
            ['6. Protection', 'Control read/write/execute permissions and allow/deny users', 'chmod(), umask(), chown() · Windows: SetFileSecurity()'],
          ],
        },
      },
      {
        heading: '4. System Services (Utilities), Linkers, Loaders & Dynamic Libraries (§2.4–2.5)',
        paragraphs: [
          'Most users never touch raw system calls directly—instead, what makes an OS feel helpful is its collection of bundled user-space tools called System Services (or System Utilities). Silberschatz groups them into seven everyday families: (1) File management (copy, rename, delete, print), (2) Status info (date, free RAM, logs, Windows Registry), (3) File modification (text editors, grep search), (4) Programming-language support (compilers, assemblers, debuggers, interpreters), (5) Program loading & execution (absolute, relocatable & overlay loaders plus linkage editors), (6) Communications (web browsers, email, remote login), and (7) Background services—called daemons on UNIX or services/subsystems on Windows—started silently at boot.',
          'Under the hood, how does C source code turn into a running program in RAM? Follow the exact three-stage pipeline shown in Silberschatz Figure 2.11:',
        ],
        bullets: [
          {
            term: '1. Compiler → Relocatable Object Files (gcc -c main.c → main.o)',
            text: 'The compiler turns your C code into machine code inside a relocatable object file (.o or .obj) designed so it can later sit at any starting RAM address.',
          },
          {
            term: '2. Linker → Binary Executable (gcc -o main main.o -lm → main)',
            text: 'The linker stitches your object files together with required libraries (such as libc or the math library via -lm) into one executable binary format: ELF on Linux/UNIX, PE (Portable Executable) on Windows, or Mach-O on macOS.',
          },
          {
            term: '3. Loader, Relocation & Dynamic Linking (.so / .dll)',
            text: 'When you run ./main, the UNIX shell calls fork() then exec(), handing the file to the OS loader—which places it into RAM and performs relocation (assigning final real memory addresses to functions and variables). Better yet, with Dynamic Linking (Linux shared libraries .so, Windows .dll), common code like printf() is NOT duplicated inside every app file on disk; it loads once into RAM when needed and is shared by every running app!',
          },
        ],
      },
      {
        heading: '5. Why Applications Are OS-Specific & 3 Ways to Make Code Portable (§2.6)',
        paragraphs: [
          'Ever wondered why double-clicking a Windows .exe file fails on macOS or Android? An executable built for one OS breaks on another for three concrete reasons (plus different OS libraries/frameworks like UIKit vs. Android API):',
        ],
        table: {
          headers: ['Compatibility Barrier', 'Plain-English Reason It Fails Elsewhere'],
          rows: [
            ['1. Binary Format Headers', 'Windows expects PE headers, Linux expects ELF, and macOS expects Mach-O—the other loader cannot even parse the file structure.'],
            ['2. CPU Instruction Set', 'Machine instructions compiled for an Intel/AMD x86-64 chip mean complete nonsense on a phone’s ARM processor.'],
            ['3. Different System Calls & Libraries', 'Apps call OS-specific syscalls (UNIX fork() vs. Windows CreateProcess()) and vendor UI/system libraries.'],
          ],
        },
        bullets: [
          {
            term: 'Note on ABI (Application Binary Interface)',
            text: 'While an API lets C source code recompile across OSes, an ABI locks down low-level binary details (register layout, stack alignment, syscall format) for ONE specific OS + ONE CPU combo—meaning an ABI helps binaries stay compatible across Linux x86 updates, NOT across Windows and macOS!',
          },
          {
            term: 'Three Ways Developers Achieve Cross-OS Portability (With Trade-Offs)',
            text: '1) Interpreted languages (Python, Ruby): ship one plain-text script and let an OS-specific interpreter translate it on the fly (easy portability, yet slower speed and fewer low-level features). 2) Virtual-Machine languages (Java): compile once to neutral bytecode and run inside a Java Virtual Machine (JVM) RTE on each OS (portable with moderate overhead). 3) Standard API + Recompile (POSIX C): code against one shared standard API and compile a fresh binary separately for Linux, BSD, and macOS (fastest native speed, though still requires per-OS builds and retesting).',
          },
        ],
      },
    ],
    walkthroughTitle: 'Trace a Complete File-Copy Program Through Real System Calls',
    walkthroughSteps: [
      {
        tag: '1. Ask User (I/O Syscalls)',
        line: 'write(1, "Source file: ", 13); read(0, src, 256);',
        why: 'Even printing a prompt to standard output (fd 1) and reading typed keys from standard input (fd 0) must pass through kernel I/O system calls.',
      },
      {
        tag: '2. Open Source (File Mgmt)',
        line: 'in_fd = open(src, O_RDONLY); if (in_fd < 0) exit(1);',
        why: 'The kernel checks whether src exists and whether YOUR user ID has read permission. If not, open() returns −1 and sets an error number (errno) instead of crashing.',
      },
      {
        tag: '3. Create Output (File Mgmt)',
        line: 'out_fd = open(dst, O_WRONLY | O_CREAT | O_TRUNC, 0644);',
        why: 'Creates the destination file (or empties it if it existed) with owner read/write permissions (0644). Again, the kernel enforces directory write rules.',
      },
      {
        tag: '4. Copy Loop (Cross Mode)',
        line: 'while ((n = read(in_fd, buf, 4096)) > 0) write(out_fd, buf, n);',
        why: 'Reading 4 KB chunks reduces the number of expensive user↔kernel mode switches! Only when read() hits End-of-File does it return 0 to stop the loop cleanly.',
      },
      {
        tag: '5. Release & Exit',
        line: 'close(in_fd); close(out_fd); exit(0);',
        why: 'Closing files releases kernel open-file table slots, and exit(0) tells the parent shell the copy succeeded with zero errors.',
        isAnswer: true,
      },
    ],
  },
  {
    id: 'os-arch-boot',
    number: 4,
    topic: 'ch2',
    title: 'Design Goals, Kernel Structures, Hybrid OSes, SYSGEN, Booting & Debugging',
    source: 'OSC Ch 2 (§2.7–2.10)',
    summary:
      'User vs. system design goals, policy vs. mechanism, languages & formal verification (seL4/QEMU), all 5 kernel architectures, real-world macOS/Windows WSL/Android hybrids, Linux kernel build (SYSGEN), BIOS vs. UEFI boot, and live debugging with /proc, strace, DTrace & BCC/eBPF.',
    sections: [
      {
        heading: '1. OS Design Goals, Policy vs. Mechanism & Implementation Languages (§2.7)',
        paragraphs: [
          'There is no single "best" OS design—a tiny real-time aircraft OS like VxWorks needs guaranteed millisecond deadlines, while Windows Server cares about throughput for thousands of users. First, engineers define goals split into two camps: User Goals (convenient, easy to learn and use, reliable, safe, fast) and System Goals (easy to design, implement, and maintain, flexible, reliable, error-free, efficient). Notice those words are deliberately broad until turned into real mechanisms and policies.',
        ],
        bullets: [
          {
            term: 'API vs. ABI & Policy vs. Mechanism (Crucial Separation)',
            text: 'A Mechanism answers HOW something works (e.g., a hardware timer interrupting code, or a priority scheduler skeleton). A Policy answers WHAT rule to enforce (e.g., 10 ms vs. 100 ms quantum, or favoring I/O-bound jobs over CPU hogs). Separating them lets admins swap policies via config knobs without rewriting kernel code! Microkernels push maximum separation (policy-free kernel, user-space policy servers), whereas Windows/macOS tightly integrate UI consistency.',
          },
          {
            term: 'Kernel Languages, Hot-Spot Optimization, Verification (seL4) & QEMU',
            text: 'Early OSes were pure assembly—fast yet tied to one chip and exhausting to debug. Modern OSes blend languages: Assembly strictly for the lowest hardware glue, C or Rust for the main kernel body (portable, readable, compiler-optimized), and C++/Python/Perl/shell for system utilities. Crucial engineering tip: biggest speedups come from better algorithms and data structures—NOT hand-tuned assembly, which should touch only 4 hot spots: interrupt handlers, I/O manager, memory manager, and CPU scheduler. Correctness can be empirically tested OR mathematically proven via formal verification (like the seL4 microkernel), and engineers often run and debug kernels inside an emulator like QEMU before risking bare hardware.',
          },
        ],
        example: {
          title: 'Everyday Analogy: Speed Bump Mechanism vs. Speed Limit Policy',
          text: 'The traffic sign hardware and radar gun are the MECHANISM (how speed is measured and enforced). Setting the rule to "25 mph near schools, 65 mph on highways" is the POLICY (what number we enforce). You can change the sign’s speed limit policy without reinventing radar physics!',
        },
      },
      {
        heading: '2. Five Ways to Architect an Operating System Kernel (§2.8)',
        paragraphs: [
          'Should the scheduler, file systems, device drivers, and networking all live together inside one giant privileged binary, or be split into isolated boxes? Every famous OS chooses a different balance between raw speed and modular crash safety:',
        ],
        table: {
          headers: ['Kernel Structure', 'How It Organizes Components', 'Biggest Advantage vs. Trade-Off'],
          rows: [
            [
              'Monolithic Kernel',
              'All kernel services compiled into ONE static binary sharing ONE kernel address space (original UNIX, Linux core)',
              'Blazing fast direct internal calls, BUT a single buggy driver runs with full kernel privileges and is hard to modify cleanly.',
            ],
            [
              'Layered Approach',
              'Strict stack 0..N (Layer 0 = hardware, Layer N = UI) where Layer M calls ONLY Layer M−1 below it (historic THE OS)',
              'Easy to build and debug one layer at a time, BUT hard to draw clean boundaries without circular needs and slower bouncing down layers.',
            ],
            [
              'Microkernel',
              'Strips kernel to bare minimum (basic CPU scheduling, memory basics, IPC messages); file systems & drivers run as normal user-space servers! (Mach, QNX Neutrino)',
              'Great security, extensibility & crash isolation (a dead driver won’t crash the kernel), BUT message copying/switching adds big overhead (why Windows NT 4.0 moved GUI layers back into the kernel).',
            ],
            [
              'Loadable Kernel Modules (LKMs)',
              'Core kernel + pluggable modules for drivers and file systems loaded/unloaded dynamically at boot or runtime (Linux, macOS, Windows, Solaris)',
              'Best modern compromise: modular & flexible like layers, yet once loaded modules call each other directly at fast monolithic speed without message overhead!',
            ],
            [
              'Hybrid Systems',
              'Pragmatic real-world blend of monolithic speed, modular plugins, and microkernel subsystems (Linux, Windows/WSL, macOS/iOS Darwin, Android)',
              'Sacrifices textbook purity to hit real-world speed, battery, security, and app compatibility goals.',
            ],
          ],
        },
        bullets: [
          {
            term: 'macOS & iOS (Darwin Hybrid Stack)',
            text: 'Top layers use Aqua (macOS desktop) or Springboard (iOS touch), followed by Cocoa / Cocoa Touch frameworks and Core graphics/media. Underneath sits Darwin: it combines the Mach microkernel (IPC ports, tasks, memory, scheduling) with a BSD UNIX layer (POSIX syscalls), I/O Kit, and kernel extensions (kexts)—packed into ONE kernel address space to eliminate microkernel message overhead! (iOS adds strict ARM security and locks down raw POSIX APIs.)',
          },
          {
            term: 'Windows & WSL (Pico Processes + LXSS)',
            text: 'Windows runs a mostly monolithic core with microkernel-inspired user-mode OS subsystems and loadable drivers. To run native Linux ELF binaries without a heavy VM, Windows Subsystem for Linux (WSL) launches Pico processes managed by kernel drivers LXCore/LXSS, which translate Linux syscalls (like fork()) directly onto native Windows kernel primitives (like CreateProcess()).',
          },
          {
            term: 'Android Stack (ART, AOT vs. JIT, JNI, Bionic, Binder)',
            text: 'Built atop a modified Linux kernel (mobile power management + Binder IPC driver), HAL (Hardware Abstraction Layer for hardware portability), native libraries (SQLite, SSL, WebKit), and Bionic (a compact C library chosen to avoid glibc’s GPL copyleft license). Java/Kotlin apps compile to .dex bytecode; instead of slow Just-in-Time (JIT) translation on every launch, Android Runtime (ART) uses Ahead-of-Time (AOT) compilation at install time to save battery, using JNI (Java Native Interface) whenever apps need native C/C++ hardware speed.',
          },
        ],
      },
      {
        heading: '3. OS Generation (SYSGEN), Cold Booting & Live Kernel Debugging (§2.9–2.10)',
        paragraphs: [
          'Before an OS can boot on hardware, it must be tailored ("generated") for the machine—using one of three degrees of tailoring: (1) Full system build from source code (most tailored, slowest), (2) Linking precompiled modules from a library (faster, slightly less tailored), or (3) Fully modular runtime loading (today’s norm: pick a general kernel plus loadable modules). On Linux, compiling a custom kernel follows: make menuconfig (saves choices to .config) → make (builds compressed kernel vmlinuz) → make modules → make modules_install → make install.',
          'Once installed on disk, how does a dead machine bring itself to life ("bootstrapping")? Follow the relay race from power-on—and see how engineers troubleshoot when things break:',
        ],
        bullets: [
          {
            term: 'BIOS vs. UEFI & Linux/Android Boot Sequence',
            text: 'Legacy BIOS runs a tiny 1-block boot program from disk just to load a bigger second-stage loader. Modern UEFI replaces that clunky relay with one faster, native 64-bit boot manager supporting huge disks. On Linux, the open-source GRUB boot loader reads parameters (like BOOT_IMAGE and root=), loads compressed vmlinuz plus a temporary RAM disk (initramfs holding storage/NVMe drivers), lets the kernel initialize hardware, switches to the real root "/" drive, and launches systemd (PID 1) to start services (plus recovery/single-user modes). Android uses the LK boot loader and keeps initramfs permanently as root before starting init.',
          },
          {
            term: 'Failure Analysis: Core Dump vs. Crash Dump (§2.10.1)',
            text: 'When a user app crashes, the OS saves its memory snapshot to a normal file called a core dump. When the kernel itself crashes ("kernel panic"), the file system itself may be corrupted—so the kernel dumps memory into a raw reserved disk partition with NO file system first, then copies it to a crash-dump file safely on reboot.',
          },
          {
            term: 'Monitoring Counters vs. Event Tracing, DTrace & BCC/eBPF (§2.10.2–2.10.4)',
            text: 'Performance tuning follows one rule: measure first, fix bottlenecks second. Counters summarize "how many" by reading Linux’s memory-only /proc virtual filesystem (per-process: ps, top; system-wide: vmstat, netstat, iostat; Windows: Task Manager). Tracing records "what happened, in order" (strace prints syscalls, gdb debugs source lines, perf profiles CPU, tcpdump captures packets). Modern live servers rely on dynamic instrumentation—Solaris/FreeBSD/macOS DTrace (providers, probes, consumers) and Linux BCC/eBPF, where tiny Python-embedded C probes pass a strict kernel verifier so they run safely in production (like ./opensnoop -p PID or ./disksnoop). As Kernighan’s Law warns: "Debugging is twice as hard as writing the code in the first place."',
          },
        ],
      },
    ],
    walkthroughTitle: 'Trace Cold Power-On Boot Step by Step (Power Button → Shell)',
    walkthroughSteps: [
      {
        tag: '1. Firmware Wakes Up',
        line: 'Power on resets CPU in kernel mode → jumps straight to motherboard UEFI/BIOS firmware',
        why: 'DRAM is completely blank at power-on, so motherboard flash/NVRAM firmware runs hardware diagnostics (POST) first.',
      },
      {
        tag: '2. Boot Loader Takes Baton',
        line: 'UEFI launches Boot Loader (GRUB on Linux, LK on Android) with kernel options (BOOT_IMAGE, root=)',
        why: 'UEFI acts as a full 64-bit boot manager—replacing legacy BIOS’s tiny single-block two-stage workaround.',
      },
      {
        tag: '3. Load Kernel + initramfs',
        line: 'GRUB loads compressed kernel (vmlinuz) AND temporary initramfs driver bundle into DRAM',
        why: 'Chicken-and-egg fix: the kernel cannot mount an encrypted or NVMe root partition until it loads disk drivers from initramfs.',
      },
      {
        tag: '4. Mount Root & Spawn PID 1',
        line: 'Kernel initializes CPU/memory, mounts real root "/", discards initramfs, starts systemd (PID 1)',
        why: 'PID 1 is the parent of every background daemon, Wi-Fi manager, desktop UI, and login shell on the machine.',
        isAnswer: true,
      },
    ],
  },
];
