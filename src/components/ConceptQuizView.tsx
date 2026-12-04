import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Flag,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { DIRECT_ANSWER_BANK } from '../data/directAnswerBank';
import { CHAPTER_META, MCQ_BANK, TOPIC_LABELS } from '../data/mcqBank';
import { McqQuestion, TopicId } from '../types/exam';
import { CustomSelect, CustomSelectOption } from './CustomSelect';

interface ConceptQuizViewProps {
  missedIds: string[];
  initialTopic?: TopicId | 'all';
  initialMode?: 'all' | 'mcq' | 'direct';
  onRecordAttempt: (results: { id: string; correct: boolean; topic: TopicId }[]) => void;
}

interface ShuffledQuestion {
  original: McqQuestion;
  options: string[];
  correctIdx: number;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getBankForType(quizType: 'all' | 'mcq' | 'direct'): McqQuestion[] {
  if (quizType === 'mcq') return MCQ_BANK;
  if (quizType === 'direct') return DIRECT_ANSWER_BANK;
  return [...MCQ_BANK, ...DIRECT_ANSWER_BANK];
}

function buildQuizSet(
  quizType: 'all' | 'mcq' | 'direct',
  topicFilter: TopicId | 'all' | 'missed',
  count: number | 'all',
  missedIds: string[]
): ShuffledQuestion[] {
  const bank = getBankForType(quizType);
  let pool = bank;
  if (topicFilter === 'missed') {
    const missedSet = new Set(missedIds);
    pool = bank.filter((q) => missedSet.has(q.id));
    if (!pool.length) pool = bank;
  } else if (topicFilter !== 'all') {
    pool = bank.filter((q) => q.topic === topicFilter);
  }

  const shuffledPool = shuffleArray(pool);
  const sliced = count === 'all' ? shuffledPool : shuffledPool.slice(0, count);

  return sliced.map((q) => {
    const tagged = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffledOpts = shuffleArray(tagged);
    return {
      original: q,
      options: shuffledOpts.map((o) => o.text),
      correctIdx: shuffledOpts.findIndex((o) => o.isCorrect),
    };
  });
}

export const ConceptQuizView: React.FC<ConceptQuizViewProps> = ({
  missedIds,
  initialTopic = 'all',
  initialMode = 'all',
  onRecordAttempt,
}) => {
  const [quizType, setQuizType] = useState<'all' | 'mcq' | 'direct'>(initialMode);
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all' | 'missed'>(initialTopic);
  const [countLimit, setCountLimit] = useState<number | 'all'>(15);
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [seed, setSeed] = useState(0);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const missedMcqIds = useMemo(
    () => missedIds.filter((id) => !id.startsWith('da-')),
    [missedIds]
  );
  const missedDirectIds = useMemo(
    () => missedIds.filter((id) => id.startsWith('da-')),
    [missedIds]
  );

  const activeBank = useMemo(() => getBankForType(quizType), [quizType]);
  const activeMissedIds =
    quizType === 'mcq' ? missedMcqIds : quizType === 'direct' ? missedDirectIds : missedIds;

  const questions = useMemo(
    () => buildQuizSet(quizType, topicFilter, countLimit, activeMissedIds),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quizType, topicFilter, countLimit, seed]
  );

  const restartQuiz = (
    nextType: 'all' | 'mcq' | 'direct' = quizType,
    nextTopic: TopicId | 'all' | 'missed' = topicFilter,
    nextCount: number | 'all' = countLimit,
    nextMode: 'practice' | 'exam' = mode
  ) => {
    const nextMissed =
      nextType === 'mcq' ? missedMcqIds : nextType === 'direct' ? missedDirectIds : missedIds;
    const resolvedTopic =
      nextTopic === 'missed' && nextMissed.length === 0 ? 'all' : nextTopic;
    setQuizType(nextType);
    setTopicFilter(resolvedTopic);
    setCountLimit(nextCount);
    setMode(nextMode);
    setAnswers({});
    setFlagged({});
    setSubmitted(false);
    setSeed((s) => s + 1);
  };

