import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Bookmark,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Layers,
  Pill,
  Search,
  TestTube2,
} from 'lucide-react'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TESTS } from '../data/labs'
import { MEDICATION_BY_ID } from '../data/medications'
import type { BloodTest, LabPanelCategory, MasteryStatus } from '../types/clinical'
import { LAB_PANEL_LABELS } from '../types/clinical'
import { StudyControls } from './StudyControls'

interface BloodTestsViewProps {
  selectedLabId: string | null
  onSelectLab: (id: string | null) => void
  onNavigateToMedication: (medId: string) => void
  onNavigateToCase: (caseId: string) => void
  bookmarkedLabs: string[]
  onToggleBookmark: (id: string) => boolean
  mastery: Record<string, MasteryStatus>
  onSetMastery: (key: string, status: MasteryStatus | null) => void
  personalNotes: Record<string, string>
  onSaveNote: (key: string, text: string) => void
}

const PANELS: ('all' | LabPanelCategory)[] = [
  'all',
  'uec',
  'fbc',
  'lfts',
  'coags',
  'cardiac-sepsis',
  'bone-endocrine',
  'blood-gas',
]

function ReferenceRangeBar({ test }: { test: BloodTest }) {
  const { min, criticalLow, low, high, criticalHigh, max } = test.rangeScale
  const span = max - min || 1
  const pct = (v: number) => Math.max(0, Math.min(100, ((v - min) / span) * 100))

  const normStart = pct(low)
  const normWidth = Math.max(4, pct(high) - normStart)
  const critLowWidth = criticalLow !== undefined ? pct(criticalLow) : 0
  const critHighStart = criticalHigh !== undefined ? pct(criticalHigh) : 100

  return (
    <div className="space-y-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-xs font-medium text-[var(--text-subtle)]">
          Australian SI Reference Range
        </span>
        <span className="font-mono-data text-sm font-semibold text-[var(--primary)]">
          {test.normalRangeText}
        </span>
      </div>

      <div className="relative h-3 w-full overflow-hidden rounded-md bg-amber-200/70 dark:bg-amber-900/40">
        {critLowWidth > 0 && (
          <div
            className="absolute inset-y-0 left-0 bg-rose-500/80 dark:bg-rose-500/70"
            style={{ width: `${critLowWidth}%` }}
          />
        )}
        <div
          className="absolute inset-y-0 bg-teal-600 dark:bg-teal-400"
          style={{ left: `${normStart}%`, width: `${normWidth}%` }}
        />
        {critHighStart < 100 && (
          <div
            className="absolute inset-y-0 right-0 bg-rose-500/80 dark:bg-rose-500/70"
            style={{ width: `${100 - critHighStart}%` }}
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-subtle)]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-xs bg-teal-600 dark:bg-teal-400" />
            Normal
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-block h-2 w-2 rounded-xs bg-amber-400/80" />
            Abnormal
          </span>
          {(criticalLow !== undefined || criticalHigh !== undefined) && (
            <span className="inline-flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-xs bg-rose-500" />
              Critical / Escalate
            </span>
          )}
        </div>
        <span className="font-mono-data">Units: {test.unit}</span>
      </div>

      {test.criticalNote && (
        <div className="mt-1 flex items-start gap-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1.5 text-xs font-medium text-[var(--accent)]">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{test.criticalNote}</span>
        </div>
      )}
    </div>
  )
}

