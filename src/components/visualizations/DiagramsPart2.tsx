import React from 'react';
import { DiagramFrame, SvgMarkerDefs } from './DiagramFrame';

export function getPart2Diagram(lessonId: string, sIdx: number): React.ReactNode | null {
  /* ---------------- Ch 4: threads ---------------- */
  if (lessonId === 'threads' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Single-Threaded vs. Multithreaded Process Resources (OSC Fig. 4.1)"
        caption="All threads inside the same process share Code, Data, and Open Files—but every thread keeps its own private Registers and Stack."
      >
        {(m) => (
          <svg viewBox="0 0 720 195" className="h-auto w-full" role="img" aria-label="Thread shared vs private resources">
            <SvgMarkerDefs markerIds={m} />
            {/* Left: Single-Threaded */}
            <rect x="20" y="14" width="235" height="168" rx="8" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="137" y="34" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Single-Threaded Process</text>
            <rect x="44" y="48" width="187" height="52" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="137" y="69" textAnchor="middle" className="fill-emerald-950 text-[11px] font-bold dark:fill-emerald-100">Code · Data · Files</text>
            <text x="137" y="85" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">(1 Address Space)</text>
            <rect x="44" y="112" width="187" height="52" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="137" y="134" textAnchor="middle" className="fill-sky-950 text-[11px] font-bold dark:fill-sky-100">Registers + PC + Stack</text>
            <text x="137" y="150" textAnchor="middle" className="fill-sky-800 text-[10px] dark:fill-sky-300">Single Thread of Execution</text>

            {/* Right: Multithreaded */}
            <rect x="285" y="14" width="415" height="168" rx="8" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="492" y="34" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Multithreaded Process (3 Threads Sharing 1 House)</text>
            <rect x="307" y="48" width="371" height="46" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.75" />
            <text x="492" y="69" textAnchor="middle" className="fill-emerald-950 text-[11.5px] font-bold dark:fill-emerald-100">SHARED: Code + Global Data + Heap + Open Files</text>
            <text x="492" y="84" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">Any thread can read/write globals &amp; shared buffers directly</text>

            {[
              { x: 307, t: 'Thread 1' },
              { x: 435, t: 'Thread 2' },
              { x: 563, t: 'Thread 3' },
            ].map((th) => (
              <g key={th.t}>
                <line x1={th.x + 57} y1="94" x2={th.x + 57} y2="110" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" markerEnd={`url(#${m.arrowSky})`} />
                <rect x={th.x} y="112" width="115" height="56" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
                <text x={th.x + 57} y="131" textAnchor="middle" className="fill-sky-950 text-[11px] font-bold dark:fill-sky-100">{th.t}</text>
                <text x={th.x + 57} y="146" textAnchor="middle" className="fill-sky-800 text-[10px] dark:fill-sky-300">Own Registers + PC</text>
                <text x={th.x + 57} y="159" textAnchor="middle" className="fill-sky-800 text-[10px] dark:fill-sky-300">Own Private Stack</text>
              </g>
            ))}
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'threads' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Concurrency on 1 Core vs. Parallelism on 2 Cores & Amdahl’s Serial Ceiling"
        caption="Concurrency interleaves tasks over time on a single core; Parallelism executes them simultaneously on separate cores—limited by the serial portion S."
      >
        {(m) => (
          <svg viewBox="0 0 720 180" className="h-auto w-full" role="img" aria-label="Concurrency vs Parallelism">
            <SvgMarkerDefs markerIds={m} />
            {/* Concurrency */}
            <rect x="18" y="14" width="328" height="152" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="182" y="34" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Concurrency (1 Core · Time-Sliced)</text>
            <text x="34" y="72" className="fill-slate-500 font-mono text-[10.5px] font-semibold dark:fill-slate-400">Core 1</text>
            {[
              { x: 86, l: 'T1', c: 'fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400' },
              { x: 146, l: 'T2', c: 'fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400' },
              { x: 206, l: 'T1', c: 'fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400' },
              { x: 266, l: 'T2', c: 'fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400' },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x} y="50" width="56" height="34" rx="4" className={b.c} strokeWidth="1.5" />
                <text x={b.x + 28} y="71" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100">{b.l}</text>
              </g>
            ))}
            <line x1="86" y1="98" x2="322" y2="98" className="stroke-slate-400" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
            <text x="204" y="114" textAnchor="middle" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">Both make progress, 1 at any instant</text>
            <text x="182" y="144" textAnchor="middle" className="fill-amber-700 font-mono text-[10.5px] font-semibold dark:fill-amber-300">
              Amdahl’s Law: Speedup ≤ 1 / (S + (1−S)/N)
            </text>

            {/* Parallelism */}
            <rect x="372" y="14" width="330" height="152" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="537" y="34" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Parallelism (2 Cores · True Simultaneous)</text>
            <text x="388" y="66" className="fill-slate-500 font-mono text-[10.5px] font-semibold dark:fill-slate-400">Core 1</text>
            <rect x="442" y="46" width="115" height="28" rx="4" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="499" y="64" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100">T1 (Parallel)</text>

            <text x="388" y="102" className="fill-slate-500 font-mono text-[10.5px] font-semibold dark:fill-slate-400">Core 2</text>
            <rect x="442" y="82" width="115" height="28" rx="4" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.5" />
            <text x="499" y="100" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100">T2 (Parallel)</text>

            {/* Serial tail */}
            <rect x="562" y="46" width="120" height="64" rx="4" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="622" y="75" textAnchor="middle" className="fill-amber-950 text-[10.5px] font-bold dark:fill-amber-200">Serial Part S</text>
            <text x="622" y="90" textAnchor="middle" className="fill-amber-800 text-[9.5px] dark:fill-amber-300">(Never speeds up)</text>

            <text x="537" y="144" textAnchor="middle" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              If S = 25%, max speedup with ∞ cores = 1 / 0.25 = 4×
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'threads' && sIdx === 2) {
    return (
      <DiagramFrame
        title="The 3 Multithreading Mapping Models (User Threads → Kernel Threads)"
        caption="One-to-One (Linux / Windows) allows true multicore parallelism and avoids whole-process blocking when one thread waits on I/O."
      >
        {(m) => (
          <svg viewBox="0 0 720 185" className="h-auto w-full" role="img" aria-label="Three thread mapping models">
            <SvgMarkerDefs markerIds={m} />
            {/* 1. Many-to-One */}
            <rect x="16" y="14" width="216" height="156" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="124" y="34" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Many-to-One</text>
            {[50, 108, 166].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="62" r="14" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
                <text x={cx} y="66" textAnchor="middle" className="fill-sky-950 font-mono text-[10px] font-bold dark:fill-sky-100">U{i + 1}</text>
                <line x1={cx} y1="76" x2="108" y2="116" className="stroke-slate-500" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
              </g>
            ))}
            <circle cx="108" cy="132" r="15" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.75" />
            <text x="108" y="136" textAnchor="middle" className="fill-amber-950 font-mono text-[10.5px] font-bold dark:fill-amber-200">K1</text>
            <text x="124" y="162" textAnchor="middle" className="fill-red-700 text-[9.5px] font-semibold dark:fill-red-400">1 blocks all · No multicore</text>

            {/* 2. One-to-One */}
            <rect x="252" y="14" width="216" height="156" rx="7" className="fill-white stroke-emerald-300 dark:fill-slate-900 dark:stroke-emerald-800" strokeWidth="1.75" />
            <text x="360" y="34" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">One-to-One (Linux/Win)</text>
            {[296, 360, 424].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="62" r="14" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
                <text x={cx} y="66" textAnchor="middle" className="fill-sky-950 font-mono text-[10px] font-bold dark:fill-sky-100">U{i + 1}</text>
                <line x1={cx} y1="76" x2={cx} y2="115" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
                <circle cx={cx} cy="132" r="15" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.5" />
                <text x={cx} y="136" textAnchor="middle" className="fill-emerald-950 font-mono text-[10px] font-bold dark:fill-emerald-100">K{i + 1}</text>
              </g>
            ))}
            <text x="360" y="162" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-semibold dark:fill-emerald-300">True parallelism + non-blocking</text>

            {/* 3. Many-to-Many */}
            <rect x="488" y="14" width="216" height="156" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="596" y="34" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Many-to-Many</text>
            {[524, 572, 620, 668].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="62" r="13" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
                <text x={cx} y="66" textAnchor="middle" className="fill-sky-950 font-mono text-[9.5px] font-bold dark:fill-sky-100">U{i + 1}</text>
              </g>
            ))}
            <line x1="524" y1="75" x2="554" y2="115" className="stroke-slate-500" strokeWidth="1.5" />
            <line x1="572" y1="75" x2="554" y2="115" className="stroke-slate-500" strokeWidth="1.5" />
            <line x1="620" y1="75" x2="636" y2="115" className="stroke-slate-500" strokeWidth="1.5" />
            <line x1="668" y1="75" x2="636" y2="115" className="stroke-slate-500" strokeWidth="1.5" />
            {[554, 636].map((cx, i) => (
              <g key={cx}>
                <circle cx={cx} cy="132" r="15" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="1.5" />
                <text x={cx} y="136" textAnchor="middle" className="fill-emerald-950 font-mono text-[10px] font-bold dark:fill-emerald-100">K{i + 1}</text>
              </g>
            ))}
            <text x="596" y="162" textAnchor="middle" className="fill-slate-600 text-[9.5px] dark:fill-slate-300">Flexible multiplex pool (complex)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 4: thr-lib ---------------- */
  if (lessonId === 'thr-lib' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Thread Pool Architecture (Implicit Threading)"
        caption="Instead of spawning and destroying a fresh thread for every request, workers pull tasks from a queue and return to the pool when finished."
      >
        {(m) => (
          <svg viewBox="0 0 720 135" className="h-auto w-full" role="img" aria-label="Thread pool diagram">
            <SvgMarkerDefs markerIds={m} />
            <rect x="20" y="28" width="165" height="68" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="102" y="54" textAnchor="middle" className="fill-sky-950 text-[12px] font-bold dark:fill-sky-100">Incoming Tasks</text>
            <text x="102" y="72" textAnchor="middle" className="fill-sky-800 font-mono text-[10px] dark:fill-sky-300">Req 1 · Req 2 · Req 3</text>

            <line x1="185" y1="62" x2="232" y2="62" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />

            <rect x="236" y="28" width="165" height="68" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="318" y="52" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Task Queue</text>
            <text x="318" y="70" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400">[T4] [T3] [T2] [T1]</text>

            <line x1="401" y1="62" x2="450" y2="62" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />

            <rect x="454" y="18" width="246" height="88" rx="7" className="fill-emerald-50/70 stroke-emerald-500 dark:fill-emerald-950/40 dark:stroke-emerald-500" strokeWidth="1.75" />
            <text x="577" y="37" textAnchor="middle" className="fill-emerald-950 text-[11.5px] font-bold dark:fill-emerald-100">Fixed Worker Thread Pool</text>
            {[472, 545, 618].map((wx, i) => (
              <g key={wx}>
                <rect x={wx} y="48" width="64" height="44" rx="5" className="fill-white stroke-emerald-400 dark:fill-slate-900 dark:stroke-emerald-600" strokeWidth="1.5" />
                <text x={wx + 32} y="68" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100">Worker {i + 1}</text>
                <text x={wx + 32} y="82" textAnchor="middle" className="fill-emerald-700 text-[9.5px] dark:fill-emerald-300">Reuse</text>
              </g>
            ))}
            <text x="360" y="125" textAnchor="middle" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
              Prevents unbounded thread creation under heavy load · Caps memory &amp; CPU thrashing
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'thr-lib' && sIdx === 2) {
    return (
      <DiagramFrame
        title="Linux Unified Tasks: fork() vs. pthread_create() via clone() Flags"
        caption="Linux uses one kernel struct task_struct for both processes and threads—the clone() flags decide whether memory & files are copied or shared."
      >
        {(m) => (
          <svg viewBox="0 0 720 138" className="h-auto w-full" role="img" aria-label="Linux clone flags">
            <SvgMarkerDefs markerIds={m} />
            <rect x="20" y="16" width="328" height="106" rx="7" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="184" y="38" textAnchor="middle" className="fill-slate-900 font-mono text-[12px] font-bold dark:fill-slate-100">fork() → New Process</text>
            <text x="184" y="57" textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-300">Flags: minimal (Copy-on-Write memory)</text>
            <rect x="44" y="70" width="128" height="36" rx="5" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500" strokeWidth="1.2" />
            <text x="108" y="92" textAnchor="middle" className="fill-sky-950 font-mono text-[10.5px] font-bold dark:fill-sky-100">Task A (Own VM)</text>
            <rect x="196" y="70" width="128" height="36" rx="5" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/50 dark:stroke-amber-500" strokeWidth="1.2" />
            <text x="260" y="92" textAnchor="middle" className="fill-amber-950 font-mono text-[10.5px] font-bold dark:fill-amber-200">Task B (Own VM)</text>

            <rect x="372" y="16" width="328" height="106" rx="7" className="fill-white stroke-emerald-400 dark:fill-slate-900 dark:stroke-emerald-700" strokeWidth="1.5" />
            <text x="536" y="38" textAnchor="middle" className="fill-emerald-950 font-mono text-[12px] font-bold dark:fill-emerald-200">pthread_create() → New Thread</text>
            <text x="536" y="57" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] font-semibold dark:fill-emerald-300">CLONE_VM | CLONE_FS | CLONE_FILES | CLONE_SIGHAND</text>
            <rect x="396" y="70" width="280" height="36" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="536" y="92" textAnchor="middle" className="fill-emerald-950 font-mono text-[10.5px] font-bold dark:fill-emerald-100">Task A &amp; Task B Share Address Space + Open Files</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 5: sch-found ---------------- */
  if (lessonId === 'sch-found' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Alternating CPU–I/O Burst Cycle (OSC Fig. 5.1)"
        caption="Every running process alternates between short CPU execution bursts (computation) and I/O waits (waiting for disk, network, or keyboard)."
      >
        {(m) => (
          <svg viewBox="0 0 720 100" className="h-auto w-full" role="img" aria-label="CPU IO burst cycle">
            <SvgMarkerDefs markerIds={m} />
            {[
              { x: 20, w: 112, t: 'CPU Burst', s: 'add / store', cpu: true },
              { x: 156, w: 112, t: 'I/O Burst', s: 'wait read()', cpu: false },
              { x: 292, w: 112, t: 'CPU Burst', s: 'parse loop', cpu: true },
              { x: 428, w: 112, t: 'I/O Burst', s: 'wait write()', cpu: false },
              { x: 564, w: 130, t: 'CPU Burst', s: 'cleanup → exit()', cpu: true },
            ].map((b, i, arr) => (
              <g key={i}>
                <rect
                  x={b.x}
                  y="22"
                  width={b.w}
                  height="52"
                  rx="6"
                  className={
                    b.cpu
                      ? 'fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400'
                      : 'fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400'
                  }
                  strokeWidth="1.5"
                />
                <text x={b.x + b.w / 2} y="44" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold dark:fill-slate-100">{b.t}</text>
                <text x={b.x + b.w / 2} y="60" textAnchor="middle" className="fill-slate-600 font-mono text-[10px] dark:fill-slate-300">{b.s}</text>
                {i < arr.length - 1 && (
                  <line x1={b.x + b.w} y1="48" x2={arr[i + 1].x - 2} y2="48" className="stroke-slate-500" strokeWidth="1.75" markerEnd={`url(#${m.arrow})`} />
                )}
              </g>
            ))}
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'sch-found' && sIdx === 2) {
    return (
      <DiagramFrame
        title="Visualizing the Core Timing Formulas on a Process Lifeline"
        caption="Turnaround measures total wall time from arrival to completion; Response measures how soon after arrival the process first gets the CPU."
      >
        {(m) => (
          <svg viewBox="0 0 720 155" className="h-auto w-full" role="img" aria-label="CPU scheduling metrics ruler">
            <SvgMarkerDefs markerIds={m} />
            {/* Main timeline axis */}
            <line x1="45" y1="78" x2="680" y2="78" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" markerEnd={`url(#${m.arrow})`} />
            {/* AT tick */}
            <line x1="90" y1="64" x2="90" y2="92" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="2" />
            <text x="90" y="110" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100">AT (Arrive)</text>

            {/* 1st Start */}
            <line x1="210" y1="64" x2="210" y2="92" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" />
            <text x="210" y="110" textAnchor="middle" className="fill-sky-700 font-mono text-[11px] font-bold dark:fill-sky-300">1st Start</text>

            {/* Execution slices */}
            <rect x="210" y="54" width="120" height="24" rx="3" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="270" y="70" textAnchor="middle" className="fill-sky-950 font-mono text-[10.5px] font-bold dark:fill-sky-100">Run part 1</text>

            <rect x="330" y="54" width="110" height="24" rx="3" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/45 dark:stroke-amber-500" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="385" y="70" textAnchor="middle" className="fill-amber-900 font-mono text-[10px] font-semibold dark:fill-amber-200">Preempted Wait</text>

            <rect x="440" y="54" width="160" height="24" rx="3" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="520" y="70" textAnchor="middle" className="fill-sky-950 font-mono text-[10.5px] font-bold dark:fill-sky-100">Run part 2</text>

            {/* CT tick */}
            <line x1="600" y1="64" x2="600" y2="92" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
            <text x="600" y="110" textAnchor="middle" className="fill-emerald-700 font-mono text-[11px] font-bold dark:fill-emerald-300">CT (Finish)</text>

            {/* RT span */}
            <line x1="90" y1="36" x2="208" y2="36" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" markerStart={`url(#${m.arrowSky})`} markerEnd={`url(#${m.arrowSky})`} />
            <text x="149" y="28" textAnchor="middle" className="fill-sky-700 font-mono text-[10.5px] font-bold dark:fill-sky-300">RT = 1st Start − AT</text>

            {/* TAT span */}
            <line x1="90" y1="136" x2="598" y2="136" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerStart={`url(#${m.arrowEmerald})`} markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="344" y="150" textAnchor="middle" className="fill-emerald-700 font-mono text-[11px] font-bold dark:fill-emerald-300">
              TAT = CT − AT · WT = TAT − BT (Total Ready-Queue Wait)
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 5: sch-fcfs ---------------- */
  if (lessonId === 'sch-fcfs' && sIdx === 0) {
    return (
      <DiagramFrame
        title="The FCFS Convoy Effect: Long Job First vs. Short Jobs First (24 / 3 / 3)"
        caption="Putting one 24-unit CPU hog ahead of two 3-unit jobs jumps average waiting time from 3.0 ticks up to 17.0 ticks."
      >
        {(m) => (
          <svg viewBox="0 0 720 155" className="h-auto w-full" role="img" aria-label="FCFS convoy effect comparison">
            <SvgMarkerDefs markerIds={m} />
            {/* Order 1: Convoy */}
            <text x="24" y="25" className="fill-red-700 text-[11.5px] font-bold dark:fill-red-400">Bad Order: P1 (24), P2 (3), P3 (3) → Avg WT = (0 + 24 + 27) / 3 = 17.0</text>
            <rect x="24" y="34" width="460" height="32" rx="4" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="254" y="54" textAnchor="middle" className="fill-sky-950 font-mono text-[11.5px] font-bold dark:fill-sky-100">P1 [0 → 24]</text>
            <rect x="484" y="34" width="90" height="32" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="529" y="54" textAnchor="middle" className="fill-amber-950 font-mono text-[11px] font-bold dark:fill-amber-200">P2 [24→27]</text>
            <rect x="574" y="34" width="90" height="32" rx="4" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.5" />
            <text x="619" y="54" textAnchor="middle" className="fill-emerald-950 font-mono text-[11px] font-bold dark:fill-emerald-200">P3 [27→30]</text>

            {/* Order 2: Short first */}
            <text x="24" y="96" className="fill-emerald-700 text-[11.5px] font-bold dark:fill-emerald-400">Good Order: P2 (3), P3 (3), P1 (24) → Avg WT = (0 + 3 + 6) / 3 = 3.0</text>
            <rect x="24" y="105" width="90" height="32" rx="4" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="69" y="125" textAnchor="middle" className="fill-amber-950 font-mono text-[11px] font-bold dark:fill-amber-200">P2 [0→3]</text>
            <rect x="114" y="105" width="90" height="32" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.5" />
            <text x="159" y="125" textAnchor="middle" className="fill-emerald-950 font-mono text-[11px] font-bold dark:fill-emerald-200">P3 [3→6]</text>
            <rect x="204" y="105" width="460" height="32" rx="4" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="434" y="125" textAnchor="middle" className="fill-sky-950 font-mono text-[11.5px] font-bold dark:fill-sky-100">P1 [6 → 30]</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 5: sch-sjf ---------------- */
  if (lessonId === 'sch-sjf' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Non-Preemptive SJF vs. Preemptive SRTF (P1 BT=8 @0, P2 BT=4 @1)"
        caption="In SRTF, when P2 arrives at t=1 with burst 4 < P1’s remaining 7, P2 immediately preempts P1—saving wait time."
      >
        {(m) => (
          <svg viewBox="0 0 720 155" className="h-auto w-full" role="img" aria-label="SJF vs SRTF comparison">
            <SvgMarkerDefs markerIds={m} />
            <text x="24" y="26" className="fill-slate-800 text-[11.5px] font-bold dark:fill-slate-200">SJF (Non-Preemptive): P1 finishes all 8 ticks before P2 starts</text>
            <rect x="24" y="34" width="400" height="32" rx="4" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="224" y="54" textAnchor="middle" className="fill-sky-950 font-mono text-[11.5px] font-bold dark:fill-sky-100">P1 [0 → 8]</text>
            <rect x="424" y="34" width="200" height="32" rx="4" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.5" />
            <text x="524" y="54" textAnchor="middle" className="fill-emerald-950 font-mono text-[11.5px] font-bold dark:fill-emerald-200">P2 [8 → 12]</text>

            <text x="24" y="96" className="fill-emerald-700 text-[11.5px] font-bold dark:fill-emerald-400">SRTF (Preemptive): At t = 1, P2 (4) &lt; P1 rem (7) → Preempt!</text>
            <rect x="24" y="104" width="60" height="32" rx="4" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="54" y="124" textAnchor="middle" className="fill-sky-950 font-mono text-[10.5px] font-bold dark:fill-sky-100">P1 [0→1]</text>
            <rect x="84" y="104" width="200" height="32" className="fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.5" />
            <text x="184" y="124" textAnchor="middle" className="fill-emerald-950 font-mono text-[11px] font-bold dark:fill-emerald-200">P2 [1 → 5]</text>
            <rect x="284" y="104" width="340" height="32" rx="4" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="454" y="124" textAnchor="middle" className="fill-sky-950 font-mono text-[11.5px] font-bold dark:fill-sky-100">P1 resumes [5 → 12]</text>
            <line x1="84" y1="88" x2="84" y2="103" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'sch-sjf' && sIdx === 1) {
    const bars = [
      { label: 'tₙ (Most recent)', pct: 50, w: 230 },
      { label: 'tₙ₋₁ (1 ago)', pct: 25, w: 115 },
      { label: 'tₙ₋₂ (2 ago)', pct: 12.5, w: 58 },
      { label: 'tₙ₋₃ (3 ago)', pct: 6.25, w: 29 },
    ];
    return (
      <DiagramFrame
        title="Exponential Burst Prediction Weights (α = 0.5): τₙ₊₁ = α·tₙ + (1−α)·τₙ"
        caption="Because (1 − α)ⁿ shrinks geometrically, older CPU bursts fade away naturally without storing a long history array."
      >
        {() => (
          <svg viewBox="0 0 720 132" className="h-auto w-full" role="img" aria-label="Exponential averaging weights">
            {bars.map((b, i) => {
              const y = 16 + i * 27;
              return (
                <g key={b.label}>
                  <text x="24" y={y + 15} className="fill-slate-700 font-mono text-[11px] font-semibold dark:fill-slate-200">{b.label}</text>
                  <rect x="175" y={y} width={b.w * 1.8} height="20" rx="4" className="fill-sky-500/85 dark:fill-sky-400/85" />
                  <text x={185 + b.w * 1.8} y={y + 14} className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100">{b.pct}% weight</text>
                </g>
              );
            })}
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 5: sch-prio ---------------- */
  if (lessonId === 'sch-prio' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Starvation vs. Aging Priority Escalation"
        caption="Without aging, low-priority jobs wait indefinitely whenever higher-priority jobs keep arriving. Aging periodically boosts waiting jobs until they reach the front."
      >
        {(m) => (
          <svg viewBox="0 0 720 132" className="h-auto w-full" role="img" aria-label="Priority aging ladder">
            <SvgMarkerDefs markerIds={m} />
            {[
              { x: 24, t: 't = 0 min', p: 'Pr 120 (Low)', cls: 'fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600' },
              { x: 196, t: 't = 15 min', p: 'Pr 90 (Boosted)', cls: 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/50 dark:stroke-amber-500' },
              { x: 368, t: 't = 30 min', p: 'Pr 40 (Higher)', cls: 'fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400' },
              { x: 540, t: 't = 45 min', p: 'Pr 0 → RUNS!', cls: 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/55 dark:stroke-emerald-400' },
            ].map((step, i, arr) => (
              <g key={step.t}>
                <rect x={step.x} y="24" width="150" height="62" rx="6" className={step.cls} strokeWidth="1.5" />
                <text x={step.x + 75} y="48" textAnchor="middle" className="fill-slate-600 font-mono text-[10.5px] font-semibold dark:fill-slate-300">{step.t}</text>
                <text x={step.x + 75} y="69" textAnchor="middle" className="fill-slate-900 font-mono text-[11.5px] font-bold dark:fill-slate-100">{step.p}</text>
                {i < arr.length - 1 && (
                  <line x1={step.x + 150} y1="55" x2={arr[i + 1].x - 2} y2="55" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
                )}
              </g>
            ))}
            <text x="360" y="114" textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-400">
              In systems where smaller # = higher priority, Aging subtracts from priority # as wait time grows.
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 5: sch-rr ---------------- */
  if (lessonId === 'sch-rr' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Round Robin FIFO Rotation & The (n − 1)·q Wait Bound"
        caption="With n ready processes and time quantum q, no process ever waits more than (n − 1)·q ticks before receiving its next CPU slice."
      >
        {(m) => (
          <svg viewBox="0 0 720 130" className="h-auto w-full" role="img" aria-label="Round robin ready queue loop">
            <SvgMarkerDefs markerIds={m} />
            <rect x="44" y="24" width="230" height="48" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="159" y="45" textAnchor="middle" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-100">Ready FIFO Queue</text>
            <text x="159" y="61" textAnchor="middle" className="fill-sky-800 font-mono text-[10.5px] dark:fill-sky-300">[P1 (front)] ← [P2] ← [P3]</text>

            <line x1="274" y1="48" x2="368" y2="48" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="321" y="40" textAnchor="middle" className="fill-emerald-700 font-mono text-[10px] font-bold dark:fill-emerald-300">Dispatch q</text>

            <rect x="372" y="24" width="150" height="48" rx="6" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/55 dark:stroke-emerald-400" strokeWidth="1.75" />
            <text x="447" y="45" textAnchor="middle" className="fill-emerald-950 text-[12px] font-bold dark:fill-emerald-100">CPU (Up to q)</text>
            <text x="447" y="61" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300">Timer counts down</text>

            <line x1="522" y1="48" x2="588" y2="48" className="stroke-slate-500" strokeWidth="1.75" markerEnd={`url(#${m.arrow})`} />
            <rect x="592" y="28" width="104" height="40" rx="6" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="644" y="52" textAnchor="middle" className="fill-slate-800 text-[11px] font-bold dark:fill-slate-100">Done (if rem=0)</text>

            <path d="M 447 72 L 447 104 L 159 104 L 159 75" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="303" y="119" textAnchor="middle" className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-300">
              Quantum expired &amp; rem &gt; 0 → preempt and append to back of FIFO queue
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'sch-rr' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Time Quantum Trade-off & OSC Fig. 5.6 Non-Monotonic Turnaround Rule"
        caption="80% of CPU bursts should be shorter than q: too small explodes context-switch overhead; too large makes Round Robin collapse into FCFS."
      >
        {(m) => (
          <svg viewBox="0 0 720 155" className="h-auto w-full" role="img" aria-label="Round robin quantum tradeoff">
            <SvgMarkerDefs markerIds={m} />
            {/* Axes */}
            <line x1="72" y1="122" x2="405" y2="122" className="stroke-slate-400" strokeWidth="1.75" markerEnd={`url(#${m.arrow})`} />
            <line x1="72" y1="122" x2="72" y2="20" className="stroke-slate-400" strokeWidth="1.75" markerEnd={`url(#${m.arrow})`} />
            <text x="238" y="142" textAnchor="middle" className="fill-slate-600 font-mono text-[10.5px] font-semibold dark:fill-slate-300">Time Quantum q →</text>
            <text x="58" y="72" textAnchor="middle" transform="rotate(-90 58 72)" className="fill-slate-600 text-[10.5px] font-semibold dark:fill-slate-300">Avg Turnaround</text>

            {/* Non-monotonic U/wave curve (OSC Fig 5.6) */}
            <path
              d="M 90 42 Q 145 92, 185 68 T 270 96 Q 325 90, 385 88"
              fill="none"
              className="stroke-sky-600 dark:stroke-sky-400"
              strokeWidth="2.5"
            />
            <circle cx="148" cy="76" r="4" className="fill-amber-500" />
            <circle cx="270" cy="96" r="4.5" className="fill-emerald-600 dark:fill-emerald-400" />
            <text x="270" y="114" textAnchor="middle" className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300">Sweet Spot (~80% &lt; q)</text>

            {/* Right summary */}
            <rect x="435" y="20" width="265" height="112" rx="6" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="450" y="42" className="fill-slate-900 text-[11.5px] font-bold dark:fill-slate-100">Quantum Sizing Rules:</text>
            <text x="450" y="64" className="fill-red-700 text-[10.5px] dark:fill-red-400">• Very small q → too many switches (⌊(BT−1)/q⌋)</text>
            <text x="450" y="84" className="fill-amber-700 text-[10.5px] dark:fill-amber-300">• Very large q → behaves just like FCFS</text>
            <text x="450" y="104" className="fill-emerald-700 text-[10.5px] font-semibold dark:fill-emerald-300">• Rule of thumb: 10–100 ms q (≫ 10 µs switch)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 5: sch-adv ---------------- */
  if (lessonId === 'sch-adv' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Multilevel Feedback Queue (MLFQ): Demotion & Aging Promotion"
        caption="CPU-bound hogs drop down to lower queues with larger quanta; interactive I/O jobs stay in top Q0; aging promotes starved bottom jobs back up."
      >
        {(m) => (
          <svg viewBox="0 0 720 185" className="h-auto w-full" role="img" aria-label="Multilevel feedback queue">
            <SvgMarkerDefs markerIds={m} />
            {/* Q0 */}
            <rect x="85" y="16" width="440" height="40" rx="6" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.75" />
            <text x="102" y="40" className="fill-emerald-950 font-mono text-[11.5px] font-bold dark:fill-emerald-100">Q0 (Highest Priority · RR q = 8)</text>
            <text x="510" y="40" textAnchor="end" className="fill-emerald-800 text-[10.5px] dark:fill-emerald-300">Fast interactive tasks finish here</text>

            {/* Q1 */}
            <rect x="85" y="72" width="440" height="40" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="102" y="96" className="fill-sky-950 font-mono text-[11.5px] font-bold dark:fill-sky-100">Q1 (Medium Priority · RR q = 16)</text>
            <text x="510" y="96" textAnchor="end" className="fill-sky-800 text-[10.5px] dark:fill-sky-300">Runs only when Q0 is empty</text>

            {/* Q2 */}
            <rect x="85" y="128" width="440" height="40" rx="6" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="102" y="152" className="fill-slate-900 font-mono text-[11.5px] font-bold dark:fill-slate-100">Q2 (Lowest Priority · FCFS)</text>
            <text x="510" y="152" textAnchor="end" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">Long batch / CPU-bound jobs</text>

            {/* Demote arrows */}
            <line x1="540" y1="36" x2="540" y2="88" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />
            <line x1="540" y1="92" x2="540" y2="144" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="554" y="66" className="fill-amber-700 text-[10.5px] font-bold dark:fill-amber-300">Used full q</text>
            <text x="554" y="80" className="fill-amber-700 text-[10px] dark:fill-amber-300">(Demote ↓)</text>

            {/* Aging promote arrow */}
            <path d="M 83 148 L 48 148 L 48 36 L 81 36" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="38" y="96" textAnchor="middle" transform="rotate(-90 38 96)" className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">Aging Boost ↑</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'sch-adv' && sIdx === 2) {
    return (
      <DiagramFrame
        title="Linux CFS Red-Black Tree (Sorted by vruntime)"
        caption="CFS always dispatches the leftmost node in O(1) cached lookup—the task with the smallest virtual runtime (least CPU received so far)."
      >
        {(m) => (
          <svg viewBox="0 0 720 155" className="h-auto w-full" role="img" aria-label="Linux CFS red-black tree">
            <SvgMarkerDefs markerIds={m} />
            {/* Root */}
            <line x1="360" y1="34" x2="225" y2="76" className="stroke-slate-400" strokeWidth="1.5" />
            <line x1="360" y1="34" x2="495" y2="76" className="stroke-slate-400" strokeWidth="1.5" />
            <line x1="225" y1="76" x2="145" y2="118" className="stroke-emerald-500" strokeWidth="2" />
            <line x1="225" y1="76" x2="290" y2="118" className="stroke-slate-400" strokeWidth="1.5" />

            <circle cx="360" cy="34" r="21" className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="360" y="38" textAnchor="middle" className="fill-slate-900 font-mono text-[10.5px] font-bold dark:fill-slate-100">vr=42</text>

            <circle cx="225" cy="76" r="21" className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="225" y="80" textAnchor="middle" className="fill-slate-900 font-mono text-[10.5px] font-bold dark:fill-slate-100">vr=26</text>

            <circle cx="495" cy="76" r="21" className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="495" y="80" textAnchor="middle" className="fill-slate-900 font-mono text-[10.5px] font-bold dark:fill-slate-100">vr=68</text>

            {/* Leftmost winner */}
            <circle cx="145" cy="118" r="23" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="2.5" />
            <text x="145" y="122" textAnchor="middle" className="fill-emerald-950 font-mono text-[11px] font-bold dark:fill-emerald-100">vr=12</text>

            <circle cx="290" cy="118" r="21" className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="290" y="122" textAnchor="middle" className="fill-slate-900 font-mono text-[10.5px] font-bold dark:fill-slate-100">vr=31</text>

            <line x1="50" y1="118" x2="119" y2="118" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="44" y="106" className="fill-emerald-700 text-[10.5px] font-bold dark:fill-emerald-300">Leftmost Node</text>
            <text x="44" y="120" className="fill-emerald-700 text-[10px] dark:fill-emerald-300">(Next to Run!)</text>

            <rect x="545" y="28" width="155" height="96" rx="6" className="fill-sky-50 stroke-sky-300 dark:fill-sky-950/40 dark:stroke-sky-800" strokeWidth="1.5" />
            <text x="556" y="48" className="fill-sky-950 text-[11px] font-bold dark:fill-sky-200">Real-Time Bounds:</text>
            <text x="556" y="66" className="fill-sky-900 font-mono text-[10px] dark:fill-sky-300">RM: shorter period =</text>
            <text x="556" y="80" className="fill-sky-900 font-mono text-[10px] dark:fill-sky-300">higher static priority</text>
            <text x="556" y="99" className="fill-sky-900 font-mono text-[10px] dark:fill-sky-300">EDF: earlier deadline =</text>
            <text x="556" y="113" className="fill-sky-900 font-mono text-[10px] dark:fill-sky-300">higher priority (100% util)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  return null;
}
