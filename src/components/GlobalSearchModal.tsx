import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  BookA,
  ClipboardCheck,
  FlaskConical,
  Pill,
  Search,
  X,
} from 'lucide-react'
import { MEDICAL_ABBREVIATIONS } from '../data/abbreviations'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TESTS } from '../data/labs'
import { MEDICATIONS } from '../data/medications'

interface GlobalSearchModalProps {
  open: boolean
  onClose: () => void
  onSelectMedication: (id: string) => void
  onSelectLab: (id: string) => void
  onSelectCase: (id: string) => void
  onSelectAbbreviation: (id: string) => void
}

interface SearchHit {
  type: 'med' | 'lab' | 'case' | 'abbr'
  id: string
  title: string
  subtitle: string
  badge?: string
  danger?: boolean
}

export function GlobalSearchModal({
  open,
  onClose,
  onSelectMedication,
  onSelectLab,
  onSelectCase,
  onSelectAbbreviation,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => inputRef.current?.focus(), 20)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return [
        { type: 'med', id: 'furosemide', title: 'Furosemide (Lasix)', subtitle: 'Loop Diuretic · Med-Surg', badge: 'S4' },
        { type: 'med', id: 'enoxaparin', title: 'Enoxaparin (Clexane)', subtitle: 'LMWH Anticoagulant · APINCH High-Alert', badge: 'High-Alert', danger: true },
        { type: 'lab', id: 'potassium', title: 'Potassium (K+)', subtitle: '3.5 – 5.2 mmol/L · Hyper/Hypokalaemia', badge: 'UEC' },
        { type: 'lab', id: 'inr', title: 'INR', subtitle: '0.8 – 1.2 (Warfarin 2.0–3.0)', badge: 'COAGS' },
        { type: 'case', id: 'case-hyperkalaemia-aki', title: 'Case: Hyperkalaemia & AKI on ACEi', subtitle: 'Interactive pathology panel quiz', badge: 'Quiz' },
        { type: 'abbr', id: 'err-u-iu', title: 'U / IU — Error-Prone Abbreviation', subtitle: 'Write "units" in full (ACSQHC)', badge: 'Do Not Use', danger: true },
      ]
    }

    const hits: SearchHit[] = []

    for (const m of MEDICATIONS) {
      const hay = `${m.genericName} ${m.brandNamesAU.join(' ')} ${m.drugClass} ${m.indications.join(' ')} ${m.plainEnglishSummary}`.toLowerCase()
      if (hay.includes(q)) {
        hits.push({
          type: 'med',
          id: m.id,
          title: `${m.genericName} (${m.brandNamesAU.slice(0, 2).join(', ')})`,
          subtitle: m.drugClass,
          badge: m.highAlert ? 'High-Alert' : m.schedule,
          danger: m.highAlert,
        })
      }
    }

    for (const l of BLOOD_TESTS) {
      const hay = `${l.name} ${l.shortCode} ${l.high.term} ${l.low.term} ${l.whatItMeasures}`.toLowerCase()
      if (hay.includes(q)) {
        hits.push({
          type: 'lab',
          id: l.id,
          title: `${l.name} (${l.shortCode})`,
          subtitle: `Normal: ${l.normalRangeText}`,
          badge: l.unit,
        })
      }
    }

    for (const c of LAB_QUIZ_CASES) {
      const hay = `${c.title} ${c.patientSummary} ${c.currentMeds.join(' ')}`.toLowerCase()
      if (hay.includes(q)) {
        hits.push({
          type: 'case',
          id: c.id,
          title: c.title,
          subtitle: c.panelName,
          badge: 'Lab Case',
        })
      }
    }

    for (const a of MEDICAL_ABBREVIATIONS) {
      const hay = `${a.abbr} ${a.meaning} ${a.nursingNote}`.toLowerCase()
      if (hay.includes(q)) {
        hits.push({
          type: 'abbr',
          id: a.id,
          title: `${a.abbr} — ${a.meaning}`,
          subtitle: a.safeAlternative ? `Safe: ${a.safeAlternative}` : a.contextExample,
          badge: a.isErrorProne ? 'Do Not Use' : 'Abbr',
          danger: Boolean(a.isErrorProne),
        })
      }
    }

    return hits.slice(0, 18)
  }, [query])

  if (!open) return null

  const handleSelect = (hit: SearchHit) => {
    onClose()
    if (hit.type === 'med') onSelectMedication(hit.id)
    else if (hit.type === 'lab') onSelectLab(hit.id)
    else if (hit.type === 'case') onSelectCase(hit.id)
    else onSelectAbbreviation(hit.id)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 px-3 pt-14 sm:pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search medications, blood tests, and hospital abbreviations"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search generic or AU brand (Lasix, Clexane, Keppra), lab (K+, INR), or abbr (NOF, GCS)..."
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-md p-1 text-[var(--text-subtle)] hover:bg-[var(--bg)] hover:text-[var(--text)]"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[var(--border)] px-2 py-1 text-xs font-medium text-[var(--text-subtle)] hover:text-[var(--text)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-2">
          <div className="px-2 pb-1.5 pt-1 text-xs font-medium text-[var(--text-subtle)]">
            {query.trim() ? `${results.length} matches across WardWise AU` : 'Quick clinical lookups'}
          </div>
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No results found for "{query}". Try a generic name, Australian brand (e.g. Panadol,
              Tazocin), SI lab code (K+, Hb, CRP), or hospital abbreviation.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((hit) => (
                <li key={`${hit.type}-${hit.id}`}>
                  <button
                    type="button"
                    onClick={() => handleSelect(hit)}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-[var(--bg)]"
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span className="mt-0.5 shrink-0 text-[var(--primary)]">
                        {hit.type === 'med' && <Pill className="h-4 w-4" />}
                        {hit.type === 'lab' && <FlaskConical className="h-4 w-4" />}
                        {hit.type === 'case' && <ClipboardCheck className="h-4 w-4" />}
                        {hit.type === 'abbr' &&
                          (hit.danger ? (
                            <AlertTriangle className="h-4 w-4 text-[var(--accent)]" />
                          ) : (
                            <BookA className="h-4 w-4" />
                          ))}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-[var(--text)]">
                          {hit.title}
                        </div>
                        <div className="truncate text-xs text-[var(--text-muted)]">
                          {hit.subtitle}
                        </div>
                      </div>
                    </div>
                    {hit.badge && (
                      <span
                        className={`shrink-0 rounded-md border px-2 py-0.5 font-mono-data text-[11px] font-medium ${
                          hit.danger
                            ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                        }`}
                      >
                        {hit.badge}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
