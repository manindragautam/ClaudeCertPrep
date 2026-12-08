import { useCallback, useEffect, useState } from 'react'
import { CertSwitcherModal } from './components/CertSwitcherModal'
import { DashboardView } from './components/DashboardView'
import { FlashcardsView } from './components/FlashcardsView'
import { Layout, type NavTab } from './components/Layout'
import { MockExamView } from './components/MockExamView'
import { PracticeView } from './components/PracticeView'
import { SettingsView } from './components/SettingsView'
import { StudyGuideView } from './components/StudyGuideView'
import {
  EMPTY_PROGRESS,
  loadCertProgress,
  loadSettings,
  resetCertProgress,
  saveCertProgress,
  saveSettings,
} from './core/storage'
import type {
  AppSettings,
  CertCatalogEntry,
  CertPack,
  CertProgress,
  FlashcardConfidence,
  MockAttempt,
} from './core/types'
import { getFullCertCatalog } from './packs/registry'

export function App() {
  const [catalog, setCatalog] = useState<CertCatalogEntry[]>(() => getFullCertCatalog())
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings())
  const [activePack, setActivePack] = useState<CertPack | null>(null)
  const [progress, setProgress] = useState<CertProgress>(EMPTY_PROGRESS)
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard')
  const [focusedDomainId, setFocusedDomainId] = useState<string | undefined>(undefined)
  const [switcherOpen, setSwitcherOpen] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)

  const loadSelectedPack = useCallback(
    async (certId: string, currentCatalog: CertCatalogEntry[]) => {
      const entry =
        currentCatalog.find((c) => c.meta.id === certId && c.meta.status === 'active') ??
        currentCatalog.find((c) => c.meta.status === 'active') ??
        currentCatalog[0]

      if (!entry) {
        setLoadError('No certification packs registered.')
        return
      }

      try {
        const pack = await entry.loadPack()
        setLoadError(null)
        setActivePack(pack)
        setProgress(loadCertProgress(pack.meta.id))
        setSettings((prev) => {
          if (entry.meta.id === prev.activeCertId) return prev
          const next = { ...prev, activeCertId: entry.meta.id }
          saveSettings(next)
          return next
        })
      } catch (err) {
        setLoadError(err instanceof Error ? err.message : 'Failed to load certification pack.')
      }
    },
    [],
  )

  useEffect(() => {
    let cancelled = false
    const entry =
      catalog.find((c) => c.meta.id === settings.activeCertId && c.meta.status === 'active') ??
      catalog.find((c) => c.meta.status === 'active') ??
      catalog[0]

    if (!entry) return
    void entry
      .loadPack()
      .then((pack) => {
        if (cancelled) return
        setActivePack(pack)
        setProgress(loadCertProgress(pack.meta.id))
      })
      .catch((err) => {
        if (cancelled) return
        setLoadError(err instanceof Error ? err.message : 'Failed to load certification pack.')
      })

    return () => {
      cancelled = true
    }
  }, [catalog, settings.activeCertId])

  const handleUpdateSettings = (next: AppSettings) => {
    setSettings(next)
    saveSettings(next)
  }

  const updateProgress = (updater: (prev: CertProgress) => CertProgress) => {
    if (!activePack) return
    setProgress((prev) => {
      const next = updater(prev)
      saveCertProgress(activePack.meta.id, next)
      return next
    })
  }

  const handleToggleSectionRead = (sectionId: string) => {
    updateProgress((prev) => {
      const exists = prev.readSections.includes(sectionId)
      return {
        ...prev,
        readSections: exists
          ? prev.readSections.filter((id) => id !== sectionId)
          : [...prev.readSections, sectionId],
      }
    })
  }

  const handleRecordAnswer = (questionId: string, isCorrect: boolean) => {
    updateProgress((prev) => {
      const current = prev.questionStats[questionId] ?? {
        attempts: 0,
        correct: 0,
        lastCorrect: false,
        bookmarked: false,
        lastAnsweredAt: '',
      }
      return {
        ...prev,
        questionStats: {
          ...prev.questionStats,
          [questionId]: {
            ...current,
            attempts: current.attempts + 1,
            correct: current.correct + (isCorrect ? 1 : 0),
            lastCorrect: isCorrect,
            lastAnsweredAt: new Date().toISOString(),
          },
        },
      }
    })
  }

  const handleToggleBookmark = (questionId: string) => {
    updateProgress((prev) => {
      const current = prev.questionStats[questionId] ?? {
        attempts: 0,
        correct: 0,
        lastCorrect: false,
        bookmarked: false,
        lastAnsweredAt: '',
      }
      return {
        ...prev,
        questionStats: {
          ...prev.questionStats,
          [questionId]: {
            ...current,
            bookmarked: !current.bookmarked,
          },
        },
      }
    })
  }

  const handleSaveMockAttempt = (attempt: MockAttempt) => {
    updateProgress((prev) => ({
      ...prev,
      mockAttempts: [attempt, ...prev.mockAttempts],
    }))
  }

  const handleUpdateFlashcard = (cardId: string, status: FlashcardConfidence) => {
    updateProgress((prev) => ({
      ...prev,
      flashcardStatus: {
        ...prev.flashcardStatus,
        [cardId]: status,
      },
    }))
  }

  const handleResetProgress = () => {
    if (!activePack) return
    resetCertProgress(activePack.meta.id)
    setProgress(loadCertProgress(activePack.meta.id))
  }

  const handleSelectCert = async (certId: string) => {
    const nextSettings = { ...settings, activeCertId: certId }
    handleUpdateSettings(nextSettings)
    setFocusedDomainId(undefined)
    await loadSelectedPack(certId, catalog)
  }

  const handleRefreshCatalog = async (selectCertId?: string) => {
    const freshCatalog = getFullCertCatalog()
    setCatalog(freshCatalog)
    const freshSettings = loadSettings()
    const targetId = selectCertId ?? freshSettings.activeCertId
    const nextSettings = { ...freshSettings, activeCertId: targetId }
    setSettings(nextSettings)
    saveSettings(nextSettings)
    await loadSelectedPack(targetId, freshCatalog)
  }

  const handleNavigate = (tab: NavTab, domainId?: string) => {
    setFocusedDomainId(domainId)
    setActiveTab(tab)
  }

  if (loadError) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6 text-center">
        <div className="max-w-md rounded-2xl border border-rose-200 bg-white p-6 shadow-sm">
          <h1 className="text-lg font-bold text-rose-800">Failed to Load Certification Pack</h1>
          <p className="mt-2 text-sm text-slate-600">{loadError}</p>
        </div>
      </div>
    )
  }

  if (!activePack) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm font-medium text-slate-500">
        Loading certification pack...
      </div>
    )
  }

  return (
    <>
      <Layout
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
        activeMeta={activePack.meta}
        settings={settings}
        onOpenCertSwitcher={() => setSwitcherOpen(true)}
      >
        {activeTab === 'dashboard' && (
          <DashboardView
            pack={activePack}
            progress={progress}
            language={settings.language}
            targetExamDate={settings.targetExamDate}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'study' && (
          <StudyGuideView
            key={`study-${activePack.meta.id}-${focusedDomainId ?? 'default'}`}
            pack={activePack}
            progress={progress}
            language={settings.language}
            initialDomainId={focusedDomainId}
            onToggleSectionRead={handleToggleSectionRead}
            onStartDomainPractice={(domId) => handleNavigate('practice', domId)}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            key={`practice-${activePack.meta.id}-${focusedDomainId ?? 'all'}-${String(settings.showHintsByDefault)}`}
            pack={activePack}
            progress={progress}
            language={settings.language}
            showHintsByDefault={settings.showHintsByDefault}
            initialDomainId={focusedDomainId}
            onRecordAnswer={handleRecordAnswer}
            onToggleBookmark={handleToggleBookmark}
          />
        )}

        {activeTab === 'mock' && (
          <MockExamView
            key={`mock-${activePack.meta.id}`}
            pack={activePack}
            progress={progress}
            language={settings.language}
            onSaveMockAttempt={handleSaveMockAttempt}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            key={`flashcards-${activePack.meta.id}`}
            pack={activePack}
            progress={progress}
            language={settings.language}
            onUpdateConfidence={handleUpdateFlashcard}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            settings={settings}
            activePack={activePack}
            onUpdateSettings={handleUpdateSettings}
            onResetCurrentCertProgress={handleResetProgress}
            onRefreshCatalog={(id) => void handleRefreshCatalog(id)}
          />
        )}
      </Layout>

      <CertSwitcherModal
        open={switcherOpen}
        onClose={() => setSwitcherOpen(false)}
        catalog={catalog}
        activeCertId={activePack.meta.id}
        onSelectCert={(id) => void handleSelectCert(id)}
        onOpenSettings={() => handleNavigate('settings')}
      />
    </>
  )
}

export default App
