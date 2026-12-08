import type { CertPackMeta } from '../../core/types'

/**
 * Preview/placeholder entry showing zero-architecture-change extensibility.
 * Official path: https://anthropic-partners.skilljar.com/path/claude-certified-developer-professional
 */
export const ccdvPMeta: CertPackMeta = {
  id: 'ccdv-p',
  code: 'CCDV-P',
  title: 'Claude Certified Developer – Professional',
  subtitle: '8-Course Production Track: Reliability, Agent Orchestration, Observability & Fleet Ops',
  provider: 'Anthropic',
  version: 'v1.0 (Template Track)',
  effectiveDate: '2026-12-07',
  status: 'coming_soon',
  accentColor: 'indigo',
  officialLinks: [
    {
      label: 'Partner Path: CCDV-P',
      url: 'https://anthropic-partners.skilljar.com/path/claude-certified-developer-professional',
    },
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
