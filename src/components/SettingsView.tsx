import {
  CheckCircle2,
  Download,
  FilePlus2,
  Languages,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react'
import { useState } from 'react'
import { UI_COPY, tText } from '../core/i18n'
import {
  deleteCustomPack,
  exportBackupPayload,
  importBackupPayload,
  loadCustomPacks,
  saveCustomPack,
  validateCertPack,
} from '../core/storage'
import type { AppSettings, CertPack } from '../core/types'

interface SettingsViewProps {
  settings: AppSettings
  activePack: CertPack
  onUpdateSettings: (next: AppSettings) => void
  onResetCurrentCertProgress: () => void
  onRefreshCatalog: (selectCertId?: string) => void
}

export function SettingsView({
  settings,
  activePack,
  onUpdateSettings,
  onResetCurrentCertProgress,
  onRefreshCatalog,
}: SettingsViewProps) {
  const [packJsonInput, setPackJsonInput] = useState('')
  const [packMessage, setPackMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  )
  const [backupMessage, setBackupMessage] = useState<{
    type: 'ok' | 'err'
    text: string
  } | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const customPacks = loadCustomPacks()

  const handleImportPack = () => {
    try {
      const parsed = JSON.parse(packJsonInput)
      const check = validateCertPack(parsed)
      if (!check.ok || !check.pack) {
        setPackMessage({ type: 'err', text: check.error ?? 'Invalid pack schema.' })
        return
      }
      saveCustomPack(check.pack)
      setPackMessage({
        type: 'ok',
        text: `Imported "${check.pack.meta.title}" (${check.pack.meta.code})!`,
      })
      setPackJsonInput('')
      onRefreshCatalog(check.pack.meta.id)
    } catch (err) {
      setPackMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Invalid JSON syntax.',
      })
    }
  }

  const handleExportProgress = () => {
    const data = exportBackupPayload()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `claudecertprep-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    const res = importBackupPayload(text)
    if (res.ok) {
      setBackupMessage({ type: 'ok', text: 'Backup restored! Refreshing view...' })
      onRefreshCatalog()
    } else {
      setBackupMessage({ type: 'err', text: res.error ?? 'Failed to restore backup.' })
    }
  }

  return (
    <div className="space-y-6">
      {/* Language / Hinglish Toggle Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Languages className="h-5 w-5 text-amber-600" />
              <h1 className="text-lg font-extrabold text-slate-900">
                Language & Hinglish Mode
              </h1>
            </div>
            <p className="max-w-2xl text-xs leading-relaxed text-slate-600">
              English is enabled by default. Toggle <strong>Hinglish</strong> for natural
              Indian Hinglish (English technical terms + Hindi connecting words) across all
              study notes, hints, flashcards, and answer explanations—while keeping actual
              exam questions in official English.
            </p>
          </div>

          {/* Explicit English / Hinglish Button Switcher */}
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => onUpdateSettings({ ...settings, language: 'en' })}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                settings.language === 'en'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English (Default)
            </button>
            <button
              type="button"
              onClick={() => onUpdateSettings({ ...settings, language: 'hinglish' })}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                settings.language === 'hinglish'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hinglish Mode
            </button>
          </div>
        </div>

        {/* Live Preview */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
          <div className="font-bold text-slate-800">
            Active Mode Preview ({settings.language === 'hinglish' ? 'Hinglish' : 'English'}):
          </div>
          <p className="mt-1 text-slate-600">
            {tText(UI_COPY.examSafeBanner, settings.language)}
          </p>
        </div>
      </section>

      {/* Study Preferences */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-bold text-slate-900">Exam & Study Preferences</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Target Exam Date
            </label>
            <input
              type="date"
              value={settings.targetExamDate}
              onChange={(e) =>
                onUpdateSettings({ ...settings, targetExamDate: e.target.value })
              }
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-amber-400"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              Updates the countdown badge in the top header.
            </p>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div>
              <div className="text-xs font-bold text-slate-900">
                Show Hints by Default in Practice
              </div>
              <div className="text-[11px] text-slate-500">
                Automatically reveal topic hints before answering
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onUpdateSettings({
                  ...settings,
                  showHintsByDefault: !settings.showHintsByDefault,
                })
              }
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                settings.showHintsByDefault
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {settings.showHintsByDefault ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </section>

      {/* Pluggable Multi-Certification Pack Importer */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <FilePlus2 className="h-5 w-5 text-indigo-600" />
          <h2 className="text-base font-bold text-slate-900">
            Pluggable Certification Packs (Future Exams)
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-600">
          Add future tracks (like <strong>CCDV-P</strong>) either as TypeScript modules under{' '}
          <code className="rounded bg-slate-100 px-1 py-0.5">src/packs/</code> or by importing
          a JSON <code className="rounded bg-slate-100 px-1 py-0.5">CertPack</code> below
          without changing app architecture.
        </p>

        <textarea
          rows={5}
          value={packJsonInput}
          onChange={(e) => setPackJsonInput(e.target.value)}
          placeholder='Paste a valid CertPack JSON object here (with meta, domains, questions, flashcards)...'
          className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-800 outline-none focus:border-indigo-400"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={!packJsonInput.trim()}
            onClick={handleImportPack}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            <Upload className="h-3.5 w-3.5" /> Validate & Import Pack
          </button>

          {packMessage && (
            <span
              className={`text-xs font-semibold ${
                packMessage.type === 'ok' ? 'text-emerald-700' : 'text-rose-700'
              }`}
            >
              {packMessage.text}
            </span>
          )}
        </div>

        {customPacks.length > 0 && (
          <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
            <div className="text-xs font-bold text-slate-700">Imported Custom Packs</div>
            {customPacks.map((cp) => (
              <div
                key={cp.meta.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2 text-xs"
              >
                <span>
                  <strong>{cp.meta.code}</strong> — {cp.meta.title} ({cp.questions.length} Qs)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    deleteCustomPack(cp.meta.id)
                    onRefreshCatalog(
                      settings.activeCertId === cp.meta.id ? 'ccdv-f' : undefined,
                    )
                  }}
                  className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Data Backup & Reset */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-bold text-slate-900">
          Backup, Restore & Progress Management
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          All study progress is saved locally in your browser (per certification ID). Export
          a JSON backup anytime before switching devices.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportProgress}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" /> Export Progress JSON
          </button>

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50">
            <Upload className="h-3.5 w-3.5" />
            <span>Import Backup JSON</span>
            <input
              type="file"
              accept="application/json"
              onChange={handleImportBackupFile}
              className="hidden"
            />
          </label>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset {activePack.meta.code} Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetCurrentCertProgress()
                  setConfirmReset(false)
                }}
                className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white hover:bg-rose-700"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {backupMessage && (
          <div
            className={`mt-3 inline-flex items-center gap-1.5 text-xs font-semibold ${
              backupMessage.type === 'ok' ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{backupMessage.text}</span>
          </div>
        )}
      </section>
    </div>
  )
}
