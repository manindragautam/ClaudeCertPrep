import { Check, Layers, PlusCircle, X } from 'lucide-react'
import type { CertCatalogEntry } from '../core/types'

interface CertSwitcherModalProps {
  open: boolean
  onClose: () => void
  catalog: CertCatalogEntry[]
  activeCertId: string
  onSelectCert: (certId: string) => void
  onOpenSettings: () => void
}

export function CertSwitcherModal({
  open,
  onClose,
  catalog,
  activeCertId,
  onSelectCert,
  onOpenSettings,
}: CertSwitcherModalProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-amber-600" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Certification Track Switcher
              </h2>
              <p className="text-xs text-slate-500">
                Pluggable content packs — progress is isolated per certification
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-3 overflow-y-auto p-6">
          {catalog.map((entry) => {
            const { meta } = entry
            const isSelected = meta.id === activeCertId
            const isComingSoon = meta.status === 'coming_soon'

            return (
              <div
                key={meta.id}
                className={`rounded-xl border p-4 transition ${
                  isSelected
                    ? 'border-amber-400 bg-amber-50/50 ring-1 ring-amber-200'
                    : isComingSoon
                      ? 'border-dashed border-slate-200 bg-slate-50/70'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white">
                        {meta.code}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {meta.version}
                      </span>
                      {isComingSoon && (
                        <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                          Template Ready
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{meta.title}</h3>
                    <p className="text-xs text-slate-600">{meta.subtitle}</p>
                  </div>

                  {isSelected ? (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white">
                      <Check className="h-3.5 w-3.5" /> Active
                    </span>
                  ) : isComingSoon ? (
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        onOpenSettings()
                      }}
                      className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                    >
                      Import Pack JSON
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCert(meta.id)
                        onClose()
                      }}
                      className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                    >
                      Switch Track
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-6 py-3.5 text-xs text-slate-600 rounded-b-2xl">
          <span>
            Want to add <strong>CCDV-P</strong> or another cert? Drop a pack in{' '}
            <code className="rounded bg-slate-200 px-1 py-0.5 text-[11px]">src/packs/</code> or import JSON.
          </span>
          <button
            type="button"
            onClick={() => {
              onClose()
              onOpenSettings()
            }}
            className="inline-flex items-center gap-1 font-semibold text-amber-700 hover:text-amber-800"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Import JSON Pack
          </button>
        </div>
      </div>
    </div>
  )
}
