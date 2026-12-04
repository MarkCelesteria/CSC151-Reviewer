import {
  GanttSegment,
  ProcessInput,
  SchedAlg,
  SchedEvent,
  SchedOptions,
  SchedPresetProblem,
  SchedResult,
  TickSnapshot,
} from '../types/exam';

export const SCHED_ALG_SHORT: Record<SchedAlg, string> = {
  FCFS: 'FCFS',
  SJF: 'SJF (NP)',
  SRTF: 'SRTF',
  PNP: 'Priority (NP)',
  PP: 'Priority (P)',
  RR: 'Round Robin',
};

export const SCHED_ALG_LABELS: Record<SchedAlg, string> = {
  FCFS: 'First-Come, First-Served (Non-Preemptive)',
  SJF: 'Shortest Job First (Non-Preemptive)',
  SRTF: 'Shortest Remaining Time First (Preemptive SJF)',
  PNP: 'Priority Scheduling (Non-Preemptive)',
  PP: 'Priority Scheduling (Preemptive)',
  RR: 'Round Robin (Time-Quantum Preemptive)',
};

export function formatNum(num: number, decimals = 2): string {
  if (!Number.isFinite(num)) return '0';
  const rounded = Number(num.toFixed(decimals));
  return Object.is(rounded, -0) ? '0' : String(rounded);
}

interface InternalProc {
  id: string;
  at: number;
  bt: number;
  pr: number;
  i: number;
  rem: number;
  st: number | null;
  ct: number | null;
}

