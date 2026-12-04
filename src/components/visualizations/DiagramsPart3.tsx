import React from 'react';
import { DiagramFrame, SvgMarkerDefs } from './DiagramFrame';

export function getPart3Diagram(lessonId: string, sIdx: number): React.ReactNode | null {
  /* ---------------- Ch 6: sync-tools ---------------- */
  if (lessonId === 'sync-tools' && sIdx === 0) {
    return (
      <DiagramFrame
        title="How Interleaved count++ / count-- Creates a Race Condition (count Starts at 5)"
        caption="Because count++ compiles into 3 separate machine instructions (Load, Add, Store), a context switch mid-update causes the last writer to overwrite the first."
      >
        {(m) => (
          <svg viewBox="0 0 720 175" className="h-auto w-full" role="img" aria-label="Race condition interleaving diagram">
            <SvgMarkerDefs markerIds={m} />
            <text x="145" y="24" textAnchor="middle" className="fill-sky-800 text-[12px] font-bold dark:fill-sky-300">Producer (count++)</text>
            <text x="515" y="24" textAnchor="middle" className="fill-amber-800 text-[12px] font-bold dark:fill-amber-300">Consumer (count--)</text>

            {/* Step 1 */}
            <rect x="40" y="34" width="210" height="28" rx="5" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500" strokeWidth="1.5" />
            <text x="145" y="52" textAnchor="middle" className="fill-sky-950 font-mono text-[10.5px] font-semibold dark:fill-sky-100">t₁: reg₁ = count (reads 5)</text>

            {/* Step 2 */}
            <rect x="410" y="68" width="210" height="28" rx="5" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/45 dark:stroke-amber-500" strokeWidth="1.5" />
            <text x="515" y="86" textAnchor="middle" className="fill-amber-950 font-mono text-[10.5px] font-semibold dark:fill-amber-200">t₂: reg₂ = count (also reads 5!)</text>

            {/* Switch arrow */}
            <line x1="250" y1="50" x2="408" y2="78" className="stroke-slate-400" strokeWidth="1.5" strokeDasharray="3 2" markerEnd={`url(#${m.arrow})`} />

            {/* Step 3 */}
            <rect x="40" y="102" width="210" height="28" rx="5" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500" strokeWidth="1.5" />
            <text x="145" y="120" textAnchor="middle" className="fill-sky-950 font-mono text-[10.5px] font-semibold dark:fill-sky-100">t₃: reg₁ + 1 → count = 6</text>

            {/* Step 4 */}
            <rect x="410" y="136" width="210" height="28" rx="5" className="fill-red-50 stroke-red-500 dark:fill-red-950/50 dark:stroke-red-500" strokeWidth="1.75" />
            <text x="515" y="154" textAnchor="middle" className="fill-red-950 font-mono text-[10.5px] font-bold dark:fill-red-200">t₄: reg₂ − 1 → count = 4 (WRONG!)</text>

            <text x="145" y="154" textAnchor="middle" className="fill-red-700 text-[11px] font-bold dark:fill-red-400">
              Expected: 5 · Lost Update!
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'sync-tools' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Critical-Section Structure & The Three Mandatory Guarantees (OSC §6.2)"
        caption="Every process passes through Entry Section (acquire lock), Critical Section (at most ONE process at a time), Exit Section (release lock), and Remainder."
      >
        {(m) => (
          <svg viewBox="0 0 720 128" className="h-auto w-full" role="img" aria-label="Critical section anatomy">
            <SvgMarkerDefs markerIds={m} />
            {[
              { x: 20, w: 150, t: 'Entry Section', s: 'acquire(lock)', cls: 'fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400' },
              { x: 196, w: 175, t: 'Critical Section', s: 'Max 1 thread inside', cls: 'fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400' },
              { x: 397, w: 145, t: 'Exit Section', s: 'release(lock)', cls: 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500' },
              { x: 568, w: 132, t: 'Remainder', s: 'Normal local code', cls: 'fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700' },
            ].map((b, i, arr) => (
              <g key={b.t}>
                <rect x={b.x} y="20" width={b.w} height="56" rx="6" className={b.cls} strokeWidth="1.5" />
                <text x={b.x + b.w / 2} y="44" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold dark:fill-slate-100">{b.t}</text>
                <text x={b.x + b.w / 2} y="62" textAnchor="middle" className="fill-slate-600 font-mono text-[10px] dark:fill-slate-300">{b.s}</text>
                {i < arr.length - 1 && (
                  <line x1={b.x + b.w} y1="48" x2={arr[i + 1].x - 2} y2="48" className="stroke-slate-500" strokeWidth="1.75" markerEnd={`url(#${m.arrow})`} />
                )}
              </g>
            ))}
            <text x="360" y="106" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-300">
              3 Required Properties: 1) Mutual Exclusion · 2) Progress (no deadlock) · 3) Bounded Waiting (no starvation)
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'sync-tools' && sIdx === 3) {
    return (
      <DiagramFrame
        title="Atomic Hardware Compare-and-Swap (CAS) vs. Non-Atomic Check"
        caption="The CPU executes compare_and_swap() as one indivisible bus/cache-locked hardware step—guaranteeing only ONE competing thread swaps lock from 0 → 1."
      >
        {(m) => (
          <svg viewBox="0 0 720 132" className="h-auto w-full" role="img" aria-label="Hardware compare and swap">
            <SvgMarkerDefs markerIds={m} />
            <rect x="24" y="20" width="175" height="72" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="111" y="42" textAnchor="middle" className="fill-sky-950 font-mono text-[11px] font-bold dark:fill-sky-100">Thread A &amp; Thread B</text>
            <text x="111" y="60" textAnchor="middle" className="fill-sky-800 font-mono text-[10px] dark:fill-sky-300">CAS(&amp;lock, expected=0, 1)</text>
            <text x="111" y="76" textAnchor="middle" className="fill-sky-800 text-[10px] dark:fill-sky-300">Both race at same tick</text>

            <line x1="199" y1="56" x2="245" y2="56" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />

            <rect x="249" y="18" width="222" height="76" rx="6" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/45 dark:stroke-amber-400" strokeWidth="1.75" />
            <text x="360" y="39" textAnchor="middle" className="fill-amber-950 text-[11.5px] font-bold dark:fill-amber-200">1 Indivisible CPU Instruction</text>
            <text x="360" y="57" textAnchor="middle" className="fill-amber-900 font-mono text-[10px] dark:fill-amber-300">old = *val; if (old == 0) *val = 1;</text>
            <text x="360" y="75" textAnchor="middle" className="fill-amber-900 font-mono text-[10px] dark:fill-amber-300">return old;</text>

            <line x1="471" y1="40" x2="516" y2="34" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="471" y1="72" x2="516" y2="78" className="stroke-red-600 dark:stroke-red-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowRed})`} />

            <rect x="520" y="16" width="176" height="34" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="608" y="37" textAnchor="middle" className="fill-emerald-950 font-mono text-[10.5px] font-bold dark:fill-emerald-100">A gets 0 → Enters CS!</text>

            <rect x="520" y="60" width="176" height="34" rx="5" className="fill-red-50 stroke-red-400 dark:fill-red-950/45 dark:stroke-red-600" strokeWidth="1.5" />
            <text x="608" y="81" textAnchor="middle" className="fill-red-950 font-mono text-[10.5px] font-bold dark:fill-red-200">B gets 1 → Must Wait</text>

            <text x="360" y="118" textAnchor="middle" className="fill-slate-600 text-[10.5px] dark:fill-slate-400">
              Memory barriers (fences) force load/store order across CPU cores so Peterson’s or lock-free updates aren’t reordered.
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 6: sync-sem-mon ---------------- */
  if (lessonId === 'sync-sem-mon' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Blocking Semaphore (value + sleep queue) — Zero Busy-Waiting"
        caption="When wait(S) decrements S.value below 0, the process is placed into S.list and put to sleep (Waiting state)—its magnitude |S.value| equals how many processes are asleep."
      >
        {(m) => (
          <svg viewBox="0 0 720 142" className="h-auto w-full" role="img" aria-label="Blocking semaphore queue">
            <SvgMarkerDefs markerIds={m} />
            <rect x="24" y="20" width="185" height="68" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.75" />
            <text x="116" y="42" textAnchor="middle" className="fill-sky-950 text-[12px] font-bold dark:fill-sky-100">Semaphore Struct S</text>
            <text x="116" y="60" textAnchor="middle" className="fill-sky-800 font-mono text-[11px] font-bold dark:fill-sky-300">S.value = -2</text>
            <text x="116" y="76" textAnchor="middle" className="fill-sky-700 text-[10px] dark:fill-sky-300">2 processes blocked</text>

            <line x1="209" y1="54" x2="270" y2="54" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" markerEnd={`url(#${m.arrowAmber})`} />

            <rect x="274" y="20" width="245" height="68" rx="6" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/45 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="396" y="41" textAnchor="middle" className="fill-amber-950 text-[11.5px] font-bold dark:fill-amber-200">S.list (Sleep Queue — Waiting)</text>
            <rect x="296" y="52" width="88" height="26" rx="4" className="fill-white stroke-amber-400 dark:fill-slate-900 dark:stroke-amber-600" strokeWidth="1.2" />
            <text x="340" y="69" textAnchor="middle" className="fill-slate-900 font-mono text-[10.5px] font-bold dark:fill-slate-100">PCB: P2</text>
            <rect x="404" y="52" width="88" height="26" rx="4" className="fill-white stroke-amber-400 dark:fill-slate-900 dark:stroke-amber-600" strokeWidth="1.2" />
            <text x="448" y="69" textAnchor="middle" className="fill-slate-900 font-mono text-[10.5px] font-bold dark:fill-slate-100">PCB: P3</text>

            <line x1="519" y1="54" x2="578" y2="54" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="548" y="44" textAnchor="middle" className="fill-emerald-700 font-mono text-[10px] font-bold dark:fill-emerald-300">signal()</text>

            <rect x="582" y="24" width="116" height="60" rx="6" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="640" y="50" textAnchor="middle" className="fill-emerald-950 text-[11.5px] font-bold dark:fill-emerald-100">wakeup(P2)</text>
            <text x="640" y="67" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">→ Ready Queue</text>

            <text x="360" y="118" textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-400">
              Binary / Mutex spinlocks waste CPU cycles spinning; blocking semaphores sleep in S.list when wait exceeds 2 context switches.
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'sync-sem-mon' && sIdx === 3) {
    return (
      <DiagramFrame
        title="Deadlock Cycle vs. Priority Inversion Fixed by Priority Inheritance"
        caption="Deadlock traps two threads waiting for each other’s lock; Priority Inheritance temporarily lends H’s high priority to L so L finishes and releases the lock."
      >
        {(m) => (
          <svg viewBox="0 0 720 165" className="h-auto w-full" role="img" aria-label="Deadlock and Priority Inversion">
            <SvgMarkerDefs markerIds={m} />
            {/* Left: Deadlock */}
            <rect x="16" y="14" width="286" height="138" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="159" y="34" textAnchor="middle" className="fill-red-700 text-[12px] font-bold dark:fill-red-400">Deadlock Circular Wait</text>
            <rect x="34" y="52" width="76" height="32" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="72" y="72" textAnchor="middle" className="fill-sky-950 font-mono text-[11px] font-bold dark:fill-sky-100">P0</text>
            <rect x="208" y="52" width="76" height="32" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="246" y="72" textAnchor="middle" className="fill-sky-950 font-mono text-[11px] font-bold dark:fill-sky-100">P1</text>

            <rect x="128" y="42" width="60" height="24" rx="4" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.2" />
            <text x="158" y="58" textAnchor="middle" className="fill-amber-950 font-mono text-[10px] font-bold dark:fill-amber-200">Lock S</text>
            <rect x="128" y="96" width="60" height="24" rx="4" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.2" />
            <text x="158" y="112" textAnchor="middle" className="fill-amber-950 font-mono text-[10px] font-bold dark:fill-amber-200">Lock Q</text>

            <line x1="128" y1="54" x2="112" y2="60" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.5" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="110" y1="78" x2="127" y2="104" className="stroke-red-600 dark:stroke-red-400" strokeWidth="1.5" markerEnd={`url(#${m.arrowRed})`} />
            <line x1="188" y1="108" x2="207" y2="78" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.5" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="208" y1="60" x2="190" y2="54" className="stroke-red-600 dark:stroke-red-400" strokeWidth="1.5" markerEnd={`url(#${m.arrowRed})`} />
            <text x="159" y="140" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-400">Green = Holds · Red = Waits for</text>

            {/* Right: Priority Inversion + Inheritance */}
            <rect x="322" y="14" width="382" height="138" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="513" y="34" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Priority Inversion Fix (Priority Inheritance)</text>
            <rect x="342" y="48" width="106" height="38" rx="5" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="395" y="65" textAnchor="middle" className="fill-amber-950 text-[10.5px] font-bold dark:fill-amber-200">L (Low) holds R</text>
            <text x="395" y="79" textAnchor="middle" className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300">Boosted → High!</text>

            <rect x="468" y="48" width="100" height="38" rx="5" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="518" y="65" textAnchor="middle" className="fill-slate-700 text-[10.5px] font-semibold dark:fill-slate-300">M (Medium)</text>
            <text x="518" y="79" textAnchor="middle" className="fill-red-600 text-[9.5px] font-semibold dark:fill-red-400">Cannot preempt L</text>

            <rect x="586" y="48" width="100" height="38" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="636" y="65" textAnchor="middle" className="fill-sky-950 text-[10.5px] font-bold dark:fill-sky-100">H (High)</text>
            <text x="636" y="79" textAnchor="middle" className="fill-sky-800 text-[9.5px] dark:fill-sky-300">Needs R from L</text>

            <path d="M 636 86 L 636 112 L 395 112 L 395 89" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="515" y="130" textAnchor="middle" className="fill-emerald-700 text-[10.5px] font-semibold dark:fill-emerald-300">
              L inherits H’s priority, finishes R quickly, restores priority, and H runs immediately!
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 7: sync-classic ---------------- */
  if (lessonId === 'sync-classic' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Bounded-Buffer 3-Semaphore Handshake (mutex = 1, empty = n, full = 0)"
        caption="Always acquire empty/full BEFORE mutex! Acquiring mutex first risks deadlock when the buffer is full or empty."
      >
        {(m) => (
          <svg viewBox="0 0 720 132" className="h-auto w-full" role="img" aria-label="Bounded buffer semaphore flow">
            <SvgMarkerDefs markerIds={m} />
            <rect x="24" y="22" width="185" height="66" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="116" y="42" textAnchor="middle" className="fill-sky-950 text-[12px] font-bold dark:fill-sky-100">Producer</text>
            <text x="116" y="59" textAnchor="middle" className="fill-sky-800 font-mono text-[10px] dark:fill-sky-300">1. wait(empty) → wait(mutex)</text>
            <text x="116" y="75" textAnchor="middle" className="fill-sky-800 font-mono text-[10px] dark:fill-sky-300">2. signal(mutex) → signal(full)</text>

            <line x1="209" y1="55" x2="262" y2="55" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />

            <rect x="266" y="22" width="188" height="66" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="360" y="43" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">n-Slot Buffer</text>
            <text x="360" y="61" textAnchor="middle" className="fill-emerald-700 font-mono text-[10.5px] font-semibold dark:fill-emerald-300">mutex = 1 (mutual excl.)</text>
            <text x="360" y="77" textAnchor="middle" className="fill-amber-700 font-mono text-[10px] dark:fill-amber-300">empty + full == n</text>

            <line x1="454" y1="55" x2="507" y2="55" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />

            <rect x="511" y="22" width="185" height="66" rx="6" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="603" y="42" textAnchor="middle" className="fill-emerald-950 text-[12px] font-bold dark:fill-emerald-100">Consumer</text>
            <text x="603" y="59" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300">1. wait(full) → wait(mutex)</text>
            <text x="603" y="75" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300">2. signal(mutex) → signal(empty)</text>

            <text x="360" y="114" textAnchor="middle" className="fill-red-700 text-[11px] font-semibold dark:fill-red-400">
              Exam Trap: Swapping wait(empty) and wait(mutex) causes immediate deadlock when buffer is full!
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'sync-classic' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Readers–Writers Lock Rules: Shared Concurrent Reads vs. Exclusive Write"
        caption="The 1st reader locks rw_mutex to block writers; subsequent readers enter immediately; the very last reader (read_count == 0) unlocks rw_mutex."
      >
        {(m) => (
          <svg viewBox="0 0 720 135" className="h-auto w-full" role="img" aria-label="Readers writers synchronization">
            <SvgMarkerDefs markerIds={m} />
            <rect x="24" y="20" width="215" height="86" rx="6" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/45 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="131" y="40" textAnchor="middle" className="fill-emerald-950 text-[11.5px] font-bold dark:fill-emerald-100">Multiple Readers Allowed</text>
            <text x="131" y="60" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300">R1 + R2 + R3 read together</text>
            <text x="131" y="78" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300">if (++read_count == 1)</text>
            <text x="131" y="93" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300">wait(rw_mutex)</text>

            <line x1="239" y1="63" x2="279" y2="63" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />

            <rect x="283" y="28" width="154" height="70" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="360" y="54" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Shared Database</text>
            <text x="360" y="72" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400">rw_mutex = 1</text>
            <text x="360" y="87" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400">mutex protects count</text>

            <line x1="481" y1="63" x2="440" y2="63" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />

            <rect x="485" y="20" width="211" height="86" rx="6" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/45 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="590" y="40" textAnchor="middle" className="fill-amber-950 text-[11.5px] font-bold dark:fill-amber-200">Single Exclusive Writer</text>
            <text x="590" y="60" textAnchor="middle" className="fill-amber-900 font-mono text-[10px] dark:fill-amber-300">wait(rw_mutex)</text>
            <text x="590" y="78" textAnchor="middle" className="fill-amber-900 text-[10px] dark:fill-amber-300">Blocks ALL other readers</text>
            <text x="590" y="93" textAnchor="middle" className="fill-amber-900 text-[10px] dark:fill-amber-300">and ALL other writers</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'sync-classic' && sIdx === 2) {
    // 5 Dining Philosophers round table coordinates
    const cx = 195;
    const cy = 92;
    const rPhil = 64;
    const rStick = 42;
    const angles = [0, 72, 144, 216, 288].map((deg) => ((deg - 90) * Math.PI) / 180);
    return (
      <DiagramFrame
        title="Dining Philosophers Round Table (5 Philosophers, 5 Chopsticks — Circular Wait)"
        caption="If all 5 grab their left chopstick at once, everyone holds 1 stick and starves forever. Breaking symmetry (odd picks right first, even picks left first) prevents deadlock."
      >
        {() => (
          <svg viewBox="0 0 720 186" className="h-auto w-full" role="img" aria-label="Dining philosophers circular table">
            {/* Table */}
            <circle cx={cx} cy={cy} r="32" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/40 dark:stroke-amber-600" strokeWidth="1.5" />
            <text x={cx} y={cy + 4} textAnchor="middle" className="fill-amber-900 text-[10.5px] font-bold dark:fill-amber-200">Bowl</text>

            {angles.map((a, i) => {
              const px = cx + rPhil * Math.cos(a);
              const py = cy + rPhil * Math.sin(a);
              const sa = a + Math.PI / 5;
              const sx1 = cx + (rStick - 10) * Math.cos(sa);
              const sy1 = cy + (rStick - 10) * Math.sin(sa);
              const sx2 = cx + (rStick + 12) * Math.cos(sa);
              const sy2 = cy + (rStick + 12) * Math.sin(sa);
              return (
                <g key={i}>
                  <line x1={sx1} y1={sy1} x2={sx2} y2={sy2} className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx={px} cy={py} r="15" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
                  <text x={px} y={py + 4} textAnchor="middle" className="fill-sky-950 font-mono text-[10.5px] font-bold dark:fill-sky-100">P{i}</text>
                </g>
              );
            })}

            {/* Right: 3 Classic Deadlock Fixes */}
            <rect x="355" y="18" width="345" height="150" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="372" y="40" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">3 Ways to Break Deadlock:</text>
            <text x="372" y="64" className="fill-slate-700 text-[11px] dark:fill-slate-300">1. Allow at most 4 philosophers at the 5-seat table.</text>
            <text x="372" y="88" className="fill-slate-700 text-[11px] dark:fill-slate-300">2. Atomic check: pick up both sticks only if BOTH are free.</text>
            <text x="372" y="112" className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-300">3. Asymmetric order: Odd P grabs left→right; Even grabs right→left.</text>
            <text x="372" y="142" className="fill-amber-700 text-[10.5px] dark:fill-amber-300">Deadlock-free ≠ Starvation-free! Monitors add fairness checks.</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 7: sync-impl ---------------- */
  if (lessonId === 'sync-impl' && sIdx === 2) {
    return (
      <DiagramFrame
        title="Monitor Structure: Entry Queue, Condition Queues & Mutual Exclusion (OSC Fig. 6.18)"
        caption="At most ONE thread is active inside the monitor at a time. Calling x.wait() suspends the thread in x’s condition queue and unlocks the monitor for others."
      >
        {(m) => (
          <svg viewBox="0 0 720 175" className="h-auto w-full" role="img" aria-label="Monitor with condition variables">
            <SvgMarkerDefs markerIds={m} />
            {/* Entry Queue */}
            <rect x="20" y="46" width="165" height="72" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="102" y="68" textAnchor="middle" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-100">Entry Queue</text>
            <text x="102" y="86" textAnchor="middle" className="fill-sky-800 font-mono text-[10.5px] dark:fill-sky-300">[T2] [T3] waiting</text>
            <text x="102" y="102" textAnchor="middle" className="fill-sky-700 text-[10px] dark:fill-sky-300">for monitor lock</text>

            <line x1="185" y1="82" x2="232" y2="82" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />

            {/* Monitor Boundary */}
            <rect x="236" y="14" width="464" height="148" rx="8" className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-500" strokeWidth="2" />
            <text x="252" y="34" className="fill-emerald-900 text-[12px] font-bold dark:fill-emerald-300">Monitor (Automatic Mutual Exclusion Boundary)</text>

            {/* Shared Data + Operations */}
            <rect x="254" y="46" width="205" height="52" rx="5" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/45 dark:stroke-emerald-600" strokeWidth="1.5" />
            <text x="356" y="67" textAnchor="middle" className="fill-emerald-950 text-[11.5px] font-bold dark:fill-emerald-100">Active Thread: T1</text>
            <text x="356" y="83" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">Shared Data + synchronized methods</text>

            {/* Condition queues */}
            <rect x="490" y="44" width="190" height="44" rx="5" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/45 dark:stroke-amber-500" strokeWidth="1.5" />
            <text x="585" y="63" textAnchor="middle" className="fill-amber-950 font-mono text-[11px] font-bold dark:fill-amber-200">Condition x: [T4]</text>
            <text x="585" y="79" textAnchor="middle" className="fill-amber-800 text-[10px] dark:fill-amber-300">Asleep via x.wait()</text>

            <rect x="490" y="102" width="190" height="44" rx="5" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/45 dark:stroke-amber-500" strokeWidth="1.5" />
            <text x="585" y="121" textAnchor="middle" className="fill-amber-950 font-mono text-[11px] font-bold dark:fill-amber-200">Condition y: [T5]</text>
            <text x="585" y="137" textAnchor="middle" className="fill-amber-800 text-[10px] dark:fill-amber-300">Java: single wait set per obj</text>

            <line x1="459" y1="65" x2="488" y2="65" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.5" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="356" y="128" textAnchor="middle" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
              Always re-check predicate in a while (!ready) wait() loop (Mesa semantics)!
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  return null;
}
