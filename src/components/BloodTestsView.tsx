import { useMemo, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ClipboardCheck,
  Layers,
  Pill,
  Search,
} from 'lucide-react'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TESTS } from '../data/labs'
import { LAB_RANGE_STUDY_NOTE, getBloodTestSources } from '../data/legalAndSources'
import type { BloodTest, LabPanelCategory, MasteryStatus, Medication } from '../types/clinical'
import { LAB_PANEL_LABELS } from '../types/clinical'
import { scoreBloodTestQuery } from '../utils/fuzzySearch'
import { PANEL_ACTIVE_TAB_CLASSES, PANEL_BADGE_CLASSES } from '../utils/themeTones'
import { PageGuideButton } from './PageGuideButton'
import { PixelTestTube, PixelWarning } from './PixelIcons'
import { SourceCitationsBar } from './SourceCitationsBar'
import { StudyControls } from './StudyControls'

interface BloodTestsViewProps {
  allMedications: Medication[]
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
  onOpenLegal: () => void
  onOpenPageGuide: () => void
  pageGuideUnseen?: boolean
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
    <div className="mt-4 space-y-2.5 rounded-lg bg-[var(--bg-subtle)] p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-xs font-medium text-[var(--text-subtle)]">
          Illustrative Australian Adult SI Study Range
        </span>
        <span className="font-mono-data text-[15px] font-semibold text-[var(--primary)]">
          {test.normalRangeText}
        </span>
      </div>

      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-amber-200/80 dark:bg-amber-900/40">
        {critLowWidth > 0 && (
          <div
            className="absolute inset-y-0 left-0 bg-rose-600/85"
            style={{ width: `${critLowWidth}%` }}
          />
        )}
        <div
          className="absolute inset-y-0 bg-teal-600 dark:bg-teal-400"
          style={{ left: `${normStart}%`, width: `${normWidth}%` }}
        />
        {critHighStart < 100 && (
          <div
            className="absolute inset-y-0 right-0 bg-rose-600/85"
            style={{ width: `${100 - critHighStart}%` }}
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-subtle)]">
        <div className="flex items-center gap-3.5">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-teal-600 dark:bg-teal-400" />
            Normal
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-amber-400" />
            Abnormal
          </span>
          {(criticalLow !== undefined || criticalHigh !== undefined) && (
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-xs bg-rose-600" />
              Critical
            </span>
          )}
        </div>
        <span className="font-mono-data">Units: {test.unit}</span>
      </div>

      {test.criticalNote && (
        <div className="clinical-callout-red mt-2 flex items-start gap-2 text-sm font-medium text-[var(--accent)]">
          <PixelWarning size={18} className="mt-0.5" />
          <span>Illustrative critical study alert: {test.criticalNote}</span>
        </div>
      )}
      <p className="text-[11px] leading-relaxed text-[var(--text-subtle)]">
        Reference intervals vary by laboratory, assay, age, and sex — always interpret real results
        against the reporting lab’s reference range.
      </p>
    </div>
  )
}

