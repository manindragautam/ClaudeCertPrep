import type { AppSettings, CertPack, CertProgress } from './types'

const SETTINGS_KEY = 'claudecertprep_settings_v1'
const PROGRESS_KEY = 'claudecertprep_progress_v1'
const CUSTOM_PACKS_KEY = 'claudecertprep_custom_packs_v1'

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'en',
  activeCertId: 'ccdv-f',
  targetExamDate: '2026-12-23',
  showHintsByDefault: false,
}

export const EMPTY_PROGRESS: CertProgress = {
  readSections: [],
  questionStats: {},
  flashcardStatus: {},
  mockAttempts: [],
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw) as Partial<AppSettings>
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      language: parsed.language === 'hinglish' ? 'hinglish' : 'en',
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: AppSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

export function loadAllProgress(): Record<string, CertProgress> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Record<string, CertProgress>
  } catch {
    return {}
  }
}

export function loadCertProgress(certId: string): CertProgress {
  const all = loadAllProgress()
  const entry = all[certId]
  if (!entry) return { ...EMPTY_PROGRESS, readSections: [], questionStats: {}, flashcardStatus: {}, mockAttempts: [] }
  return {
    readSections: entry.readSections ?? [],
    questionStats: entry.questionStats ?? {},
    flashcardStatus: entry.flashcardStatus ?? {},
    mockAttempts: entry.mockAttempts ?? [],
  }
}

export function saveCertProgress(certId: string, progress: CertProgress): void {
  const all = loadAllProgress()
  all[certId] = progress
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(all))
}

export function resetCertProgress(certId: string): void {
  const all = loadAllProgress()
  delete all[certId]
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(all))
}

export function exportBackupPayload(): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      settings: loadSettings(),
      progress: loadAllProgress(),
    },
    null,
    2,
  )
}

export function importBackupPayload(jsonText: string): { ok: boolean; error?: string } {
  try {
    const parsed = JSON.parse(jsonText) as {
      settings?: Partial<AppSettings>
      progress?: Record<string, CertProgress>
    }
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Invalid JSON backup object.' }
    }
    if (parsed.settings) {
      saveSettings({ ...DEFAULT_SETTINGS, ...parsed.settings })
    }
    if (parsed.progress && typeof parsed.progress === 'object') {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(parsed.progress))
    }
    return { ok: true }
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to parse backup JSON.',
    }
  }
}

export function loadCustomPacks(): CertPack[] {
  try {
    const raw = localStorage.getItem(CUSTOM_PACKS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as CertPack[]) : []
  } catch {
    return []
  }
}

export function validateCertPack(candidate: unknown): {
  ok: boolean
  pack?: CertPack
  error?: string
} {
  if (!candidate || typeof candidate !== 'object') {
    return { ok: false, error: 'Pack must be a JSON object.' }
  }
  const obj = candidate as Partial<CertPack>
  if (!obj.meta?.id || !obj.meta?.title || !obj.meta?.examConfig) {
    return { ok: false, error: 'Missing required meta fields (id, title, examConfig).' }
  }
  if (!Array.isArray(obj.domains) || obj.domains.length === 0) {
    return { ok: false, error: 'Pack must include at least one domain.' }
  }
  if (!Array.isArray(obj.questions)) {
    return { ok: false, error: 'Pack must include a questions array.' }
  }
  if (!Array.isArray(obj.flashcards)) {
    return { ok: false, error: 'Pack must include a flashcards array.' }
  }
  return { ok: true, pack: obj as CertPack }
}

export function saveCustomPack(pack: CertPack): void {
  const existing = loadCustomPacks().filter((p) => p.meta.id !== pack.meta.id)
  existing.push(pack)
  localStorage.setItem(CUSTOM_PACKS_KEY, JSON.stringify(existing))
}

export function deleteCustomPack(certId: string): void {
  const remaining = loadCustomPacks().filter((p) => p.meta.id !== certId)
  localStorage.setItem(CUSTOM_PACKS_KEY, JSON.stringify(remaining))
}
