import { useMemo, useState } from 'react'
import {
  AlertOctagon,
  ArrowLeft,
  Bookmark,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Layers,
  RefreshCw,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import { BLOOD_TEST_BY_ID } from '../data/labs'
import { MEDICATIONS } from '../data/medications'
import type { ClinicalSetting, MasteryStatus, Medication } from '../types/clinical'
import { SETTING_LABELS } from '../types/clinical'
import { StudyControls } from './StudyControls'

interface MedicationsViewProps {
  selectedMedId: string | null
  onSelectMed: (id: string | null) => void
  onNavigateToLab: (labId: string) => void
  bookmarkedMeds: string[]
  onToggleBookmark: (id: string) => boolean
  mastery: Record<string, MasteryStatus>
  onSetMastery: (key: string, status: MasteryStatus | null) => void
  personalNotes: Record<string, string>
  onSaveNote: (key: string, text: string) => void
}

const SETTINGS_FILTER: ('all' | ClinicalSetting)[] = [
  'all',
  'med-surg',
  'neuro',
  'spinal',
  'acute-icu',
  'clinical-mh',
]

export function MedicationsView({
  selectedMedId,
  onSelectMed,
  onNavigateToLab,
  bookmarkedMeds,
  onToggleBookmark,
  mastery,
  onSetMastery,
  personalNotes,
  onSaveNote,
}: MedicationsViewProps) {
  const [search, setSearch] = useState('')
  const [settingFilter, setSettingFilter] = useState<'all' | ClinicalSetting>('all')
  const [commonalityFilter, setCommonalityFilter] = useState<'all' | 'common' | 'less-common'>('all')
  const [highAlertOnly, setHighAlertOnly] = useState(false)
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false)
  const [deepDiveOpen, setDeepDiveOpen] = useState(false)
  const [flashcardMode, setFlashcardMode] = useState(false)
  const [cardIndex, setCardIndex] = useState(0)
  const [cardFlipped, setCardFlipped] = useState(false)

  const filteredMeds = useMemo(() => {
    const q = search.trim().toLowerCase()
    return MEDICATIONS.filter((m) => {
      if (settingFilter !== 'all' && !m.settings.includes(settingFilter)) return false
      if (commonalityFilter !== 'all' && m.commonality !== commonalityFilter) return false
      if (highAlertOnly && !m.highAlert) return false
      if (bookmarkedOnly && !bookmarkedMeds.includes(m.id)) return false
      if (!q) return true
      const hay = `${m.genericName} ${m.brandNamesAU.join(' ')} ${m.drugClass} ${m.indications.join(' ')} ${m.plainEnglishSummary} ${m.apinch ?? ''}`.toLowerCase()
      return hay.includes(q)
    })
  }, [search, settingFilter, commonalityFilter, highAlertOnly, bookmarkedOnly, bookmarkedMeds])

  const activeMed: Medication | null = useMemo(() => {
    if (selectedMedId) {
      return MEDICATIONS.find((m) => m.id === selectedMedId) ?? filteredMeds[0] ?? null
    }
    return filteredMeds[0] ?? null
  }, [selectedMedId, filteredMeds])

  const handleSelectMed = (id: string) => {
    onSelectMed(id)
    setDeepDiveOpen(false)
  }

  const flashcardDeck = filteredMeds.length > 0 ? filteredMeds : MEDICATIONS
  const currentCard = flashcardDeck[cardIndex % flashcardDeck.length]

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
            Australian Medications Guide
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {MEDICATIONS.length} common &amp; specialty hospital drugs with eMIMS brand names,
            bedside safety checks, and expandable pharmacology.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setFlashcardMode((v) => !v)
            setCardIndex(0)
            setCardFlipped(false)
          }}
          className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
            flashcardMode
              ? 'border-[var(--primary)] bg-[var(--primary)] text-white dark:text-slate-950'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--primary)]'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>{flashcardMode ? 'Back to Reference' : 'Quick Drug Flashcards'}</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="surface-card space-y-3 p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by generic, AU brand (Lasix, Clexane, Keppra, Panadol), or drug class..."
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] py-2 pl-9 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by commonality"
              value={commonalityFilter}
              onChange={(e) =>
                setCommonalityFilter(e.target.value as 'all' | 'common' | 'less-common')
              }
              className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-xs font-medium text-[var(--text)]"
            >
              <option value="all">All Frequencies</option>
              <option value="common">Common Ward Meds</option>
              <option value="less-common">Less Common / Specialty</option>
            </select>

            <button
              type="button"
              onClick={() => setHighAlertOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                highAlertOnly
                  ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-muted)]'
              }`}
            >
              <AlertOctagon className="h-3.5 w-3.5" />
              <span>High-Alert / APINCH</span>
            </button>

            <button
              type="button"
              onClick={() => setBookmarkedOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                bookmarkedOnly
                  ? 'border-[var(--primary-border)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-muted)]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Saved ({bookmarkedMeds.length})</span>
            </button>
          </div>
        </div>

        {/* Setting Tabs */}
        <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
          {SETTINGS_FILTER.map((setting) => {
            const active = settingFilter === setting
            return (
              <button
                key={setting}
                type="button"
                onClick={() => setSettingFilter(setting)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-white dark:text-slate-950'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {setting === 'all' ? 'All Settings' : SETTING_LABELS[setting]}
              </button>
            )
          })}
          <span className="ml-auto self-center font-mono-data text-xs text-[var(--text-subtle)]">
            {filteredMeds.length} of {MEDICATIONS.length}
          </span>
        </div>
      </div>

      {/* Flashcard Recall Mode */}
      {flashcardMode && currentCard ? (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>
              Card {(cardIndex % flashcardDeck.length) + 1} of {flashcardDeck.length}
            </span>
            <span className="font-mono-data">
              {currentCard.settings.map((s) => SETTING_LABELS[s]).join(' / ')}
            </span>
          </div>

          <div className="surface-card-elevated p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono-data text-xs font-medium text-[var(--text-muted)]">
                {currentCard.schedule}
              </span>
              {currentCard.highAlert && (
                <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-medium text-[var(--accent)]">
                  High-Alert{currentCard.apinch ? ` · ${currentCard.apinch}` : ''}
                </span>
              )}
              {currentCard.commonality === 'less-common' && (
                <span className="rounded-md border border-[var(--warn-border)] bg-[var(--warn-soft)] px-2 py-0.5 text-xs font-medium text-[var(--warn)]">
                  Specialty / Less Common
                </span>
              )}
            </div>

            <h2 className="mt-4 text-2xl font-semibold text-[var(--text)]">
              {currentCard.genericName}
            </h2>
            <p className="mt-1 font-mono-data text-sm text-[var(--text-muted)]">
              AU Brands: {currentCard.brandNamesAU.join(', ')}
            </p>
            <p className="mt-3 text-sm text-[var(--text-subtle)]">
              Test yourself: What class is this, what must you check BEFORE giving it, and what is
              the top red flag?
            </p>

            {!cardFlipped ? (
              <button
                type="button"
                onClick={() => setCardFlipped(true)}
                className="mt-6 w-full rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
              >
                Reveal Bedside Answer
              </button>
            ) : (
              <div className="mt-5 space-y-4 border-t border-[var(--border)] pt-4 text-sm">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
                    Class &amp; Plain-English Purpose
                  </div>
                  <p className="mt-1 font-medium text-[var(--text)]">{currentCard.drugClass}</p>
                  <p className="mt-1 text-[var(--text-muted)]">{currentCard.plainEnglishSummary}</p>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                    Top Pre-Admin Checks
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[var(--text-muted)]">
                    {currentCard.preAdminChecks.slice(0, 3).map((chk, idx) => (
                      <li key={idx}>{chk}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3">
                  <div className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
                    Red Flags &amp; Antidote
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-[var(--text)]">
                    {currentCard.redFlagAdverseEffects.slice(0, 2).map((rf, idx) => (
                      <li key={idx}>{rf}</li>
                    ))}
                  </ul>
                  {currentCard.reversalAgent && (
                    <div className="mt-2 border-t border-[var(--accent-border)] pt-2 text-xs font-medium text-[var(--accent)]">
                      Reversal: {currentCard.reversalAgent}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSetMastery(`med:${currentCard.id}`, 'review')
                        setCardIndex((i) => i + 1)
                        setCardFlipped(false)
                      }}
                      className="rounded-lg border border-[var(--warn-border)] bg-[var(--warn-soft)] px-3 py-2 text-xs font-medium text-[var(--warn)]"
                    >
                      Mark Needs Review &amp; Next
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSetMastery(`med:${currentCard.id}`, 'confident')
                        setCardIndex((i) => i + 1)
                        setCardFlipped(false)
                      }}
                      className="rounded-lg bg-[var(--primary)] px-3 py-2 text-xs font-medium text-white dark:text-slate-950"
                    >
                      Got It — Next Card
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardMode(false)
                      handleSelectMed(currentCard.id)
                    }}
                    className="text-xs font-medium text-[var(--primary)] hover:underline"
                  >
                    Open Full Monograph
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => {
                setCardIndex((i) => (i - 1 + flashcardDeck.length) % flashcardDeck.length)
                setCardFlipped(false)
              }}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)]"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => {
                setCardIndex(Math.floor(Math.random() * flashcardDeck.length))
                setCardFlipped(false)
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Random Card</span>
            </button>
          </div>
        </div>
      ) : (
        /* Master-Detail Reference Layout */
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Medication List Column */}
          <div
            className={`space-y-2 lg:col-span-5 ${
              selectedMedId ? 'hidden lg:block' : 'block'
            }`}
          >
            {filteredMeds.length === 0 ? (
              <div className="surface-card p-6 text-center text-sm text-[var(--text-muted)]">
                No medications match your current filters. Try clearing a setting or search filter.
              </div>
            ) : (
              <div className="space-y-2 lg:max-h-[calc(100vh-240px)] lg:overflow-y-auto lg:pr-1">
                {filteredMeds.map((med) => {
                  const isSelected = activeMed?.id === med.id
                  const isSaved = bookmarkedMeds.includes(med.id)
                  const mStatus = mastery[`med:${med.id}`]

                  return (
                    <button
                      key={med.id}
                      type="button"
                      onClick={() => handleSelectMed(med.id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                        isSelected
                          ? 'border-[var(--primary)] bg-[var(--primary-soft)]'
                          : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-sm font-semibold text-[var(--text)]">
                              {med.genericName}
                            </span>
                            {isSaved && (
                              <Bookmark className="h-3.5 w-3.5 shrink-0 fill-current text-[var(--primary)]" />
                            )}
                          </div>
                          <div className="mt-0.5 truncate font-mono-data text-xs text-[var(--text-subtle)]">
                            {med.brandNamesAU.join(' · ')}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          {med.highAlert && (
                            <span className="rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                              HIGH-ALERT
                            </span>
                          )}
                          <span className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono-data text-[10px] font-medium text-[var(--text-muted)]">
                            {med.schedule}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="text-xs text-[var(--text-muted)]">{med.drugClass}</span>
                        {med.commonality === 'less-common' && (
                          <span className="rounded border border-[var(--warn-border)] bg-[var(--warn-soft)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--warn)]">
                            Specialty
                          </span>
                        )}
                        {mStatus === 'confident' && (
                          <span className="ml-auto text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                            Confident
                          </span>
                        )}
                        {mStatus === 'review' && (
                          <span className="ml-auto text-[10px] font-medium text-[var(--warn)]">
                            Review
                          </span>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Medication Detail Sheet */}
          <div
            className={`lg:col-span-7 ${
              selectedMedId ? 'block' : 'hidden lg:block'
            }`}
          >
            {activeMed ? (
              <article className="surface-card-elevated space-y-5 p-5 sm:p-6">
                {/* Mobile Back Button */}
                <button
                  type="button"
                  onClick={() => onSelectMed(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)] lg:hidden"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Medications</span>
                </button>

                {/* Header */}
                <div className="border-b border-[var(--border)] pb-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono-data text-xs font-semibold text-[var(--text)]">
                      {activeMed.schedule}
                    </span>
                    {activeMed.highAlert && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--accent)]">
                        <AlertOctagon className="h-3.5 w-3.5" />
                        <span>
                          High-Alert{activeMed.apinch ? ` · APINCH: ${activeMed.apinch}` : ''}
                        </span>
                      </span>
                    )}
                    <span className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 text-xs text-[var(--text-muted)]">
                      {activeMed.commonality === 'common'
                        ? 'Common Ward Med'
                        : 'Less Common / Specialty'}
                    </span>
                  </div>

                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text)]">
                    {activeMed.genericName}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[var(--primary)]">
                    {activeMed.drugClass}
                  </p>

                  <div className="mt-3 grid grid-cols-1 gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3 text-xs sm:grid-cols-2">
                    <div>
                      <span className="font-medium text-[var(--text-subtle)]">AU Brands (eMIMS): </span>
                      <span className="font-mono-data font-medium text-[var(--text)]">
                        {activeMed.brandNamesAU.join(', ')}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium text-[var(--text-subtle)]">Routes: </span>
                      <span className="font-mono-data font-medium text-[var(--text)]">
                        {activeMed.routes.join(', ')}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="font-medium text-[var(--text-subtle)]">Settings: </span>
                      <span className="text-[var(--text)]">
                        {activeMed.settings.map((s) => SETTING_LABELS[s]).join(', ')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Layer 1: Bedside Summary */}
                <section className="space-y-2">
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    What It Does (Bedside Summary)
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {activeMed.plainEnglishSummary}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeMed.indications.map((ind, i) => (
                      <span
                        key={i}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs text-[var(--text-muted)]"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Pre-Admin Checks */}
                <section className="rounded-lg border border-[var(--primary-border)] bg-[var(--primary-soft)] p-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--primary)]">
                    <CheckSquare className="h-4 w-4 shrink-0" />
                    <span>Before You Give (Pre-Administration Checks)</span>
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--text)]">
                    {activeMed.preAdminChecks.map((check, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-1 font-mono-data text-xs font-semibold text-[var(--primary)]">
                          {idx + 1}.
                        </span>
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Nursing Considerations */}
                <section className="space-y-2">
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    Key Nursing Considerations &amp; Monitoring
                  </h3>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {activeMed.nursingConsiderations.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>

                {/* Red Flags & Antidote */}
                <section className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    <span>Red-Flag Adverse Effects (Hold / Escalate)</span>
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text)]">
                    {activeMed.redFlagAdverseEffects.map((rf, idx) => (
                      <li key={idx}>{rf}</li>
                    ))}
                  </ul>
                  {activeMed.reversalAgent && (
                    <div className="mt-3 rounded-md border border-[var(--accent-border)] bg-[var(--surface)] px-3 py-2 text-xs">
                      <span className="font-semibold text-[var(--accent)]">
                        Reversal Agent / Antidote:{' '}
                      </span>
                      <span className="text-[var(--text)]">{activeMed.reversalAgent}</span>
                    </div>
                  )}
                </section>

                {/* Linked Blood Tests */}
                {activeMed.linkedLabIds.length > 0 && (
                  <section className="space-y-2">
                    <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                      <FlaskConical className="h-3.5 w-3.5" />
                      <span>Blood Tests to Check With This Medication</span>
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {activeMed.linkedLabIds.map((labId) => {
                        const lab = BLOOD_TEST_BY_ID[labId]
                        if (!lab) return null
                        return (
                          <button
                            key={labId}
                            type="button"
                            onClick={() => onNavigateToLab(labId)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                          >
                            <span className="font-mono-data font-semibold text-[var(--primary)]">
                              {lab.shortCode}
                            </span>
                            <span>{lab.name}</span>
                          </button>
                        )
                      })}
                    </div>
                  </section>
                )}

                {/* Layer 2: Expandable Deep Dive */}
                <section className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]">
                  <button
                    type="button"
                    onClick={() => setDeepDiveOpen((v) => !v)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-[var(--text)]"
                    aria-expanded={deepDiveOpen}
                  >
                    <span className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-[var(--primary)]" />
                      <span>Deeper Pharmacology, Interactions &amp; Admin Pearls</span>
                    </span>
                    {deepDiveOpen ? (
                      <ChevronUp className="h-4 w-4 text-[var(--text-subtle)]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[var(--text-subtle)]" />
                    )}
                  </button>

                  {deepDiveOpen && (
                    <div className="space-y-4 border-t border-[var(--border)] px-4 py-4 text-sm leading-relaxed">
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                          Mechanism of Action
                        </h4>
                        <p className="mt-1 text-[var(--text-muted)]">
                          {activeMed.deepDive.mechanismOfAction}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                          Pharmacokinetics &amp; Clinical Nuances
                        </h4>
                        <p className="mt-1 text-[var(--text-muted)]">
                          {activeMed.deepDive.pharmacokinetics}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                          Key Drug &amp; Clinical Interactions
                        </h4>
                        <ul className="mt-1 list-disc space-y-1 pl-5 text-[var(--text-muted)]">
                          {activeMed.deepDive.keyInteractions.map((inter, idx) => (
                            <li key={idx}>{inter}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                          Administration &amp; Ward Pearls
                        </h4>
                        <ul className="mt-1 list-disc space-y-1 pl-5 text-[var(--text-muted)]">
                          {activeMed.deepDive.administrationPearls.map((pearl, idx) => (
                            <li key={idx}>{pearl}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </section>

                {/* Study Controls */}
                <StudyControls
                  itemKey={`med:${activeMed.id}`}
                  itemLabel={activeMed.genericName}
                  isBookmarked={bookmarkedMeds.includes(activeMed.id)}
                  onToggleBookmark={() => onToggleBookmark(activeMed.id)}
                  mastery={mastery[`med:${activeMed.id}`]}
                  onSetMastery={(status) => onSetMastery(`med:${activeMed.id}`, status)}
                  note={personalNotes[`med:${activeMed.id}`]}
                  onSaveNote={(text) => onSaveNote(`med:${activeMed.id}`, text)}
                />
              </article>
            ) : (
              <div className="surface-card p-8 text-center text-sm text-[var(--text-muted)]">
                Select a medication from the list to inspect bedside nursing guidance.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
