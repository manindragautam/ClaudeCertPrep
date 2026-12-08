export type LanguageMode = 'en' | 'hinglish'

export interface LocalizedText {
  en: string
  hinglish?: string
}

export interface OfficialLink {
  label: string
  url: string
}

export interface ExamConfig {
  totalQuestions: number
  scoredQuestions: number
  unscoredQuestions: number
  durationMinutes: number
  passingScore: number
  maxScore: number
  codeLanguage: string
}

export interface CertPackMeta {
  id: string
  code: string
  title: string
  subtitle: string
  provider: string
  version: string
  effectiveDate: string
  status: 'active' | 'coming_soon'
  accentColor: 'amber' | 'indigo' | 'emerald' | 'rose'
  officialLinks: OfficialLink[]
  examConfig: ExamConfig
}

export interface CodeExample {
  title: string
  language: string
  code: string
  caption?: LocalizedText
}

export interface ComparisonTable {
  headers: string[]
  rows: string[][]
}

export interface StudySection {
  id: string
  title: LocalizedText
  explanation: LocalizedText
  keyPoints?: LocalizedText[]
  codeExample?: CodeExample
  examTrap?: LocalizedText
  comparisonTable?: ComparisonTable
}

export interface Domain {
  id: string
  order: number
  name: string
  shortName: string
  weightPercent: number
  summary: LocalizedText
  academyCourses: OfficialLink[]
  keySkills: LocalizedText[]
  studySections: StudySection[]
}

export type QuestionDifficulty = 'foundational' | 'intermediate' | 'scenario'

export interface QuestionOption {
  id: string
  text: string
}

export interface Question {
  id: string
  domainId: string
  difficulty: QuestionDifficulty
  /** Kept in official English in Exam-Safe Hybrid mode for real-exam readiness */
  questionText: string
  codeSnippet?: {
    language: string
    code: string
  }
  options: QuestionOption[]
  correctOptionId: string
  hint?: LocalizedText
  explanation: LocalizedText
  whyWrongSummary?: LocalizedText
  tags: string[]
}

export interface Flashcard {
  id: string
  domainId: string
  front: string
  frontHint?: LocalizedText
  back: LocalizedText
  codeSnippet?: string
  examTip: LocalizedText
}

export interface CertPack {
  meta: CertPackMeta
  domains: Domain[]
  questions: Question[]
  flashcards: Flashcard[]
}

export interface CertCatalogEntry {
  meta: CertPackMeta
  loadPack: () => Promise<CertPack>
}

export interface QuestionStat {
  attempts: number
  correct: number
  lastCorrect: boolean
  bookmarked: boolean
  lastAnsweredAt: string
}

export type FlashcardConfidence = 'new' | 'review' | 'good' | 'mastered'

export interface MockDomainScore {
  domainId: string
  domainName: string
  weightPercent: number
  correct: number
  total: number
  percent: number
}

export interface MockAttempt {
  id: string
  certId: string
  completedAt: string
  durationSecondsUsed: number
  totalQuestions: number
  scoredQuestions: number
  rawCorrectScored: number
  scaledScore: number
  passed: boolean
  domainBreakdown: MockDomainScore[]
  answers: Record<string, string>
  flaggedIds: string[]
  questionIds: string[]
  unscoredIds: string[]
}

export interface CertProgress {
  readSections: string[]
  questionStats: Record<string, QuestionStat>
  flashcardStatus: Record<string, FlashcardConfidence>
  mockAttempts: MockAttempt[]
}

export interface AppSettings {
  language: LanguageMode
  activeCertId: string
  targetExamDate: string
  showHintsByDefault: boolean
}
