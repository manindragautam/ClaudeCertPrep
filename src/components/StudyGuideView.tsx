import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  PlayCircle,
} from 'lucide-react'
import { useState } from 'react'
import { tText } from '../core/i18n'
import type { CertPack, CertProgress, LanguageMode } from '../core/types'
import { CodeBlock } from './CodeBlock'

interface StudyGuideViewProps {
  pack: CertPack
  progress: CertProgress
  language: LanguageMode
  initialDomainId?: string
  onToggleSectionRead: (sectionId: string) => void
  onStartDomainPractice: (domainId: string) => void
}

export function StudyGuideView({
  pack,
  progress,
  language,
  initialDomainId,
  onToggleSectionRead,
  onStartDomainPractice,
}: StudyGuideViewProps) {
  const [selectedDomainId, setSelectedDomainId] = useState<string>(
    initialDomainId || pack.domains[0]?.id || '',
  )

  const domain =
    pack.domains.find((d) => d.id === selectedDomainId) ?? pack.domains[0]
  if (!domain) return null

  const readSet = new Set(progress.readSections)

  return (
    <div className="space-y-6">
      {/* Domain Selector Pills */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-amber-600" />
            <h1 className="text-base font-bold text-slate-900">
              Domain Study Guides & Python Cheat Sheets
            </h1>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            Language: {language === 'hinglish' ? 'Hinglish Explanations' : 'English'}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {pack.domains.map((d) => {
            const active = d.id === domain.id
            const readCount = d.studySections.filter((s) => readSet.has(s.id)).length
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDomainId(d.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-amber-400 bg-amber-50 text-amber-950 shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>
                  {d.order}. {d.shortName}
                </span>
                <span className="rounded-md bg-slate-900/5 px-1.5 py-0.5 text-[11px] font-bold">
                  {d.weightPercent}%
                </span>
                <span className="text-[11px] text-slate-500">
                  ({readCount}/{d.studySections.length})
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Domain Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-900">
                Domain {domain.order} • {domain.weightPercent}% Exam Weight
              </span>
              {domain.academyCourses.map((course) => (
                <a
                  key={course.label}
                  href={course.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 hover:border-amber-300"
                >
                  <span>{course.label}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">{domain.name}</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {tText(domain.summary, language)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onStartDomainPractice(domain.id)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <PlayCircle className="h-4 w-4 text-amber-400" />
            <span>Practice This Domain</span>
          </button>
        </div>

        {/* Key Skills Checklist */}
        <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4">
          <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            Official Blueprint Skills
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {domain.keySkills.map((skill, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{tText(skill, language)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Study Sections */}
      <div className="space-y-5">
        {domain.studySections.map((section) => {
          const isRead = readSet.has(section.id)
          return (
            <article
              key={section.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-900">
                  {tText(section.title, language)}
                </h3>
                <button
                  type="button"
                  onClick={() => onToggleSectionRead(section.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    isRead
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {isRead ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-400" />
                  )}
                  <span>{isRead ? 'Completed' : 'Mark as Read'}</span>
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {tText(section.explanation, language)}
              </p>

              {section.keyPoints && section.keyPoints.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {section.keyPoints.map((kp, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700"
                    >
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                      <span>{tText(kp, language)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.comparisonTable && (
                <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700">
                      <tr>
                        {section.comparisonTable.headers.map((h) => (
                          <th key={h} className="px-3.5 py-2.5 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                      {section.comparisonTable.rows.map((row, idx) => (
                        <tr key={idx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 ${cIdx === 0 ? 'font-semibold text-slate-900' : ''}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.codeExample && (
                <div className="mt-4">
                  <CodeBlock
                    title={section.codeExample.title}
                    language={section.codeExample.language}
                    code={section.codeExample.code}
                  />
                  {section.codeExample.caption && (
                    <p className="text-xs italic text-slate-500">
                      {tText(section.codeExample.caption, language)}
                    </p>
                  )}
                </div>
              )}

              {section.examTrap && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>{tText(section.examTrap, language)}</div>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
