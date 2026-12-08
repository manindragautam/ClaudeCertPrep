import type {
  CertPack,
  CertProgress,
  MockAttempt,
  MockDomainScore,
  Question,
} from './types'

function shuffle<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export interface GeneratedMockExam {
  questions: Question[]
  unscoredIds: string[]
  durationMinutes: number
}

/**
 * Generates a domain-weighted mock exam based on the active CertPack's weights.
 */
export function buildWeightedMockExam(
  pack: CertPack,
  requestedCount: number,
): GeneratedMockExam {
  const availableTotal = pack.questions.length
  const targetCount = Math.min(requestedCount, availableTotal)

  const byDomain = new Map<string, Question[]>()
  for (const domain of pack.domains) {
    byDomain.set(
      domain.id,
      shuffle(pack.questions.filter((q) => q.domainId === domain.id)),
    )
  }

  const selected: Question[] = []
  const usedIds = new Set<string>()

  // Allocate quotas proportionally to each domain's official weightPercent
  const totalWeight = pack.domains.reduce((sum, d) => sum + d.weightPercent, 0) || 100
  for (const domain of pack.domains) {
    const pool = byDomain.get(domain.id) ?? []
    const quota = Math.round((domain.weightPercent / totalWeight) * targetCount)
    for (let i = 0; i < Math.min(quota, pool.length); i++) {
      if (selected.length < targetCount) {
        selected.push(pool[i])
        usedIds.add(pool[i].id)
      }
    }
  }

  // Fill any remaining slots due to rounding
  if (selected.length < targetCount) {
    const remaining = shuffle(pack.questions.filter((q) => !usedIds.has(q.id)))
    for (const q of remaining) {
      if (selected.length >= targetCount) break
      selected.push(q)
      usedIds.add(q.id)
    }
  }

  // Trim if rounding exceeded targetCount
  const finalQuestions = shuffle(selected.slice(0, targetCount))

  // Designate proportional unscored trial items (e.g. 10 out of 70)
  const { totalQuestions, unscoredQuestions, durationMinutes } = pack.meta.examConfig
  const unscoredRatio = totalQuestions > 0 ? unscoredQuestions / totalQuestions : 0
  const unscoredCount =
    targetCount >= totalQuestions
      ? Math.min(unscoredQuestions, finalQuestions.length)
      : Math.round(targetCount * unscoredRatio)

  const unscoredIds = shuffle(finalQuestions)
    .slice(0, unscoredCount)
    .map((q) => q.id)

  const scaledDuration =
    targetCount >= totalQuestions
      ? durationMinutes
      : Math.max(10, Math.round((targetCount / totalQuestions) * durationMinutes))

  return {
    questions: finalQuestions,
    unscoredIds,
    durationMinutes: scaledDuration,
  }
}

export function gradeMockExam(
  pack: CertPack,
  questions: Question[],
  unscoredIds: string[],
  answers: Record<string, string>,
  flaggedIds: string[],
  durationSecondsUsed: number,
): MockAttempt {
  const unscoredSet = new Set(unscoredIds)
  const scoredList = questions.filter((q) => !unscoredSet.has(q.id))
  const scoredDenominator = scoredList.length > 0 ? scoredList.length : questions.length

  const rawCorrectScored = (scoredList.length > 0 ? scoredList : questions).filter(
    (q) => answers[q.id] === q.correctOptionId,
  ).length

  const { maxScore, passingScore } = pack.meta.examConfig
  // Realistic scaled score from 100..maxScore (or 0..maxScore proportional)
  const ratio = scoredDenominator > 0 ? rawCorrectScored / scoredDenominator : 0
  const scaledScore = Math.round(ratio * maxScore)

  const domainBreakdown: MockDomainScore[] = pack.domains.map((domain) => {
    const domainQs = questions.filter((q) => q.domainId === domain.id)
    const correct = domainQs.filter((q) => answers[q.id] === q.correctOptionId).length
    return {
      domainId: domain.id,
      domainName: domain.name,
      weightPercent: domain.weightPercent,
      correct,
      total: domainQs.length,
      percent: domainQs.length > 0 ? Math.round((correct / domainQs.length) * 100) : 0,
    }
  })

  return {
    id: `mock-${Date.now()}`,
    certId: pack.meta.id,
    completedAt: new Date().toISOString(),
    durationSecondsUsed,
    totalQuestions: questions.length,
    scoredQuestions: scoredDenominator,
    rawCorrectScored,
    scaledScore,
    passed: scaledScore >= passingScore,
    domainBreakdown,
    answers,
    flaggedIds,
    questionIds: questions.map((q) => q.id),
    unscoredIds,
  }
}

export interface ReadinessSummary {
  overallPercent: number
  studyPercent: number
  quizPercent: number
  flashcardPercent: number
  domainMastery: Array<{
    domainId: string
    shortName: string
    name: string
    weightPercent: number
    accuracyPercent: number | null
    attemptedCount: number
    totalQuestions: number
    readSectionsCount: number
    totalSectionsCount: number
  }>
}

export function computeReadiness(
  pack: CertPack,
  progress: CertProgress,
): ReadinessSummary {
  const totalSections = pack.domains.reduce((sum, d) => sum + d.studySections.length, 0)
  const readSet = new Set(progress.readSections)
  const readSectionsCount = pack.domains.reduce(
    (sum, d) => sum + d.studySections.filter((s) => readSet.has(s.id)).length,
    0,
  )
  const studyPercent = totalSections > 0 ? Math.round((readSectionsCount / totalSections) * 100) : 0

  const totalFlashcards = pack.flashcards.length
  const masteredOrGood = pack.flashcards.filter((fc) => {
    const st = progress.flashcardStatus[fc.id]
    return st === 'good' || st === 'mastered'
  }).length
  const flashcardPercent =
    totalFlashcards > 0 ? Math.round((masteredOrGood / totalFlashcards) * 100) : 0

  let weightedQuizScore = 0
  let totalAttemptedWeight = 0

  const domainMastery = pack.domains.map((domain) => {
    const domainQs = pack.questions.filter((q) => q.domainId === domain.id)
    const attempted = domainQs.filter((q) => progress.questionStats[q.id]?.attempts > 0)
    const lastCorrectCount = attempted.filter(
      (q) => progress.questionStats[q.id]?.lastCorrect,
    ).length
    const accuracyPercent =
      attempted.length > 0 ? Math.round((lastCorrectCount / attempted.length) * 100) : null

    if (accuracyPercent !== null) {
      const coverage = domainQs.length > 0 ? attempted.length / domainQs.length : 0
      weightedQuizScore += accuracyPercent * Math.min(1, coverage * 1.2) * (domain.weightPercent / 100)
      totalAttemptedWeight += domain.weightPercent / 100
    }

    return {
      domainId: domain.id,
      shortName: domain.shortName,
      name: domain.name,
      weightPercent: domain.weightPercent,
      accuracyPercent,
      attemptedCount: attempted.length,
      totalQuestions: domainQs.length,
      readSectionsCount: domain.studySections.filter((s) => readSet.has(s.id)).length,
      totalSectionsCount: domain.studySections.length,
    }
  })

  const quizPercent =
    totalAttemptedWeight > 0 ? Math.round(weightedQuizScore) : 0

  // Blend 50% weighted quiz mastery + 30% study guide coverage + 20% flashcard mastery
  const overallPercent = Math.min(
    100,
    Math.round(quizPercent * 0.5 + studyPercent * 0.3 + flashcardPercent * 0.2),
  )

  return {
    overallPercent,
    studyPercent,
    quizPercent,
    flashcardPercent,
    domainMastery,
  }
}