export function scheduleProcesses(
  procs: ProcessInput[],
  opt: SchedOptions
): SchedResult {
  const alg = opt.alg || 'FCFS';
  const q = Math.max(1, Math.floor(opt.q ?? 2));
  const cs = Math.max(0, Math.floor(opt.cs ?? 0));
  const lnh = opt.lowNumHigh !== false;
  const rrAF = opt.rrArrivalFirst !== false;
  const pre = alg === 'SRTF' || alg === 'PP';

  const P: InternalProc[] = procs.map((p, i) => ({
    id: String(p.id),
    at: Math.max(0, Math.floor(p.at)),
    bt: Math.max(1, Math.floor(p.bt)),
    pr: Math.floor(p.pr ?? 1),
    i,
    rem: Math.max(1, Math.floor(p.bt)),
    st: null,
    ct: null,
  }));

  const n = P.length;
  if (n === 0) {
    return {
      gantt: [],
      rows: [],
      avg: { tat: 0, wt: 0, rt: 0 },
      busy: 0,
      total: 0,
      util: 0,
      throughput: 0,
      events: [],
    };
  }

  const busy = P.reduce((a, p) => a + p.bt, 0);

  const key = (p: InternalProc) => {
    if (alg === 'FCFS') return p.at;
    if (alg === 'SJF' || alg === 'SRTF') return p.rem;
    if (alg === 'PNP' || alg === 'PP') return lnh ? p.pr : -p.pr;
    return 0;
  };

  const best = (list: InternalProc[]): InternalProc | null =>
    list.reduce<InternalProc | null>(
      (b, p) =>
        !b ||
        key(p) < key(b) ||
        (key(p) === key(b) && (p.at < b.at || (p.at === b.at && p.i < b.i)))
          ? p
          : b,
      null
    );

  const gantt: GanttSegment[] = [];
  const events: SchedEvent[] = [];
  const queue: InternalProc[] = [];

  const seg = (p: string, s: number) => {
    const g = gantt[gantt.length - 1];
    if (g && g.p === p && g.e === s) {
      g.e = s + 1;
    } else {
      gantt.push({ p, s, e: s + 1 });
    }
  };

  let t = 0;
  let cur: InternalProc | null = null;
  let prev: InternalProc | null = null;
  let qLeft = 0;
  let csLeft = 0;
  let pend: InternalProc | null = null;
  let done = 0;
  let idle = false;

  while (done < n && t < 5000) {
    let newly = P.filter((p) => p.at === t);

    if (cur) {
      const b = best([...queue, ...newly]);
      if ((alg === 'RR' && qLeft === 0) || (pre && b && key(b) < key(cur))) {
        if (alg === 'RR' && !rrAF) {
          queue.push(cur, ...newly);
        } else {
          queue.push(...newly, cur);
        }
        newly = [];
        prev = cur;
        cur = null;
      }
    }

    queue.push(...newly);

    if (!cur && csLeft === 0 && queue.length > 0) {
      const sel = alg === 'RR' ? queue[0] : best(queue)!;
      const ids = queue.map((p) => p.id);
      queue.splice(queue.indexOf(sel), 1);

      const whyMap: Record<SchedAlg, string> = {
        FCFS: `earliest arrival among ready (AT ${sel.at})`,
        SJF: `shortest next burst (BT ${sel.bt})`,
        SRTF: `shortest remaining time (${sel.rem})`,
        PNP: `highest priority (Pr ${sel.pr})`,
        PP: `highest priority (Pr ${sel.pr})`,
        RR: `front of FIFO ready queue, quantum q = ${q}`,
      };

      let text = `${sel.id} runs`;
      if (prev && prev !== sel) {
        text =
          prev.rem > 0
            ? `${prev.id} preempted → ${sel.id} runs`
            : `${prev.id} finished → ${sel.id} runs`;
      } else if (prev === sel) {
        text = `${sel.id} keeps CPU`;
      }
      if (prev && prev !== sel && cs > 0) {
        text += ` (switch costs ${cs})`;
      }

      events.push({ t, text, why: whyMap[alg], queue: ids });

      if (prev && prev !== sel && cs > 0) {
        pend = sel;
        csLeft = cs;
      } else {
        cur = sel;
        qLeft = q;
      }
    }

    if (csLeft > 0) {
      idle = false;
      seg('cs', t);
      csLeft--;
      if (csLeft === 0) {
        cur = pend;
        pend = null;
        qLeft = q;
      }
    } else if (cur) {
      idle = false;
      seg(cur.id, t);
      if (cur.st === null) cur.st = t;
      cur.rem--;
      qLeft--;
      prev = cur;
      if (cur.rem === 0) {
        cur.ct = t + 1;
        done++;
        cur = null;
      }
    } else {
      if (!idle) {
        events.push({
          t,
          text: 'CPU idle',
          why: 'no ready process has arrived yet',
          queue: [],
        });
      }
      idle = true;
      seg('idle', t);
      prev = null;
    }

    t++;
  }

  const rows = P.map((p) => {
    const ct = p.ct ?? t;
    const st = p.st ?? p.at;
    const tat = ct - p.at;
    return {
      id: p.id,
      at: p.at,
      bt: p.bt,
      pr: p.pr,
      ct,
      tat,
      wt: tat - p.bt,
      rt: st - p.at,
    };
  });

  const total = Math.max(...rows.map((r) => r.ct));
  const avgOf = (k: 'tat' | 'wt' | 'rt') =>
    rows.reduce((a, r) => a + r[k], 0) / n;

  return {
    gantt,
    rows,
    avg: {
      tat: avgOf('tat'),
      wt: avgOf('wt'),
      rt: avgOf('rt'),
    },
    busy,
    total,
    util: total > 0 ? busy / total : 0,
    throughput: total > 0 ? n / total : 0,
    events,
  };
}