  const answeredCount = questions.filter((q) => answers[q.original.id] !== undefined).length;

  const scoreSummary = useMemo(() => {
    let correct = 0;
    const byTopic = (Object.keys(TOPIC_LABELS) as TopicId[]).reduce(
      (acc, topicId) => {
        acc[topicId] = { right: 0, total: 0 };
        return acc;
      },
      {} as Record<TopicId, { right: number; total: number }>
    );
    questions.forEach((q) => {
      const t = q.original.topic;
      byTopic[t].total += 1;
      if (answers[q.original.id] === q.correctIdx) {
        correct += 1;
        byTopic[t].right += 1;
      }
    });
    return { correct, total: questions.length, byTopic };
  }, [questions, answers]);

  const handleSelect = (qid: string, optIdx: number) => {
    if (submitted) return;
    if (mode === 'practice' && answers[qid] !== undefined) return;
    const nextAnswers = { ...answers, [qid]: optIdx };
    setAnswers(nextAnswers);

    if (mode === 'practice') {
      const q = questions.find((item) => item.original.id === qid);
      if (q) {
        onRecordAttempt([
          {
            id: qid,
            correct: optIdx === q.correctIdx,
            topic: q.original.topic,
          },
        ]);
      }
    }
  };

  const handleSubmitExam = () => {
    setSubmitted(true);
    const attemptList = questions.map((q) => ({
      id: q.original.id,
      correct: answers[q.original.id] === q.correctIdx,
      topic: q.original.topic,
    }));
    onRecordAttempt(attemptList);
  };

  const letters = ['A', 'B', 'C', 'D'];
  const totalAllCount = MCQ_BANK.length + DIRECT_ANSWER_BANK.length;

