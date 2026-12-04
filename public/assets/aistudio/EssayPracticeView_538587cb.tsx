import React, { useMemo, useState } from 'react';
import { CheckSquare, Eye, EyeOff, FileText, Square } from 'lucide-react';
import { ESSAY_BANK } from '../data/essayBank';
import { TOPIC_LABELS } from '../data/mcqBank';
import { TopicId } from '../types/exam';
import { CustomSelect, CustomSelectOption } from './CustomSelect';

interface EssayPracticeViewProps {
  drafts: Record<string, string>;
  checkedRubrics: Record<string, boolean[]>;
  onSaveDraft: (essayId: string, text: string) => void;
  onToggleRubric: (essayId: string, pointIndex: number, totalPoints: number) => void;
}

export const EssayPracticeView: React.FC<EssayPracticeViewProps> = ({
  drafts,
  checkedRubrics,
  onSaveDraft,
  onToggleRubric,
}) => {
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [activeId, setActiveId] = useState<string>(ESSAY_BANK[0].id);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const filteredEssays = useMemo(() => {
    if (topicFilter === 'all') return ESSAY_BANK;
    return ESSAY_BANK.filter((e) => e.topic === topicFilter);
  }, [topicFilter]);

  const activeEssay = useMemo(() => {
    return filteredEssays.find((e) => e.id === activeId) || filteredEssays[0];
  }, [filteredEssays, activeId]);

  const currentDraft = drafts[activeEssay.id] || '';
  const wordCount = currentDraft.trim() ? currentDraft.trim().split(/\s+/).length : 0;
  const rubricState =
    checkedRubrics[activeEssay.id] ||
    Array(activeEssay.rubricPoints.length).fill(false);
  const rubricHits = rubricState.filter(Boolean).length;
  const isRevealed = !!revealedIds[activeEssay.id];

  return (
    <div className="min-w-0 space-y-6">
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Written Exam Preparation · {ESSAY_BANK.length} High-Probability Prompts
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
          OS Essay Practice &amp; Rubric Checklists
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Since the exact exam essay question is open-ended, practice drafting structured
          responses across every major topic and grade yourself against the key concept
          checkpoints.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTopicFilter('all')}
            className={`rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
              topicFilter === 'all'
                ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500'
            }`}
          >
            All Topics ({ESSAY_BANK.length})
          </button>
          {(Object.keys(TOPIC_LABELS) as TopicId[]).map((t) => {
            const count = ESSAY_BANK.filter((e) => e.topic === t).length;
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTopicFilter(t);
                  const first = ESSAY_BANK.find((e) => e.topic === t);
                  if (first) setActiveId(first.id);
                }}
                className={`rounded-md border px-3 py-1 text-xs font-semibold transition-colors ${
                  topicFilter === t
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500'
                }`}
              >
                {TOPIC_LABELS[t].split(' · ')[0]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Mobile Essay Switcher (< lg) */}
        <div className="min-w-0 lg:hidden">
          <CustomSelect
            id="mobile-essay-select"
            label={`Select Essay Prompt (${filteredEssays.length})`}
            value={activeEssay.id}
            onChange={setActiveId}
            options={filteredEssays.map((essay, idx): CustomSelectOption => ({
              value: essay.id,
              label: `Prompt ${idx + 1}: ${essay.title}`,
              sublabel: `${TOPIC_LABELS[essay.topic].split(' · ')[0]} · ${essay.subtopic}`,
              badge: (drafts[essay.id] || '').trim() ? 'Draft saved' : undefined,
            }))}
          />
        </div>

        {/* Desktop Prompt List */}
        <aside className="hidden min-w-0 space-y-2 lg:col-span-4 lg:block">
          {filteredEssays.map((essay, idx) => {
            const isSelected = essay.id === activeEssay.id;
            const hasDraft = (drafts[essay.id] || '').trim().length > 0;
            const checked = checkedRubrics[essay.id]?.filter(Boolean).length || 0;
            return (
              <button
                key={essay.id}
                type="button"
                onClick={() => setActiveId(essay.id)}
                className={`w-full rounded-lg border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'border-sky-600 bg-white ring-1 ring-sky-600 dark:border-sky-400 dark:bg-slate-900 dark:ring-sky-400'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span>
                    Prompt {idx + 1} · {TOPIC_LABELS[essay.topic].split(' · ')[0]}
                  </span>
                  <span className="font-mono tabular-nums">
                    {checked}/{essay.rubricPoints.length} pts
                  </span>
                </div>
                <div className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  {essay.title}
                </div>
                {hasDraft && (
                  <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    <FileText className="h-3 w-3" />
                    <span>Draft saved</span>
                  </div>
                )}
              </button>
            );
          })}
        </aside>

        {/* Active Essay Workspace */}
        <section className="min-w-0 space-y-4 lg:col-span-8">
          <div className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {TOPIC_LABELS[activeEssay.topic]} · {activeEssay.subtopic}
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
              {activeEssay.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {activeEssay.prompt}
            </p>

            <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Points Your Answer Should Address
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-slate-700 dark:text-slate-300">
                {activeEssay.subquestions.map((sq, i) => (
                  <li key={i}>{sq}</li>
                ))}
              </ul>
            </div>

            {/* Draft Area */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <label
                  htmlFor="essay-draft"
                  className="font-semibold text-slate-800 dark:text-slate-200"
                >
                  Your Essay Draft (Auto-Saved)
                </label>
                <span className="font-mono tabular-nums">{wordCount} words</span>
              </div>
              <textarea
                id="essay-draft"
                rows={8}
                value={currentDraft}
                onChange={(e) => onSaveDraft(activeEssay.id, e.target.value)}
                placeholder="Write a structured response addressing each sub-question clearly..."
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
              />
            </div>

            {/* Self-Check Rubric */}
            <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Self-Check Grading Rubric
                </h3>
                <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
                  {rubricHits} / {activeEssay.rubricPoints.length} points covered
                </span>
              </div>
              <div className="mt-2.5 space-y-2">
                {activeEssay.rubricPoints.map((pt, idx) => {
                  const checked = !!rubricState[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        onToggleRubric(
                          activeEssay.id,
                          idx,
                          activeEssay.rubricPoints.length
                        )
                      }
                      className={`flex w-full items-start gap-2.5 rounded-md border px-3 py-2 text-left text-xs leading-relaxed transition-colors ${
                        checked
                          ? 'border-emerald-300 bg-emerald-50/60 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
                      )}
                      <span>{pt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reveal Model Answer */}
            <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() =>
                  setRevealedIds((p) => ({
                    ...p,
                    [activeEssay.id]: !p[activeEssay.id],
                  }))
                }
                className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
              >
                {isRevealed ? (
                  <>
                    <EyeOff className="h-4 w-4" />
                    <span>Hide Model Essay Answer</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" />
                    <span>Reveal Model Essay Answer</span>
                  </>
                )}
              </button>

              {isRevealed && (
                <div className="mt-4 space-y-3 rounded-md border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Model Exam Answer
                  </div>
                  {activeEssay.modelAnswer.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
