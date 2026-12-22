import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  BookA,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  Pill,
  Search,
  X,
} from 'lucide-react'
import { CURRICULUM_LESSONS } from '../data/curriculum'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TESTS } from '../data/labs'
import type { MedicalAbbreviation, Medication } from '../types/clinical'
import {
  rankMedicationsFuzzy,
  scoreAbbreviationQuery,
  scoreBloodTestQuery,
} from '../utils/fuzzySearch'
import { getLaymanDrugClass } from '../utils/laymanTerms'

interface GlobalSearchModalProps {
  open: boolean
  onClose: () => void
  allMedications: Medication[]
  allAbbreviations: MedicalAbbreviation[]
  onSelectLesson: (id: string) => void
  onSelectMedication: (id: string) => void
  onSelectLab: (id: string) => void
  onSelectCase: (id: string) => void
  onSelectAbbreviation: (id: string) => void
}

interface SearchHit {
  type: 'lesson' | 'med' | 'lab' | 'case' | 'abbr'
  id: string
  title: string
  subtitle: string
  tag?: string
  danger?: boolean
}

export function GlobalSearchModal({
  open,
  onClose,
  allMedications,
  allAbbreviations,
  onSelectLesson,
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

  const { results, isClosestFallback } = useMemo<{
    results: SearchHit[]
    isClosestFallback: boolean
  }>(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      return {
        isClosestFallback: false,
        results: [
          { type: 'lesson', id: CURRICULUM_LESSONS[0].id, title: 'Lesson 1.1: Australian Med Charts & APINCH', subtitle: 'Start guided course from the beginning', tag: 'Learn' },
          { type: 'med', id: 'sacubitril-valsartan', title: 'Sacubitril + Valsartan (Entresto)', subtitle: 'ARNI · Modern Heart-Failure Protector', tag: 'S4' },
          { type: 'med', id: 'enoxaparin', title: 'Enoxaparin (Clexane)', subtitle: 'LMWH Anticoagulant · APINCH High-Alert', tag: 'High-Alert', danger: true },
          { type: 'lab', id: 'potassium', title: 'Potassium (K+)', subtitle: '3.5 – 5.2 mmol/L · Hyper/Hypokalaemia', tag: 'UEC' },
          { type: 'case', id: 'case-hyperkalaemia-aki', title: 'Case: Hyperkalaemia & AKI on ACEi', subtitle: 'Interactive SI pathology panel quiz', tag: 'Quiz' },
          { type: 'abbr', id: 'err-u-iu', title: 'U / IU — Error-Prone Abbreviation', subtitle: 'Write "units" in full (ACSQHC)', tag: 'Do Not Use', danger: true },
        ],
      }
    }

    const hits: SearchHit[] = []
    const medRanked = rankMedicationsFuzzy(allMedications, q)

    for (const mHit of medRanked.matches.filter((x) => x.isExact)) {
      const m = mHit.item
      const layman = getLaymanDrugClass(m)
      hits.push({
        type: 'med',
        id: m.id,
        title: m.brandNamesAU.length > 0
          ? `${m.genericName} (${m.brandNamesAU.slice(0, 2).join(', ')})`
          : m.genericName,
        subtitle: layman ? `${m.drugClass} · ${layman}` : m.drugClass,
        tag: m.isCustom ? 'Custom' : m.highAlert ? 'High-Alert' : m.schedule,
        danger: m.highAlert,
      })
    }

    for (const l of BLOOD_TESTS) {
      const hay = `${l.name} ${l.shortCode} ${l.high.term} ${l.low.term} ${l.whatItMeasures}`.toLowerCase()
      if (hay.includes(q)) {
        hits.push({
          type: 'lab',
          id: l.id,
          title: `${l.name} (${l.shortCode})`,
          subtitle: `Normal: ${l.normalRangeText}`,
          tag: l.unit,
        })
      }
    }

    for (const a of allAbbreviations) {
      const hay = `${a.abbr} ${a.meaning} ${a.nursingNote}`.toLowerCase()
      if (hay.includes(q)) {
        hits.push({
          type: 'abbr',
          id: a.id,
          title: `${a.abbr} — ${a.meaning}`,
          subtitle: a.safeAlternative ? `Safe: ${a.safeAlternative}` : a.contextExample,
          tag: a.isCustom ? 'Custom' : a.isErrorProne ? 'Do Not Use' : 'Abbr',
          danger: Boolean(a.isErrorProne),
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
          tag: 'Lab Case',
        })
      }
    }

    for (const lesson of CURRICULUM_LESSONS) {
      const hay = `${lesson.title} ${lesson.moduleTitle} ${lesson.summary}`.toLowerCase()
      if (hay.includes(q)) {
        hits.push({
          type: 'lesson',
          id: lesson.id,
          title: `Lesson ${lesson.lessonNumber}: ${lesson.title}`,
          subtitle: lesson.moduleTitle,
          tag: 'Learn',
        })
      }
    }

    if (hits.length > 0) {
      return { results: hits.slice(0, 20), isClosestFallback: false }
    }

    // Automatic closest-match fallback across medications, labs & abbreviations!
    const fuzzyScored: { score: number; hit: SearchHit }[] = []

    for (const mHit of medRanked.matches.slice(0, 6)) {
      const m = mHit.item
      const layman = getLaymanDrugClass(m)
      fuzzyScored.push({
        score: mHit.score + 0.04,
        hit: {
          type: 'med',
          id: m.id,
          title: m.brandNamesAU.length > 0
            ? `${m.genericName} (${m.brandNamesAU.slice(0, 2).join(', ')})`
            : m.genericName,
          subtitle: layman ? `${m.drugClass} · ${layman}` : m.drugClass,
          tag: 'Closest Med',
        },
      })
    }

    for (const l of BLOOD_TESTS) {
      const s = scoreBloodTestQuery(l, q)
      if (s.score >= 0.48) {
        fuzzyScored.push({
          score: s.score,
          hit: {
            type: 'lab',
            id: l.id,
            title: `${l.name} (${l.shortCode})`,
            subtitle: `Illustrative SI range: ${l.normalRangeText}`,
            tag: 'Closest Lab',
          },
        })
      }
    }

    for (const a of allAbbreviations) {
      const s = scoreAbbreviationQuery(a, q)
      if (s.score >= 0.55) {
        fuzzyScored.push({
          score: s.score,
          hit: {
            type: 'abbr',
            id: a.id,
            title: `${a.abbr} — ${a.meaning}`,
            subtitle: a.safeAlternative ? `Safe: ${a.safeAlternative}` : a.contextExample,
            tag: 'Closest Abbr',
          },
        })
      }
    }

    const fallbackHits = fuzzyScored
      .sort((a, b) => b.score - a.score)
      .slice(0, 10)
      .map((x) => x.hit)

    return { results: fallbackHits, isClosestFallback: fallbackHits.length > 0 }
  }, [query, allMedications, allAbbreviations])

  if (!open) return null

  const handleSelect = (hit: SearchHit) => {
    onClose()
    if (hit.type === 'lesson') onSelectLesson(hit.id)
    else if (hit.type === 'med') onSelectMedication(hit.id)
    else if (hit.type === 'lab') onSelectLab(hit.id)
    else if (hit.type === 'case') onSelectCase(hit.id)
    else onSelectAbbreviation(hit.id)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/35 px-3 pt-16 sm:pt-20"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search WardWise AU"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results.length > 0) {
                e.preventDefault()
                handleSelect(results[0])
              }
            }}
            placeholder="Search drug, AU brand (Entresto, Bisoprolol), plain term (painkiller, water pill), lab — typos OK..."
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded p-1 text-[var(--text-subtle)] hover:text-[var(--text)]"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono-data text-[11px] text-[var(--text-subtle)]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto divide-y divide-[var(--border)]">
          {isClosestFallback && (
            <div className="bg-amber-50/75 px-4 py-2 text-xs font-medium text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              No exact match for <strong>"{query.trim()}"</strong> — showing closest matches:
            </div>
          )}
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[var(--text-muted)]">
              No results found for "{query}".
            </div>
          ) : (
            results.map((hit) => (
              <button
                key={`${hit.type}-${hit.id}`}
                type="button"
                onClick={() => handleSelect(hit)}
                className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  <span className="mt-0.5 shrink-0 text-[var(--primary)]">
                    {hit.type === 'lesson' && <BookOpen className="h-4 w-4" />}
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
                    <div className="truncate text-xs text-[var(--text-muted)]">{hit.subtitle}</div>
                  </div>
                </div>
                {hit.tag && (
                  <span
                    className={`shrink-0 font-mono-data text-[11px] font-medium ${
                      hit.danger ? 'text-[var(--accent)]' : 'text-[var(--text-subtle)]'
                    }`}
                  >
                    {hit.tag}
                  </span>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