export function simulateSchedulingTicks(
  procs: ProcessInput[],
  opt: SchedOptions
): TickSnapshot[] {
  const alg = opt.alg || 'FCFS';
  const q = Math.max(1, Math.floor(opt.q ?? 2));
  const cs = Math.max(0, Math.floor(opt.cs ?? 0));
  const lnh = opt.lowNumHigh !== false;
  const rrAF = opt.rrArrivalFirst !== false;
  const pre = alg === 'SRTF' || alg === 'PP';

  const P: InternalProc[] = procs.map((p, i) => ({
    id: String(p.id),
    at: Math.max(0, Math.floor(p.at)),
    bt: Math.max(1, Math.floor(p.bt)),
    pr: Math.floor(p.pr ?? 1),
    i,
    rem: Math.max(1, Math.floor(p.bt)),
    st: null,
    ct: null,
  }));

  const n = P.length;
  if (n === 0) return [];

  const key = (p: InternalProc) => {
    if (alg === 'FCFS') return p.at;
    if (alg === 'SJF' || alg === 'SRTF') return p.rem;
    if (alg === 'PNP' || alg === 'PP') return lnh ? p.pr : -p.pr;
    return 0;
  };

  const best = (list: InternalProc[]): InternalProc | null =>
    list.reduce<InternalProc | null>(
      (b, p) =>
        !b ||
        key(p) < key(b) ||
        (key(p) === key(b) && (p.at < b.at || (p.at === b.at && p.i < b.i)))
          ? p
          : b,
      null
    );

  const snapshots: TickSnapshot[] = [];
  const ganttSoFar: GanttSegment[] = [];
  const queue: InternalProc[] = [];

  const appendSeg = (p: string, s: number) => {
    const last = ganttSoFar[ganttSoFar.length - 1];
    if (last && last.p === p && last.e === s) {
      last.e = s + 1;
    } else {
      ganttSoFar.push({ p, s, e: s + 1 });
    }
  };

  const snapRemaining = () => {
    const rec: Record<string, number> = {};
    P.forEach((p) => {
      rec[p.id] = p.rem;
    });
    return rec;
  };

  const snapArrived = (tick: number) => {
    const rec: Record<string, boolean> = {};
    P.forEach((p) => {
      rec[p.id] = p.at <= tick;
    });
    return rec;
  };

  const snapCompleted = () => {
    const rec: Record<string, number | null> = {};
    P.forEach((p) => {
      rec[p.id] = p.ct;
    });
    return rec;
  };

  let t = 0;
  let cur: InternalProc | null = null;
  let prev: InternalProc | null = null;
  let qLeft = 0;
  let csLeft = 0;
  let pend: InternalProc | null = null;
  let done = 0;

  while (done < n && t < 5000) {
    let newly = P.filter((p) => p.at === t);
    const notes: string[] = [];
    if (newly.length > 0) {
      notes.push(`Arrived: ${newly.map((p) => p.id).join(', ')}`);
    }

    if (cur) {
      const b = best([...queue, ...newly]);
      if (alg === 'RR' && qLeft === 0) {
        notes.push(
          queue.length === 0 && newly.length === 0
            ? `${cur.id} quantum ended; ready queue empty so ${cur.id} stays on CPU`
            : `${cur.id} quantum ended → returns to Ready Queue tail`
        );
        if (!rrAF) {
          queue.push(cur, ...newly);
        } else {
          queue.push(...newly, cur);
        }
        newly = [];
        prev = cur;
        cur = null;
      } else if (pre && b && key(b) < key(cur)) {
        notes.push(`${b.id} strictly beats ${cur.id} → ${cur.id} preempted`);
        queue.push(...newly, cur);
        newly = [];
        prev = cur;
        cur = null;
      }
    }

    queue.push(...newly);

    if (!cur && csLeft === 0 && queue.length > 0) {
      const sel = alg === 'RR' ? queue[0] : best(queue)!;
      queue.splice(queue.indexOf(sel), 1);

      if (prev && prev !== sel && cs > 0) {
        pend = sel;
        csLeft = cs;
        notes.push(`Switching context to ${sel.id} (${cs} tick overhead)`);
      } else {
        cur = sel;
        qLeft = q;
        notes.push(`Dispatcher loads ${sel.id} onto CPU`);
      }
    }

    // Order display queue according to algorithm selection order
    const orderedQueue =
      alg === 'RR'
        ? [...queue]
        : [...queue].sort(
            (a, b) =>
              key(a) - key(b) ||
              a.at - b.at ||
              a.i - b.i
          );

    const remBefore = snapRemaining();
    const arrBefore = snapArrived(t);
    const compBefore = snapCompleted();
    const queueIdsBefore = orderedQueue.map((p) => p.id);

    let cpuLabel = 'idle';
    let displayQLeft = qLeft;

    if (csLeft > 0) {
      cpuLabel = 'cs';
      if (notes.length === 0) {
        notes.push(`Context switch in progress toward ${pend?.id ?? 'next process'}`);
      }
      appendSeg('cs', t);
      csLeft--;
      if (csLeft === 0) {
        cur = pend;
        pend = null;
        qLeft = q;
      }
    } else if (cur) {
      cpuLabel = cur.id;
      displayQLeft = qLeft;
      if (notes.length === 0) {
        notes.push(`${cur.id} executes 1 CPU tick (remaining ${cur.rem} → ${cur.rem - 1})`);
      }
      appendSeg(cur.id, t);
      if (cur.st === null) cur.st = t;
      cur.rem--;
      qLeft--;
      prev = cur;
      if (cur.rem === 0) {
        cur.ct = t + 1;
        done++;
        notes.push(`${cur.id} finishes at CT = ${t + 1}`);
        cur = null;
      }
    } else {
      cpuLabel = 'idle';
      if (notes.length === 0) {
        notes.push('No ready process — CPU stays idle for this tick');
      }
      appendSeg('idle', t);
      prev = null;
    }

    snapshots.push({
      t,
      cpuLabel,
      note: notes.join(' · '),
      qLeft: displayQLeft,
      remaining: remBefore,
      arrived: arrBefore,
      completedAt: compBefore,
      queueIds: queueIdsBefore,
      ganttSoFar: ganttSoFar.map((s) => ({ ...s })),
    });

    t++;
  }

  snapshots.push({
    t,
    cpuLabel: 'DONE',
    note: `All ${n} processes completed by t = ${t}.`,
    qLeft: 0,
    remaining: snapRemaining(),
    arrived: snapArrived(t),
    completedAt: snapCompleted(),
    queueIds: [],
    ganttSoFar: ganttSoFar.map((s) => ({ ...s })),
  });

  return snapshots;
}

