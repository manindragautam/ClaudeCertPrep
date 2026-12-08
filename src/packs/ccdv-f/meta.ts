import type { CertPackMeta } from '../../core/types'

export const ccdvFMeta: CertPackMeta = {
  id: 'ccdv-f',
  code: 'CCDV-F',
  title: 'Claude Certified Developer – Foundations',
  subtitle: 'Updated 8-Domain Exam Blueprint • Python SDK, Agent SDK, MCP & Claude Code',
  provider: 'Anthropic',
  version: 'v1.1 (Refreshed Blueprint)',
  effectiveDate: '2026-12-07',
  status: 'active',
  accentColor: 'amber',
  officialLinks: [
    {
      label: 'Claude Academy Courses',
      url: 'https://academy.claude.com/courses',
    },
    {
      label: 'Partner Path: Claude Developer',
      url: 'https://anthropic-partners.skilljar.com/path/claude-developer',
    },
    {
      label: 'Partner Path: CCDV-F',
      url: 'https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations',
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