  return (
    <div className="min-w-0 space-y-6">
      {/* Header & Controls */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Concept Mastery · {totalAllCount} Multiple-Choice Questions (Chapters 1–7)
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
              {quizType === 'all'
                ? 'All Quizzes (Concept + Direct ID)'
                : quizType === 'mcq'
                  ? 'Close-Distractor Concept Quiz'
                  : 'Direct Identification Multiple Choice'}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {quizType === 'all'
                ? `Combined shuffle of all ${MCQ_BANK.length} scenario MCQs and ${DIRECT_ANSWER_BANK.length} concise "What is this?" direct-identification questions across Chapters 1–7.`
                : quizType === 'mcq'
                  ? 'Options are balanced in length and closely grouped around adjacent concepts so correct answers cannot be guessed by phrasing or detail.'
                  : 'Concise "What is this?" multiple-choice questions targeting exact textbook terms, states, APIs, and hardware primitives across Chapters 1–7.'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => restartQuiz()}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Shuffle className="h-4 w-4" />
              <span>Reshuffle Set</span>
            </button>
          </div>
        </div>

        {/* Question Format Switcher */}
        <div className="mt-4">
          <div className="grid w-full grid-cols-1 gap-1 rounded-md border border-slate-300 bg-slate-100 p-0.5 sm:inline-flex sm:w-auto dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => restartQuiz('all', topicFilter, countLimit, mode)}
              className={`shrink-0 whitespace-nowrap rounded px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                quizType === 'all'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
              }`}
            >
              All Quizzes ({totalAllCount})
            </button>
            <button
              type="button"
              onClick={() => restartQuiz('mcq', topicFilter, countLimit, mode)}
              className={`shrink-0 whitespace-nowrap rounded px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                quizType === 'mcq'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
              }`}
            >
              Concept MCQs ({MCQ_BANK.length})
            </button>
            <button
              type="button"
              onClick={() => restartQuiz('direct', topicFilter, countLimit, mode)}
              className={`shrink-0 whitespace-nowrap rounded px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                quizType === 'direct'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
              }`}
            >
              Direct ID ({DIRECT_ANSWER_BANK.length})
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <CustomSelect
            label="Chapter Scope"
            value={topicFilter}
            onChange={(val) =>
              restartQuiz(quizType, val as TopicId | 'all' | 'missed', countLimit, mode)
            }
            options={[
              {
                value: 'all',
                label: 'All Chapters (1–7)',
                meta: `${activeBank.length} MCQs`,
              },
              ...(Object.keys(TOPIC_LABELS) as TopicId[]).map(
                (t): CustomSelectOption => ({
                  value: t,
                  group: `${CHAPTER_META[t].unitShort} · ${CHAPTER_META[t].unitTitle}`,
                  label: CHAPTER_META[t].chapterTitle,
                  sublabel: `${CHAPTER_META[t].unitShort} · ${CHAPTER_META[t].unitTitle}`,
                  meta: `${activeBank.filter((q) => q.topic === t).length}`,
                })
              ),
              ...(activeMissedIds.length > 0
                ? [
                    {
                      value: 'missed',
                      label: 'Missed Questions Only',
                      meta: `${activeMissedIds.length}`,
                    },
                  ]
                : []),
            ]}
          />

          <CustomSelect
            label="Question Count"
            value={String(countLimit)}
            onChange={(val) => {
              const parsed = val === 'all' ? 'all' : Number(val);
              restartQuiz(quizType, topicFilter, parsed, mode);
            }}
            options={[
              { value: '10', label: '10 Questions', meta: 'Quick' },
              { value: '15', label: '15 Questions', meta: 'Standard' },
              { value: '25', label: '25 Questions', meta: 'Focused' },
              { value: '35', label: '35 Questions', meta: 'Extended' },
              { value: '50', label: '50 Questions', meta: 'Marathon' },
              { value: 'all', label: 'All Matching Questions', meta: 'Full' },
            ]}
          />

          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Feedback Mode
            </label>
            <div className="grid grid-cols-2 rounded-lg border border-slate-300 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => restartQuiz(quizType, topicFilter, countLimit, 'practice')}
                className={`whitespace-nowrap rounded-md px-2.5 py-2 text-xs font-semibold transition-colors ${
                  mode === 'practice'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                Immediate Check
              </button>
              <button
                type="button"
                onClick={() => restartQuiz(quizType, topicFilter, countLimit, 'exam')}
                className={`whitespace-nowrap rounded-md px-2.5 py-2 text-xs font-semibold transition-colors ${
                  mode === 'exam'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                Exam (Grade at End)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Live Progress Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-700 tabular-nums dark:text-slate-300">
          <span>
            Answered:{' '}
            <strong className="text-slate-900 dark:text-slate-100">{answeredCount}</strong> /{' '}
            {questions.length}
          </span>
          {(mode === 'practice' || submitted) && (
            <>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span>
                Score:{' '}
                <strong className="text-slate-900 dark:text-slate-100">
                  {scoreSummary.correct}/{mode === 'practice' ? answeredCount || 0 : questions.length}
                </strong>
              </span>
            </>
          )}
        </div>

        {mode === 'exam' && !submitted && (
          <button
            type="button"
            onClick={handleSubmitExam}
            className="shrink-0 whitespace-nowrap rounded-md bg-sky-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
          >
            Submit &amp; Grade Quiz
          </button>
        )}
        {submitted && (
          <button
            type="button"
            onClick={() => restartQuiz()}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-slate-900 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Try New Set</span>
          </button>
        )}
      </div>

      {/* Exam Final Score Report */}
      {submitted && (
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                Quiz Score Report
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Review explanations below for any missed questions.
              </p>
            </div>
            <div className="text-right tabular-nums">
              <div className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                {Math.round((scoreSummary.correct / Math.max(1, scoreSummary.total)) * 100)}%
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {scoreSummary.correct} of {scoreSummary.total} correct
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {(Object.keys(TOPIC_LABELS) as TopicId[]).map((t) => {
              const stat = scoreSummary.byTopic[t];
              if (stat.total === 0) return null;
              const pct = Math.round((stat.right / stat.total) * 100);
              return (
                <div
                  key={t}
                  className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <div className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
                    {CHAPTER_META[t].unitShort}
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {CHAPTER_META[t].chapterTitle}
                  </div>
                  <div className="mt-1 flex items-baseline justify-between tabular-nums">
                    <span className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {stat.right}/{stat.total}
                    </span>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Question List */}
      <div className="space-y-4">
        {questions.map((item, idx) => {
          const q = item.original;
          const selected = answers[q.id];
          const isRevealed =
            submitted || (mode === 'practice' && selected !== undefined);
          const isCorrect = selected === item.correctIdx;

          return (
            <article
              key={q.id}
              className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex flex-wrap items-center gap-2 font-medium">
                  <span className="font-mono font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                    Q{idx + 1}
                  </span>
                  <span>·</span>
                  <span>{TOPIC_LABELS[q.topic]}</span>
                  <span>·</span>
                  <span className="text-slate-600 dark:text-slate-300">{q.subtopic}</span>
                  {quizType === 'all' && (
                    <>
                      <span>·</span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {q.id.startsWith('da-') ? 'Direct ID' : 'Concept'}
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {isRevealed && (
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        selected === undefined
                          ? 'text-amber-700 dark:text-amber-400'
                          : isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {selected === undefined ? (
                        <>
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>Unanswered</span>
                        </>
                      ) : isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Correct</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Incorrect</span>
                        </>
                      )}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs transition-colors ${
                      flagged[q.id]
                        ? 'bg-amber-50 font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300'
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" />
                    <span>{flagged[q.id] ? 'Flagged' : 'Flag'}</span>
                  </button>
                </div>
              </div>

              <h3 className="mt-2.5 break-words text-base font-semibold leading-snug text-slate-900 dark:text-slate-100">
                {q.question}
              </h3>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {item.options.map((optText, oIdx) => {
                  const isChosen = selected === oIdx;
                  const isRightOpt = oIdx === item.correctIdx;

                  let styleClass =
                    'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-slate-400 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800';
                  let statusLabel = '';

                  if (isRevealed) {
                    if (isRightOpt) {
                      styleClass =
                        'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200';
                      statusLabel = '✓ Answer';
                    } else if (isChosen && !isRightOpt) {
                      styleClass =
                        'border-red-400 bg-red-50/70 text-red-950 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200';
                      statusLabel = '✕ Your pick';
                    } else {
                      styleClass =
                        'border-slate-200 bg-slate-50/40 text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500';
                    }
                  } else if (isChosen) {
                    styleClass =
                      'border-sky-600 bg-sky-50/80 text-slate-950 ring-1 ring-sky-600 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-100 dark:ring-sky-400';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      disabled={isRevealed}
                      onClick={() => handleSelect(q.id, oIdx)}
                      className={`flex min-w-0 items-start justify-between gap-2.5 rounded-md border px-3.5 py-2.5 text-left text-sm transition-colors ${styleClass}`}
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-2.5">
                        <span className="mt-0.5 shrink-0 font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                          {letters[oIdx]}.
                        </span>
                        <span className="min-w-0 break-words leading-snug">{optText}</span>
                      </div>
                      {statusLabel && (
                        <span
                          className={`shrink-0 text-xs font-semibold ${
                            isRightOpt
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-red-700 dark:text-red-400'
                          }`}
                        >
                          {statusLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {isRevealed && (
                <div className="mt-3.5 border-t border-slate-100 pt-3 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">Why: </span>
                  {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {mode === 'exam' && !submitted && questions.length > 0 && (
        <div className="flex justify-end border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={handleSubmitExam}
            className="shrink-0 whitespace-nowrap rounded-md bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 dark:hover:bg-sky-500"
          >
            Submit &amp; Grade All {questions.length} Questions
          </button>
        </div>
      )}
    </div>
  );
};