export function generateRandomSchedulingProblem(alg: SchedAlg): SchedPresetProblem {
  const count = 4 + Math.floor(Math.random() * 2); // 4 or 5 processes
  const procs: ProcessInput[] = [];
  let maxAt = 0;

  for (let i = 0; i < count; i++) {
    const at = i === 0 ? 0 : maxAt + Math.floor(Math.random() * 3);
    maxAt = at;
    const bt = 2 + Math.floor(Math.random() * 7); // 2..8
    const pr = 1 + Math.floor(Math.random() * 5); // 1..5
    procs.push({
      id: `P${i + 1}`,
      at,
      bt,
      pr,
    });
  }

  const q = alg === 'RR' ? 2 + Math.floor(Math.random() * 2) : undefined;
  const uid = `${alg.toLowerCase()}-gen-${Date.now().toString(36)}-${Math.floor(Math.random() * 1000)}`;

  return {
    id: uid,
    alg,
    title: `Generated ${SCHED_ALG_SHORT[alg]} (${count} procs${q ? `, q=${q}` : ''})`,
    sourceNote: 'Randomized practice table generated to Chapter 5 conventions.',
    focusTip:
      alg === 'SRTF'
        ? 'Check at every new arrival whether the new burst is strictly less than remaining time.'
        : alg === 'PP'
          ? 'Lower priority number = higher priority. Preempt immediately on a strictly smaller priority #.'
          : alg === 'RR'
            ? 'If a new arrival and quantum expiration occur at the same tick, queue the new arrival first.'
            : 'Break any tie by earlier arrival time, then lower process ID.',
    procs,
    opt: {
      alg,
      q,
      cs: 0,
      lowNumHigh: true,
      rrArrivalFirst: true,
    },
  };
}
