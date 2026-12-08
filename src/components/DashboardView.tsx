import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Flame,
  Layers,
  Target,
  Trophy,
} from 'lucide-react'
import { tText } from '../core/i18n'
import { computeReadiness } from '../core/scoring'
import type { CertPack, CertProgress, LanguageMode } from '../core/types'
import type { NavTab } from './Layout'

interface DashboardViewProps {
  pack: CertPack
  progress: CertProgress
  language: LanguageMode
  targetExamDate: string
  onNavigate: (tab: NavTab, domainId?: string) => void
}

export function DashboardView({
  pack,
  progress,
  language,
  targetExamDate,
  onNavigate,
}: DashboardViewProps) {
  const readiness = computeReadiness(pack, progress)
  const latestMock = progress.mockAttempts[0]
  const bestMock = progress.mockAttempts.reduce<number | null>(
    (best, a) => (best === null || a.scaledScore > best ? a.scaledScore : best),
    null,
  )

  const weakDomains = readiness.domainMastery
    .filter((d) => d.accuracyPercent !== null && d.accuracyPercent < 75)
    .sort((a, b) => (a.accuracyPercent ?? 0) - (b.accuracyPercent ?? 0))

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-orange-50/40 p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
              <span>{pack.meta.code}</span>
              <span>•</span>
              <span>{pack.meta.version}</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              {pack.meta.title}
            </h1>
            <p className="max-w-2xl text-sm text-slate-600">
              {language === 'hinglish'
                ? `Target exam date: ${targetExamDate}. Naye 8-domain syllabus aur Python SDK + Agent SDK + MCP + Claude Code ke hisaab se tayyari karein.`
                : `${pack.meta.subtitle}. Target exam date: ${targetExamDate}.`}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('mock')}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800"
              >
                <ClipboardCheck className="h-4 w-4 text-amber-400" />
                <span>Start Timed Mock ({pack.meta.examConfig.totalQuestions} Qs)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Topic Practice</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('study')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <BookOpen className="h-4 w-4 text-amber-600" />
                <span>Read Study Guides</span>
              </button>
            </div>
          </div>

          {/* Readiness Gauge Card */}
          <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-amber-200 bg-white px-7 py-5 text-center shadow-xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Readiness Score
            </div>
            <div className="mt-1 text-4xl font-black text-slate-900">
              {readiness.overallPercent}%
            </div>
            <div className="mt-1 text-xs text-slate-500">
              Pass target: {pack.meta.examConfig.passingScore}/{pack.meta.examConfig.maxScore}
            </div>
            {bestMock !== null && (
              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                <Trophy className="h-3 w-3" /> Best Mock: {bestMock}/{pack.meta.examConfig.maxScore}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Metrics Row */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Study Coverage
            </span>
            <BookOpen className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {readiness.studyPercent}%
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {progress.readSections.length} of{' '}
            {pack.domains.reduce((s, d) => s + d.studySections.length, 0)} sections marked read
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Practice Accuracy
            </span>
            <Target className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {Object.keys(progress.questionStats).length} / {pack.questions.length}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Weighted quiz score: {readiness.quizPercent}%
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Flashcards Mastered
            </span>
            <Layers className="h-4 w-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">
            {readiness.flashcardPercent}%
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {pack.flashcards.length} high-yield cards available
          </p>
        </div>
      </section>

      {/* Weak Areas Alert if any */}
      {weakDomains.length > 0 && (
        <section className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Flame className="h-5 w-5 text-rose-600" />
              <div className="text-sm">
                <span className="font-bold text-rose-950">Focus Areas (&lt;75%): </span>
                <span className="text-rose-900">
                  {weakDomains
                    .map((d) => `${d.shortName} (${d.accuracyPercent}%)`)
                    .join(', ')}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('practice', weakDomains[0].domainId)}
              className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
            >
              Drill Weakest Domain <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* 8-Domain Mastery Grid */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Exam Syllabus Breakdown ({pack.domains.length} Domains)
            </h2>
            <p className="text-xs text-slate-500">
              {language === 'hinglish'
                ? 'Har domain ke weight % ke hisaab se study notes ya practice quiz directly kholein.'
                : 'Click any domain to jump straight into study notes or targeted practice questions.'}
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {readiness.domainMastery.map((dom) => {
            const fullDomain = pack.domains.find((d) => d.id === dom.domainId)
            return (
              <div
                key={dom.domainId}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-4 transition hover:border-amber-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">{dom.name}</span>
                    <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                      {dom.weightPercent}% weight
                    </span>
                  </div>
                  {fullDomain && (
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                      {tText(fullDomain.summary, language)}
                    </p>
                  )}
                </div>

                <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      Study: {dom.readSectionsCount}/{dom.totalSectionsCount} • Quiz:{' '}
                      {dom.attemptedCount}/{dom.totalQuestions}
                    </span>
                    <span className="font-semibold text-slate-800">
                      {dom.accuracyPercent !== null ? `${dom.accuracyPercent}% acc` : 'Not tested'}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-amber-500 transition-all"
                      style={{
                        width: `${dom.accuracyPercent ?? Math.round((dom.readSectionsCount / Math.max(1, dom.totalSectionsCount)) * 40)}%`,
                      }}
                    />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('study', dom.domainId)}
                      className="flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Study Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('practice', dom.domainId)}
                      className="flex-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      Practice ({dom.totalQuestions})
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Recent Mock History + Official Resources */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">Recent Mock Exams</h2>
          {progress.mockAttempts.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              {language === 'hinglish'
                ? 'Abhi tak koi mock exam attempt nahi hua. Quick 15-Q drill ya full 70-Q simulation try karein!'
                : 'No mock exams completed yet. Try a 15-question sprint or full 70-question simulation.'}
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {progress.mockAttempts.slice(0, 5).map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900">
                      {attempt.scaledScore} / {pack.meta.examConfig.maxScore}{' '}
                      <span
                        className={`ml-1.5 rounded-full px-2 py-0.5 text-[11px] ${
                          attempt.passed
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {attempt.passed ? 'PASS' : 'NEEDS WORK'}
                      </span>
                    </div>
                    <div className="mt-0.5 text-slate-500">
                      {attempt.rawCorrectScored}/{attempt.scoredQuestions} scored •{' '}
                      {Math.round(attempt.durationSecondsUsed / 60)} min
                    </div>
                  </div>
                  <span className="text-slate-400">
                    {new Date(attempt.completedAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
          {latestMock && (
            <button
              type="button"
              onClick={() => onNavigate('mock')}
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800"
            >
              Open Mock Simulator & Review <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">
            Official Training Links ({pack.meta.code})
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {language === 'hinglish'
              ? 'Official Claude Academy aur Partner Portal paths reference ke liye:'
              : 'Reference portals mapped to this certification pack:'}
          </p>
          <div className="mt-3 space-y-2">
            {pack.meta.officialLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-amber-300 hover:bg-amber-50/40"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
