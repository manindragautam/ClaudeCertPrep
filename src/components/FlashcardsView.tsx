import {
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCw,
  Sparkles,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { tText } from '../core/i18n'
import type {
  CertPack,
  CertProgress,
  FlashcardConfidence,
  LanguageMode,
} from '../core/types'
import { CodeBlock } from './CodeBlock'

interface FlashcardsViewProps {
  pack: CertPack
  progress: CertProgress
  language: LanguageMode
  onUpdateConfidence: (cardId: string, status: FlashcardConfidence) => void
}

export function FlashcardsView({
  pack,
  progress,
  language,
  onUpdateConfidence,
}: FlashcardsViewProps) {
  const [domainFilter, setDomainFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'due' | 'mastered'>('all')
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const domainMap = useMemo(
    () => new Map(pack.domains.map((d) => [d.id, d])),
    [pack.domains],
  )

  const cards = useMemo(() => {
    return pack.flashcards.filter((fc) => {
      if (domainFilter !== 'all' && fc.domainId !== domainFilter) return false
      const st = progress.flashcardStatus[fc.id] ?? 'new'
      if (statusFilter === 'due' && (st === 'good' || st === 'mastered')) return false
      if (statusFilter === 'mastered' && st !== 'mastered') return false
      return true
    })
  }, [pack.flashcards, domainFilter, statusFilter, progress.flashcardStatus])

  const safeIdx = Math.min(index, Math.max(0, cards.length - 1))
  const card = cards[safeIdx]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) {
        return
      }
      if (e.code === 'Space') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (e.code === 'ArrowRight') {
        setFlipped(false)
        setIndex((i) => Math.min(cards.length - 1, i + 1))
      } else if (e.code === 'ArrowLeft') {
        setFlipped(false)
        setIndex((i) => Math.max(0, i - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cards.length])

  const rateAndAdvance = (status: FlashcardConfidence) => {
    if (!card) return
    onUpdateConfidence(card.id, status)
    setFlipped(false)
    if (safeIdx < cards.length - 1) {
      setIndex(safeIdx + 1)
    }
  }

  return (
    <div className="space-y-5">
      {/* Header & Filters */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-indigo-600" />
            <div>
              <h1 className="text-base font-bold text-slate-900">
                High-Yield Flashcards & Quick Revision
              </h1>
              <p className="text-xs text-slate-500">
                Press <kbd className="rounded border px-1">Space</kbd> to flip,{' '}
                <kbd className="rounded border px-1">←</kbd> /{' '}
                <kbd className="rounded border px-1">→</kbd> to navigate
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={domainFilter}
              onChange={(e) => {
                setDomainFilter(e.target.value)
                setIndex(0)
                setFlipped(false)
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800"
            >
              <option value="all">All Domains ({pack.flashcards.length})</option>
              {pack.domains.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.order}. {d.shortName}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'all' | 'due' | 'mastered')
                setIndex(0)
                setFlipped(false)
              }}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800"
            >
              <option value="all">All Cards</option>
              <option value="due">Due / Need Review</option>
              <option value="mastered">Mastered Only</option>
            </select>
          </div>
        </div>
      </div>

      {!card ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
          No flashcards match this filter. Switch filter to review all cards!
        </div>
      ) : (
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              Card {safeIdx + 1} of {cards.length} •{' '}
              {domainMap.get(card.domainId)?.shortName}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 capitalize text-slate-700">
              Status: {progress.flashcardStatus[card.id] ?? 'new'}
            </span>
          </div>

          {/* Interactive Card */}
          <div
            onClick={() => setFlipped((f) => !f)}
            className="cursor-pointer rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:border-amber-300"
          >
            {!flipped ? (
              <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
                <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">
                  QUESTION / CONCEPT
                </span>
                <h2 className="mt-4 max-w-xl text-xl font-bold leading-snug text-slate-900">
                  {card.front}
                </h2>
                {card.frontHint && (
                  <p className="mt-3 text-xs text-slate-500">
                    Hint: {tText(card.frontHint, language)}
                  </p>
                )}
                <div className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
                  <RotateCw className="h-3.5 w-3.5" /> Click or press Space to reveal answer
                </div>
              </div>
            ) : (
              <div className="min-h-[260px] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-bold text-emerald-900">
                    ANSWER ({language === 'hinglish' ? 'Hinglish' : 'English'})
                  </span>
                  <span className="text-xs text-slate-400">Click to flip back</span>
                </div>

                <p className="text-base leading-relaxed text-slate-800">
                  {tText(card.back, language)}
                </p>

                {card.codeSnippet && (
                  <CodeBlock language="python" code={card.codeSnippet} />
                )}

                <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <div>
                    <strong>Exam Tip: </strong>
                    {tText(card.examTip, language)}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Confidence & Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => {
                setFlipped(false)
                setIndex(safeIdx - 1)
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => rateAndAdvance('review')}
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100"
              >
                Need Review
              </button>
              <button
                type="button"
                onClick={() => rateAndAdvance('good')}
                className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100"
              >
                Good
              </button>
              <button
                type="button"
                onClick={() => rateAndAdvance('mastered')}
                className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
              >
                Mastered
              </button>
            </div>

            <button
              type="button"
              disabled={safeIdx >= cards.length - 1}
              onClick={() => {
                setFlipped(false)
                setIndex(safeIdx + 1)
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 disabled:opacity-40"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
