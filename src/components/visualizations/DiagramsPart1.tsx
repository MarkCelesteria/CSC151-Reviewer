import React from 'react';
import { DiagramFrame, SvgMarkerDefs } from './DiagramFrame';

export function getPart1Diagram(lessonId: string, sIdx: number): React.ReactNode | null {
  /* ---------------- Ch 1: os-intro ---------------- */
  if (lessonId === 'os-intro' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Computer System Four-Layer Stack (User View vs. System View)"
        caption="The OS acts as the bridge: users see convenient apps above, while hardware resources (CPU, RAM, I/O) are allocated fairly underneath."
      >
        {(m) => (
          <svg viewBox="0 0 720 228" className="h-auto w-full" role="img" aria-label="4-layer OS stack">
            <SvgMarkerDefs markerIds={m} />
            {/* Users Row */}
            <rect x="30" y="14" width="190" height="38" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="125" y="37" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">User 1 (Browser)</text>
            <rect x="265" y="14" width="190" height="38" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="360" y="37" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">User 2 (Compiler)</text>
            <rect x="500" y="14" width="190" height="38" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="595" y="37" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">User 3 (Terminal)</text>

            <line x1="125" y1="52" x2="125" y2="70" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
            <line x1="360" y1="52" x2="360" y2="70" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
            <line x1="595" y1="52" x2="595" y2="70" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />

            {/* System & Application Programs */}
            <rect x="30" y="74" width="660" height="38" rx="6" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="360" y="97" textAnchor="middle" className="fill-slate-800 text-[12px] font-semibold dark:fill-slate-100">
              System &amp; Application Programs (Shell, Editor, Database, Web Browser)
            </text>

            <line x1="360" y1="112" x2="360" y2="128" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />

            {/* Operating System Layer */}
            <rect x="30" y="132" width="660" height="42" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="2" />
            <text x="360" y="151" textAnchor="middle" className="fill-sky-950 text-[13px] font-bold dark:fill-sky-100">
              Operating System Kernel
            </text>
            <text x="360" y="166" textAnchor="middle" className="fill-sky-800 text-[11px] dark:fill-sky-300">
              Resource Allocator (CPU, RAM, Disk) · Control Program (prevents errors &amp; misuse)
            </text>

            <line x1="170" y1="174" x2="170" y2="188" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="360" y1="174" x2="360" y2="188" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="550" y1="174" x2="550" y2="188" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />

            {/* Hardware Layer */}
            <rect x="30" y="192" width="210" height="28" rx="5" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/50 dark:stroke-emerald-600" strokeWidth="1.5" />
            <text x="135" y="210" textAnchor="middle" className="fill-emerald-950 text-[12px] font-semibold dark:fill-emerald-200">CPU Cores</text>
            <rect x="255" y="192" width="210" height="28" rx="5" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/50 dark:stroke-emerald-600" strokeWidth="1.5" />
            <text x="360" y="210" textAnchor="middle" className="fill-emerald-950 text-[12px] font-semibold dark:fill-emerald-200">Main Memory (RAM)</text>
            <rect x="480" y="192" width="210" height="28" rx="5" className="fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/50 dark:stroke-emerald-600" strokeWidth="1.5" />
            <text x="585" y="210" textAnchor="middle" className="fill-emerald-950 text-[12px] font-semibold dark:fill-emerald-200">I/O Devices (Disk, NIC, USB)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'os-intro' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Interrupt-Driven I/O Timeline (Asynchronous Hardware IRQ vs. Synchronous Trap)"
        caption="While I/O runs on the device controller, the CPU continues running user instructions until the IRQ signal arrives and triggers the Interrupt Vector."
      >
        {(m) => (
          <svg viewBox="0 0 720 175" className="h-auto w-full" role="img" aria-label="Interrupt timeline diagram">
            <SvgMarkerDefs markerIds={m} />
            {/* Row labels */}
            <text x="16" y="42" className="fill-slate-700 text-[12px] font-bold dark:fill-slate-200">CPU</text>
            <text x="16" y="116" className="fill-slate-700 text-[12px] font-bold dark:fill-slate-200">I/O Device</text>

            {/* CPU segments */}
            <rect x="100" y="20" width="150" height="34" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="175" y="41" textAnchor="middle" className="fill-sky-950 text-[11px] font-semibold dark:fill-sky-100">User Process Running</text>

            <rect x="260" y="20" width="155" height="34" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="337" y="41" textAnchor="middle" className="fill-sky-950 text-[11px] font-semibold dark:fill-sky-100">Continues Other Work</text>

            <rect x="425" y="20" width="155" height="34" rx="5" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.75" />
            <text x="502" y="35" textAnchor="middle" className="fill-amber-950 text-[11px] font-bold dark:fill-amber-200">Save State + Run ISR</text>
            <text x="502" y="48" textAnchor="middle" className="fill-amber-800 text-[10px] dark:fill-amber-300">(via Interrupt Vector)</text>

            <rect x="590" y="20" width="112" height="34" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="646" y="41" textAnchor="middle" className="fill-sky-950 text-[11px] font-semibold dark:fill-sky-100">Resume User</text>

            {/* Device segments */}
            <rect x="100" y="94" width="150" height="34" rx="5" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="175" y="115" textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-300">Idle</text>

            <rect x="260" y="94" width="155" height="34" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="337" y="115" textAnchor="middle" className="fill-emerald-950 text-[11px] font-semibold dark:fill-emerald-200">Transferring Disk Data</text>

            <rect x="425" y="94" width="277" height="34" rx="5" className="fill-slate-100 stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="563" y="115" textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-300">I/O Complete (Ready for Next Request)</text>

            {/* Arrows between CPU and Device */}
            <line x1="255" y1="54" x2="262" y2="92" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />
            <text x="200" y="79" className="fill-sky-700 text-[10px] font-semibold dark:fill-sky-300">Start I/O</text>

            <line x1="418" y1="92" x2="426" y2="56" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="430" y="79" className="fill-amber-700 text-[10px] font-bold dark:fill-amber-300">Hardware IRQ!</text>

            <line x1="580" y1="37" x2="589" y2="37" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />

            {/* Bottom note */}
            <text x="100" y="156" className="fill-slate-600 text-[11px] dark:fill-slate-400">
              Note: A Trap / Exception is synchronous (caused by user code dividing by 0 or calling a system call), whereas an IRQ is asynchronous.
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'os-intro' && sIdx === 2) {
    const tiers = [
      { label: 'CPU Registers', sub: '< 1 ns · Bytes · Volatile', w: 150, cls: 'fill-sky-100 stroke-sky-600 dark:fill-sky-950/70 dark:stroke-sky-400' },
      { label: 'L1 / L2 / L3 Cache (SRAM)', sub: '1–15 ns · KB–MB · Volatile', w: 215, cls: 'fill-sky-50 stroke-sky-500 dark:fill-sky-950/45 dark:stroke-sky-500' },
      { label: 'Main Memory (DRAM)', sub: '~60–100 ns · GBs · Volatile', w: 280, cls: 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/45 dark:stroke-emerald-500' },
      { label: 'Nonvolatile SSD / NVMe', sub: '10–100 µs · TBs · Nonvolatile', w: 345, cls: 'fill-amber-50 stroke-amber-500 dark:fill-amber-950/40 dark:stroke-amber-500' },
      { label: 'Magnetic Disk (HDD)', sub: '~5–10 ms · Multi-TB · Nonvolatile', w: 410, cls: 'fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600' },
      { label: 'Optical / Tape Archive', sub: 'Seconds · Petabytes · Nonvolatile', w: 475, cls: 'fill-slate-100 stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700' },
    ];
    return (
      <DiagramFrame
        title="Storage-Device Hierarchy Pyramid (Speed vs. Capacity & Volatility)"
        caption="Going up increases speed and cost per byte (volatile). Going down increases capacity and keeps data when power turns off (nonvolatile)."
      >
        {(m) => (
          <svg viewBox="0 0 720 245" className="h-auto w-full" role="img" aria-label="Storage hierarchy pyramid">
            <SvgMarkerDefs markerIds={m} />
            {tiers.map((t, i) => {
              const x = 360 - t.w / 2;
              const y = 14 + i * 36;
              return (
                <g key={t.label}>
                  <rect x={x} y={y} width={t.w} height="30" rx="5" className={t.cls} strokeWidth="1.5" />
                  <text x="360" y={y + 13} textAnchor="middle" className="fill-slate-900 text-[11px] font-bold dark:fill-slate-100">
                    {t.label}
                  </text>
                  <text x="360" y={y + 25} textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
                    {t.sub}
                  </text>
                </g>
              );
            })}

            {/* Left vertical axis: Faster & Volatile */}
            <line x1="65" y1="210" x2="65" y2="28" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />
            <text x="76" y="46" className="fill-sky-700 text-[11px] font-bold dark:fill-sky-300">Faster</text>
            <text x="76" y="61" className="fill-sky-700 text-[11px] dark:fill-sky-300">Costlier / byte</text>
            <text x="76" y="76" className="fill-sky-700 text-[11px] dark:fill-sky-300">Volatile (Top 3)</text>

            {/* Right vertical axis: Larger & Nonvolatile */}
            <line x1="655" y1="28" x2="655" y2="210" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="644" y="168" textAnchor="end" className="fill-amber-700 text-[11px] font-bold dark:fill-amber-300">Larger Capacity</text>
            <text x="644" y="183" textAnchor="end" className="fill-amber-700 text-[11px] dark:fill-amber-300">Cheaper / byte</text>
            <text x="644" y="198" textAnchor="end" className="fill-amber-700 text-[11px] dark:fill-amber-300">Nonvolatile (Bottom 3)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'os-intro' && sIdx === 3) {
    return (
      <DiagramFrame
        title="Direct Memory Access (DMA) Bus Flow"
        caption="CPU sets up the DMA transfer once, then DMA moves an entire block between the Disk Controller and RAM directly—firing only 1 interrupt at completion."
      >
        {(m) => (
          <svg viewBox="0 0 720 186" className="h-auto w-full" role="img" aria-label="DMA hardware bus flow">
            <SvgMarkerDefs markerIds={m} />
            {/* System Bus */}
            <rect x="40" y="84" width="640" height="14" rx="4" className="fill-slate-200 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="360" y="94" textAnchor="middle" className="fill-slate-700 font-mono text-[10px] font-bold dark:fill-slate-300">
              SYSTEM MEMORY BUS / PCIe INTERCONNECT
            </text>

            {/* CPU */}
            <rect x="55" y="16" width="165" height="48" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.75" />
            <text x="137" y="37" textAnchor="middle" className="fill-sky-950 text-[12px] font-bold dark:fill-sky-100">CPU + Cache</text>
            <text x="137" y="53" textAnchor="middle" className="fill-sky-800 text-[10px] dark:fill-sky-300">Free to run other jobs</text>
            <line x1="137" y1="64" x2="137" y2="83" className="stroke-slate-400" strokeWidth="1.5" />

            {/* DMA Controller */}
            <rect x="275" y="16" width="175" height="48" rx="6" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.75" />
            <text x="362" y="37" textAnchor="middle" className="fill-emerald-950 text-[12px] font-bold dark:fill-emerald-100">DMA Controller</text>
            <text x="362" y="53" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">Copies block directly to RAM</text>
            <line x1="362" y1="64" x2="362" y2="83" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />

            {/* Main Memory */}
            <rect x="505" y="16" width="160" height="48" rx="6" className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.75" />
            <text x="585" y="37" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Main Memory (RAM)</text>
            <text x="585" y="53" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-300">Receives 4 KB+ block</text>
            <line x1="585" y1="83" x2="585" y2="65" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />

            {/* Disk Controller below bus */}
            <rect x="260" y="118" width="205" height="44" rx="6" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/45 dark:stroke-amber-500" strokeWidth="1.5" />
            <text x="362" y="138" textAnchor="middle" className="fill-amber-950 text-[12px] font-bold dark:fill-amber-200">Disk / NVMe Controller</text>
            <text x="362" y="152" textAnchor="middle" className="fill-amber-800 text-[10px] dark:fill-amber-300">Streams buffer bytes via DMA</text>
            <line x1="362" y1="118" x2="362" y2="99" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />

            {/* 1 Interrupt back to CPU */}
            <path d="M 274 34 L 222 34" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" strokeDasharray="4 3" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="248" y="25" textAnchor="middle" className="fill-amber-700 text-[9.5px] font-bold dark:fill-amber-300">1 IRQ/block</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 1: os-ops ---------------- */
  if (lessonId === 'os-ops' && sIdx === 0) {
    return (
      <DiagramFrame
        title="SMP (Uniform Shared Bus) vs. NUMA (Local vs. Remote DRAM)"
        caption="In SMP all CPUs share one memory bus equally; in NUMA each CPU reaches its own local memory controller fast and crosses the interconnect only for remote DRAM."
      >
        {(m) => (
          <svg viewBox="0 0 720 195" className="h-auto w-full" role="img" aria-label="SMP vs NUMA diagram">
            <SvgMarkerDefs markerIds={m} />
            {/* Left panel: SMP */}
            <rect x="16" y="12" width="320" height="170" rx="8" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="176" y="33" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Symmetric Multiprocessing (SMP)</text>
            <rect x="38" y="48" width="80" height="36" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="78" y="70" textAnchor="middle" className="fill-sky-950 text-[11px] font-bold dark:fill-sky-100">CPU 0</text>
            <rect x="136" y="48" width="80" height="36" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="176" y="70" textAnchor="middle" className="fill-sky-950 text-[11px] font-bold dark:fill-sky-100">CPU 1</text>
            <rect x="234" y="48" width="80" height="36" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="274" y="70" textAnchor="middle" className="fill-sky-950 text-[11px] font-bold dark:fill-sky-100">CPU 2</text>

            <line x1="78" y1="84" x2="78" y2="106" className="stroke-slate-500" strokeWidth="1.5" />
            <line x1="176" y1="84" x2="176" y2="106" className="stroke-slate-500" strokeWidth="1.5" />
            <line x1="274" y1="84" x2="274" y2="106" className="stroke-slate-500" strokeWidth="1.5" />
            <rect x="38" y="106" width="276" height="10" rx="3" className="fill-slate-300 dark:fill-slate-700" />
            <line x1="176" y1="116" x2="176" y2="132" className="stroke-slate-500" strokeWidth="1.5" />
            <rect x="68" y="132" width="216" height="34" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="176" y="153" textAnchor="middle" className="fill-emerald-950 text-[11px] font-semibold dark:fill-emerald-200">Single Shared Memory (Equal Access)</text>

            {/* Right panel: NUMA */}
            <rect x="356" y="12" width="348" height="170" rx="8" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="530" y="33" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">NUMA (Non-Uniform Memory Access)</text>

            <rect x="378" y="48" width="115" height="36" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="435" y="70" textAnchor="middle" className="fill-sky-950 text-[11px] font-bold dark:fill-sky-100">CPU Socket 0</text>
            <rect x="567" y="48" width="115" height="36" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="624" y="70" textAnchor="middle" className="fill-sky-950 text-[11px] font-bold dark:fill-sky-100">CPU Socket 1</text>

            <line x1="493" y1="66" x2="565" y2="66" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" strokeDasharray="4 2" markerEnd={`url(#${m.arrowAmber})`} markerStart={`url(#${m.arrowAmber})`} />
            <text x="530" y="57" textAnchor="middle" className="fill-amber-700 text-[9.5px] font-bold dark:fill-amber-300">Slower Hop</text>

            <line x1="435" y1="84" x2="435" y2="128" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="415" y="110" textAnchor="end" className="fill-emerald-700 text-[9.5px] font-bold dark:fill-emerald-300">Fast</text>

            <line x1="624" y1="84" x2="624" y2="128" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="640" y="110" className="fill-emerald-700 text-[9.5px] font-bold dark:fill-emerald-300">Fast</text>

            <rect x="378" y="132" width="115" height="34" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="435" y="153" textAnchor="middle" className="fill-emerald-950 text-[11px] font-semibold dark:fill-emerald-200">Local DRAM 0</text>
            <rect x="567" y="132" width="115" height="34" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="624" y="153" textAnchor="middle" className="fill-emerald-950 text-[11px] font-semibold dark:fill-emerald-200">Local DRAM 1</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'os-ops' && sIdx === 2) {
    return (
      <DiagramFrame
        title="Dual-Mode Execution & Hardware Timer Interrupt Cycle"
        caption="Only the hardware guarantees transitions: user code cannot flip the mode bit to 0 directly—only a trap or hardware timer reaching 0 switches to Kernel Mode."
      >
        {(m) => (
          <svg viewBox="0 0 720 175" className="h-auto w-full" role="img" aria-label="Dual-mode timer transition">
            <SvgMarkerDefs markerIds={m} />
            <rect x="26" y="20" width="668" height="62" rx="8" className="fill-sky-50/70 stroke-sky-300 dark:fill-sky-950/35 dark:stroke-sky-800" strokeWidth="1.5" />
            <text x="42" y="39" className="fill-sky-900 font-mono text-[11px] font-bold dark:fill-sky-300">USER MODE (Mode Bit = 1)</text>
            <rect x="190" y="46" width="215" height="28" rx="5" className="fill-white stroke-sky-500 dark:fill-slate-900 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="297" y="64" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">User Process Executes Code</text>
            <rect x="445" y="46" width="230" height="28" rx="5" className="fill-red-50 stroke-red-400 dark:fill-red-950/50 dark:stroke-red-600" strokeWidth="1.2" />
            <text x="560" y="64" textAnchor="middle" className="fill-red-900 text-[10.5px] font-semibold dark:fill-red-200">Privileged Op Blocked → Trap!</text>

            <rect x="26" y="102" width="668" height="62" rx="8" className="fill-emerald-50/70 stroke-emerald-400 dark:fill-emerald-950/35 dark:stroke-emerald-700" strokeWidth="1.5" />
            <text x="42" y="121" className="fill-emerald-900 font-mono text-[11px] font-bold dark:fill-emerald-300">KERNEL MODE (Mode Bit = 0)</text>
            <rect x="190" y="128" width="245" height="28" rx="5" className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="312" y="146" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">Handle Syscall / Reload Timer</text>

            {/* Trap / Timer down arrow */}
            <line x1="230" y1="74" x2="230" y2="126" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="220" y="96" textAnchor="end" className="fill-amber-700 text-[10px] font-bold dark:fill-amber-300">Syscall Trap / Timer = 0 (1 → 0)</text>

            {/* Return up arrow */}
            <line x1="385" y1="126" x2="385" y2="74" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="394" y="96" className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">Return (0 → 1)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 2: os-syscalls ---------------- */
  if (lessonId === 'os-syscalls' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Standard C API → System-Call Interface → Kernel Dispatch Table (OSC Fig. 2.6)"
        caption="Application code calls a portable API like open(). The System-Call Interface traps into Kernel Mode, looks up sys_call_table[ID], executes sys_open(), and returns."
      >
        {(m) => (
          <svg viewBox="0 0 720 184" className="h-auto w-full" role="img" aria-label="API to syscall dispatch table">
            <SvgMarkerDefs markerIds={m} />
            <rect x="24" y="14" width="672" height="66" rx="8" className="fill-sky-50/60 stroke-sky-300 dark:fill-sky-950/30 dark:stroke-sky-800" strokeWidth="1.5" />
            <text x="38" y="31" className="fill-sky-900 font-mono text-[10.5px] font-bold dark:fill-sky-300">USER MODE (Mode Bit = 1)</text>
            <rect x="44" y="40" width="165" height="30" rx="5" className="fill-white stroke-sky-500 dark:fill-slate-900 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="126" y="59" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold dark:fill-slate-100">open("file.txt")</text>

            <rect x="275" y="40" width="190" height="30" rx="5" className="fill-white stroke-slate-400 dark:fill-slate-900 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="370" y="59" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">libc Wrapper + Syscall ID</text>

            <rect x="520" y="40" width="155" height="30" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="597" y="59" textAnchor="middle" className="fill-emerald-950 font-mono text-[11px] font-semibold dark:fill-emerald-200">Returns fd = 3</text>

            <line x1="209" y1="55" x2="273" y2="55" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />

            <rect x="24" y="102" width="672" height="68" rx="8" className="fill-emerald-50/60 stroke-emerald-400 dark:fill-emerald-950/30 dark:stroke-emerald-700" strokeWidth="1.5" />
            <text x="38" y="119" className="fill-emerald-900 font-mono text-[10.5px] font-bold dark:fill-emerald-300">KERNEL MODE (Mode Bit = 0)</text>
            <rect x="250" y="128" width="190" height="32" rx="5" className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="345" y="148" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold dark:fill-slate-100">sys_call_table[SYS_open]</text>

            <rect x="495" y="128" width="180" height="32" rx="5" className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="585" y="148" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold dark:fill-slate-100">sys_open() Driver</text>

            <line x1="345" y1="70" x2="345" y2="126" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="336" y="96" textAnchor="end" className="fill-amber-700 text-[10px] font-bold dark:fill-amber-300">Trap (1 → 0)</text>
            <line x1="440" y1="144" x2="493" y2="144" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="597" y1="128" x2="597" y2="72" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="606" y="96" className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">Return (0 → 1)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'os-syscalls' && sIdx === 3) {
    return (
      <DiagramFrame
        title="Build Pipeline & Shared Dynamic Libraries (.so / .dll) in RAM"
        caption="Dynamically linked executables stay small on disk and share ONE read-only copy of libc.so across every running process in physical RAM."
      >
        {(m) => (
          <svg viewBox="0 0 720 185" className="h-auto w-full" role="img" aria-label="Dynamic linking shared RAM">
            <SvgMarkerDefs markerIds={m} />
            {/* Top: Build chain */}
            {[
              { x: 24, w: 120, t: 'main.c', s: 'Source Code' },
              { x: 174, w: 125, t: 'Compiler', s: 'Produces main.o' },
              { x: 329, w: 125, t: 'Linker', s: 'Resolves Stubs' },
              { x: 484, w: 205, t: 'Loader → RAM', s: 'Maps Binary + Shared .so' },
            ].map((b, idx, arr) => (
              <g key={b.t}>
                <rect x={b.x} y="16" width={b.w} height="44" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
                <text x={b.x + b.w / 2} y="35" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold dark:fill-slate-100">{b.t}</text>
                <text x={b.x + b.w / 2} y="50" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">{b.s}</text>
                {idx < arr.length - 1 && (
                  <line x1={b.x + b.w} y1="38" x2={arr[idx + 1].x - 2} y2="38" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />
                )}
              </g>
            ))}

            {/* Bottom: RAM sharing */}
            <rect x="44" y="88" width="190" height="44" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="139" y="107" textAnchor="middle" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-100">Process A (Editor)</text>
            <text x="139" y="122" textAnchor="middle" className="fill-sky-800 text-[10px] dark:fill-sky-300">Small stub for printf()</text>

            <rect x="44" y="140" width="190" height="36" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="139" y="162" textAnchor="middle" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-100">Process B (Browser)</text>

            <line x1="234" y1="110" x2="388" y2="128" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="234" y1="158" x2="388" y2="138" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />

            <rect x="392" y="100" width="295" height="68" rx="7" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="2" />
            <text x="539" y="125" textAnchor="middle" className="fill-emerald-950 text-[12.5px] font-bold dark:fill-emerald-100">Single Shared Copy: libc.so / .dll</text>
            <text x="539" y="143" textAnchor="middle" className="fill-emerald-800 text-[10.5px] dark:fill-emerald-300">Mapped into both virtual address spaces</text>
            <text x="539" y="158" textAnchor="middle" className="fill-emerald-800 text-[10.5px] dark:fill-emerald-300">Saves RAM + easy security updates</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 2: os-arch-boot ---------------- */
  if (lessonId === 'os-arch-boot' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Kernel Structures Side-by-Side: Monolithic vs. Microkernel vs. Modular (LKM)"
        caption="Monolithic & LKM kernels run services together in Kernel Mode for speed; Microkernels move drivers & filesystems to isolated User-Space servers connected by IPC."
      >
        {(m) => (
          <svg viewBox="0 0 720 205" className="h-auto w-full" role="img" aria-label="Kernel architecture comparison">
            <SvgMarkerDefs markerIds={m} />
            {/* Monolithic */}
            <rect x="16" y="12" width="215" height="180" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="123" y="32" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">1. Monolithic Kernel</text>
            <rect x="32" y="44" width="183" height="32" rx="5" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500" strokeWidth="1.5" />
            <text x="123" y="64" textAnchor="middle" className="fill-sky-950 text-[11px] font-semibold dark:fill-sky-100">User Applications</text>
            <line x1="123" y1="76" x2="123" y2="94" className="stroke-slate-500" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
            <rect x="32" y="96" width="183" height="80" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="123" y="118" textAnchor="middle" className="fill-emerald-950 text-[11px] font-bold dark:fill-emerald-100">Single Kernel Space</text>
            <text x="123" y="135" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">Scheduler · VFS · Memory</text>
            <text x="123" y="150" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">All Device Drivers</text>
            <text x="123" y="166" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-semibold dark:fill-emerald-300">Fast calls · Low fault isolation</text>

            {/* Microkernel */}
            <rect x="252" y="12" width="216" height="180" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="360" y="32" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">2. Microkernel (Mach / QNX)</text>
            <rect x="266" y="44" width="58" height="44" rx="5" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500" strokeWidth="1.5" />
            <text x="295" y="70" textAnchor="middle" className="fill-sky-950 text-[10.5px] font-semibold dark:fill-sky-100">Apps</text>
            <rect x="331" y="44" width="58" height="44" rx="5" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/50 dark:stroke-amber-500" strokeWidth="1.5" />
            <text x="360" y="65" textAnchor="middle" className="fill-amber-950 text-[10px] font-semibold dark:fill-amber-200">File</text>
            <text x="360" y="77" textAnchor="middle" className="fill-amber-950 text-[10px] font-semibold dark:fill-amber-200">Server</text>
            <rect x="396" y="44" width="58" height="44" rx="5" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/50 dark:stroke-amber-500" strokeWidth="1.5" />
            <text x="425" y="65" textAnchor="middle" className="fill-amber-950 text-[10px] font-semibold dark:fill-amber-200">Device</text>
            <text x="425" y="77" textAnchor="middle" className="fill-amber-950 text-[10px] font-semibold dark:fill-amber-200">Driver</text>

            <line x1="295" y1="88" x2="345" y2="122" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.5" markerEnd={`url(#${m.arrowAmber})`} />
            <line x1="425" y1="88" x2="375" y2="122" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.5" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="360" y="108" textAnchor="middle" className="fill-amber-700 text-[9.5px] font-bold dark:fill-amber-300">IPC Messages</text>

            <rect x="278" y="124" width="164" height="52" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="360" y="145" textAnchor="middle" className="fill-emerald-950 text-[11px] font-bold dark:fill-emerald-100">Tiny Microkernel</text>
            <text x="360" y="162" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">Minimal IPC + Scheduling</text>

            {/* Loadable Kernel Modules */}
            <rect x="488" y="12" width="216" height="180" rx="7" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="596" y="32" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">3. Modular Kernel (Linux LKM)</text>
            <rect x="504" y="44" width="184" height="32" rx="5" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/50 dark:stroke-sky-500" strokeWidth="1.5" />
            <text x="596" y="64" textAnchor="middle" className="fill-sky-950 text-[11px] font-semibold dark:fill-sky-100">User Apps</text>
            <line x1="596" y1="76" x2="596" y2="94" className="stroke-slate-500" strokeWidth="1.5" markerEnd={`url(#${m.arrow})`} />
            <rect x="504" y="96" width="184" height="80" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="596" y="116" textAnchor="middle" className="fill-emerald-950 text-[11px] font-bold dark:fill-emerald-100">Core Kernel + Dynamic Plugins</text>
            <rect x="515" y="126" width="50" height="24" rx="4" className="fill-white stroke-emerald-400 dark:fill-slate-900 dark:stroke-emerald-600" strokeWidth="1.2" />
            <text x="540" y="142" textAnchor="middle" className="fill-slate-800 font-mono text-[9.5px] dark:fill-slate-200">ext4.ko</text>
            <rect x="571" y="126" width="50" height="24" rx="4" className="fill-white stroke-emerald-400 dark:fill-slate-900 dark:stroke-emerald-600" strokeWidth="1.2" />
            <text x="596" y="142" textAnchor="middle" className="fill-slate-800 font-mono text-[9.5px] dark:fill-slate-200">usb.ko</text>
            <rect x="627" y="126" width="50" height="24" rx="4" className="fill-white stroke-emerald-400 dark:fill-slate-900 dark:stroke-emerald-600" strokeWidth="1.2" />
            <text x="652" y="142" textAnchor="middle" className="fill-slate-800 font-mono text-[9.5px] dark:fill-slate-200">gpu.ko</text>
            <text x="596" y="167" textAnchor="middle" className="fill-emerald-700 text-[9.5px] font-semibold dark:fill-emerald-300">Direct calls + hot-loadable</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'os-arch-boot' && sIdx === 2) {
    const stages = [
      { title: '1. UEFI / BIOS', sub: 'POST check in ROM' },
      { title: '2. Boot Loader', sub: 'GRUB loads kernel' },
      { title: '3. initramfs', sub: 'Temp drivers mount /' },
      { title: '4. PID 1 Init', sub: 'systemd starts userland' },
    ];
    return (
      <DiagramFrame
        title="Cold Boot Relay Chain (Power-On → User Login)"
        caption="The tiny firmware bootstrap cannot read complex filesystems, so GRUB loads both the kernel and temporary initramfs RAM disk drivers to mount the real root filesystem."
      >
        {(m) => (
          <svg viewBox="0 0 720 96" className="h-auto w-full" role="img" aria-label="Cold boot chain">
            <SvgMarkerDefs markerIds={m} />
            {stages.map((st, idx) => {
              const x = 18 + idx * 176;
              return (
                <g key={st.title}>
                  <rect
                    x={x}
                    y="18"
                    width="152"
                    height="56"
                    rx="6"
                    className={
                      idx === 3
                        ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500'
                        : 'fill-sky-50 stroke-sky-400 dark:fill-sky-950/45 dark:stroke-sky-500'
                    }
                    strokeWidth="1.5"
                  />
                  <text x={x + 76} y="41" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">
                    {st.title}
                  </text>
                  <text x={x + 76} y="58" textAnchor="middle" className="fill-slate-600 text-[10.5px] dark:fill-slate-300">
                    {st.sub}
                  </text>
                  {idx < stages.length - 1 && (
                    <line x1={x + 152} y1="46" x2={x + 174} y2="46" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 3: proc ---------------- */
  if (lessonId === 'proc' && sIdx === 0) {
    return (
      <DiagramFrame
        title="Process Address Space Layout in RAM (OSC Fig. 3.1)"
        caption="A static program on disk becomes an active process in RAM with Heap growing upward (malloc/new) and Stack growing downward (function calls & locals)."
      >
        {(m) => (
          <svg viewBox="0 0 720 220" className="h-auto w-full" role="img" aria-label="Process memory layout">
            <SvgMarkerDefs markerIds={m} />
            {/* Left labels */}
            <text x="210" y="24" textAnchor="end" className="fill-slate-500 font-mono text-[11px] font-semibold dark:fill-slate-400">max addr</text>
            <text x="210" y="205" textAnchor="end" className="fill-slate-500 font-mono text-[11px] font-semibold dark:fill-slate-400">0x0000</text>

            {/* Stack */}
            <rect x="225" y="14" width="210" height="38" rx="4" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="330" y="37" textAnchor="middle" className="fill-sky-950 text-[12px] font-bold dark:fill-sky-100">Stack (Local vars, return addr)</text>

            {/* Free space */}
            <rect x="225" y="52" width="210" height="58" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="330" y1="54" x2="330" y2="75" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" markerEnd={`url(#${m.arrowSky})`} />
            <text x="330" y="85" textAnchor="middle" className="fill-slate-400 text-[10.5px] dark:fill-slate-500">Free Address Space</text>
            <line x1="330" y1="108" x2="330" y2="90" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />

            {/* Heap */}
            <rect x="225" y="110" width="210" height="34" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/55 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="330" y="131" textAnchor="middle" className="fill-emerald-950 text-[12px] font-bold dark:fill-emerald-100">Heap (malloc / new)</text>

            {/* Data */}
            <rect x="225" y="144" width="210" height="30" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/45 dark:stroke-amber-500" strokeWidth="1.5" />
            <text x="330" y="163" textAnchor="middle" className="fill-amber-950 text-[12px] font-semibold dark:fill-amber-200">Data (Globals &amp; Statics)</text>

            {/* Text */}
            <rect x="225" y="174" width="210" height="32" rx="4" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="330" y="194" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">Text (Compiled Machine Code)</text>

            {/* Right notes */}
            <text x="455" y="37" className="fill-sky-700 text-[11px] font-semibold dark:fill-sky-300">↓ Grows downward on function calls</text>
            <text x="455" y="131" className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-300">↑ Grows upward on dynamic alloc</text>
            <text x="455" y="175" className="fill-slate-600 text-[11px] dark:fill-slate-400">Fixed size (Text + Data)</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'proc' && sIdx === 1) {
    return (
      <DiagramFrame
        title="Five-State Process Lifecycle (OSC Fig. 3.2)"
        caption="Critical exam trap: I/O or Event Completion ALWAYS moves a process from Waiting → Ready (never directly to Running!)."
      >
        {(m) => (
          <svg viewBox="0 0 720 195" className="h-auto w-full" role="img" aria-label="5-state process lifecycle">
            <SvgMarkerDefs markerIds={m} />
            {/* New */}
            <rect x="20" y="38" width="96" height="42" rx="20" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="68" y="63" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">New</text>

            {/* Ready */}
            <rect x="184" y="38" width="112" height="42" rx="20" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/60 dark:stroke-sky-400" strokeWidth="1.75" />
            <text x="240" y="63" textAnchor="middle" className="fill-sky-950 text-[12px] font-bold dark:fill-sky-100">Ready</text>

            {/* Running */}
            <rect x="394" y="38" width="120" height="42" rx="20" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/60 dark:stroke-emerald-400" strokeWidth="2" />
            <text x="454" y="63" textAnchor="middle" className="fill-emerald-950 text-[12px] font-bold dark:fill-emerald-100">Running</text>

            {/* Terminated */}
            <rect x="590" y="38" width="112" height="42" rx="20" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="646" y="63" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Terminated</text>

            {/* Waiting */}
            <rect x="285" y="132" width="130" height="42" rx="20" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.75" />
            <text x="350" y="157" textAnchor="middle" className="fill-amber-950 text-[12px] font-bold dark:fill-amber-200">Waiting (Blocked)</text>

            {/* New -> Ready */}
            <line x1="116" y1="59" x2="181" y2="59" className="stroke-slate-500" strokeWidth="1.75" markerEnd={`url(#${m.arrow})`} />
            <text x="148" y="51" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold dark:fill-slate-400">Admit</text>

            {/* Ready -> Running */}
            <path d="M 296 49 L 391 49" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="344" y="40" textAnchor="middle" className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">Dispatch</text>

            {/* Running -> Ready (Interrupt) */}
            <path d="M 391 69 L 298 69" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />
            <text x="344" y="84" textAnchor="middle" className="fill-sky-700 text-[10px] font-bold dark:fill-sky-300">Timer Interrupt</text>

            {/* Running -> Terminated */}
            <line x1="514" y1="59" x2="587" y2="59" className="stroke-slate-500" strokeWidth="1.75" markerEnd={`url(#${m.arrow})`} />
            <text x="550" y="51" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold dark:fill-slate-400">exit()</text>

            {/* Running -> Waiting */}
            <path d="M 442 80 L 385 130" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />
            <text x="430" y="114" className="fill-amber-700 text-[10px] font-bold dark:fill-amber-300">I/O or Event Wait</text>

            {/* Waiting -> Ready */}
            <path d="M 315 130 L 254 82" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />
            <text x="262" y="116" textAnchor="end" className="fill-sky-700 text-[10px] font-bold dark:fill-sky-300">I/O Done</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'proc' && sIdx === 2) {
    return (
      <DiagramFrame
        title="Ready Queue, CPU Dispatch & I/O Wait Queues (OSC Fig. 3.5)"
        caption="A dispatched process cycles between the Ready Queue, CPU, and Wait Queues until it exits."
      >
        {(m) => (
          <svg viewBox="0 0 720 175" className="h-auto w-full" role="img" aria-label="Scheduling queues diagram">
            <SvgMarkerDefs markerIds={m} />
            <rect x="34" y="28" width="210" height="44" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.75" />
            <text x="139" y="48" textAnchor="middle" className="fill-sky-950 text-[12px] font-bold dark:fill-sky-100">Ready Queue (PCBs)</text>
            <text x="139" y="63" textAnchor="middle" className="fill-sky-800 font-mono text-[10px] dark:fill-sky-300">[P4] → [P2] → [P1]</text>

            <line x1="244" y1="50" x2="342" y2="50" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="293" y="42" textAnchor="middle" className="fill-emerald-700 text-[10px] font-bold dark:fill-emerald-300">Short-Term</text>

            <rect x="345" y="24" width="140" height="52" rx="6" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/55 dark:stroke-emerald-400" strokeWidth="2" />
            <text x="415" y="48" textAnchor="middle" className="fill-emerald-950 text-[13px] font-bold dark:fill-emerald-100">CPU Core</text>
            <text x="415" y="64" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">Executes active PCB</text>

            <line x1="485" y1="50" x2="582" y2="50" className="stroke-slate-500" strokeWidth="1.75" markerEnd={`url(#${m.arrow})`} />
            <text x="533" y="42" textAnchor="middle" className="fill-slate-600 text-[10px] dark:fill-slate-400">Terminates</text>
            <rect x="585" y="30" width="105" height="40" rx="6" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600" strokeWidth="1.5" />
            <text x="637" y="54" textAnchor="middle" className="fill-slate-800 text-[11.5px] font-bold dark:fill-slate-100">Exit / Done</text>

            {/* Feedback loops */}
            <path d="M 415 76 L 415 112 L 244 112" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" fill="none" />
            <rect x="135" y="96" width="150" height="32" rx="5" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/50 dark:stroke-amber-400" strokeWidth="1.5" />
            <text x="210" y="116" textAnchor="middle" className="fill-amber-950 text-[11px] font-semibold dark:fill-amber-200">I/O Wait Queue</text>

            <path d="M 135 112 L 70 112 L 70 75" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" fill="none" markerEnd={`url(#${m.arrowSky})`} />
            <text x="82" y="138" className="fill-sky-700 text-[10px] font-semibold dark:fill-sky-300">Time slice expired / I/O finished → back to Ready Queue</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'proc' && sIdx === 3) {
    return (
      <DiagramFrame
        title="UNIX Process Creation (fork / exec / wait) & Zombie vs. Orphan States"
        caption="fork() duplicates the parent; exec() replaces memory with a new program; wait() collects exit status so a finished child does not linger as a Zombie."
      >
        {(m) => (
          <svg viewBox="0 0 720 170" className="h-auto w-full" role="img" aria-label="fork exec wait diagram">
            <SvgMarkerDefs markerIds={m} />
            <rect x="24" y="24" width="140" height="42" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.75" />
            <text x="94" y="42" textAnchor="middle" className="fill-sky-950 text-[12px] font-bold dark:fill-sky-100">Parent (pid = 100)</text>
            <text x="94" y="57" textAnchor="middle" className="fill-sky-800 font-mono text-[10px] dark:fill-sky-300">calls fork()</text>

            {/* Parent continues */}
            <line x1="164" y1="45" x2="292" y2="45" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />
            <text x="228" y="37" textAnchor="middle" className="fill-sky-700 font-mono text-[10px] font-bold dark:fill-sky-300">ret &gt; 0 (child PID)</text>

            <rect x="295" y="24" width="150" height="42" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="370" y="42" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold dark:fill-slate-100">Parent calls wait()</text>
            <text x="370" y="57" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">Reaps child exit status</text>

            {/* Child branch */}
            <path d="M 94 66 L 94 126 L 178 126" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" fill="none" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="102" y="102" className="fill-emerald-700 font-mono text-[10px] font-bold dark:fill-emerald-300">ret == 0</text>

            <rect x="182" y="104" width="155" height="44" rx="6" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="259" y="123" textAnchor="middle" className="fill-emerald-950 text-[11.5px] font-bold dark:fill-emerald-100">Child (pid = 101)</text>
            <text x="259" y="138" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300">exec("ls") → exit(0)</text>

            <line x1="337" y1="126" x2="370" y2="69" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.5" strokeDasharray="4 3" markerEnd={`url(#${m.arrowEmerald})`} />

            {/* Zombie vs Orphan summary boxes */}
            <rect x="475" y="20" width="225" height="58" rx="6" className="fill-amber-50 stroke-amber-400 dark:fill-amber-950/40 dark:stroke-amber-600" strokeWidth="1.5" />
            <text x="488" y="39" className="fill-amber-950 text-[11.5px] font-bold dark:fill-amber-200">Zombie Process:</text>
            <text x="488" y="55" className="fill-amber-900 text-[10.5px] dark:fill-amber-300">Child called exit(), but parent hasn’t</text>
            <text x="488" y="69" className="fill-amber-900 text-[10.5px] dark:fill-amber-300">called wait() yet (PCB entry remains).</text>

            <rect x="475" y="92" width="225" height="58" rx="6" className="fill-sky-50 stroke-sky-400 dark:fill-sky-950/40 dark:stroke-sky-600" strokeWidth="1.5" />
            <text x="488" y="111" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-200">Orphan Process:</text>
            <text x="488" y="127" className="fill-sky-900 text-[10.5px] dark:fill-sky-300">Parent exited while child still runs;</text>
            <text x="488" y="141" className="fill-sky-900 text-[10.5px] dark:fill-sky-300">init / systemd (PID 1) adopts child.</text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  /* ---------------- Ch 3: ipc ---------------- */
  if (lessonId === 'ipc' && sIdx === 0) {
    return (
      <DiagramFrame
        title="The Two Fundamental IPC Models (OSC Fig. 3.11)"
        caption="Shared Memory needs OS help only once to set up the shared RAM region (fastest afterward); Message Passing invokes the kernel on every send()/recv()."
      >
        {(m) => (
          <svg viewBox="0 0 720 190" className="h-auto w-full" role="img" aria-label="Shared memory vs message passing">
            <SvgMarkerDefs markerIds={m} />
            {/* Left: Shared Memory */}
            <rect x="18" y="14" width="326" height="162" rx="8" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="181" y="35" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Model A: Shared Memory</text>
            <rect x="42" y="48" width="120" height="44" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="102" y="74" textAnchor="middle" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-100">Process A</text>
            <rect x="200" y="48" width="120" height="44" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="260" y="74" textAnchor="middle" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-100">Process B</text>

            <rect x="86" y="114" width="190" height="44" rx="5" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="2" />
            <text x="181" y="134" textAnchor="middle" className="fill-emerald-950 text-[11.5px] font-bold dark:fill-emerald-100">Shared Memory Segment</text>
            <text x="181" y="149" textAnchor="middle" className="fill-emerald-800 text-[10px] dark:fill-emerald-300">Direct RAM reads/writes (no syscalls)</text>

            <line x1="115" y1="92" x2="135" y2="113" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="245" y1="92" x2="225" y2="113" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />

            {/* Right: Message Passing */}
            <rect x="372" y="14" width="330" height="162" rx="8" className="fill-white stroke-slate-200 dark:fill-slate-900 dark:stroke-slate-800" strokeWidth="1.5" />
            <text x="537" y="35" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold dark:fill-slate-100">Model B: Message Passing</text>
            <rect x="396" y="48" width="120" height="44" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="456" y="74" textAnchor="middle" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-100">Process A</text>
            <rect x="558" y="48" width="120" height="44" rx="5" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="618" y="74" textAnchor="middle" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-100">Process B</text>

            <rect x="430" y="114" width="214" height="44" rx="5" className="fill-amber-50 stroke-amber-500 dark:fill-amber-950/45 dark:stroke-amber-500" strokeWidth="1.75" />
            <text x="537" y="134" textAnchor="middle" className="fill-amber-950 text-[11.5px] font-bold dark:fill-amber-200">Kernel Mailbox / Message Queue</text>
            <text x="537" y="149" textAnchor="middle" className="fill-amber-800 text-[10px] dark:fill-amber-300">[msg 1] [msg 2] via send()/recv()</text>

            <line x1="456" y1="92" x2="478" y2="113" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />
            <line x1="595" y1="113" x2="618" y2="93" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'ipc' && sIdx === 1) {
    const slots = [0, 1, 2, 3, 4, 5, 6, 7];
    return (
      <DiagramFrame
        title="Circular Bounded Buffer Array (BUFFER_SIZE = 8, Max 7 Items)"
        caption="Slot [1] stays empty as the sentinel: since (in + 1) % 8 == out ((1 + 1) % 8 == 2), the producer must stop so FULL is never confused with EMPTY (in == out)."
      >
        {(m) => (
          <svg viewBox="0 0 720 142" className="h-auto w-full" role="img" aria-label="Circular bounded buffer slots">
            <SvgMarkerDefs markerIds={m} />
            {slots.map((idx) => {
              const x = 36 + idx * 81;
              const isSentinel = idx === 1;
              const itemOrder = idx >= 2 ? idx - 1 : 7;
              return (
                <g key={idx}>
                  <rect
                    x={x}
                    y="40"
                    width="75"
                    height="46"
                    rx="5"
                    className={
                      isSentinel
                        ? 'fill-red-50 stroke-red-400 dark:fill-red-950/45 dark:stroke-red-600'
                        : 'fill-sky-50 stroke-sky-500 dark:fill-sky-950/55 dark:stroke-sky-400'
                    }
                    strokeWidth="1.5"
                    strokeDasharray={isSentinel ? '4 2' : undefined}
                  />
                  <text x={x + 37} y="58" textAnchor="middle" className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400">[{idx}]</text>
                  <text x={x + 37} y="75" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-bold dark:fill-slate-100">
                    {isSentinel ? 'SENTINEL' : `Item ${itemOrder}`}
                  </text>
                </g>
              );
            })}
            {/* in pointer at idx 1 */}
            <line x1="154" y1="18" x2="154" y2="37" className="stroke-red-600 dark:stroke-red-400" strokeWidth="2" markerEnd={`url(#${m.arrowRed})`} />
            <text x="154" y="13" textAnchor="middle" className="fill-red-700 font-mono text-[11px] font-bold dark:fill-red-300">in = 1 (FULL!)</text>

            {/* out pointer at idx 2 */}
            <line x1="235" y1="18" x2="235" y2="37" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="278" y="13" textAnchor="middle" className="fill-emerald-700 font-mono text-[11px] font-bold dark:fill-emerald-300">out = 2 (Consumer)</text>

            {/* Wrap-around indicator from [7] back to [0] */}
            <path d="M 641 86 L 641 103 L 73 103 L 73 89" fill="none" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.5" strokeDasharray="4 3" markerEnd={`url(#${m.arrowSky})`} />

            <text x="360" y="127" textAnchor="middle" className="fill-slate-700 font-mono text-[11px] font-semibold dark:fill-slate-300">
              Full check: (in + 1) % 8 == out → (1 + 1) % 8 == 2 (7 items stored, 1 empty sentinel)
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  if (lessonId === 'ipc' && sIdx === 3) {
    return (
      <DiagramFrame
        title="Sockets (IP : Port Pairs) & Remote Procedure Call (RPC) Stub Flow"
        caption="An RPC makes a remote network function look local: Client Stub marshals arguments into network packets; Server Stub unmarshals and invokes the procedure."
      >
        {(m) => (
          <svg viewBox="0 0 720 120" className="h-auto w-full" role="img" aria-label="RPC and Socket flow">
            <SvgMarkerDefs markerIds={m} />
            <rect x="20" y="24" width="135" height="58" rx="6" className="fill-sky-50 stroke-sky-500 dark:fill-sky-950/50 dark:stroke-sky-400" strokeWidth="1.5" />
            <text x="87" y="47" textAnchor="middle" className="fill-sky-950 text-[11.5px] font-bold dark:fill-sky-100">Client Process</text>
            <text x="87" y="64" textAnchor="middle" className="fill-sky-800 font-mono text-[10px] dark:fill-sky-300">10.0.0.5:49210</text>

            <rect x="190" y="24" width="135" height="58" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="257" y="47" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold dark:fill-slate-100">Client Stub</text>
            <text x="257" y="64" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">Marshal params (XDR)</text>

            <rect x="360" y="24" width="135" height="58" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.5" />
            <text x="427" y="47" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold dark:fill-slate-100">Server Stub</text>
            <text x="427" y="64" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">Unmarshal + Call fn</text>

            <rect x="530" y="24" width="170" height="58" rx="6" className="fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/50 dark:stroke-emerald-500" strokeWidth="1.5" />
            <text x="615" y="47" textAnchor="middle" className="fill-emerald-950 text-[11.5px] font-bold dark:fill-emerald-100">Server Procedure</text>
            <text x="615" y="64" textAnchor="middle" className="fill-emerald-800 font-mono text-[10px] dark:fill-emerald-300">192.168.1.2:8080</text>

            <line x1="155" y1="53" x2="188" y2="53" className="stroke-sky-600 dark:stroke-sky-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowSky})`} />
            <line x1="325" y1="45" x2="358" y2="45" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowAmber})`} />
            <line x1="358" y1="64" x2="327" y2="64" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <line x1="495" y1="53" x2="528" y2="53" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.75" markerEnd={`url(#${m.arrowEmerald})`} />
            <text x="360" y="106" textAnchor="middle" className="fill-slate-500 text-[10.5px] dark:fill-slate-400">
              Socket = IP + Port · Well-known ports &lt; 1024 (HTTP 80, SSH 22) · Pipes connect parent/child streams
            </text>
          </svg>
        )}
      </DiagramFrame>
    );
  }

  return null;
}
