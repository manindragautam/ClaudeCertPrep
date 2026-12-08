import type { CertPackMeta } from '../../core/types'

/**
 * Preview/placeholder entry showing zero-architecture-change extensibility.
 * When you're ready to prep for CCDV-P, fill in domains/questions/flashcards
 * under src/packs/ccdv-p/ and switch status to 'active'.
 */
export const ccdvPMeta: CertPackMeta = {
  id: 'ccdv-p',
  code: 'CCDV-P',
  title: 'Claude Certified Developer – Professional',
  subtitle: 'Production Multi-Agent Systems at Scale • Ready for Future Content Pack',
  provider: 'Anthropic',
  version: 'v1.0 (Template Track)',
  effectiveDate: '2026-12-07',
  status: 'coming_soon',
  accentColor: 'indigo',
  officialLinks: [
    {
      label: 'Claude Academy Courses',
      url: 'https://academy.claude.com/courses',
    },
  ],
  examConfig: {
    totalQuestions: 70,
    scoredQuestions: 60,
    unscoredQuestions: 10,
    durationMinutes: 120,
    passingScore: 720,
    maxScore: 1000,
    codeLanguage: 'python',
  },
}
