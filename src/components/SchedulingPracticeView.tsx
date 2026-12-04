import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  CALC_DRILL_PROBLEMS,
  SCHED_PRESET_PROBLEMS,
} from '../data/schedProblems';
import {
  formatNum,
  generateRandomSchedulingProblem,
  SCHED_ALG_SHORT,
  scheduleProcesses,
} from '../lib/scheduler';
import {
  ProcessInput,
  SchedAlg,
  SchedOptions,
  SchedPresetProblem,
} from '../types/exam';
import { CustomSelect, CustomSelectOption } from './CustomSelect';
import { SchedulingSolverCard } from './SchedulingSolverCard';

interface SchedulingPracticeViewProps {
  solvedProblemIds: string[];
  initialAlg?: SchedAlg;
  onMarkProblemSolved: (problemId: string) => void;
}

const ALL_ALGS: SchedAlg[] = ['FCFS', 'SJF', 'SRTF', 'PNP', 'PP', 'RR'];

export const SchedulingPracticeView: React.FC<SchedulingPracticeViewProps> = ({
  solvedProblemIds,
  initialAlg = 'FCFS',
  onMarkProblemSolved,
}) => {
  const [activeTab, setActiveTab] = useState<SchedAlg | 'drills'>(initialAlg);
  const [generatedList, setGeneratedList] = useState<SchedPresetProblem[]>([]);
  const [selectedProblemId, setSelectedProblemId] = useState<string>(
    () =>
      (SCHED_PRESET_PROBLEMS.find((p) => p.alg === initialAlg) ||
        SCHED_PRESET_PROBLEMS[0]).id
  );

  const [customMode, setCustomMode] = useState(false);
  const [customProcs, setCustomProcs] = useState<ProcessInput[]>(
    () =>
      (SCHED_PRESET_PROBLEMS.find((p) => p.alg === initialAlg) ||
        SCHED_PRESET_PROBLEMS[0]).procs
  );
  const [customOpt, setCustomOpt] = useState<SchedOptions>(
    () =>
      (SCHED_PRESET_PROBLEMS.find((p) => p.alg === initialAlg) ||
        SCHED_PRESET_PROBLEMS[0]).opt
  );
  const [showCompareAll, setShowCompareAll] = useState(false);

  const [drillInputs, setDrillInputs] = useState<Record<string, string>>({});
  const [drillChecked, setDrillChecked] = useState<Record<string, boolean>>({});

  const problemsForAlg = useMemo(() => {
    if (activeTab === 'drills') return [];
    const presets = SCHED_PRESET_PROBLEMS.filter((p) => p.alg === activeTab);
    const gens = generatedList.filter((p) => p.alg === activeTab);
    return [...presets, ...gens];
  }, [activeTab, generatedList]);

  const activeProblemIdx = useMemo(() => {
    const idx = problemsForAlg.findIndex((p) => p.id === selectedProblemId);
    return idx >= 0 ? idx : 0;
  }, [problemsForAlg, selectedProblemId]);

  const activeProblem = problemsForAlg[activeProblemIdx] || problemsForAlg[0];

  const selectAlgTab = (tab: SchedAlg | 'drills') => {
    setActiveTab(tab);
    setCustomMode(false);
    setShowCompareAll(false);
    if (tab !== 'drills') {
      const first =
        SCHED_PRESET_PROBLEMS.find((p) => p.alg === tab) ||
        generatedList.find((p) => p.alg === tab);
      if (first) {
        setSelectedProblemId(first.id);
        setCustomProcs(first.procs.map((x) => ({ ...x })));
        setCustomOpt({ ...first.opt });
      }
    }
  };

  const selectProblem = (prob: SchedPresetProblem) => {
    setSelectedProblemId(prob.id);
    setCustomMode(false);
    setCustomProcs(prob.procs.map((x) => ({ ...x })));
    setCustomOpt({ ...prob.opt });
  };

  const stepProblem = (delta: -1 | 1) => {
    if (problemsForAlg.length <= 1) return;
    const nextIdx =
      (activeProblemIdx + delta + problemsForAlg.length) % problemsForAlg.length;
    selectProblem(problemsForAlg[nextIdx]);
  };

  const handleGenerate = () => {
    if (activeTab === 'drills') return;
    const newProb = generateRandomSchedulingProblem(activeTab);
    setGeneratedList((prev) => [...prev, newProb]);
    selectProblem(newProb);
  };

  const effectiveProcs = customMode
    ? customProcs
    : activeProblem?.procs || SCHED_PRESET_PROBLEMS[0].procs;
  const effectiveOpt = customMode
    ? customOpt
    : activeProblem?.opt || { alg: activeTab === 'drills' ? 'FCFS' : activeTab };

  const comparisonRows = useMemo(() => {
    if (!showCompareAll || activeTab === 'drills') return [];
    return ALL_ALGS.map((alg) => {
      const res = scheduleProcesses(effectiveProcs, {
        ...effectiveOpt,
        alg,
      });
      return {
        alg,
        label: SCHED_ALG_SHORT[alg],
        avgTat: res.avg.tat,
        avgWt: res.avg.wt,
        avgRt: res.avg.rt,
        util: res.util * 100,
        total: res.total,
      };
    });
  }, [showCompareAll, activeTab, effectiveProcs, effectiveOpt]);

  const solvedSet = useMemo(() => new Set(solvedProblemIds), [solvedProblemIds]);

  const problemOptions: CustomSelectOption[] = useMemo(() => {
    return problemsForAlg.map((prob, idx) => ({
      value: prob.id,
      label: `${idx + 1}. ${prob.title}`,
      sublabel: prob.sourceNote,
      meta: `${prob.procs.length} procs`,
      badge: solvedSet.has(prob.id) ? 'Solved' : undefined,
      group: prob.id.includes('-gen-') ? 'Generated Practice' : 'Textbook & Exam Presets',
    }));
  }, [problemsForAlg, solvedSet]);

  return (
    <div className="min-w-0 space-y-5">
      {/* Page Title & Algorithm Switcher */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Topic 3 (Unit 3) · Chapter 5 · CPU Scheduling Solver
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
          Step-by-Step CPU Scheduling Practice
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Pick an algorithm below, trace the Gantt timeline, fill in the table, and check
          every formula step.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {ALL_ALGS.map((alg) => {
            const isOn = activeTab === alg;
            const presetsCount = SCHED_PRESET_PROBLEMS.filter((p) => p.alg === alg).length;
            const solvedCount = SCHED_PRESET_PROBLEMS.filter(
              (p) => p.alg === alg && solvedSet.has(p.id)
            ).length;
            return (
              <button
                key={alg}
                type="button"
                onClick={() => selectAlgTab(alg)}
                className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md border px-3 py-1.5 text-sm font-semibold transition-colors ${
                  isOn
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500'
                }`}
              >
                <span>{SCHED_ALG_SHORT[alg]}</span>
                <span
                  className={`ml-2 font-mono text-xs tabular-nums ${
                    isOn
                      ? 'text-slate-300 dark:text-slate-600'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {solvedCount}/{presetsCount}
                </span>
              </button>
            );
          })}

          <div className="mx-1 hidden h-5 w-px bg-slate-200 sm:block dark:bg-slate-700" />

          <button
            type="button"
            onClick={() => selectAlgTab('drills')}
            className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md border px-3 py-1.5 text-sm font-semibold transition-colors ${
              activeTab === 'drills'
                ? 'border-sky-700 bg-sky-700 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500'
            }`}
          >
            Formula Drills ({CALC_DRILL_PROBLEMS.length})
          </button>
        </div>
      </div>

      {activeTab !== 'drills' && activeProblem ? (
        <div className="space-y-4">
          {/* Clean Single-Bar Problem Selector & Actions */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <div className="min-w-0 flex-1 sm:max-w-md">
                <CustomSelect
                  ariaLabel="Choose scheduling problem"
                  value={activeProblem.id}
                  options={problemOptions}
                  onChange={(val) => {
                    const found = problemsForAlg.find((p) => p.id === val);
                    if (found) selectProblem(found);
                  }}
                />
              </div>

              {problemsForAlg.length > 1 && (
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => stepProblem(-1)}
                    aria-label="Previous problem"
                    title="Previous problem"
                    className="rounded-lg border border-slate-300 bg-white p-2.5 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepProblem(1)}
                    aria-label="Next problem"
                    title="Next problem"
                    className="rounded-lg border border-slate-300 bg-white p-2.5 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleGenerate}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>New Random</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!customMode) {
                    setCustomProcs(activeProblem.procs.map((x) => ({ ...x })));
                    setCustomOpt({ ...activeProblem.opt });
                  }
                  setCustomMode((m) => !m);
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  customMode
                    ? 'border-sky-600 bg-sky-50 text-sky-900 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{customMode ? 'Done Editing' : 'Edit Processes'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCompareAll((c) => !c)}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  showCompareAll
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                <span>Compare All 6</span>
              </button>
            </div>
          </div>

          {/* Custom Editor Drawer */}
          {customMode && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  Custom Process Table &amp; Options
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setCustomProcs((prev) => [
                      ...prev,
                      { id: `P${prev.length + 1}`, at: 0, bt: 3, pr: 1 },
                    ])
                  }
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Process</span>
                </button>
              </div>

              <div className="mt-3 max-w-full overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <th className="py-1.5 pr-3">ID</th>
                      <th className="py-1.5 pr-3">Arrival Time (AT)</th>
                      <th className="py-1.5 pr-3">Burst Time (BT)</th>
                      <th className="py-1.5 pr-3">Priority</th>
                      <th className="py-1.5"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {customProcs.map((p, idx) => (
                      <tr key={idx}>
                        <td className="py-1.5 pr-3">
                          <input
                            type="text"
                            value={p.id}
                            onChange={(e) => {
                              const v = e.target.value;
                              setCustomProcs((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, id: v } : row))
                              );
                            }}
                            className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                          />
                        </td>
                        <td className="py-1.5 pr-3">
                          <input
                            type="number"
                            inputMode="numeric"
                            min={0}
                            value={p.at}
                            onChange={(e) => {
                              const v = Math.max(0, Math.floor(Number(e.target.value) || 0));
                              setCustomProcs((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, at: v } : row))
                              );
                            }}
                            className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                          />
                        </td>
                        <td className="py-1.5 pr-3">
                          <input
                            type="number"
                            inputMode="numeric"
                            min={1}
                            value={p.bt}
                            onChange={(e) => {
                              const v = Math.max(1, Math.floor(Number(e.target.value) || 1));
                              setCustomProcs((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, bt: v } : row))
                              );
                            }}
                            className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                          />
                        </td>
                        <td className="py-1.5 pr-3">
                          <input
                            type="number"
                            inputMode="numeric"
                            value={p.pr}
                            onChange={(e) => {
                              const v = Math.floor(Number(e.target.value) || 1);
                              setCustomProcs((prev) =>
                                prev.map((row, i) => (i === idx ? { ...row, pr: v } : row))
                              );
                            }}
                            className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                          />
                        </td>
                        <td className="py-1.5 text-right">
                          <button
                            type="button"
                            disabled={customProcs.length <= 1}
                            onClick={() =>
                              setCustomProcs((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-slate-500 hover:bg-red-50 hover:text-red-700 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-red-950/60 dark:hover:text-red-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-3 grid gap-3 border-t border-slate-200 pt-3 text-xs sm:grid-cols-4 dark:border-slate-800">
                <label className="block font-medium text-slate-700 dark:text-slate-300">
                  Quantum q (RR)
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    value={customOpt.q ?? 2}
                    onChange={(e) =>
                      setCustomOpt((o) => ({
                        ...o,
                        q: Math.max(1, Math.floor(Number(e.target.value) || 1)),
                      }))
                    }
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </label>

                <label className="block font-medium text-slate-700 dark:text-slate-300">
                  Context Switch (cs)
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={customOpt.cs ?? 0}
                    onChange={(e) =>
                      setCustomOpt((o) => ({
                        ...o,
                        cs: Math.max(0, Math.floor(Number(e.target.value) || 0)),
                      }))
                    }
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                </label>

                <label className="flex items-center gap-2 pt-2 font-medium text-slate-700 sm:pt-5 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={customOpt.lowNumHigh !== false}
                    onChange={(e) =>
                      setCustomOpt((o) => ({ ...o, lowNumHigh: e.target.checked }))
                    }
                    className="h-4 w-4 accent-sky-600"
                  />
                  <span>Lower # = Higher Priority</span>
                </label>

                <label className="flex items-center gap-2 pt-2 font-medium text-slate-700 sm:pt-5 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={customOpt.rrArrivalFirst !== false}
                    onChange={(e) =>
                      setCustomOpt((o) => ({ ...o, rrArrivalFirst: e.target.checked }))
                    }
                    className="h-4 w-4 accent-sky-600"
                  />
                  <span>RR: Arrival before Preempted</span>
                </label>
              </div>
            </div>
          )}

          {/* Side-by-Side Algorithm Comparison */}
          {showCompareAll && (
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  Compare All 6 Algorithms on This Process Table
                </h3>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  q = {effectiveOpt.q ?? 2} · cs = {effectiveOpt.cs ?? 0}
                </span>
              </div>
              <div className="mt-3 max-w-full overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full border-collapse text-left text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300">
                      <th className="px-3 py-2">Algorithm</th>
                      <th className="px-3 py-2 text-right">Avg TAT</th>
                      <th className="px-3 py-2 text-right">Avg WT</th>
                      <th className="px-3 py-2 text-right">Avg RT</th>
                      <th className="px-3 py-2 text-right">Total Ticks</th>
                      <th className="px-3 py-2 text-right">Utilization</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-mono text-xs dark:divide-slate-800">
                    {comparisonRows.map((row) => (
                      <tr
                        key={row.alg}
                        className={
                          row.alg === effectiveOpt.alg
                            ? 'bg-sky-50/70 font-semibold dark:bg-sky-950/50'
                            : 'bg-white dark:bg-slate-900'
                        }
                      >
                        <td className="px-3 py-2 font-sans text-sm text-slate-900 dark:text-slate-100">
                          {row.label}
                        </td>
                        <td className="px-3 py-2 text-right text-slate-700 dark:text-slate-300">
                          {formatNum(row.avgTat)}
                        </td>
                        <td className="px-3 py-2 text-right text-slate-700 dark:text-slate-300">
                          {formatNum(row.avgWt)}
                        </td>
                        <td className="px-3 py-2 text-right text-slate-700 dark:text-slate-300">
                          {formatNum(row.avgRt)}
                        </td>
                        <td className="px-3 py-2 text-right text-slate-700 dark:text-slate-300">
                          {row.total}
                        </td>
                        <td className="px-3 py-2 text-right text-slate-700 dark:text-slate-300">
                          {formatNum(row.util)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <SchedulingSolverCard
            problemId={customMode ? `custom-${activeTab}` : activeProblem.id}
            title={
              customMode ? `Custom ${SCHED_ALG_SHORT[activeTab]} Problem` : activeProblem.title
            }
            subtitle={customMode ? 'User-defined process table' : activeProblem.sourceNote}
            focusTip={customMode ? undefined : activeProblem.focusTip}
            procs={effectiveProcs}
            opt={effectiveOpt}
            onAttemptScored={(pid, allOk) => {
              if (allOk && !customMode) onMarkProblemSolved(pid);
            }}
          />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {CALC_DRILL_PROBLEMS.map((drill) => {
            const val = drillInputs[drill.id] ?? '';
            const isChecked = !!drillChecked[drill.id];
            const parsed = Number(val.trim().replace(/%$/, ''));
            const isOk =
              isChecked &&
              val.trim() !== '' &&
              !Number.isNaN(parsed) &&
              Math.abs(parsed - drill.expected) <= drill.tolerance;

            return (
              <div
                key={drill.id}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
                    {drill.kind === 'exp_avg'
                      ? 'Burst Prediction'
                      : drill.kind === 'rr_eff'
                        ? 'RR Context Switch Efficiency'
                        : drill.kind === 'amdahl'
                          ? 'Amdahl’s Law'
                          : drill.kind === 'littles_law'
                            ? 'Little’s Law'
                            : drill.kind === 'util'
                              ? 'CPU Utilization'
                              : 'Process Creation'}
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {drill.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {drill.prompt}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative min-w-[140px] flex-1">
                      <input
                        type="number"
                        inputMode="decimal"
                        step="any"
                        placeholder="Enter number"
                        value={val}
                        onChange={(e) =>
                          setDrillInputs((p) => ({ ...p, [drill.id]: e.target.value }))
                        }
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 pr-16 font-mono text-sm text-slate-900 placeholder:text-slate-400 tabular-nums focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-slate-400 dark:text-slate-500">
                        {drill.unitLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setDrillChecked((p) => ({ ...p, [drill.id]: true }))
                      }
                      className="whitespace-nowrap shrink-0 rounded-md bg-sky-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
                    >
                      Check
                    </button>
                  </div>

                  {isChecked && (
                    <div className="mt-3 space-y-2">
                      <div
                        className={`flex items-center gap-1.5 text-sm font-semibold ${
                          isOk
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {isOk ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            <span>
                              Correct ({drill.expected} {drill.unitLabel})
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4 shrink-0" />
                            <span>
                              Expected {drill.expected} {drill.unitLabel}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="space-y-1 rounded-md bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                        {drill.steps.map((st, idx) => (
                          <div key={idx} className="break-words font-mono">
                            {st}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
