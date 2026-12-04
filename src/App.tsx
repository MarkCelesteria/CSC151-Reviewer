import { useEffect, useState } from 'react';
import { ConceptQuizView } from './components/ConceptQuizView';
import { EssayPracticeView } from './components/EssayPracticeView';
import { FormulaSheetView } from './components/FormulaSheetView';
import { GlossaryView } from './components/GlossaryView';
import { Header, NavSection } from './components/Header';
import { LessonsView } from './components/LessonsView';
import { MockExamView } from './components/MockExamView';
import { OverviewView } from './components/OverviewView';
import { SchedulingPracticeView } from './components/SchedulingPracticeView';
import { SchedAlg, TopicId } from './types/exam';

interface PersistedProgress {
  reviewedLessonIds: string[];
  mcqResults: Record<string, boolean>;
  directResults: Record<string, boolean>;
  solvedSchedIds: string[];
  essayDrafts: Record<string, string>;
  essayRubrics: Record<string, boolean[]>;
}

const STORAGE_KEY = 'csc155-exam-prep-ch1-5-v1';
const THEME_STORAGE_KEY = 'csc155-theme';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function loadProgress(): PersistedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
      return {
        reviewedLessonIds: Array.isArray(parsed.reviewedLessonIds)
          ? parsed.reviewedLessonIds
          : [],
        mcqResults: parsed.mcqResults || {},
        directResults: parsed.directResults || {},
        solvedSchedIds: Array.isArray(parsed.solvedSchedIds) ? parsed.solvedSchedIds : [],
        essayDrafts: parsed.essayDrafts || {},
        essayRubrics: parsed.essayRubrics || {},
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    reviewedLessonIds: [],
    mcqResults: {},
    directResults: {},
    solvedSchedIds: [],
    essayDrafts: {},
    essayRubrics: {},
  };
}

export default function App() {
  const [section, setSection] = useState<NavSection>('overview');
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [progress, setProgress] = useState<PersistedProgress>(loadProgress);
  const [quizTopic, setQuizTopic] = useState<TopicId | 'all'>('all');
  const [quizMode, setQuizMode] = useState<'all' | 'mcq' | 'direct'>('all');
  const [targetLessonId, setTargetLessonId] = useState<string | undefined>(undefined);
  const [schedAlg, setSchedAlg] = useState<SchedAlg>('FCFS');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota errors
    }
  }, [progress]);

  const handleNavigate = (next: NavSection) => {
    if (next === 'quiz') {
      setQuizTopic('all');
      setQuizMode('all');
    }
    if (next !== 'lessons') {
      setTargetLessonId(undefined);
    }
    setSection(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDirectDrill = () => {
    setQuizTopic('all');
    setQuizMode('direct');
    setSection('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (lessonId: string) => {
    setTargetLessonId(lessonId);
    setSection('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLessonReviewed = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.reviewedLessonIds.includes(lessonId);
      return {
        ...prev,
        reviewedLessonIds: exists
          ? prev.reviewedLessonIds.filter((id) => id !== lessonId)
          : [...prev.reviewedLessonIds, lessonId],
      };
    });
  };

  const handlePracticeTopicQuiz = (topic: TopicId) => {
    setQuizTopic(topic);
    setQuizMode('all');
    setSection('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeSchedulingAlg = (alg: SchedAlg) => {
    setSchedAlg(alg);
    setSection('scheduling');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordQuizAttempt = (
    results: { id: string; correct: boolean; topic: TopicId }[]
  ) => {
    setProgress((prev) => {
      const nextMcq = { ...prev.mcqResults };
      const nextDirect = { ...prev.directResults };
      results.forEach((r) => {
        if (r.id.startsWith('da-')) {
          nextDirect[r.id] = r.correct;
        } else {
          nextMcq[r.id] = r.correct;
        }
      });
      return { ...prev, mcqResults: nextMcq, directResults: nextDirect };
    });
  };

  const handleMarkProblemSolved = (problemId: string) => {
    setProgress((prev) => {
      if (prev.solvedSchedIds.includes(problemId)) return prev;
      return {
        ...prev,
        solvedSchedIds: [...prev.solvedSchedIds, problemId],
      };
    });
  };

  const handleSaveDraft = (essayId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      essayDrafts: { ...prev.essayDrafts, [essayId]: text },
    }));
  };

  const handleToggleRubric = (
    essayId: string,
    pointIndex: number,
    totalPoints: number
  ) => {
    setProgress((prev) => {
      const existing =
        prev.essayRubrics[essayId] || Array(totalPoints).fill(false);
      const next = [...existing];
      next[pointIndex] = !next[pointIndex];
      return {
        ...prev,
        essayRubrics: { ...prev.essayRubrics, [essayId]: next },
      };
    });
  };

  const mcqValues = Object.values(progress.mcqResults);
  const mcqStats = {
    attempted: mcqValues.length,
    correct: mcqValues.filter(Boolean).length,
  };
  const missedMcqIds = Object.entries(progress.mcqResults)
    .filter(([, ok]) => !ok)
    .map(([id]) => id);
  const missedDirectIds = Object.entries(progress.directResults)
    .filter(([, ok]) => !ok)
    .map(([id]) => id);
  const missedIds = [...missedMcqIds, ...missedDirectIds];

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors duration-150 dark:bg-slate-950 dark:text-slate-100">
      <Header
        active={section}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main className="mx-auto w-full min-w-0 max-w-6xl px-3 py-5 sm:px-6 sm:py-8">
        {section === 'overview' && (
          <OverviewView
            reviewedLessonIds={progress.reviewedLessonIds}
            mcqStats={mcqStats}
            missedCount={missedMcqIds.length}
            directStats={{
              attempted: Object.keys(progress.directResults).length,
              correct: Object.values(progress.directResults).filter(Boolean).length,
            }}
            solvedSchedIds={progress.solvedSchedIds}
            essayDrafts={progress.essayDrafts}
            onNavigate={handleNavigate}
            onOpenDirectDrill={handleOpenDirectDrill}
          />
        )}

        {section === 'lessons' && (
          <LessonsView
            reviewedIds={progress.reviewedLessonIds}
            initialLessonId={targetLessonId}
            onToggleReviewed={handleToggleLessonReviewed}
            onPracticeTopicQuiz={handlePracticeTopicQuiz}
            onPracticeSchedulingAlg={handlePracticeSchedulingAlg}
          />
        )}

        {section === 'quiz' && (
          <ConceptQuizView
            key={`quiz-${quizTopic}-${quizMode}`}
            missedIds={missedIds}
            initialTopic={quizTopic}
            initialMode={quizMode}
            onRecordAttempt={handleRecordQuizAttempt}
          />
        )}

        {section === 'scheduling' && (
          <SchedulingPracticeView
            key={`sched-${schedAlg}`}
            solvedProblemIds={progress.solvedSchedIds}
            initialAlg={schedAlg}
            onMarkProblemSolved={handleMarkProblemSolved}
          />
        )}

        {section === 'essay' && (
          <EssayPracticeView
            drafts={progress.essayDrafts}
            checkedRubrics={progress.essayRubrics}
            onSaveDraft={handleSaveDraft}
            onToggleRubric={handleToggleRubric}
          />
        )}

        {section === 'glossary' && <GlossaryView onOpenLesson={handleOpenLesson} />}

        {section === 'formulas' && <FormulaSheetView />}

        {section === 'mock' && (
          <MockExamView onRecordMcqAttempt={handleRecordQuizAttempt} />
        )}
      </main>
    </div>
  );
}
