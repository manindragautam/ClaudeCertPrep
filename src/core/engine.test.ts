import { describe, expect, test } from 'bun:test'
import { ccdvFPack } from '../packs/ccdv-f'
import { tText } from './i18n'
import { buildWeightedMockExam, gradeMockExam } from './scoring'
import { validateCertPack } from './storage'

describe('CCDV-F Certification Pack Integrity', () => {
  test('has 8 domains totaling 100% weight', () => {
    expect(ccdvFPack.domains).toHaveLength(8)
    const sum = ccdvFPack.domains.reduce((acc, d) => acc + d.weightPercent, 0)
    expect(sum).toBe(100)
  })

  test('has 84 valid unique questions with Hinglish explanations', () => {
    expect(ccdvFPack.questions).toHaveLength(84)
    const domainIds = new Set(ccdvFPack.domains.map((d) => d.id))
    const seenIds = new Set<string>()

    for (const q of ccdvFPack.questions) {
      expect(seenIds.has(q.id)).toBe(false)
      seenIds.add(q.id)
      expect(domainIds.has(q.domainId)).toBe(true)
      expect(q.options.some((o) => o.id === q.correctOptionId)).toBe(true)
      expect(Boolean(q.explanation.hinglish?.trim())).toBe(true)
    }
  })

  test('has 30 valid unique flashcards with Hinglish backs', () => {
    expect(ccdvFPack.flashcards).toHaveLength(30)
    const domainIds = new Set(ccdvFPack.domains.map((d) => d.id))
    const seenIds = new Set<string>()

    for (const fc of ccdvFPack.flashcards) {
      expect(seenIds.has(fc.id)).toBe(false)
      seenIds.add(fc.id)
      expect(domainIds.has(fc.domainId)).toBe(true)
      expect(Boolean(fc.back.hinglish?.trim())).toBe(true)
    }
  })
})

describe('Exam Engine & Scoring', () => {
  test('builds a 70-question mock exam with 10 unscored trial items', () => {
    const generated = buildWeightedMockExam(ccdvFPack, 70)
    expect(generated.questions).toHaveLength(70)
    expect(generated.unscoredIds).toHaveLength(10)
    expect(generated.durationMinutes).toBe(120)
    const unique = new Set(generated.questions.map((q) => q.id))
    expect(unique.size).toBe(70)
  })

  test('grades scored items only and enforces 720/1000 passing score', () => {
    const generated = buildWeightedMockExam(ccdvFPack, 70)
    const unscoredSet = new Set(generated.unscoredIds)
    const allCorrectAnswers: Record<string, string> = {}

    for (const q of generated.questions) {
      // Answer all scored questions right, but intentionally miss unscored trial questions
      allCorrectAnswers[q.id] = unscoredSet.has(q.id)
        ? 'wrong'
        : q.correctOptionId
    }

    const result = gradeMockExam(
      ccdvFPack,
      generated.questions,
      generated.unscoredIds,
      allCorrectAnswers,
      [],
      3600,
    )

    expect(result.scoredQuestions).toBe(60)
    expect(result.rawCorrectScored).toBe(60)
    expect(result.scaledScore).toBe(1000)
    expect(result.passed).toBe(true)
  })
})

describe('i18n & Custom Pack Validation', () => {
  test('tText resolves English by default, Hinglish when selected, and falls back to English', () => {
    const sample = { en: 'English text', hinglish: 'Hinglish text' }
    expect(tText(sample, 'en')).toBe('English text')
    expect(tText(sample, 'hinglish')).toBe('Hinglish text')
    expect(tText({ en: 'Only English' }, 'hinglish')).toBe('Only English')
  })

  test('validateCertPack validates built-in pack and rejects invalid payloads', () => {
    expect(validateCertPack(ccdvFPack).ok).toBe(true)
    expect(validateCertPack({}).ok).toBe(false)
    expect(validateCertPack({ meta: { id: 'x' } }).ok).toBe(false)
  })
})
