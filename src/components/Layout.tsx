import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Languages,
  Layers,
  LayoutDashboard,
  Menu,
  Settings,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { UI_COPY, tText } from '../core/i18n'
import type { AppSettings, CertPackMeta } from '../core/types'

export type NavTab =
  | 'dashboard'
  | 'study'
  | 'practice'
  | 'mock'
  | 'flashcards'
  | 'settings'

interface LayoutProps {
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  activeMeta: CertPackMeta
  settings: AppSettings
  onOpenCertSwitcher: () => void
  children: React.ReactNode
}

function getDaysRemaining(targetDate: string): number | null {
  if (!targetDate) return null
  const target = new Date(`${targetDate}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diffMs = target.getTime() - today.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

export function Layout({
  activeTab,
  onSelectTab,
  activeMeta,
  settings,
  onOpenCertSwitcher,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const daysLeft = getDaysRemaining(settings.targetExamDate)

  const navItems: Array<{ id: NavTab; label: string; icon: React.ReactNode }> = [
    {
      id: 'dashboard',
      label: tText(UI_COPY.nav.dashboard, settings.language),
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    {
      id: 'study',
      label: tText(UI_COPY.nav.study, settings.language),
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      id: 'practice',
      label: tText(UI_COPY.nav.practice, settings.language),
      icon: <CheckCircle2 className="h-4 w-4" />,
    },
    {
      id: 'mock',
      label: tText(UI_COPY.nav.mock, settings.language),
      icon: <ClipboardCheck className="h-4 w-4" />,
    },
    {
      id: 'flashcards',
      label: tText(UI_COPY.nav.flashcards, settings.language),
      icon: <Layers className="h-4 w-4" />,
    },
    {
      id: 'settings',
      label: tText(UI_COPY.nav.settings, settings.language),
      icon: <Settings className="h-4 w-4" />,
    },
  ]

  const renderNav = (onAfterClick?: () => void) => (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const isActive = activeTab === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onSelectTab(item.id)
              onAfterClick?.()
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-amber-50 text-amber-900 ring-1 ring-amber-200'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <span className={isActive ? 'text-amber-600' : 'text-slate-400'}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                <Award className="h-5 w-5" />
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold tracking-tight text-slate-900">
                  {UI_COPY.appName}
                </div>
                <div className="text-[11px] text-slate-500">
                  Pluggable Multi-Cert Prep Engine
                </div>
              </div>
            </div>

            {/* Active Certification Track Switcher */}
            <button
              type="button"
              onClick={onOpenCertSwitcher}
              className="ml-1 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-left transition hover:border-amber-300 hover:bg-amber-50/60"
            >
              <span className="rounded-md bg-amber-600 px-1.5 py-0.5 text-[11px] font-bold text-white">
                {activeMeta.code}
              </span>
              <span className="hidden max-w-[200px] truncate text-xs font-semibold text-slate-800 md:inline">
                {activeMeta.title}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
            </button>
          </div>

          {/* Right status badges */}
          <div className="flex items-center gap-2">
            {daysLeft !== null && (
              <button
                type="button"
                onClick={() => onSelectTab('settings')}
                className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 sm:inline-flex"
                title="Edit target exam date in Settings"
              >
                <Calendar className="h-3.5 w-3.5 text-amber-600" />
                <span>
                  {daysLeft > 0
                    ? `${daysLeft}d to exam (${settings.targetExamDate})`
                    : daysLeft === 0
                      ? 'Exam Day Today!'
                      : `Target: ${settings.targetExamDate}`}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onSelectTab('settings')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                settings.language === 'hinglish'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
              title="Change English / Hinglish in Settings"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{settings.language === 'hinglish' ? 'Hinglish' : 'English'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex w-72 flex-col bg-white p-4 shadow-xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="font-bold text-slate-900">{UI_COPY.appName}</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderNav(() => setMobileMenuOpen(false))}
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-22 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
              {renderNav()}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600 shadow-xs">
              <div className="font-semibold text-slate-900">{activeMeta.code} Blueprint</div>
              <p className="mt-1 text-slate-500">{activeMeta.version}</p>
              <div className="mt-3 space-y-1 border-t border-slate-100 pt-2.5">
                <div className="flex justify-between">
                  <span>Questions</span>
                  <span className="font-semibold text-slate-800">
                    {activeMeta.examConfig.totalQuestions} ({activeMeta.examConfig.scoredQuestions} scored)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Duration</span>
                  <span className="font-semibold text-slate-800">
                    {activeMeta.examConfig.durationMinutes} min
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Pass Score</span>
                  <span className="font-semibold text-slate-800">
                    {activeMeta.examConfig.passingScore} / {activeMeta.examConfig.maxScore}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>SDK Focus</span>
                  <span className="font-semibold uppercase text-amber-700">
                    {activeMeta.examConfig.codeLanguage}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  )
}
