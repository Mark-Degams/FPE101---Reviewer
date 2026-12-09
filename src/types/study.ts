export type ModuleId = 3 | 4 | 5;

export type NavTab =
  | 'overview'
  | 'lessons'
  | 'quizzes'
  | 'essays'
  | 'glossary'
  | 'quicksheet'
  | 'mockexam';

export type DiagramId =
  | 'conflict-emergence'
  | 'causes-emergence-spiral'
  | 'conflict-vs-violence'
  | 'levels-and-power'
  | 'oppression-and-nonviolence'
  | 'abc-triangle'
  | 'conflict-tree'
  | 'mindanao-timeline'
  | 'violence-triangle'
  | 'extremism-drivers'
  | 'thomas-kilmann'
  | 'castro-galace-axes'
  | 'communication-dialogue'
  | 'three-steps-dialogue'
  | 'active-listening'
  | 'mediation-roadmap'
  | 'traditional-mindanao-adr'
  | 'lederach-transformation'
  | 'miall-expanded-triangle'
  | 'healing-spiral'
  | 'humility-closure';

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ComparisonTable;
}

export interface ExtraDiagram {
  diagramId: DiagramId;
  caption: string;
}

export interface Lesson {
  id: string;
  moduleId: ModuleId;
  moduleTitle: string;
  lessonNumber: number;
  title: string;
  sourcePages: string;
  readMinutes: number;
  objectives: string[];
  summaryLead: string;
  diagramId: DiagramId;
  diagramCaption: string;
  extraDiagrams?: ExtraDiagram[];
  sections: LessonSection[];
  concreteExamples: string[];
  examTraps: string[];
  examFocus: string[];
  keyTakeaways: string[];
  references: string[];
}

export interface QuizQuestion {
  id: string;
  moduleId: ModuleId;
  lessonId: string;
  type: 'mcq' | 'direct';
  topic: string;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  canonicalAnswer?: string;
  explanation: string;
}


export interface RubricCriterion {
  id: string;
  label: string;
  maxPoints: number;
  description: string;
}

export interface EssayPrompt {
  id: string;
  moduleId: ModuleId;
  title: string;
  prompt: string;
  targetWords: number;
  rubric: RubricCriterion[];
  modelAnswer: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  moduleId: ModuleId;
  lessonId: string;
  category: string;
  definition: string;
  contextNote?: string;
}

export interface MockExamResult {
  id: string;
  timestamp: number;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  timeUsedSeconds: number;
  byModule: Record<ModuleId, { total: number; correct: number }>;
}

export interface StudyProgress {
  reviewedLessons: string[];
  quizAnswers: Record<string, { isCorrect: boolean; userAnswer: string }>;
  missedQuestionIds: string[];
  essayDrafts: Record<string, string>;
  essayRubrics: Record<string, string[]>;
  mockExamHistory: MockExamResult[];
}
