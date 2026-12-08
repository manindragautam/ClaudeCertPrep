import type { CertPackMeta } from '../../core/types'

export const ccdvFMeta: CertPackMeta = {
  id: 'ccdv-f',
  code: 'CCDV-F',
  title: 'Claude Certified Developer – Foundations',
  subtitle: 'Official Dec 7, 2026 Blueprint (v1.1) • Python SDK, Agent SDK, MCP & Claude Code',
  provider: 'Anthropic',
  version: 'v1.1 (Effective Dec 7, 2026)',
  effectiveDate: '2026-12-07',
  status: 'active',
  accentColor: 'amber',
  officialLinks: [
    {
      label: 'Official Exam Guide PDF (v1.1 · Dec 7, 2026)',
      url: 'https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf',
    },
    {
      label: 'Certification Exam Page (CCDV-F)',
      url: 'https://anthropic-partners.skilljar.com/claude-certified-developer-foundations-certification',
    },
    {
      label: 'Partner Path: CCDV-F Prep Course',
      url: 'https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations',
    },
    {
      label: 'Partner Path: Claude Developer',
      url: 'https://anthropic-partners.skilljar.com/path/claude-developer',
    },
    {
      label: 'Claude Academy Courses Catalog',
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
