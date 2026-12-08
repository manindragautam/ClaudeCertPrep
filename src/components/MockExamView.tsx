import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { tText } from '../core/i18n'
import { buildWeightedMockExam, gradeMockExam } from '../core/scoring'
import type {
  CertPack,
  CertProgress,
  LanguageMode,
  MockAttempt,
  Question,
} from '../core/types'
import { CodeBlock } from './CodeBlock'

interface MockExamViewProps {
  pack: CertPack
  progress: CertProgress
  language: LanguageMode
  onSaveMockAttempt: (attempt: MockAttempt) => void
}

type ExamPhase = 'lobby' | 'running' | 'review'

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function MockExamView({
  pack,
  progress,
  language,
  onSaveMockAttempt,
}: MockExamViewProps) {
  const [phase, setPhase] = useState<ExamPhase>('lobby')
  const [examQuestions, setExamQuestions] = useState<Question[]>([])
  const [unscoredIds, setUnscoredIds] = useState<string[]>([])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [flagged, setFlagged] = useState<Set<string>>(new Set())
  const [currentIdx, setCurrentIdx] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [totalSecondsAllocated, setTotalSecondsAllocated] = useState(0)
  const [activeReviewAttempt, setActiveReviewAttempt] = useState<MockAttempt | null>(
    null,
  )
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'flagged'>('all')

  const questionMap = useMemo(
    () => new Map(pack.questions.map((q) => [q.id, q])),
    [pack.questions],
  )
  const domainMap = useMemo(
    () => new Map(pack.domains.map((d) => [d.id, d])),
    [pack.domains],
  )

  const finishExam = useCallback(() => {
    const secondsUsed = Math.max(1, totalSecondsAllocated - secondsLeft)
    const attempt = gradeMockExam(
      pack,
      examQuestions,
      unscoredIds,
      answers,
      Array.from(flagged),
      secondsUsed,
    )
    onSaveMockAttempt(attempt)
    setActiveReviewAttempt(attempt)
    setReviewFilter('all')
    setPhase('review')
  }, [
    totalSecondsAllocated,
    secondsLeft,
    pack,
    examQuestions,
    unscoredIds,
    answers,
    flagged,
    onSaveMockAttempt,
  ])

  useEffect(() => {
    if (phase !== 'running') return
    if (secondsLeft <= 0) {
      const id = window.setTimeout(() => finishExam(), 0)
      return () => window.clearTimeout(id)
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [phase, secondsLeft, finishExam])

  const startExam = (questionCount: number) => {
    const generated = buildWeightedMockExam(pack, questionCount)
    const allocSecs = generated.durationMinutes * 60
    setExamQuestions(generated.questions)
    setUnscoredIds(generated.unscoredIds)
    setAnswers({})
    setFlagged(new Set())
    setCurrentIdx(0)
    setSecondsLeft(allocSecs)
    setTotalSecondsAllocated(allocSecs)
    setPhase('running')
  }

  const toggleFlag = (qId: string) => {
    setFlagged((prev) => {
      const next = new Set(prev)
      if (next.has(qId)) next.delete(qId)
      else next.add(qId)
      return next
    })
  }

  if (phase === 'lobby') {
    const cfg = pack.meta.examConfig
    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">
                <ClipboardCheck className="h-3.5 w-3.5" />
                {pack.meta.code} Exam Simulator
              </div>
              <h1 className="mt-2 text-xl font-extrabold text-slate-900">
                Timed Mock Exam Modes
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {language === 'hinglish'
                  ? `Official exam pattern: ${cfg.totalQuestions} questions (${cfg.scoredQuestions} scored + ${cfg.unscoredQuestions} unscored trial), ${cfg.durationMinutes} minutes, passing score ${cfg.passingScore}/${cfg.maxScore}. Sabhi mocks domain weights ke hisaab se weighted hain.`
                  : `Weighted proportionally across all ${pack.domains.length} official domains. Pass threshold: ${cfg.passingScore} / ${cfg.maxScore}.`}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border-2 border-amber-300 bg-amber-50/40 p-5">
              <div>
                <div className="text-xs font-bold uppercase text-amber-800">
                  Full Official Simulation
                </div>
                <div className="mt-1 text-2xl font-black text-slate-900">
                  {Math.min(cfg.totalQuestions, pack.questions.length)} Questions
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  {cfg.durationMinutes} minutes • Includes {cfg.unscoredQuestions} hidden unscored trial items, revealed on your score report.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startExam(cfg.totalQuestions)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
              >
                <Play className="h-3.5 w-3.5 text-amber-400" /> Start Full Exam
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5">
              <div>
                <div className="text-xs font-bold uppercase text-slate-500">
                  Half-Length Mock
                </div>
                <div className="mt-1 text-2xl font-black text-slate-900">35 Questions</div>
                <p className="mt-1 text-xs text-slate-600">
                  60 minutes • Balanced domain sampling for an evening checkpoint.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startExam(35)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Play className="h-3.5 w-3.5" /> Start 35-Q Mock
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5">
              <div>
                <div className="text-xs font-bold uppercase text-slate-500">
                  Quick Sprint Drill
                </div>
                <div className="mt-1 text-2xl font-black text-slate-900">15 Questions</div>
                <p className="mt-1 text-xs text-slate-600">
                  25 minutes • Fast domain-weighted warm-up with scaled scoring.
                </p>
              </div>
              <button
                type="button"
                onClick={() => startExam(15)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Play className="h-3.5 w-3.5" /> Start 15-Q Sprint
              </button>
            </div>
          </div>
        </section>

        {/* Past Mock Attempts */}
        {progress.mockAttempts.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">Past Mock Attempts</h2>
            <div className="mt-3 space-y-2.5">
              {progress.mockAttempts.map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-lg px-2.5 py-1 font-bold ${
                        attempt.passed
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {attempt.scaledScore}/{pack.meta.examConfig.maxScore}
                    </span>
                    <div>
                      <div className="font-semibold text-slate-900">
                        {attempt.totalQuestions}-Question Mock •{' '}
                        {attempt.passed ? 'PASSED' : 'BELOW 720'}
                      </div>
                      <div className="text-slate-500">
                        {attempt.rawCorrectScored}/{attempt.scoredQuestions} scored correct •{' '}
                        {new Date(attempt.completedAt).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveReviewAttempt(attempt)
                      setReviewFilter('all')
                      setPhase('review')
                    }}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Review Answers
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    )
  }

  if (phase === 'running') {
    const q = examQuestions[currentIdx]
    if (!q) return null
    const answeredCount = Object.keys(answers).length
    const isLowTime = secondsLeft < 300

    return (
      <div className="space-y-4">
        {/* Exam Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
              Q {currentIdx + 1} / {examQuestions.length}
            </span>
            <span className="text-xs font-medium text-slate-600">
              Answered: {answeredCount}/{examQuestions.length} • Flagged: {flagged.size}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold ${
                isLowTime
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-slate-100 text-slate-800'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>{formatClock(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={finishExam}
              className="rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-700"
            >
              Submit Exam
            </button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
          {/* Question Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                {domainMap.get(q.domainId)?.shortName ?? q.domainId}
              </span>
              <button
                type="button"
                onClick={() => toggleFlag(q.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  flagged.has(q.id)
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                <span>{flagged.has(q.id) ? 'Flagged' : 'Flag for Review'}</span>
              </button>
            </div>

            <p className="mt-4 text-base font-medium leading-relaxed text-slate-900">
              {q.questionText}
            </p>

            {q.codeSnippet && (
              <CodeBlock language={q.codeSnippet.language} code={q.codeSnippet.code} />
            )}

            <div className="mt-5 space-y-2.5">
              {q.options.map((opt) => {
                const selected = answers[q.id] === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                    }
                    className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                      selected
                        ? 'border-amber-500 bg-amber-50 ring-1 ring-amber-300'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold uppercase ${
                        selected
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="text-slate-800">{opt.text}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => i - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <button
                type="button"
                disabled={currentIdx >= examQuestions.length - 1}
                onClick={() => setCurrentIdx((i) => i + 1)}
                className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Question Navigator Grid */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs h-fit">
            <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Question Navigator
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {examQuestions.map((item, idx) => {
                const isAnswered = Boolean(answers[item.id])
                const isFlagged = flagged.has(item.id)
                const isCurrent = idx === currentIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`relative flex h-9 items-center justify-center rounded-lg text-xs font-bold transition ${
                      isCurrent
                        ? 'bg-slate-900 text-white ring-2 ring-amber-400'
                        : isAnswered
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {idx + 1}
                    {isFlagged && (
                      <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-white" />
                    )}
                  </button>
                )
              })}
            </div>
            <div className="mt-4 space-y-1 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-emerald-100" /> Answered
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-slate-100" /> Unanswered
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Flagged
              </div>
            </div>
          </aside>
        </div>
      </div>
    )
  }

  // Review Phase
  if (!activeReviewAttempt) return null
  const unscoredSet = new Set(activeReviewAttempt.unscoredIds)
  const flaggedSet = new Set(activeReviewAttempt.flaggedIds)

  const reviewIds = activeReviewAttempt.questionIds.filter((id) => {
    const q = questionMap.get(id)
    if (!q) return false
    const isCorrect = activeReviewAttempt.answers[id] === q.correctOptionId
    if (reviewFilter === 'wrong') return !isCorrect
    if (reviewFilter === 'flagged') return flaggedSet.has(id)
    return true
  })

  return (
    <div className="space-y-6">
      {/* Score Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl ${
                activeReviewAttempt.passed
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-rose-100 text-rose-700'
              }`}
            >
              <Trophy className="h-8 w-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">
                  {activeReviewAttempt.scaledScore} / {pack.meta.examConfig.maxScore}
                </h1>
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                    activeReviewAttempt.passed
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-rose-100 text-rose-800'
                  }`}
                >
                  {activeReviewAttempt.passed ? 'PASS (>= 720)' : 'NEEDS REVIEW (< 720)'}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {activeReviewAttempt.rawCorrectScored} / {activeReviewAttempt.scoredQuestions}{' '}
                scored questions correct • {activeReviewAttempt.unscoredIds.length}{' '}
                unscored trial items • Time used:{' '}
                {Math.round(activeReviewAttempt.durationSecondsUsed / 60)} min
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPhase('lobby')}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Back to Mock Lobby
          </button>
        </div>

        {/* Domain Breakdown */}
        <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {activeReviewAttempt.domainBreakdown.map((d) => (
            <div
              key={d.domainId}
              className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs"
            >
              <div className="font-bold text-slate-900">{d.domainName}</div>
              <div className="mt-1 flex items-center justify-between text-slate-600">
                <span>Weight: {d.weightPercent}%</span>
                <span className="font-bold text-slate-900">
                  {d.correct}/{d.total} ({d.percent}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Review Filter + Question List */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-slate-900">
            Detailed Answer Review ({reviewIds.length})
          </h2>
          <div className="flex gap-2">
            {(['all', 'wrong', 'flagged'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setReviewFilter(tab)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize ${
                  reviewFilter === tab
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {reviewIds.map((id, idx) => {
          const q = questionMap.get(id)
          if (!q) return null
          const userAns = activeReviewAttempt.answers[id]
          const isCorrect = userAns === q.correctOptionId
          const isUnscored = unscoredSet.has(id)

          return (
            <div
              key={id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">#{idx + 1}</span>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                    {domainMap.get(q.domainId)?.shortName}
                  </span>
                  {isUnscored && (
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800">
                      Unscored Trial Item
                    </span>
                  )}
                  {flaggedSet.has(id) && (
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                      Flagged
                    </span>
                  )}
                </div>

                {isCorrect ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" /> Correct
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                    <XCircle className="h-4 w-4" />{' '}
                    {userAns
                      ? `Your choice: ${userAns.toUpperCase()} • Correct: ${q.correctOptionId.toUpperCase()}`
                      : `Unanswered • Correct: ${q.correctOptionId.toUpperCase()}`}
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm font-semibold text-slate-900">{q.questionText}</p>
              {q.codeSnippet && (
                <CodeBlock language={q.codeSnippet.language} code={q.codeSnippet.code} />
              )}

              <div className="mt-3 rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
                <strong className="text-slate-900">
                  {language === 'hinglish' ? 'Samajh / Explanation: ' : 'Explanation: '}
                </strong>
                {tText(q.explanation, language)}
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}
