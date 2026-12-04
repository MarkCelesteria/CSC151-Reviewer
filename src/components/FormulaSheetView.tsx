import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { FORMULA_SECTIONS } from '../data/formulaSheet';

export const FormulaSheetView: React.FC = () => {
  const [query, setQuery] = useState('');

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FORMULA_SECTIONS;
    return FORMULA_SECTIONS.map((sec) => ({
      ...sec,
      items: sec.items.filter(
        (it) =>
          it.label.toLowerCase().includes(q) ||
          it.rule.toLowerCase().includes(q) ||
          sec.title.toLowerCase().includes(q)
      ),
    })).filter((sec) => sec.items.length > 0);
  }, [query]);

  return (
    <div className="min-w-0 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Quick Pre-Exam Reference
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
            Formulas, Rules &amp; Scheduling Conventions
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Verify exact Chapters 1–7 definitions and paper tie-breaking rules before starting a
            timed mock exam.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter formulas or keywords..."
            className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filteredSections.map((sec) => (
          <section
            key={sec.id}
            className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {sec.topic}
            </div>
            <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-slate-100">
              {sec.title}
            </h2>
            <dl className="mt-3.5 divide-y divide-slate-100 dark:divide-slate-800">
              {sec.items.map((item, idx) => (
                <div key={idx} className="min-w-0 py-2.5 first:pt-0 last:pb-0">
                  <dt className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 break-words font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.rule}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
};
