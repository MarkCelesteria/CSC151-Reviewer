import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Eye, EyeOff, Search } from 'lucide-react';
import { GLOSSARY_BANK } from '../data/glossaryBank';
import { CHAPTER_META } from '../data/mcqBank';
import { TopicId } from '../types/exam';

interface GlossaryViewProps {
  onOpenLesson: (lessonId: string) => void;
}

const TOPIC_ORDER: TopicId[] = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7'];

function normalizeFirstLetter(term: string): string {
  const clean = term.replace(/^[^A-Za-z0-9]+/, '');
  const ch = clean.charAt(0).toUpperCase();
  return /[A-Z]/.test(ch) ? ch : '#';
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({ onOpenLesson }) => {
  const [topicFilter, setTopicFilter] = useState<TopicId | 'all'>('all');
  const [sortMode, setSortMode] = useState<'alpha' | 'chapter'>('chapter');
  const [letterFilter, setLetterFilter] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [recallMode, setRecallMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    GLOSSARY_BANK.forEach((item) => {
      if (topicFilter === 'all' || item.topic === topicFilter) {
        set.add(normalizeFirstLetter(item.term));
      }
    });
    return Array.from(set).sort();
  }, [topicFilter]);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = GLOSSARY_BANK.filter((item) => {
      if (topicFilter !== 'all' && item.topic !== topicFilter) return false;
      if (letterFilter !== 'ALL' && normalizeFirstLetter(item.term) !== letterFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        (item.examTip?.toLowerCase().includes(q) ?? false)
      );
    });

    if (sortMode === 'alpha') {
      return [...list].sort((a, b) => a.term.localeCompare(b.term));
    }
    const orderIdx: Record<TopicId, number> = {
      ch1: 0,
      ch2: 1,
      ch3: 2,
      ch4: 3,
      ch5: 4,
      ch6: 5,
      ch7: 6,
    };
    return [...list].sort((a, b) => {
      const diff = orderIdx[a.topic] - orderIdx[b.topic];
      return diff !== 0 ? diff : a.term.localeCompare(b.term);
    });
  }, [topicFilter, letterFilter, query, sortMode]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-w-0 space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Complete Key Terms Directory · Topics 1, 2.1, 2.2 &amp; 3 (Units 1–3) · Chapters 1–7
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
              Operating Systems Key Terms Glossary
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              All {GLOSSARY_BANK.length} essential textbook and lecture key terms from Chapters
              1–7, filterable by Topic/Unit, keyword, or letter—plus an optional recall toggle to
              test definitions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setRecallMode((r) => !r);
                setRevealedIds({});
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                recallMode
                  ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {recallMode ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Show All Definitions</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Self-Test (Hide Definitions)</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-2 rounded-md border border-slate-300 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setSortMode('chapter')}
                className={`whitespace-nowrap rounded px-2.5 py-1.5 transition-colors ${
                  sortMode === 'chapter'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                By Chapter
              </button>
              <button
                type="button"
                onClick={() => setSortMode('alpha')}
                className={`whitespace-nowrap rounded px-2.5 py-1.5 transition-colors ${
                  sortMode === 'alpha'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100'
                }`}
              >
                A–Z
              </button>
            </div>
          </div>
        </div>

        {/* Chapter/Topic Filters + Search */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setTopicFilter('all');
                setLetterFilter('ALL');
              }}
              className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                topicFilter === 'all'
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500'
              }`}
            >
              All Chapters ({GLOSSARY_BANK.length})
            </button>
            {TOPIC_ORDER.map((t) => {
              const cnt = GLOSSARY_BANK.filter((item) => item.topic === t).length;
              const meta = CHAPTER_META[t];
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTopicFilter(t);
                    setLetterFilter('ALL');
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    topicFilter === t
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-500'
                  }`}
                >
                  {meta.chapterShort} · {meta.unitShort.replace(' · ', ' / ')} ({cnt})
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search key term, concept, or tip..."
              className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
            />
          </div>
        </div>

        {/* Alphabet Filter Strip */}
        <div className="mt-3 flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setLetterFilter('ALL')}
            className={`rounded px-2 py-1 text-xs font-semibold transition-colors ${
              letterFilter === 'ALL'
                ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-950'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
            }`}
          >
            All Letters
          </button>
          {availableLetters.map((ltr) => (
            <button
              key={ltr}
              type="button"
              onClick={() => setLetterFilter(ltr)}
              className={`rounded px-2 py-1 font-mono text-xs font-semibold transition-colors ${
                letterFilter === ltr
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
              }`}
            >
              {ltr}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums dark:text-slate-400">
        <span>
          Showing <strong className="text-slate-800 dark:text-slate-200">{filteredTerms.length}</strong>{' '}
          {filteredTerms.length === 1 ? 'key term' : 'key terms'}
        </span>
        {(query || topicFilter !== 'all' || letterFilter !== 'ALL') && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTopicFilter('all');
              setLetterFilter('ALL');
            }}
            className="font-semibold text-sky-700 hover:underline dark:text-sky-400"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Glossary Cards */}
      {filteredTerms.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          No key terms match your current search or filters.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredTerms.map((item) => {
            const meta = CHAPTER_META[item.topic];
            const isHidden = recallMode && !revealedIds[item.id];

            return (
              <article
                key={item.id}
                className="flex min-w-0 flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium">
                      {meta.unitShort} · {meta.chapterShort} · {item.category}
                    </span>
                    {item.lessonId && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(item.lessonId!)}
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-sky-700 hover:underline dark:text-sky-400"
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>Lesson</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  <h2 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-900 dark:text-slate-50">
                    {item.term}
                  </h2>

                  {isHidden ? (
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-600 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Reveal Definition</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {item.definition}
                      </p>

                      {item.examTip && (
                        <div className="mt-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
                          <strong className="font-semibold text-slate-900 dark:text-slate-100">
                            Exam Note:{' '}
                          </strong>
                          {item.examTip}
                        </div>
                      )}

                      {recallMode && (
                        <button
                          type="button"
                          onClick={() => toggleReveal(item.id)}
                          className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                        >
                          <EyeOff className="h-3 w-3" />
                          <span>Hide again</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
