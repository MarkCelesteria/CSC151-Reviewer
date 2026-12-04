import { CalcDrillProblem, SchedPresetProblem } from '../types/exam';

export const SCHED_PRESET_PROBLEMS: SchedPresetProblem[] = [
  /* FCFS */
  {
    id: 'fcfs-book-24-3-3',
    alg: 'FCFS',
    title: 'OSC Classic 24 / 3 / 3 (Order 1)',
    sourceNote: 'Silberschatz Ch 5 §5.3.1 — demonstrates the convoy effect.',
    focusTip:
      'All three arrive at t = 0, so run P1 → P2 → P3. Notice how P2 and P3 wait behind P1’s 24-unit burst (avg WT = 17).',
    procs: [
      { id: 'P1', at: 0, bt: 24, pr: 1 },
      { id: 'P2', at: 0, bt: 3, pr: 1 },
      { id: 'P3', at: 0, bt: 3, pr: 1 },
    ],
    opt: { alg: 'FCFS', cs: 0 },
  },
  {
    id: 'fcfs-convoy-fixed',
    alg: 'FCFS',
    title: 'OSC Reordered 3 / 3 / 24 (P2, P3 First)',
    sourceNote: 'Silberschatz Ch 5 §5.3.1 — same bursts, arrival order swapped.',
    focusTip:
      'Compare avg WT = 3 here vs. 17 when the long burst ran first.',
    procs: [
      { id: 'P2', at: 0, bt: 3, pr: 1 },
      { id: 'P3', at: 0, bt: 3, pr: 1 },
      { id: 'P1', at: 0, bt: 24, pr: 1 },
    ],
    opt: { alg: 'FCFS', cs: 0 },
  },
  {
    id: 'fcfs-idle-gap',
    alg: 'FCFS',
    title: 'Idle Gap + Late Arrival (AT 0 & AT 5)',
    sourceNote: 'Common paper exam trap: CPU idle gap lowers utilization.',
    focusTip:
      'Between t = 2 and t = 5 nothing is ready, so draw an idle block! Utilization = 5 / 8 = 62.5%.',
    procs: [
      { id: 'P1', at: 0, bt: 2, pr: 1 },
      { id: 'P2', at: 5, bt: 3, pr: 1 },
    ],
    opt: { alg: 'FCFS', cs: 0 },
  },

  /* SJF (Non-Preemptive) */
  {
    id: 'sjf-book-6873',
    alg: 'SJF',
    title: 'OSC Classic 6 / 8 / 7 / 3 (All at t = 0)',
    sourceNote: 'Silberschatz Ch 5 §5.3.2 — optimal avg WT when all jobs start together.',
    focusTip:
      'Order shortest-to-longest: P4 (3) → P1 (6) → P3 (7) → P2 (8). Avg WT = 7.',
    procs: [
      { id: 'P1', at: 0, bt: 6, pr: 1 },
      { id: 'P2', at: 0, bt: 8, pr: 1 },
      { id: 'P3', at: 0, bt: 7, pr: 1 },
      { id: 'P4', at: 0, bt: 3, pr: 1 },
    ],
    opt: { alg: 'SJF', cs: 0 },
  },
  {
    id: 'sjf-arrivals-tie',
    alg: 'SJF',
    title: 'Staggered Arrivals + Burst Tie (AT 0,2,4,5)',
    sourceNote: 'Chapter 5 practice set — tests arrival tie-breaking.',
    focusTip:
      'At t = 7, P3 (BT 1) beats P2 and P4. At t = 8, P2 and P4 tie (BT 4 each) — pick earlier arrival P2.',
    procs: [
      { id: 'P1', at: 0, bt: 7, pr: 1 },
      { id: 'P2', at: 2, bt: 4, pr: 1 },
      { id: 'P3', at: 4, bt: 1, pr: 1 },
      { id: 'P4', at: 5, bt: 4, pr: 1 },
    ],
    opt: { alg: 'SJF', cs: 0 },
  },

  /* SRTF */
  {
    id: 'srtf-book-main',
    alg: 'SRTF',
    title: 'OSC Textbook SRTF (0/8, 1/4, 2/9, 3/5)',
    sourceNote: 'Silberschatz Ch 5 §5.3.2 — benchmark preemptive SJF table.',
    focusTip:
      'At t = 1, P2 (4) < P1 remaining (7) so P2 preempts! At t = 2, P3 (9) > P2 rem (3) so no preemption. Avg WT = 6.5.',
    procs: [
      { id: 'P1', at: 0, bt: 8, pr: 1 },
      { id: 'P2', at: 1, bt: 4, pr: 1 },
      { id: 'P3', at: 2, bt: 9, pr: 1 },
      { id: 'P4', at: 3, bt: 5, pr: 1 },
    ],
    opt: { alg: 'SRTF', cs: 0 },
  },
  {
    id: 'srtf-equal-no-preempt',
    alg: 'SRTF',
    title: 'Strict Inequality Check (No Preempt on Tie)',
    sourceNote: 'Exam edge case testing remaining-time ties.',
    focusTip:
      'At t = 2, P1 has 4 remaining and P2 arrives with BT = 4. Equal remaining time does NOT preempt.',
    procs: [
      { id: 'P1', at: 0, bt: 6, pr: 1 },
      { id: 'P2', at: 2, bt: 4, pr: 1 },
      { id: 'P3', at: 3, bt: 1, pr: 1 },
    ],
    opt: { alg: 'SRTF', cs: 0 },
  },

  /* Priority (Non-Preemptive) */
  {
    id: 'pnp-book-set',
    alg: 'PNP',
    title: 'OSC Textbook Priority Set (All at t = 0)',
    sourceNote: 'Silberschatz Ch 5 §5.3.3 — smaller number = higher priority.',
    focusTip:
      'Order by priority 1..5: P2 → P5 → P1 → P3 → P4. Avg WT = 8.2.',
    procs: [
      { id: 'P1', at: 0, bt: 10, pr: 3 },
      { id: 'P2', at: 0, bt: 1, pr: 1 },
      { id: 'P3', at: 0, bt: 2, pr: 4 },
      { id: 'P4', at: 0, bt: 1, pr: 5 },
      { id: 'P5', at: 0, bt: 5, pr: 2 },
    ],
    opt: { alg: 'PNP', cs: 0, lowNumHigh: true },
  },
  {
    id: 'pnp-staggered',
    alg: 'PNP',
    title: 'Staggered Arrivals (Non-Preemptive Wait)',
    sourceNote: 'Demonstrates high-priority job waiting until running job finishes.',
    focusTip:
      'Even though P2 (Pr 1) arrives at t = 1, P1 keeps the CPU until t = 10 because PNP is non-preemptive.',
    procs: [
      { id: 'P1', at: 0, bt: 10, pr: 3 },
      { id: 'P2', at: 1, bt: 1, pr: 1 },
      { id: 'P3', at: 2, bt: 2, pr: 4 },
      { id: 'P4', at: 3, bt: 1, pr: 5 },
      { id: 'P5', at: 4, bt: 5, pr: 2 },
    ],
    opt: { alg: 'PNP', cs: 0, lowNumHigh: true },
  },

  /* Priority (Preemptive) */
  {
    id: 'pp-set-t',
    alg: 'PP',
    title: '5-Process Preemptive Priority (Set T)',
    sourceNote: 'Standard 5-process trace testing immediate preemption by priority.',
    focusTip:
      'P1 starts at t = 0, then gets preempted at t = 1 by P2 (Pr 1). Notice P4 (Pr 2) still beats P1 (Pr 3) at t = 4.',
    procs: [
      { id: 'P1', at: 0, bt: 5, pr: 3 },
      { id: 'P2', at: 1, bt: 3, pr: 1 },
      { id: 'P3', at: 2, bt: 1, pr: 4 },
      { id: 'P4', at: 3, bt: 2, pr: 2 },
      { id: 'P5', at: 4, bt: 3, pr: 5 },
    ],
    opt: { alg: 'PP', cs: 0, lowNumHigh: true },
  },
  {
    id: 'pp-3proc-quick',
    alg: 'PP',
    title: 'Quick 3-Process Preemptive Check',
    sourceNote: 'Compact trace ideal for timed hand calculations.',
    focusTip: 'P1 runs [0,1), P2 preempts [1,4), P1 resumes [4,7), P3 runs [7,8).',
    procs: [
      { id: 'P1', at: 0, bt: 4, pr: 2 },
      { id: 'P2', at: 1, bt: 3, pr: 1 },
      { id: 'P3', at: 2, bt: 1, pr: 3 },
    ],
    opt: { alg: 'PP', cs: 0, lowNumHigh: true },
  },

  /* Round Robin */
  {
    id: 'rr-book-q4',
    alg: 'RR',
    title: 'OSC Textbook RR 24 / 3 / 3 (q = 4)',
    sourceNote: 'Silberschatz Ch 5 §5.3.4 — classic Round Robin benchmark.',
    focusTip:
      'After P2 (4–7) and P3 (7–10) finish, P1 is the only ready process left so it runs continuously from 10 to 30 with no idle/switch gaps.',
    procs: [
      { id: 'P1', at: 0, bt: 24, pr: 1 },
      { id: 'P2', at: 0, bt: 3, pr: 1 },
      { id: 'P3', at: 0, bt: 3, pr: 1 },
    ],
    opt: { alg: 'RR', q: 4, cs: 0, rrArrivalFirst: true },
  },
  {
    id: 'rr-set-t-q2',
    alg: 'RR',
    title: 'Staggered Arrivals RR (Set T, q = 2)',
    sourceNote: 'Tests tie rule when a new arrival coincides with quantum expiration.',
    focusTip:
      'At t = 2, P3 arrives just as P1’s first quantum ends; with default convention, P3 enters before P1.',
    procs: [
      { id: 'P1', at: 0, bt: 5, pr: 3 },
      { id: 'P2', at: 1, bt: 3, pr: 1 },
      { id: 'P3', at: 2, bt: 1, pr: 4 },
      { id: 'P4', at: 3, bt: 2, pr: 2 },
      { id: 'P5', at: 4, bt: 3, pr: 5 },
    ],
    opt: { alg: 'RR', q: 2, cs: 0, rrArrivalFirst: true },
  },
  {
    id: 'rr-cs-overhead',
    alg: 'RR',
    title: 'RR 24 / 3 / 3 with Context Switch (q = 4, cs = 1)',
    sourceNote: 'Silberschatz Ch 5 §5.3.4 — shows context-switch overhead in total time.',
    focusTip:
      'Only 3 process switches happen (P1→P2, P2→P3, P3→P1), so busy = 30, total = 33, efficiency = 90.91%.',
    procs: [
      { id: 'P1', at: 0, bt: 24, pr: 1 },
      { id: 'P2', at: 0, bt: 3, pr: 1 },
      { id: 'P3', at: 0, bt: 3, pr: 1 },
    ],
    opt: { alg: 'RR', q: 4, cs: 1, rrArrivalFirst: true },
  },
  {
    id: 'rr-fig56-q1',
    alg: 'RR',
    title: 'OSC Fig 5.6 Turnaround Surprise (10 / 10 / 10, q = 1 vs q = 10)',
    sourceNote: 'Silberschatz Ch 5 §5.3.3 Fig 5.6 — shows Avg TAT = 29 at q = 1 vs 20 at q = 10.',
    focusTip:
      'Run at q = 1 (CT = 28, 29, 30 → Avg TAT = 29), then change quantum q to 10 in the simulator and watch Avg TAT drop to 20!',
    procs: [
      { id: 'P1', at: 0, bt: 10, pr: 1 },
      { id: 'P2', at: 0, bt: 10, pr: 1 },
      { id: 'P3', at: 0, bt: 10, pr: 1 },
    ],
    opt: { alg: 'RR', q: 1, cs: 0, rrArrivalFirst: true },
  },
  {
    id: 'srtf-gate-2014',
    alg: 'SRTF',
    title: 'Lecture Benchmark: GATE CSE 2014 SRTF',
    sourceNote: 'Lecture slide (GATE CSE 2014) — practice with WT shortcut.',
    focusTip:
      'Gantt: P1[0–2) | P2[2–6) | P3[6–12) | P4[12–17) | P1[17–27). WTs: 15, 0, 3, 4 → Avg WT = 5.5 ms.',
    procs: [
      { id: 'P1', at: 0, bt: 12, pr: 1 },
      { id: 'P2', at: 2, bt: 4, pr: 1 },
      { id: 'P3', at: 3, bt: 6, pr: 1 },
      { id: 'P4', at: 8, bt: 5, pr: 1 },
    ],
    opt: { alg: 'SRTF', cs: 0 },
  },
  {
    id: 'pp-gate-2017',
    alg: 'PP',
    title: 'Lecture Benchmark: GATE CSE 2017 Preemptive Priority',
    sourceNote: 'Lecture slide (GATE CSE 2017) — 0 = highest priority.',
    focusTip:
      'Gantt: P1[0–2) | P4[2–5) | P2[5–33) | P4[33–40) | P1[40–49) | P3[49–51) | P5[51–67). WTs: 38, 0, 37, 28, 42 → Avg WT = 29 ms.',
    procs: [
      { id: 'P1', at: 0, bt: 11, pr: 2 },
      { id: 'P2', at: 5, bt: 28, pr: 0 },
      { id: 'P3', at: 12, bt: 2, pr: 3 },
      { id: 'P4', at: 2, bt: 10, pr: 1 },
      { id: 'P5', at: 9, bt: 16, pr: 4 },
    ],
    opt: { alg: 'PP', cs: 0, lowNumHigh: true },
  },
];

