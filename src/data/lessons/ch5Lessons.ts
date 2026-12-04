import { LessonItem } from '../../types/exam';

export const CH5_LESSONS: LessonItem[] = [
  {
    id: 'sch-found',
    number: 9,
    topic: 'ch5',
    title: 'Scheduling Foundations, Bursts, Dispatcher, Context Counts & Five Metrics',
    source: 'OSC Ch 5 (§5.1–5.2)',
    summary:
      'Start from zero: why CPU scheduling exists, the CPU–I/O burst cycle (always starting and ending with a CPU burst), preemptive vs. non-preemptive switching, voluntary vs. nonvoluntary switches in Linux, response-time variance, and the 5 metrics.',
    sections: [
      {
        heading: '1. The Rhythm of Every Program: CPU–I/O Burst Cycle (§5.1.1–5.1.2)',
        paragraphs: [
          'Think about how any normal program runs from start to finish. It does NOT use the CPU nonstop from second 0 until exit! Instead, every process alternates back and forth between two phases: running math/logic instructions (load, store, add) on the CPU (a CPU Burst), then pausing to wait for the disk, keyboard, timer (sleep()), or network (an I/O Burst). Every process ALWAYS starts with a CPU burst and ALWAYS ends with a final CPU burst requesting termination.',
          'Real-system measurements follow an exponential or hyperexponential curve: a huge peak of very short CPU bursts (often under 8 ms) produced by interactive/I/O-bound programs, and a thin tail of a few long CPU bursts from CPU-bound programs. Note: conceptually all ready PCBs sit in the Ready Queue waiting for a core—yet under the hood, that "queue" can be implemented as a FIFO queue, a priority queue, a balanced tree, or an unordered linked list!',
        ],
        example: {
          title: 'Everyday Analogy: Doctor Seeing Patients vs. Lab X-Rays',
          text: 'Doctor time is the CPU Burst; waiting for an X-ray scan to develop is the I/O Burst. Instead of sitting in an empty office staring at the wall for 20 minutes while Patient 1 gets an X-ray, the clinic schedules Patient 2, 3, and 4 during that wait so the doctor (CPU) stays busy!',
        },
      },
      {
        heading: '2. Four Decision Points, Dispatcher & Voluntary vs. Nonvoluntary Switches (§5.1.3–5.1.4)',
        paragraphs: [
          'The short-term CPU scheduler runs at four specific moments in a process’s life. Cases 1 and 4 are forced (no choice but to pick someone else); Cases 2 and 3 give the scheduler a real preemption choice:',
        ],
        table: {
          headers: ['Transition Moment', 'What Happened in Plain English', 'Scheduling Style'],
          rows: [
            ['1. Running → Waiting', 'Running app asks to read disk, sleep(), or wait for a child', 'Forced · Non-preemptive & Preemptive'],
            ['2. Running → Ready', 'Hardware timer fires ("time is up!") or higher-priority job arrives', 'Choice · Preemptive ONLY'],
            ['3. Waiting → Ready', 'Slow disk/keyboard finishes and an important waiting app wakes up', 'Choice · Preemptive ONLY (if newcomer beats runner)'],
            ['4. Running → Terminated', 'Running app finishes exit() cleanly', 'Forced · Non-preemptive & Preemptive'],
          ],
        },
        bullets: [
          {
            term: 'Non-Preemptive vs. Preemptive Scheduling (and Kernels)',
            text: 'Scheduling using ONLY Cases 1 and 4 is Non-Preemptive (cooperative): once a process gets the CPU, it keeps running until it voluntarily blocks or exits. Scheduling that uses Cases 2 or 3 is Preemptive (used by Windows, macOS, Linux, UNIX). Caution: preempting someone mid-update on shared data can corrupt half-written state! A nonpreemptive kernel avoids kernel races by waiting for syscalls to block/finish (simpler, poor real-time latency), whereas a preemptive kernel guards shared kernel structures carefully.',
          },
          {
            term: 'Scheduler vs. Dispatcher, Dispatch Latency & Linux Switch Tools',
            text: 'The Scheduler is the brain that PICKS the next winner. The Dispatcher is the pit crew that physically swaps them onto the core—performing the context switch, flipping mode bit 0 → 1, and jumping to the saved Program Counter (its overhead is Dispatch Latency, usually under 10 microseconds). Two Linux tools count switches: system-wide vmstat 1 3 (switches/sec over time) and per-process /proc/<pid>/status, separating Voluntary switches (app yielded for I/O or sleep) from Nonvoluntary switches (timer or higher-priority preemption took the CPU away).',
          },
        ],
      },
      {
        heading: '3. How Do We Grade a Scheduling Algorithm? (The 5 Key Metrics, §5.2)',
        paragraphs: [
          'Notice a key fact: a CPU scheduler NEVER speeds up a program’s raw math (BT) or its disk hardware (I/O time)—the ONLY component scheduling improves is time spent waiting in the Ready Queue! Real systems average 40% CPU utilization (lightly loaded) up to 90% (heavily loaded).',
        ],
        table: {
          headers: ['Metric', 'Plain-English Meaning', 'Exact Formula & Goal'],
          rows: [
            ['CPU Utilization', 'Percentage of total time the CPU did useful work instead of idling (typical real load: 40%–90%)', 'Busy Time / Total Time = (Σ BT) / max(CT) · Maximize'],
            ['Throughput', 'How many processes completed per unit of time', 'Completed Processes / Total Time · Maximize'],
            ['Turnaround Time (TAT)', 'Total clock time from arrival until final completion (ready wait + CPU + I/O combined)', 'TAT = CT − AT · Minimize'],
            ['Waiting Time (WT)', 'ONLY the time spent waiting in the Ready Queue (does NOT include executing or I/O wait)', 'WT = TAT − BT = CT − AT − BT · Minimize'],
            ['Response Time (RT)', 'Interactive delay: from submission until FIRST response starts (NOT until full output finishes!)', 'RT = First CPU Start − AT · Minimize'],
          ],
        },
        bullets: [
          {
            term: 'Why Low Variance Can Beat Low Average on Laptops',
            text: 'Silberschatz highlights an important human-factors point in §5.2: for interactive desktops and phones, users often prefer predictable Response Time with LOW VARIANCE over a slightly lower average that feels snappy one second and freezes erratically the next!',
          },
        ],
        callout: {
          kind: 'warn',
          label: 'Zero-Mistake Sanity Check',
          text: 'Always double-check your exam table using TAT = WT + BT (so Avg TAT = Avg WT + Avg BT). Also remember: never compute WT = CT − BT if Arrival Time AT > 0!',
        },
      },
    ],
    walkthroughTitle: 'Step-by-Step Timing Formulas on Arrival, Burst & Preemption Data',
    walkthroughSteps: [
      {
        tag: '1. Read Timeline Carefully',
        line: 'Process P1: Arrival AT = 2, total Burst BT = 5. Runs during [4, 7) and finishes at [10, 12).',
        why: 'P1 entered the store at t = 2, first reached the register at t = 4, paused during [7, 10), and completely finished at Completion Time CT = 12.',
      },
      {
        tag: '2. Turnaround Time (TAT)',
        line: 'TAT = CT − AT = 12 − 2 = 10 ticks',
        why: 'Think: P1 walked in at t = 2 and walked out finished at t = 12, so its total visit lasted 10 ticks.',
      },
      {
        tag: '3. Waiting Time (WT)',
        line: 'WT = TAT − BT = 10 − 5 = 5 ticks',
        why: 'Out of 10 ticks total in the system, P1 actually worked for 5 ticks (3 + 2), meaning it spent 5 ticks waiting: [2, 4) = 2 ticks before starting + [7, 10) = 3 ticks after preemption!',
      },
      {
        tag: '4. Response Time (RT)',
        line: 'RT = First CPU Start − AT = 4 − 2 = 2 ticks',
        why: 'Notice RT (2) can be smaller than WT (5) whenever a process is paused and resumed later! For non-preemptive algorithms, a process finishes in one piece so RT always equals WT.',
        isAnswer: true,
      },
    ],
    schedDemo: {
      procs: [
        { id: 'P1', at: 0, bt: 5, pr: 1 },
        { id: 'P2', at: 1, bt: 3, pr: 1 },
        { id: 'P3', at: 2, bt: 1, pr: 1 },
      ],
      opt: { alg: 'FCFS', cs: 0 },
    },
    linkedAlg: 'FCFS',
  },
  {
    id: 'sch-fcfs',
    number: 10,
    topic: 'ch5',
    title: 'First-Come, First-Served (FCFS), Convoy Cycle & Switch Conventions (cs vs. δ)',
    source: 'OSC Ch 5 (§5.3.1 + lecture)',
    summary:
      'The simplest FIFO queue—why order dramatically alters wait time, how a single CPU-bound job causes the mixed-workload convoy cycle (starving I/O devices AND then idling the CPU), idle gaps, and textbook cs vs. lecture δ switch overhead.',
    sections: [
      {
        heading: '1. How FCFS Works & The Mixed-Workload Convoy Effect (§5.3.1)',
        paragraphs: [
          'First-Come, First-Served (FCFS) works just like a single-file coffee shop line: the ready queue is a pure FIFO queue (head runs, newcomers link onto the tail). Once a process gets the CPU, it keeps running non-preemptively until it terminates or blocks for I/O—meaning zero starvation, yet terrible interactive responsiveness if a long burst gets in front.',
          'Consider how devastating the Convoy Effect looks in a realistic mixed workload with ONE CPU-bound job and MANY quick I/O-bound jobs: (1) The CPU-bound job grabs the CPU and holds it tightly. (2) Meanwhile, all I/O-bound jobs finish their disk I/O and pile up waiting in the Ready Queue—leaving the I/O devices sitting completely IDLE! (3) Eventually the CPU-bound job moves to I/O; the short jobs sprint through the CPU in milliseconds and return to I/O, now leaving the CPU sitting IDLE! (4) The CPU-bound job finishes I/O, rejoins the tail, and the wasteful cycle repeats—lowering BOTH CPU and device utilization.',
        ],
        example: {
          title: 'Everyday Example: Same 3 Shoppers, Two Different Arrival Orders (24 / 3 / 3)',
          text: 'Order A (P1=24, P2=3, P3=3 at t=0): P1 waits 0, P2 waits 24, P3 waits 27 → Avg WT = 51/3 = 17.0 ms! Order B (swap P2 and P3 ahead of P1): P2 waits 0, P3 waits 3, P1 waits 6 → Avg WT plunges to 9/3 = 3.0 ms! Exact same CPU work, 5.6× lower average wait.',
        },
      },
      {
        heading: '2. Idle Gaps & Context-Switch Overhead: Standard cs vs. Lecture δ',
        paragraphs: [
          'Two critical exam conventions often confuse students—always read the problem wording carefully:',
        ],
        bullets: [
          {
            term: 'CPU Idle Gaps (When Nobody Has Arrived Yet)',
            text: 'If P1 (AT=0, BT=2) finishes at t = 2 and P2 (AT=5, BT=3) hasn’t arrived yet, draw a hatched IDLE block on [2, 5)! Total time = 8, busy time = 5, so CPU utilization = 5/8 = 62.5%.',
          },
          {
            term: 'Convention A — Standard Switch Cost (cs) Between Distinct Processes',
            text: 'When a problem specifies switch time cs between processes (our app simulator’s default): charge cs ONLY when switching from Process A directly to a DIFFERENT Process B—never at t = 0 and never after an idle block. On 24/3/3 with cs = 1: two switches (P1→P2, P2→P3) cost 2, so Total = 32 and Utilization = 30/32 = 93.75%.',
          },
          {
            term: 'Convention B — Lecture Efficiency Method (δ Before Every Dispatch)',
            text: 'Some lecture problems instead charge δ BEFORE EVERY dispatch, including the very first process at t = 0! For example, on 24/3/3 with δ = 1 per dispatch: [δ P1 δ P2 δ P3] adds 3 δ-blocks → Total = 33, Useful = 30, Efficiency η = Useful / Total = 30/33 = 90.91%. On the 6-process lecture set P1(0,3), P2(1,2), P3(2,1), P4(3,4), P5(4,5), P6(5,2) with δ = 1 before every dispatch: Useful = 17, six δ blocks = 6, Total = 23 → η = 17/23 = 73.91%!',
          },
        ],
      },
    ],
    walkthroughTitle: 'OSC Textbook FCFS 24 / 3 / 3 Convoy Effect Walkthrough',
    walkthroughSteps: [
      {
        tag: '1. Line Up at t = 0',
        line: 'All three arrive at t = 0 in order P1 (BT=24), P2 (BT=3), P3 (BT=3)',
        why: 'When arrival times tie, standard FCFS breaks ties using the process list order (P1 first, then P2, then P3).',
      },
      {
        tag: '2. Run P1 Uninterrupted',
        line: 'Gantt [0, 24) = P1  →  CT(P1) = 24, WT(P1) = 0',
        why: 'Because FCFS is non-preemptive, P1 holds the CPU all the way from 0 to 24.',
      },
      {
        tag: '3. Short Jobs Wait Long',
        line: '[24, 27) = P2 (CT=27, WT=24)  →  [27, 30) = P3 (CT=30, WT=27)',
        why: 'Both P2 and P3 needed only 3 ticks of CPU work, yet spent 24 and 27 ticks stalled behind P1.',
      },
      {
        tag: '4. Compute Averages',
        line: 'Avg WT = (0 + 24 + 27) / 3 = 17.0  |  Avg TAT = (24 + 27 + 30) / 3 = 27.0',
        why: 'Reordering the short jobs first cuts Avg WT from 17.0 down to 3.0—motivating Shortest-Job-First!',
        isAnswer: true,
      },
    ],
    schedDemo: {
      procs: [
        { id: 'P1', at: 0, bt: 24, pr: 1 },
        { id: 'P2', at: 0, bt: 3, pr: 1 },
        { id: 'P3', at: 0, bt: 3, pr: 1 },
      ],
      opt: { alg: 'FCFS', cs: 0 },
    },
    linkedAlg: 'FCFS',
  },
  {
    id: 'sch-sjf',
    number: 11,
    topic: 'ch5',
    title: 'SJF, SRTF, Optimality Intuition & Exponential Burst Prediction',
    source: 'OSC Ch 5 (§5.3.2 + GATE 2014)',
    summary:
      'Why Silberschatz calls it "shortest-next-CPU-burst," why SJF mathematically minimizes average waiting time, how SRTF preempts, a fast lecture WT shortcut on GATE 2014, and why older bursts fade exponentially.',
    sections: [
      {
        heading: '1. Why "Shortest-Next-CPU-Burst" Is Provably Optimal (§5.3.2)',
        paragraphs: [
          'Silberschatz prefers the precise name Shortest-Next-CPU-Burst scheduling because the OS does NOT sort by total lifetime runtime of a job—it looks strictly at the length of the NEXT CPU burst (breaking burst ties by FCFS: earlier arrival, then lower ID). Moving a shorter burst ahead of a longer burst cuts the short job’s waiting time by MORE than it increases the long job’s waiting time—mathematically guaranteeing the minimum possible Average Waiting Time for a fixed set of processes!',
          'Compare two variants: Non-Preemptive SJF lets a running burst finish completely before choosing again. Preemptive SJF (SRTF = Shortest-Remaining-Time-First) checks whenever a new process arrives: compare the newcomer’s burst against the running job’s REMAINING time, preempting ONLY if strictly smaller (<, never on tie!). Notice the catch: a steady stream of quick bursts can cause Starvation for long jobs.',
        ],
        bullets: [
          {
            term: 'Fast Preemptive WT Shortcut (Works on SRTF & Preemptive Priority!)',
            text: 'Instead of summing multiple waiting gaps on messy Gantt charts, check your answer fast with the lecture formula: WT = last_start − executed_before − AT! For example, in GATE CSE 2014 SRTF [P1(0,12), P2(2,4), P3(3,6), P4(8,5)], the Gantt is P1[0–2) | P2[2–6) | P3[6–12) | P4[12–17) | P1[17–27). Using the shortcut: P1 ran 2 ticks before its last start at 17, so WT(P1) = 17 − 2 − 0 = 15! P2 = 2 − 0 − 2 = 0, P3 = 6 − 0 − 3 = 3, P4 = 12 − 0 − 8 = 4 → Avg WT = 22/4 = 5.5 ms (Avg TAT = 12.25 ms).',
          },
        ],
      },
      {
        heading: '2. Predicting the Next Burst & Why Old History Fades Exponentially',
        paragraphs: [
          'Because the OS cannot read the future to know exact next CPU bursts (the big practical difficulty of SJF!), it predicts the next burst using an exponential moving average:',
          'Recurrence Formula: τ_{n+1} = α · t_n + (1 − α) · τ_n  (with 0 ≤ α ≤ 1), where t_n is the actual burst that just finished and τ_n is our previous prediction.',
        ],
        example: {
          title: 'OSC Figure 5.4 Trace (α = 0.5, initial τ₀ = 10)',
          text: 'Suppose actual bursts measured are 6, 4, 6, 4, 13, 13, 13. Predictions follow smoothly: τ₁ = 0.5(6) + 0.5(10) = 8 → τ₂ = 0.5(4) + 0.5(8) = 6 → τ₃ = 6 → τ₄ = 5 → τ₅ = 9 → τ₆ = 11 → τ₇ = 12! Setting α = 0 freezes at τ₀ forever (ignores recent history); setting α = 1 copies ONLY the last burst t_n.',
        },
        bullets: [
          {
            term: 'Why It Is Called an "Exponential" Average (Expanded Formula)',
            text: 'If you substitute τ_n recursively backwards, you get: τ_{n+1} = α·t_n + (1−α)α·t_{n−1} + (1−α)²α·t_{n−2} + … + (1−α)^j·α·t_{n−j} + … + (1−α)^{n+1}·τ_0. Because α and (1 − α) are both fractions < 1, each step further back multiplies by another (1 − α) factor—meaning weights shrink geometrically (exponentially) so ancient bursts and the initial guess τ₀ fade away naturally!',
          },
        ],
        callout: {
          kind: 'info',
          label: 'Exam Algebra Tip',
          text: 'With α = 0.5, each new guess is literally the midpoint (t_n + τ_n) / 2!',
        },
      },
    ],
    walkthroughTitle: 'OSC Textbook SRTF Walkthrough: P1(0,8), P2(1,4), P3(2,9), P4(3,5)',
    walkthroughSteps: [
      {
        tag: '1. Start at t = 0',
        line: 'Only P1 arrived (rem = 8) → P1 runs [0, 1). At t = 1, P1 has rem = 7.',
        why: 'There is nobody else in the Ready Queue at t = 0, so P1 starts immediately.',
      },
      {
        tag: '2. Preempt at t = 1!',
        line: 'P2 arrives with BT = 4. Since 4 < P1 remaining (7), PREEMPT P1 and run P2!',
        why: 'P1 returns to Ready Queue keeping remaining = 7. P2 runs during [1, 5).',
      },
      {
        tag: '3. Check Arrivals at t = 2 & 3',
        line: 'At t=2: P3(9) vs P2(rem 3) → keep P2. At t=3: P4(5) vs P2(rem 2) → keep P2. P2 ends at t=5.',
        why: 'Neither P3 nor P4 is shorter than P2’s remaining work, so P2 finishes smoothly at CT = 5 with WT = 0!',
      },
      {
        tag: '4. Empty Arrivals & Finish Rest',
        line: 'At t=5 ready queue holds P4(5), P1(7), P3(9) → P4 [5,10), P1 [10,17), P3 [17,26)',
        why: 'Order goes strictly shortest-remaining-first from t = 5 onward since no more processes arrive.',
      },
      {
        tag: '5. Final Metrics',
        line: 'WT: P1=(10−1)=9, P2=0, P3=17−2=15, P4=5−3=2 → Avg WT = 26/4 = 6.5 | Avg TAT = 13.0',
        why: 'Compare with Non-Preemptive SJF on these exact same numbers (Avg WT = 7.75): preempting at t = 1 saved 1.25 ticks on average!',
        isAnswer: true,
      },
    ],
    schedDemo: {
      procs: [
        { id: 'P1', at: 0, bt: 8, pr: 1 },
        { id: 'P2', at: 1, bt: 4, pr: 1 },
        { id: 'P3', at: 2, bt: 9, pr: 1 },
        { id: 'P4', at: 3, bt: 5, pr: 1 },
      ],
      opt: { alg: 'SRTF', cs: 0 },
    },
    linkedAlg: 'SRTF',
  },
  {
    id: 'sch-prio',
    number: 12,
    topic: 'ch5',
    title: 'Priority Scheduling, Internal/External Sources, Starvation & Aging',
    source: 'OSC Ch 5 (§5.3.4 + GATE 2017)',
    summary:
      'Where priority numbers come from (internal OS measurements vs. external politics), non-preemptive vs. preemptive priority (plus GATE 2017 trace), combining priority with Round Robin, and the famous MIT 1967–1973 starvation story & aging fix.',
    sections: [
      {
        heading: '1. Internal vs. External Priorities & Preemption Rules (§5.3.4)',
        paragraphs: [
          'Priority Scheduling ranks every process and gives the CPU to the highest-priority ready job (remember: check whether low number = high priority as in Silberschatz/course default, or high = high!). Note that SJF is just a special case where priority equals the inverse of the predicted next CPU burst. Equal-priority ties fall back to FCFS (earlier arrival, then lower ID)—or share time slices via Round Robin.',
        ],
        bullets: [
          {
            term: 'Where Priorities Come From: Internal vs. External',
            text: 'Internal priorities are measured inside the OS itself: time limits, memory demands, number of open files, or the ratio of average I/O burst to average CPU burst (boosting interactive I/O-bound jobs!). External priorities come from outside the OS: overall importance, money paid for compute time, sponsoring department, or political factors.',
          },
          {
            term: 'Non-Preemptive (PNP) vs. Preemptive (PP) + GATE 2017 Benchmark',
            text: 'If a higher-priority process arrives mid-burst: Non-Preemptive Priority (PNP) places the VIP at the HEAD of the ready queue to wait until the current runner finishes, whereas Preemptive Priority (PP) interrupts immediately (when all jobs arrive at t = 0, PNP and PP match identically!). Quick PP benchmark (GATE CSE 2017, 0 = highest): P1(0,11,Pr2), P2(5,28,Pr0), P3(12,2,Pr3), P4(2,10,Pr1), P5(9,16,Pr4) → Gantt P1[0–2) | P4[2–5) | P2[5–33) | P4[33–40) | P1[40–49) | P3[49–51) | P5[51–67) → WTs: 38, 0, 37, 28, 42 → Avg WT = 145/5 = 29 ms!',
          },
          {
            term: 'Combining Priority + Round Robin (Equal-Rank Slicing)',
            text: 'Real systems often run highest priority first, while processes TIED at the same priority alternate via Round Robin! In Silberschatz’s q = 2 ms example [P1(BT4,Pr3), P2(5,Pr2), P3(8,Pr2), P4(7,Pr1), P5(3,Pr3)]: P4 (Pr1) finishes [0–7); Pr2 pair P2 & P3 slice [7–9) P2, [9–11) P3, [11–13) P2, [13–15) P3, [15–16) P2, [16–20) P3; finally Pr3 pair P1 & P5 slice [20–27)!',
          },
        ],
      },
      {
        heading: '2. Starvation (Indefinite Blocking), MIT 1973 Story & Aging',
        paragraphs: [
          'The dark side of priority scheduling is Starvation (indefinite blocking): if high-priority work keeps arriving nonstop, a low-priority job may wait literally forever. Silberschatz cites a famous real story: when an MIT IBM 7094 machine was shut down in 1973, technicians found a low-priority job submitted back in 1967 that had STILL never been run!',
        ],
        example: {
          title: 'How Aging Guarantees Everyone Runs Eventually',
          text: 'Aging steadily boosts the priority of any waiting process over time. On a 127 (low) → 0 (high) scale: Silberschatz’s textbook adds +1 priority per second—so even a rock-bottom 127 job hits top priority 0 in ~127 seconds (about 2 minutes)! Lecture notes show a slower variant bumping 1 step every 15 minutes. Either way, starvation becomes impossible.',
        },
      },
    ],
    walkthroughTitle: 'Trace Preemptive Priority Step-by-Step (Lower # = Higher Priority)',
    walkthroughSteps: [
      {
        tag: '1. Start & Immediate Preemption',
        line: 'P1 (AT=0, BT=5, Pr=3) starts [0,1). At t=1, P2 arrives (Pr=1, BT=3) → Preempt P1!',
        why: 'Because 1 < 3 under lower-number-wins convention, P2 interrupts P1 immediately. P1 saves rem = 4.',
      },
      {
        tag: '2. P2 Finishes Cleanly',
        line: 'P2 runs [1, 4) → CT(P2) = 4, WT(P2) = 0',
        why: 'During [1, 4), P3 (AT=2, Pr=4) and P4 (AT=3, Pr=2) arrive, neither beating Priority 1.',
      },
      {
        tag: '3. Next Pick at t = 4',
        line: 'Waiting now: P4(Pr=2, BT=2), P1(Pr=3, rem=4), P3(Pr=4, BT=1), P5(AT=4, Pr=5, BT=3) → Pick P4 [4,6)',
        why: 'P4 has Priority 2, winning over P1 (Pr=3), P3 (Pr=4), and newcomer P5 (Pr=5).',
      },
      {
        tag: '4. Finish Remaining Order',
        line: 'P1 finishes [6, 10) CT=10 → P3 runs [10, 11) CT=11 → P5 runs [11, 14) CT=14',
        why: 'Every job now clears strictly in rank order: Priority 3 → 4 → 5.',
      },
      {
        tag: '5. Verify Metrics',
        line: 'WT: P1=(10−0−5)=5, P2=0, P3=(11−2−1)=8, P4=(4−3)=1, P5=(11−4)=7 → Avg WT = 21/5 = 4.2',
        why: 'Double-check P1: it started immediately at t=0 (RT = 0), waited [1,6) = 5 ticks, and finished at 10 (TAT = 10 = WT 5 + BT 5).',
        isAnswer: true,
      },
    ],
    schedDemo: {
      procs: [
        { id: 'P1', at: 0, bt: 5, pr: 3 },
        { id: 'P2', at: 1, bt: 3, pr: 1 },
        { id: 'P3', at: 2, bt: 1, pr: 4 },
        { id: 'P4', at: 3, bt: 2, pr: 2 },
        { id: 'P5', at: 4, bt: 3, pr: 5 },
      ],
      opt: { alg: 'PP', cs: 0, lowNumHigh: true },
    },
    linkedAlg: 'PP',
  },
  {
    id: 'sch-rr',
    number: 13,
    topic: 'ch5',
    title: 'Round Robin (RR), (n − 1)q Bound, Fig 5.6 Turnaround & Switch Math',
    source: 'OSC Ch 5 (§5.3.3 + lecture)',
    summary:
      'Built for time sharing and fast response: the circular FIFO rule, worst-case wait bound (n − 1)×q, how quantum q controls switch count k − 1 and Turnaround Time (Fig 5.6 anomaly), plus the fast RR waiting-time shortcut.',
    sections: [
      {
        heading: '1. Fair Turn-Taking, (n − 1)q Wait Bound & Tie Rules (§5.3.3)',
        paragraphs: [
          'Suppose you have a browser, terminal, and music app open together. Neither FCFS nor SJF protects interactivity if one long calculation gets running. Round Robin (RR) treats the FIFO ready queue as a circle with a strict timer limit called a Time Quantum (q)—typically 10 to 100 milliseconds.',
          'Every ready process gets up to q ticks: if remaining burst ≤ q, it releases the CPU early upon finishing/blocking; if > q, a timer interrupt triggers a context switch and moves it to the tail of the circular queue. Guaranteed fairness bound: with n ready processes and quantum q, NO process ever waits longer than (n − 1) × q before getting its next turn! (For instance, 5 processes with q = 20 ms means everyone waits at most 80 ms and gets 20 ms every 100 ms.)',
        ],
        example: {
          title: 'Everyday Analogy: One Video Game Controller & a 5-Minute Kitchen Timer',
          text: 'Three friends take turns on one console with a 5-minute timer (q = 5). If Player 2 beats their level in just 2 minutes, they hand the controller over immediately—no sitting idle for 3 wasted minutes! If Player 1 is in a 20-minute boss fight, the 5-minute buzzer sends Player 1 to the back of the couch line so everyone gets quick playtime (low Response Time).',
        },
        bullets: [
          {
            term: 'Empty-Queue & Simultaneous Arrival Tie Rules',
            text: 'If Process A hits its quantum limit when the ready queue is completely EMPTY, Process A simply keeps running without any context switch! If at tick t Process A’s quantum expires at the EXACT same instant brand-new Process B arrives (AT = t), course default places the NEW arrival ahead of the preempted process (always state your tie rule on exams!).',
          },
          {
            term: 'RR Waiting-Time Shortcut (Check Your Paper Work)',
            text: 'Wait times in RR can be verified quickly with WT = last_start − AT − (preemptions × q) (whenever every prior slice used a full quantum q). On 24/3/3 (q = 4), P1 ran [0,4) once (1 preemption of length 4), then ran continuously [10,30) → last_start = 10 → WT(P1) = 10 − 0 − (1 × 4) = 6!',
          },
        ],
      },
      {
        heading: '2. Quantum Sizing, k − 1 Switches & Figure 5.6 Turnaround Surprise',
        paragraphs: [
          'Picking quantum q is a balancing act between interactive snappiness and wasted switching overhead:',
        ],
        bullets: [
          {
            term: 'Single-Job Switch Count (k Quanta → k − 1 Switches)',
            text: 'Suppose a single process has a 10-unit burst. With q = 12, it finishes in 1 slice (0 switches). With q = 6, it needs 2 slices (1 switch). With q = 1, it breaks into 10 slices—causing 9 switches! If a switch takes ~10% of q, ~10% of CPU time goes to overhead (in real OSes, < 10 µs switches are tiny compared to 10–100 ms quanta). Rule of thumb: pick q large enough that ~80% of CPU bursts finish within one quantum! Wait—if q gets huge (> all bursts), RR quietly turns into plain FCFS.',
          },
          {
            term: 'OSC Figure 5.6 Surprise: Average Turnaround vs. Quantum q',
            text: 'Students often guess bigger q always worsens Turnaround Time, or vice versa—actually, Average TAT does NOT change monotonically with q! Instead, TAT improves sharply once q grows large enough for most bursts to finish in ONE quantum. Classic textbook proof with three 10-unit jobs (P1=10, P2=10, P3=10 at t=0): with q = 1, everyone creeps forward to finish at 28, 29, 30 → Avg TAT = (28+29+30)/3 = 29! With q = 10, each finishes right on its first turn at 10, 20, 30 → Avg TAT drops all the way to (10+20+30)/3 = 20!',
          },
        ],
      },
    ],
    walkthroughTitle: 'OSC Classic Round Robin: 24 / 3 / 3 With Quantum q = 4',
    walkthroughSteps: [
      {
        tag: '1. Slice 1 [0, 4)',
        line: 'Queue starts: [P1, P2, P3]. P1 runs 4 ticks [0, 4), rem drops 24 → 20, rotates to tail: [P2, P3, P1].',
        why: 'P1 used a full 4-tick quantum and yields to P2.',
      },
      {
        tag: '2. P2 Finishes Early [4, 7)',
        line: 'P2 only needs BT = 3 (< 4), so P2 finishes early at t = 7! CT(P2) = 7.',
        why: 'P2 gives up the CPU immediately upon finishing—P3 starts right at t = 7, NOT t = 8.',
      },
      {
        tag: '3. P3 Finishes Early [7, 10)',
        line: 'P3 needs BT = 3 (< 4), so P3 runs [7, 10) and finishes cleanly! CT(P3) = 10.',
        why: 'Now only P1 remains in the entire system.',
      },
      {
        tag: '4. P1 Runs Unchallenged [10, 30)',
        line: 'P1 keeps running uninterrupted from t = 10 until CT(P1) = 30!',
        why: 'At t = 14, 18, 22, 26 nobody else is waiting in the ready queue, so P1 never pays a switch penalty.',
      },
      {
        tag: '5. Compare Against FCFS',
        line: 'WT: P1=6, P2=4, P3=7 → Avg WT = 17/3 ≈ 5.67 | Avg RT = (0 + 4 + 7)/3 = 3.67',
        why: 'Notice how dramatic the gain is: Avg WT dropped from 17.0 (FCFS) to 5.67, and Avg RT plunged from 17.0 down to 3.67!',
        isAnswer: true,
      },
    ],
    schedDemo: {
      procs: [
        { id: 'P1', at: 0, bt: 24, pr: 1 },
        { id: 'P2', at: 0, bt: 3, pr: 1 },
        { id: 'P3', at: 0, bt: 3, pr: 1 },
      ],
      opt: { alg: 'RR', q: 4, cs: 0, rrArrivalFirst: true },
    },
    linkedAlg: 'RR',
  },
  {
    id: 'sch-adv',
    number: 14,
    topic: 'ch5',
    title: 'MLQ/MLFQ, Multicore Affinity, Real-Time (RM/EDF), Linux CFS & Evaluation',
    source: 'OSC Ch 5 (§5.3.5–5.8)',
    summary:
      'How real production OSes combine queues, schedule threads across NUMA CPU cores, guarantee hard deadlines in robotics/cars, fairly share CPU via Linux’s red-black CFS tree, and analyze queues with Little’s Law.',
    sections: [
      {
        heading: '1. Multilevel Queues (MLQ) & Feedback Queues (MLFQ)',
        paragraphs: [
          'Real OSes run completely different kinds of workloads at the same time—critical audio drivers, interactive browsers, and low-priority batch backups. Maintaining one giant queue with one algorithm cannot please all of them.',
        ],
        bullets: [
          {
            term: 'Multilevel Queue (MLQ — Fixed Lanes)',
            text: 'Splits ready processes permanently into separate highway lanes by job type (e.g., Top = Real-Time, Middle = Interactive RR, Bottom = Batch FCFS). Higher lanes run first (or each lane receives a fixed percentage of CPU time, say 80% interactive / 20% batch) so bottom lanes never starve completely.',
          },
          {
            term: 'Multilevel Feedback Queue (MLFQ — Smart Adaptive Lanes)',
            text: 'What if we do not know ahead of time whether a new program is short/interactive or a long CPU hog? MLFQ lets processes MOVE between queues! Every newcomer enters the fastest top queue (short quantum, e.g. 8 ms). Interactive/I/O-bound jobs finish quickly before using up their quantum and stay in fast queues; heavy CPU-bound jobs burn their whole quantum and get demoted down to slower queues with longer slices. Plus, Aging promotes old starved jobs back upward.',
          },
        ],
      },
      {
        heading: '2. Thread Contention Scope (PCS vs. SCS) & Multicore Scheduling',
        paragraphs: [
          'When scheduling individual threads across modern multi-core chips, the OS balances competition scope, CPU cache warmth, and keeping all cores busy:',
        ],
        bullets: [
          {
            term: 'PCS vs. SCS (Where Threads Compete)',
            text: 'In Process-Contention Scope (PTHREAD_SCOPE_PROCESS), user threads in Many-to-One or Many-to-Many apps compete internally ONLY against sibling threads of the same process to grab one of their own LWPs. In System-Contention Scope (PTHREAD_SCOPE_SYSTEM), kernel threads compete globally across the whole computer against every other process’s threads (the standard rule on One-to-One systems like Linux and Windows).',
          },
          {
            term: 'Processor Affinity vs. Load Balancing (Warm Cache vs. Idle Cores)',
            text: 'When a thread runs on Core 2, its data fills Core 2’s super-fast SRAM cache and sits in nearby local NUMA RAM. Moving that thread to Core 7 forces slow cold-cache refills! So OSes prefer Processor Affinity—keeping a thread on the same core (Soft Affinity tries hard; Hard Affinity legally forbids migration). Yet if Core 2 has 10 threads queued while Core 7 sits 100% idle, Push/Pull Load Balancing migrates jobs from busy cores to idle ones.',
          },
          {
            term: 'Memory Stalls & Hardware Multithreading (CMT / Hyper-Threading)',
            text: 'Whenever a CPU core asks DRAM for data missing from cache, the core stalls doing nothing for hundreds of clock cycles! Modern CPUs build 2+ hardware thread contexts inside each physical core so when Hardware Thread 0 stalls on RAM, Hardware Thread 1 runs immediately without wasting the core.',
          },
        ],
      },
      {
        heading: '3. Real-Time Scheduling (RM/EDF), Linux CFS & Little’s Law',
        paragraphs: [
          'Finally, Silberschatz closes Chapter 5 with specialized timing guarantees for cars/robots, Linux’s actual default scheduler, and mathematical queue evaluation:',
        ],
        table: {
          headers: ['Topic / System', 'How It Works in Plain English'],
          rows: [
            ['Soft vs. Hard Real-Time', 'Soft tries best-effort to meet deadlines (video streaming); Hard strictly guarantees every deadline with bounded interrupt & dispatch latency (airbag controller, pacemaker).'],
            ['Rate-Monotonic (RM)', 'For repeating periodic tasks: assigns FIXED static priority = 1 / period (shorter period ALWAYS gets higher priority!). Mathematically guaranteed up to N(2^{1/N} − 1), which approaches ln(2) ≈ 69.3% total CPU use for many tasks.'],
            ['Earliest-Deadline-First (EDF)', 'Dynamic priority: at every instant, picks whichever ready task has the SOONEST upcoming deadline! Theoretically optimal—can reach up to 100% CPU utilization without missing deadlines.'],
            ['Linux CFS (Completely Fair)', 'Tracks "virtual runtime" (vruntime) inside a balanced Red-Black Tree. Nice priorities scale how slowly vruntime ticks up (higher priority → clock ticks slower). Scheduler always picks the leftmost tree node (smallest vruntime) in O(1) cached lookup!'],
            ["Little's Law (Queue Eval)", 'Connects three averages for ANY stable queue: n = λ × W, where n = average items waiting in queue, λ = average arrival rate (jobs/sec), and W = average wait time per job! Useful alongside deterministic testing and simulations.'],
          ],
        },
        example: {
          title: 'Everyday Intuition for Linux CFS Red-Black Tree',
          text: 'Imagine a stopwatch strapped to every runner showing how much CPU time they received (vruntime). Priority runners wear a slow-motion stopwatch that ticks only half as fast! Whenever a runner pauses, whoever currently shows the LOWEST stopwatch time (the leftmost node in the red-black tree) runs next so everyone feels treated fairly.',
        },
      },
    ],
    walkthroughTitle: "Apply Rate-Monotonic vs. EDF, Linux CFS & Little's Formula",
    walkthroughSteps: [
      {
        tag: '1. Rate-Monotonic Priority',
        line: 'Task P1 repeats every p1=50 ms (needs t1=20 ms); Task P2 repeats every p2=100 ms (needs t2=35 ms)',
        why: 'P1 has the shorter period (50 < 100), so RM permanently gives P1 higher priority! Total CPU demand U = 20/50 + 35/100 = 0.40 + 0.35 = 75%.',
      },
      {
        tag: '2. RM Bound vs EDF Limit',
        line: 'For N=2 tasks, RM guaranteed safe ceiling = 2(√2 − 1) ≈ 82.8%. Because 75% ≤ 82.8%, RM succeeds!',
        why: 'Wait—if P1 needed t1 = 25 ms instead (U = 50% + 35% = 85% > 82.8%), static RM actually misses P2’s deadline! Dynamic EDF handles workloads all the way up to 100%!',
      },
      {
        tag: '3. Linux CFS Selection',
        line: 'Task A (high priority nice −5) and Task B (default nice 0) each ran 10 ms → A has SMALLER vruntime',
        why: 'Higher priority slows down A’s vruntime clock, so A sits farther left in the red-black tree and gets picked more often.',
      },
      {
        tag: "4. Little's Law Check",
        line: 'If λ = 6 arrivals/sec and average wait W = 1.5 sec → n = 6 × 1.5 = 9 processes in queue on average',
        why: 'Multiply arrival rate by average waiting time to instantly check queue backlog without running a full trace.',
        isAnswer: true,
      },
    ],
  },
];
