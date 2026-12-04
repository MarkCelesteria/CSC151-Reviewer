export type TopicId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5' | 'ch6' | 'ch7';

export type SchedAlg = 'FCFS' | 'SJF' | 'SRTF' | 'PNP' | 'PP' | 'RR';

export interface ProcessInput {
  id: string;
  at: number;
  bt: number;
  pr: number;
}

export interface SchedOptions {
  alg: SchedAlg;
  q?: number;
  cs?: number;
  lowNumHigh?: boolean;
  rrArrivalFirst?: boolean;
}

export interface GanttSegment {
  p: string;
  s: number;
  e: number;
}

export interface SchedResultRow {
  id: string;
  at: number;
  bt: number;
  pr: number;
  ct: number;
  tat: number;
  wt: number;
  rt: number;
}

export interface SchedEvent {
  t: number;
  text: string;
  why: string;
  queue: string[];
}

export interface SchedResult {
  gantt: GanttSegment[];
  rows: SchedResultRow[];
  avg: {
    tat: number;
    wt: number;
    rt: number;
  };
  busy: number;
  total: number;
  util: number;
  throughput: number;
  events: SchedEvent[];
}

export interface TickSnapshot {
  t: number;
  cpuLabel: string;
  note: string;
  qLeft: number;
  remaining: Record<string, number>;
  arrived: Record<string, boolean>;
  completedAt: Record<string, number | null>;
  queueIds: string[];
  ganttSoFar: GanttSegment[];
}

export interface SchedPresetProblem {
  id: string;
  alg: SchedAlg;
  title: string;
  sourceNote: string;
  focusTip?: string;
  procs: ProcessInput[];
  opt: SchedOptions;
}

export interface CalcDrillProblem {
  id: string;
  kind: 'exp_avg' | 'rr_eff' | 'amdahl' | 'littles_law' | 'util' | 'fork';
  title: string;
  prompt: string;
  expected: number;
  tolerance: number;
  unitLabel: string;
  steps: string[];
}

export interface McqQuestion {
  id: string;
  topic: TopicId;
  subtopic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface EssayPrompt {
  id: string;
  topic: TopicId;
  subtopic: string;
  title: string;
  prompt: string;
  subquestions: string[];
  rubricPoints: string[];
  modelAnswer: string[];
}

export interface LessonBullet {
  term?: string;
  text: string;
}

export interface LessonTable {
  headers: string[];
  rows: string[][];
}

export interface LessonCallout {
  kind: 'info' | 'warn';
  label: string;
  text: string;
}

export interface LessonSection {
  heading: string;
  paragraphs?: string[];
  example?: {
    title: string;
    text: string;
  };
  bullets?: LessonBullet[];
  table?: LessonTable;
  code?: string;
  callout?: LessonCallout;
}

export interface LessonWalkthroughStep {
  tag: string;
  line: string;
  why: string;
  isAnswer?: boolean;
}

export interface LessonLectureItem {
  youtubeId: string;
  url: string;
  channel: string;
  duration: string;
  title: string;
  takeaways: string;
  overview: string;
  sections: { heading: string; points: string[] }[];
  examTakeaway: string;
}

export interface LessonItem {
  id: string;
  number: number;
  topic: TopicId;
  title: string;
  source: string;
  summary: string;
  sections: LessonSection[];
  walkthroughTitle: string;
  walkthroughSteps: LessonWalkthroughStep[];
  schedDemo?: {
    procs: ProcessInput[];
    opt: SchedOptions;
  };
  linkedAlg?: SchedAlg;
  lectures?: LessonLectureItem[];
}

export interface FormulaSection {
  id: string;
  topic: string;
  title: string;
  items: {
    label: string;
    rule: string;
  }[];
}

export interface ComparisonItem {
  id: string;
  topic: TopicId;
  lessonId: string;
  title: string;
  realDifference: string;
  headers: string[];
  rows: string[][];
  examTrap?: string;
}

export interface DirectAnswerQuestion {
  id: string;
  topic: TopicId;
  subtopic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  topic: TopicId;
  category: string;
  definition: string;
  examTip?: string;
  lessonId?: string;
}