export const CALC_DRILL_PROBLEMS: CalcDrillProblem[] = [
  {
    id: 'drill-exp-avg-1',
    kind: 'exp_avg',
    title: 'OSC Exponential Averaging Sequence (τ₂)',
    prompt:
      'Given α = 0.5 and initial guess τ₀ = 10 ms, the next two actual CPU bursts are t₀ = 6 ms and t₁ = 4 ms. Compute the predicted burst τ₂.',
    expected: 6,
    tolerance: 0.01,
    unitLabel: 'ms',
    steps: [
      'Formula: τ_{n+1} = α · t_n + (1 − α) · τ_n',
      'τ₁ = 0.5 · 6 + 0.5 · 10 = 3 + 5 = 8 ms',
      'τ₂ = 0.5 · 4 + 0.5 · 8 = 2 + 4 = 6 ms',
    ],
  },
  {
    id: 'drill-exp-avg-2',
    kind: 'exp_avg',
    title: 'Weighted Recent History (α = 0.7)',
    prompt:
      'Given α = 0.7, τ₀ = 12 ms, and actual measured burst t₀ = 20 ms, compute τ₁.',
    expected: 17.6,
    tolerance: 0.05,
    unitLabel: 'ms',
    steps: [
      'Formula: τ₁ = α · t₀ + (1 − α) · τ₀',
      'τ₁ = 0.7 · 20 + 0.3 · 12 = 14 + 3.6 = 17.6 ms',
    ],
  },
  {
    id: 'drill-rr-eff-1',
    kind: 'rr_eff',
    title: 'Round Robin Quantum vs Context Switch Efficiency',
    prompt:
      'Processes are purely CPU-bound with time quantum q = 10 ms and context switch time cs = 1 ms. What is the CPU efficiency percentage?',
    expected: 90.91,
    tolerance: 0.2,
    unitLabel: '%',
    steps: [
      'Useful time per turn = q = 10 ms',
      'Cycle time per turn = q + cs = 10 + 1 = 11 ms',
      'Efficiency = 10 / 11 = 0.90909 = 90.91%',
    ],
  },
  {
    id: 'drill-amdahl-1',
    kind: 'amdahl',
    title: "Amdahl's Law Speedup (4 Cores)",
    prompt:
      'An application is 75% parallel and 25% serial (S = 0.25). Calculate the maximum speedup achievable on N = 4 processing cores.',
    expected: 2.29,
    tolerance: 0.05,
    unitLabel: 'x',
    steps: [
      'Formula: Speedup = 1 / (S + (1 − S) / N)',
      'S = 0.25, (1 − S) = 0.75, N = 4',
      '1 / (0.25 + 0.75 / 4) = 1 / (0.25 + 0.1875) = 1 / 0.4375 ≈ 2.29x',
    ],
  },
  {
    id: 'drill-little-1',
    kind: 'littles_law',
    title: "Little's Formula (Average Queue Length)",
    prompt:
      'In a steady-state system, processes arrive at λ = 7 processes/sec and wait on average W = 0.4 sec in the ready queue. Find the average number of processes n in the queue.',
    expected: 2.8,
    tolerance: 0.05,
    unitLabel: 'procs',
    steps: [
      "Little's Formula: n = λ × W",
      'n = 7 × 0.4 = 2.8 processes in the queue on average',
    ],
  },
  {
    id: 'drill-fork-1',
    kind: 'fork',
    title: 'Process Tree Count After fork() Calls',
    prompt:
      'A program runs 4 unconditional fork() calls in sequence (for (i = 0; i < 4; i++) fork();). How many total processes exist at the end (including the parent)?',
    expected: 16,
    tolerance: 0.01,
    unitLabel: 'procs',
    steps: [
      'Each unconditional fork() doubles the number of processes: 1 → 2 → 4 → 8 → 16',
      'Total processes = 2^4 = 16 (and 16 − 1 = 15 newly created child processes)',
    ],
  },
  {
    id: 'drill-util-1',
    kind: 'util',
    title: 'CPU Utilization with Idle & Switch Time',
    prompt:
      'Three processes have total burst sum Σ BT = 30 ms, but idle gaps plus context switches add 6 ms to make total completion time 36 ms. Compute CPU utilization (%).',
    expected: 83.33,
    tolerance: 0.2,
    unitLabel: '%',
    steps: [
      'Utilization = Busy CPU Time / Total Elapsed Time',
      '30 / 36 = 0.8333 = 83.33%',
    ],
  },
];