export function BloodTestsView({
  selectedLabId,
  onSelectLab,
  onNavigateToMedication,
  onNavigateToCase,
  bookmarkedLabs,
  onToggleBookmark,
  mastery,
  onSetMastery,
  personalNotes,
  onSaveNote,
}: BloodTestsViewProps) {
  const [search, setSearch] = useState('')
  const [panelFilter, setPanelFilter] = useState<'all' | LabPanelCategory>('all')
  const [directionTab, setDirectionTab] = useState<'high' | 'low'>('high')
  const [physOpen, setPhysOpen] = useState(false)

  const filteredLabs = useMemo(() => {
    const q = search.trim().toLowerCase()
    return BLOOD_TESTS.filter((l) => {
      if (panelFilter !== 'all' && l.panel !== panelFilter) return false
      if (!q) return true
      const hay = `${l.name} ${l.shortCode} ${l.high.term} ${l.low.term} ${l.whatItMeasures}`.toLowerCase()
      return hay.includes(q)
    })
  }, [search, panelFilter])

  const activeLab: BloodTest | null = useMemo(() => {
    if (selectedLabId) {
      return BLOOD_TESTS.find((l) => l.id === selectedLabId) ?? filteredLabs[0] ?? null
    }
    return filteredLabs[0] ?? null
  }, [selectedLabId, filteredLabs])

  const relatedCases = useMemo(() => {
    if (!activeLab) return []
    return LAB_QUIZ_CASES.filter((c) => c.linkedLabIds.includes(activeLab.id))
  }, [activeLab])

  const handleSelectLab = (id: string) => {
    onSelectLab(id)
    setPhysOpen(false)
    setDirectionTab('high')
  }

  const abnormalProfile = activeLab ? activeLab[directionTab] : null

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
          Blood Tests &amp; Clinical Meaning
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          {BLOOD_TESTS.length} Australian SI hospital blood tests — what each result measures, what
          High vs Low means, and exactly how nursing care changes at the bedside.
        </p>
      </div>

      {/* Filters */}
      <div className="surface-card space-y-3 p-3.5 sm:p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search analyte (Potassium, K+, INR, Lactate, Hb, Neutrophils, Troponin)..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] py-2 pl-9 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
          {PANELS.map((panel) => {
            const active = panelFilter === panel
            return (
              <button
                key={panel}
                type="button"
                onClick={() => setPanelFilter(panel)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-white dark:text-slate-950'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {panel === 'all' ? 'All Panels' : LAB_PANEL_LABELS[panel].split(' / ')[0]}
              </button>
            )
          })}
        </div>
      </div>

      {/* Master-Detail Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left List */}
        <div
          className={`space-y-2 lg:col-span-4 ${
            selectedLabId ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="space-y-2 lg:max-h-[calc(100vh-240px)] lg:overflow-y-auto lg:pr-1">
            {filteredLabs.map((lab) => {
              const isSelected = activeLab?.id === lab.id
              const isSaved = bookmarkedLabs.includes(lab.id)
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => handleSelectLab(lab.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[var(--primary)] bg-[var(--primary-soft)]'
                      : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono-data text-xs font-semibold text-[var(--primary)]">
                          {lab.shortCode}
                        </span>
                        <span className="truncate text-sm font-semibold text-[var(--text)]">
                          {lab.name}
                        </span>
                      </div>
                      <div className="mt-1 font-mono-data text-xs text-[var(--text-muted)]">
                        {lab.normalRangeText}
                      </div>
                    </div>
                    {isSaved && (
                      <Bookmark className="h-3.5 w-3.5 shrink-0 fill-current text-[var(--primary)]" />
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Right Detail */}
        <div className={`lg:col-span-8 ${selectedLabId ? 'block' : 'hidden lg:block'}`}>
          {activeLab && abnormalProfile ? (
            <article className="surface-card-elevated space-y-5 p-5 sm:p-6">
              <button
                type="button"
                onClick={() => onSelectLab(null)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)] lg:hidden"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Blood Tests</span>
              </button>

              {/* Header */}
              <div className="space-y-3 border-b border-[var(--border)] pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium text-[var(--text-subtle)]">
                      {LAB_PANEL_LABELS[activeLab.panel]}
                    </div>
                    <h2 className="mt-0.5 flex items-baseline gap-2.5 text-2xl font-semibold tracking-tight text-[var(--text)]">
                      <span>{activeLab.name}</span>
                      <span className="font-mono-data text-base font-semibold text-[var(--primary)]">
                        {activeLab.shortCode}
                      </span>
                    </h2>
                  </div>

                  {relatedCases.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onNavigateToCase(relatedCases[0].id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-2 text-xs font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
                    >
                      <ClipboardCheck className="h-3.5 w-3.5" />
                      <span>Practice Case Quiz ({relatedCases.length})</span>
                    </button>
                  )}
                </div>

                <ReferenceRangeBar test={activeLab} />
              </div>

              {/* Plain English & Expandable Physiology */}
              <section className="space-y-3">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    What This Result Actually Measures
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                    {activeLab.whatItMeasures}
                  </p>
                </div>

                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]">
                  <button
                    type="button"
                    onClick={() => setPhysOpen((v) => !v)}
                    className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold text-[var(--text)]"
                  >
                    <span className="flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-[var(--primary)]" />
                      <span>Deeper Physiology &amp; Clinical Nuances</span>
                    </span>
                    {physOpen ? (
                      <ChevronUp className="h-4 w-4 text-[var(--text-subtle)]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[var(--text-subtle)]" />
                    )}
                  </button>
                  {physOpen && (
                    <p className="border-t border-[var(--border)] px-3.5 py-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {activeLab.deeperPhysiology}
                    </p>
                  )}
                </div>
              </section>

              {/* HIGH vs LOW Interactive Clinical Switcher */}
              <section className="space-y-4">
                <div className="grid grid-cols-2 gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-1">
                  <button
                    type="button"
                    onClick={() => setDirectionTab('high')}
                    className={`flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                      directionTab === 'high'
                        ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    <ArrowUp className="h-4 w-4" />
                    <span>If HIGH ({activeLab.high.term.split(' ')[0]})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDirectionTab('low')}
                    className={`flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                      directionTab === 'low'
                        ? 'bg-[var(--surface)] text-sky-700 shadow-xs dark:text-sky-400'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    <ArrowDown className="h-4 w-4" />
                    <span>If LOW ({activeLab.low.term.split(' ')[0]})</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="text-base font-semibold text-[var(--text)]">
                    {abnormalProfile.term}
                  </div>

                  {/* Care Changes — The Hero Clinical Value */}
                  <div className="rounded-lg border border-[var(--primary-border)] bg-[var(--primary-soft)] p-4">
                    <h4 className="text-sm font-semibold text-[var(--primary)]">
                      How Management of Care Changes (Nursing Actions)
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text)]">
                      {abnormalProfile.careChanges.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-0.5 font-mono-data text-xs font-semibold text-[var(--primary)]">
                            {idx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Escalation Trigger */}
                  <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--text)]">
                    <span className="font-semibold text-[var(--accent)]">Escalation Trigger: </span>
                    {abnormalProfile.escalationTrigger}
                  </div>

                  {/* Causes & Signs 2-Column */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                        Common Hospital Causes
                      </h4>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-muted)]">
                        {abnormalProfile.commonCauses.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                        Bedside Signs to Assess For
                      </h4>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-muted)]">
                        {abnormalProfile.clinicalSigns.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Specimen Collection Pearls */}
              <section className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                  <TestTube2 className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span>Specimen &amp; Interpretation Pearls</span>
                </h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-[var(--text-muted)]">
                  {activeLab.specimenPearls.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </section>

              {/* Related Medications */}
              {activeLab.linkedMedicationIds.length > 0 && (
                <section className="space-y-2">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                    <Pill className="h-3.5 w-3.5" />
                    <span>Medications Closely Linked to {activeLab.shortCode}</span>
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activeLab.linkedMedicationIds.map((medId) => {
                      const med = MEDICATION_BY_ID[medId]
                      if (!med) return null
                      return (
                        <button
                          key={medId}
                          type="button"
                          onClick={() => onNavigateToMedication(medId)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        >
                          <span>{med.genericName}</span>
                          <span className="font-mono-data text-[11px] text-[var(--text-subtle)]">
                            ({med.brandNamesAU[0]})
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </section>
              )}

              <StudyControls
                itemKey={`lab:${activeLab.id}`}
                itemLabel={`${activeLab.name} (${activeLab.shortCode})`}
                isBookmarked={bookmarkedLabs.includes(activeLab.id)}
                onToggleBookmark={() => onToggleBookmark(activeLab.id)}
                mastery={mastery[`lab:${activeLab.id}`]}
                onSetMastery={(status) => onSetMastery(`lab:${activeLab.id}`, status)}
                note={personalNotes[`lab:${activeLab.id}`]}
                onSaveNote={(text) => onSaveNote(`lab:${activeLab.id}`, text)}
              />
            </article>
          ) : null}
        </div>
      </div>
    </div>
  )
}
