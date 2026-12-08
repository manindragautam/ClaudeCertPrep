import { loadCustomPacks } from '../core/storage'
import type { CertCatalogEntry, CertPack } from '../core/types'
import { ccdvFMeta } from './ccdv-f/meta'
import { ccdvPMeta } from './ccdv-p/meta'

/**
 * Central Certification Registry.
 * To add a new certification (e.g. CCDV-P or CCAR-F) in the future:
 * 1. Create src/packs/<cert-id>/ with meta.ts and index.ts exporting a CertPack.
 * 2. Register one entry in BUILTIN_CERT_CATALOG below.
 * Zero changes to core engine, UI components, scoring, or routing!
 */
export const BUILTIN_CERT_CATALOG: CertCatalogEntry[] = [
  {
    meta: ccdvFMeta,
    loadPack: async () => {
      const mod = await import('./ccdv-f')
      return mod.ccdvFPack
    },
  },
  {
    meta: ccdvPMeta,
    loadPack: async () => {
      throw new Error(
        'CCDV-P is a template track placeholder. Populate src/packs/ccdv-p/ or import a JSON pack in Settings.',
      )
    },
  },
]

export function getFullCertCatalog(): CertCatalogEntry[] {
  const customEntries: CertCatalogEntry[] = loadCustomPacks().map((pack: CertPack) => ({
    meta: pack.meta,
    loadPack: async () => pack,
  }))

  const builtinIds = new Set(BUILTIN_CERT_CATALOG.map((c) => c.meta.id))
  const uniqueCustom = customEntries.filter((c) => !builtinIds.has(c.meta.id))
  return [...BUILTIN_CERT_CATALOG, ...uniqueCustom]
}