export function BloodTestsView({
  allMedications,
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
  onOpenLegal,
  onOpenPageGuide,
  pageGuideUnseen,
}: BloodTestsViewProps) {
  const [search, setSearch] = useState('')
  const [panelFilter, setPanelFilter] = useState<'all' | LabPanelCategory>('all')
  const [directionTab, setDirectionTab] = useState<'high' | 'low'>('high')
  const [physOpen, setPhysOpen] = useState(false)

  const medById = useMemo(
    () => Object.fromEntries(allMedications.map((m) => [m.id, m])),
    [allMedications],
  )

  const { filteredLabs, isClosestLabFallback } = useMemo(() => {
    const q = search.trim().toLowerCase()
    const scoped = BLOOD_TESTS.filter((l) => panelFilter === 'all' || l.panel === panelFilter)
    if (!q) return { filteredLabs: scoped, isClosestLabFallback: false }

    const exact = scoped.filter((l) => {
      const hay = `${l.name} ${l.shortCode} ${l.high.term} ${l.low.term} ${l.whatItMeasures}`.toLowerCase()
      return hay.includes(q)
    })
    if (exact.length > 0) return { filteredLabs: exact, isClosestLabFallback: false }

    const closest = scoped
      .map((l) => scoreBloodTestQuery(l, q))
      .filter((s) => s.score >= 0.42)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((s) => s.item)

    return { filteredLabs: closest, isClosestLabFallback: closest.length > 0 }
  }, [search, panelFilter])

  const activeLab: BloodTest | null = useMemo(() => {
    if (selectedLabId) {
      return BLOOD_TESTS.find((l) => l.id === selectedLabId) ?? filteredLabs[0] ?? null
    }
    return filteredLabs[0] ?? null
  }, [selectedLabId, filteredLabs])

  const activeIndex = activeLab ? filteredLabs.findIndex((l) => l.id === activeLab.id) : -1
  const prevLab = activeIndex > 0 ? filteredLabs[activeIndex - 1] : null
  const nextLab =
    activeIndex >= 0 && activeIndex < filteredLabs.length - 1
      ? filteredLabs[activeIndex + 1]
      : null

  const relatedCases = useMemo(() => {
    if (!activeLab) return []
    return LAB_QUIZ_CASES.filter((c) => c.linkedLabIds.includes(activeLab.id))
  }, [activeLab])

  const handleSelectLab = (id: string) => {
    onSelectLab(id)
    setPhysOpen(false)
    setDirectionTab('high')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const abnormalProfile = activeLab ? activeLab[directionTab] : null

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3.5">
        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/60 sm:inline-flex">
          <PixelTestTube size={30} />
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
              Blood Tests &amp; SI Study Guide
            </h1>
            <PageGuideButton
              section="labs"
              isUnseen={pageGuideUnseen}
              onClick={onOpenPageGuide}
            />
          </div>
          <p className="mt-1 text-[15px] text-[var(--text-muted)]">
            {BLOOD_TESTS.length} illustrative Australian SI pathology profiles — what each analyte
            measures and key nursing concepts when values are high or low.
          </p>
        </div>
      </div>

      {/* Search & Panel Filter Sheet */}
      <div className="clinical-sheet space-y-3.5 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter analyte (Potassium, K+, INR, Lactate, Hb, Neutrophils, Troponin)..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] py-2.5 pl-10 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
          {PANELS.map((panel) => {
            const active = panelFilter === panel
            const activeCls =
              panel === 'all'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                : PANEL_ACTIVE_TAB_CLASSES[panel]
            const idleCls =
              panel === 'all'
                ? 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)]'
                : `border ${PANEL_BADGE_CLASSES[panel]} opacity-85 hover:opacity-100`
            return (
              <button
                key={panel}
                type="button"
                onClick={() => setPanelFilter(panel)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active ? activeCls : idleCls
                }`}
              >
                {panel === 'all' ? 'All Panels' : LAB_PANEL_LABELS[panel].split(' / ')[0]}
              </button>
            )
          })}
          <span className="ml-auto font-mono-data text-xs text-[var(--text-subtle)]">
            {isClosestLabFallback ? `${filteredLabs.length} closest` : `${filteredLabs.length} shown`}
          </span>
        </div>

        {isClosestLabFallback && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2 text-xs text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200">
            No exact match for <strong>"{search.trim()}"</strong> — showing closest blood tests to
            what you typed.
          </div>
        )}
      </div>

      {/* Spacious Split View */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className={`lg:col-span-4 ${selectedLabId ? 'hidden lg:block' : 'block'}`}>
          <div className="clinical-sheet divide-y divide-[var(--border)] lg:sticky lg:top-20 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto">
            {filteredLabs.map((lab) => {
              const isSelected = activeLab?.id === lab.id
              const isSaved = bookmarkedLabs.includes(lab.id)
              return (
                <button
                  key={lab.id}
                  type="button"
                  onClick={() => handleSelectLab(lab.id)}
                  className={`flex w-full items-center justify-between gap-2 border-l-[3px] px-4 py-3.5 text-left transition-colors ${
                    isSelected
                      ? 'border-rose-600 bg-rose-50/70 dark:border-rose-400 dark:bg-rose-950/35'
                      : 'border-transparent hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono-data text-xs font-bold text-rose-700 dark:text-rose-400">
                        {lab.shortCode}
                      </span>
                      <span className="truncate text-[15px] font-semibold text-[var(--text)]">
                        {lab.name}
                      </span>
                      {isSaved && (
                        <Bookmark className="h-3.5 w-3.5 shrink-0 fill-current text-rose-600 dark:text-rose-400" />
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="font-mono-data text-xs text-[var(--text-muted)]">
                        {lab.normalRangeText}
                      </span>
                      <span
                        className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${PANEL_BADGE_CLASSES[lab.panel]}`}
                      >
                        {LAB_PANEL_LABELS[lab.panel].split(' / ')[0]}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-subtle)] lg:hidden" />
                </button>
              )
            })}
          </div>
        </div>

        <div className={`lg:col-span-8 ${selectedLabId ? 'block' : 'hidden lg:block'}`}>
          {activeLab && abnormalProfile ? (
            <article className="clinical-sheet border-t-[3px] border-t-rose-600 p-5 dark:border-t-rose-400 sm:p-8">
              <button
                type="button"
                onClick={() => onSelectLab(null)}
                className="mb-4 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] lg:hidden"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Blood Tests</span>
              </button>

              {/* Header */}
              <div className="border-b border-[var(--border)] pb-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-block rounded-md border px-2 py-0.5 text-xs font-semibold ${PANEL_BADGE_CLASSES[activeLab.panel]}`}
                    >
                      {LAB_PANEL_LABELS[activeLab.panel]}
                    </span>
                    <h2 className="mt-2 flex items-baseline gap-2.5 text-2xl font-semibold tracking-tight text-[var(--text)]">
                      <span>{activeLab.name}</span>
                      <span className="font-mono-data text-base font-bold text-rose-700 dark:text-rose-400">
                        {activeLab.shortCode}
                      </span>
                    </h2>
                  </div>

                  {relatedCases.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onNavigateToCase(relatedCases[0].id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-amber-700 dark:bg-amber-400 dark:text-slate-950"
                    >
                      <ClipboardCheck className="h-4 w-4" />
                      <span>Practice Case ({relatedCases.length})</span>
                    </button>
                  )}
                </div>

                <ReferenceRangeBar test={activeLab} />
              </div>

              <div className="divide-y divide-[var(--border)]">
                {/* Meaning + Expandable Physiology */}
                <section className="space-y-3 py-6">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text)]">
                      What It Actually Measures
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text-muted)]">
                      {activeLab.whatItMeasures}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setPhysOpen((v) => !v)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
                    >
                      <Layers className="h-4 w-4" />
                      <span>
                        {physOpen ? 'Hide deeper physiology' : 'Read deeper physiology & nuances'}
                      </span>
                      {physOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                    {physOpen && (
                      <p className="mt-2.5 border-l-2 border-[var(--border)] pl-4 text-[15px] leading-relaxed text-[var(--text-muted)]">
                        {activeLab.deeperPhysiology}
                      </p>
                    )}
                  </div>
                </section>

                {/* HIGH vs LOW Clear Segmented Toggle */}
                <section className="space-y-5 py-6">
                  <div className="grid grid-cols-2 gap-2 rounded-lg bg-[var(--bg-subtle)] p-1.5">
                    <button
                      type="button"
                      onClick={() => setDirectionTab('high')}
                      className={`inline-flex items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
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
                      className={`inline-flex items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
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
                    <h3 className="text-lg font-semibold text-[var(--text)]">
                      {abnormalProfile.term}
                    </h3>

                    <div
                      className={
                        directionTab === 'high' ? 'clinical-callout-amber' : 'clinical-callout-sky'
                      }
                    >
                      <h4
                        className={`text-base font-semibold ${
                          directionTab === 'high'
                            ? 'text-amber-800 dark:text-amber-300'
                            : 'text-sky-800 dark:text-sky-300'
                        }`}
                      >
                        Key Nursing Care Concepts (Study Summary)
                      </h4>
                      <ol className="mt-2.5 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--text)]">
                        {abnormalProfile.careChanges.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="clinical-callout-red text-sm leading-relaxed text-[var(--text)]">
                      <span className="font-semibold text-[var(--accent)]">
                        Escalation Trigger:{' '}
                      </span>
                      {abnormalProfile.escalationTrigger}
                    </div>

                    <div className="grid grid-cols-1 gap-6 pt-1 sm:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                          Common Hospital Causes
                        </h4>
                        <ul className="mt-2 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--text-muted)]">
                          {abnormalProfile.commonCauses.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                          Clinical Signs to Recognise
                        </h4>
                        <ul className="mt-2 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--text-muted)]">
                          {abnormalProfile.clinicalSigns.map((s, i) => (
                            <li key={i}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Specimen Pearls */}
                <section className="space-y-2 py-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                    Specimen &amp; Collection Pearls
                  </h3>
                  <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[var(--text-muted)]">
                    {activeLab.specimenPearls.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </section>

                {/* Linked Medications */}
                {activeLab.linkedMedicationIds.length > 0 && (
                  <section className="space-y-3 py-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                      Linked Medications
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {activeLab.linkedMedicationIds.map((medId) => {
                        const med = medById[medId]
                        if (!med) return null
                        return (
                          <button
                            key={medId}
                            type="button"
                            onClick={() => onNavigateToMedication(medId)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                          >
                            <Pill className="h-4 w-4 text-[var(--primary)]" />
                            <span>{med.genericName}</span>
                            {med.brandNamesAU[0] && (
                              <span className="font-mono-data text-xs text-[var(--text-subtle)]">
                                ({med.brandNamesAU[0]})
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>
                  </section>
                )}
              </div>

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

              <div className="mt-5">
                <SourceCitationsBar
                  sources={getBloodTestSources(activeLab)}
                  note={LAB_RANGE_STUDY_NOTE}
                  onOpenLegal={onOpenLegal}
                />
              </div>

              {/* Smooth Prev / Next Lab Navigation */}
              {(prevLab || nextLab) && (
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                  {prevLab ? (
                    <button
                      type="button"
                      onClick={() => handleSelectLab(prevLab.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>
                        {prevLab.name} ({prevLab.shortCode})
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextLab && (
                    <button
                      type="button"
                      onClick={() => handleSelectLab(nextLab.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                    >
                      <span>
                        {nextLab.name} ({nextLab.shortCode})
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
            </article>
          ) : null}
        </div>
      </div>
    </div>
  )
}
