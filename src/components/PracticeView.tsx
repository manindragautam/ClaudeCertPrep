import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { tText } from '../core/i18n'
import type {
  CertPack,
  CertProgress,
  LanguageMode,
  QuestionDifficulty,
} from '../core/types'
import { CodeBlock } from './CodeBlock'

interface PracticeViewProps {
  pack: CertPack
  progress: CertProgress
  language: LanguageMode
  showHintsByDefault: boolean
  initialDomainId?: string
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void
  onToggleBookmark: (questionId: string) => void
}

type StatusFilter = 'all' | 'unattempted' | 'wrong' | 'bookmarked'

export function PracticeView({
  pack,
  progress,
  language,
  showHintsByDefault,
  initialDomainId,
  onRecordAnswer,
  onToggleBookmark,
}: PracticeViewProps) {
  const [domainFilter, setDomainFilter] = useState<string>(initialDomainId || 'all')
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | QuestionDifficulty>('all')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [showHint, setShowHint] = useState(showHintsByDefault)

  const filteredQuestions = useMemo(() => {
    return pack.questions.filter((q) => {
      if (domainFilter !== 'all' && q.domainId !== domainFilter) return false
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false
      const stat = progress.questionStats[q.id]
      if (statusFilter === 'unattempted' && stat && stat.attempts > 0) return false
      if (statusFilter === 'wrong' && (!stat || stat.lastCorrect)) return false
      if (statusFilter === 'bookmarked' && !stat?.bookmarked) return false
      return true
    })
  }, [pack.questions, domainFilter, difficultyFilter, statusFilter, progress.questionStats])

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredQuestions.length - 1))
  const question = filteredQuestions[safeIndex]

  const resetCardState = (nextIdx: number) => {
    setCurrentIndex(nextIdx)
    setSelectedOption(null)
    setSubmitted(false)
    setShowHint(showHintsByDefault)
  }

  const handleSubmit = () => {
    if (!question || !selectedOption || submitted) return
    setSubmitted(true)
    onRecordAnswer(question.id, selectedOption === question.correctOptionId)
  }

  const domainMap = useMemo(
    () => new Map(pack.domains.map((d) => [d.id, d])),
    [pack.domains],
  )

  return (
    <div className="space-y-5">
      {/* Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-base font-bold text-slate-900">Topic Practice Quiz</h1>
            <p className="text-xs text-slate-500">
              {language === 'hinglish'
                ? 'Exam-Safe Hybrid: Question & options official English mein hain; hints & explanations Hinglish mein.'
                : 'Instant feedback with hints, code snippets, and detailed distractor breakdowns.'}
            </p>
          </div>
          <div className="text-xs font-semibold text-slate-600">
            Showing {filteredQuestions.length} of {pack.questions.length} questions
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-slate-500">
              Domain
            </label>
            <select
              value={domainFilter}
              onChange={(e) => {
                setDomainFilter(e.target.value)
                resetCardState(0)
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-amber-400"
            >
              <option value="all">All 8 Domains ({pack.questions.length})</option>
              {pack.domains.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.order}. {d.shortName} ({d.weightPercent}%)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-slate-500">
              Difficulty
            </label>
            <select
              value={difficultyFilter}
              onChange={(e) => {
                setDifficultyFilter(e.target.value as 'all' | QuestionDifficulty)
                resetCardState(0)
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-amber-400"
            >
              <option value="all">All Levels</option>
              <option value="foundational">Foundational</option>
              <option value="intermediate">Intermediate</option>
              <option value="scenario">Scenario (Exam Style)</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-slate-500">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as StatusFilter)
                resetCardState(0)
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 outline-none focus:border-amber-400"
            >
              <option value="all">All Questions</option>
              <option value="unattempted">Unattempted Only</option>
              <option value="wrong">Last Answered Incorrectly</option>
              <option value="bookmarked">Bookmarked Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {!question ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <HelpCircle className="mx-auto h-10 w-10 text-slate-300" />
          <h2 className="mt-3 text-base font-bold text-slate-900">
            No questions match your current filters
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Reset filters to continue practicing.
          </p>
          <button
            type="button"
            onClick={() => {
              setDomainFilter('all')
              setDifficultyFilter('all')
              setStatusFilter('all')
              resetCardState(0)
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Filters
          </button>
        </div>
      ) : (
        /* Active Question Card */
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                Q {safeIndex + 1} / {filteredQuestions.length}
              </span>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                {domainMap.get(question.domainId)?.shortName ?? question.domainId}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium capitalize text-slate-600">
                {question.difficulty}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {question.hint && (
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onToggleBookmark(question.id)}
                className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  progress.questionStats[question.id]?.bookmarked
                    ? 'border-indigo-300 bg-indigo-50 text-indigo-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>
                  {progress.questionStats[question.id]?.bookmarked
                    ? 'Bookmarked'
                    : 'Bookmark'}
                </span>
              </button>
            </div>
          </div>

          <p className="mt-4 text-base font-medium leading-relaxed text-slate-900">
            {question.questionText}
          </p>

          {question.codeSnippet && (
            <CodeBlock
              language={question.codeSnippet.language}
              code={question.codeSnippet.code}
            />
          )}

          {showHint && question.hint && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{tText(question.hint, language)}</span>
            </div>
          )}

          {/* Options */}
          <div className="mt-5 space-y-2.5">
            {question.options.map((opt) => {
              const isSelected = selectedOption === opt.id
              const isCorrect = opt.id === question.correctOptionId
              let style =
                'border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50/30'

              if (submitted) {
                if (isCorrect) {
                  style = 'border-emerald-400 bg-emerald-50 ring-1 ring-emerald-200'
                } else if (isSelected && !isCorrect) {
                  style = 'border-rose-400 bg-rose-50 ring-1 ring-rose-200'
                } else {
                  style = 'border-slate-200 bg-slate-50/50 opacity-75'
                }
              } else if (isSelected) {
                style = 'border-amber-500 bg-amber-50 ring-1 ring-amber-300'
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelectedOption(opt.id)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${style}`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold uppercase ${
                      submitted && isCorrect
                        ? 'bg-emerald-600 text-white'
                        : submitted && isSelected && !isCorrect
                          ? 'bg-rose-600 text-white'
                          : isSelected
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="flex-1 text-slate-800">{opt.text}</span>
                  {submitted && isCorrect && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  {submitted && isSelected && !isCorrect && (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Feedback Panel */}
          {submitted && (
            <div
              className={`mt-5 rounded-xl border p-4 ${
                selectedOption === question.correctOptionId
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-rose-200 bg-rose-50/70'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                {selectedOption === question.correctOptionId ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-emerald-900">
                      {language === 'hinglish' ? 'Bilkul Sahi!' : 'Correct!'}
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-rose-600" />
                    <span className="text-rose-900">
                      {language === 'hinglish'
                        ? `Galat — Sahi option (${question.correctOptionId.toUpperCase()}) hai`
                        : `Incorrect — Option ${question.correctOptionId.toUpperCase()} is correct`}
                    </span>
                  </>
                )}
              </div>

              <p className="mt-2 text-sm leading-relaxed text-slate-800">
                {tText(question.explanation, language)}
              </p>

              {question.whyWrongSummary && (
                <p className="mt-2 border-t border-slate-200/70 pt-2 text-xs text-slate-600">
                  <strong>
                    {language === 'hinglish' ? 'Baaki options kyun galat hain: ' : 'Why other options fail: '}
                  </strong>
                  {tText(question.whyWrongSummary, language)}
                </p>
              )}
            </div>
          )}

          {/* Footer Navigation */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => resetCardState(safeIndex - 1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>

            {!submitted ? (
              <button
                type="button"
                disabled={!selectedOption}
                onClick={handleSubmit}
                className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-40"
              >
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                disabled={safeIndex >= filteredQuestions.length - 1}
                onClick={() => resetCardState(safeIndex + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-5 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-40"
              >
                Next Question <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
