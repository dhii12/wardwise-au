import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Bookmark,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Layers,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { BLOOD_TEST_BY_ID } from '../data/labs'
import type {
  ClinicalSetting,
  DrugSchedule,
  MasteryStatus,
  Medication,
} from '../types/clinical'
import { SETTING_LABELS } from '../types/clinical'
import { StudyControls } from './StudyControls'

interface MedicationsViewProps {
  allMedications: Medication[]
  selectedMedId: string | null
  onSelectMed: (id: string | null) => void
  onAddMedication: (med: Omit<Medication, 'id' | 'isCustom'>) => Medication
  onDeleteMedication: (id: string) => void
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
  allMedications,
  selectedMedId,
  onSelectMed,
  onAddMedication,
  onDeleteMedication,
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

  // Quick Add Medication form state
  const [quickAddOpen, setQuickAddOpen] = useState(false)
  const [qaGeneric, setQaGeneric] = useState('')
  const [qaBrands, setQaBrands] = useState('')
  const [qaClass, setQaClass] = useState('')
  const [qaSetting, setQaSetting] = useState<ClinicalSetting>('med-surg')
  const [qaSchedule, setQaSchedule] = useState<DrugSchedule>('S4')
  const [qaRoutes, setQaRoutes] = useState('PO')
  const [qaHighAlert, setQaHighAlert] = useState(false)
  const [qaCommonality, setQaCommonality] = useState<'common' | 'less-common'>('common')
  const [qaSummary, setQaSummary] = useState('')
  const [qaPreChecks, setQaPreChecks] = useState('')
  const [qaConsiderations, setQaConsiderations] = useState('')
  const [qaRedFlags, setQaRedFlags] = useState('')
  const [qaAntidote, setQaAntidote] = useState('')

  // Flashcard state
  const [flashcardMode, setFlashcardMode] = useState(false)
  const [cardIndex, setCardIndex] = useState(0)
  const [cardFlipped, setCardFlipped] = useState(false)

  const filteredMeds = useMemo(() => {
    const q = search.trim().toLowerCase()
    return allMedications.filter((m) => {
      if (settingFilter !== 'all' && !m.settings.includes(settingFilter)) return false
      if (commonalityFilter !== 'all' && m.commonality !== commonalityFilter) return false
      if (highAlertOnly && !m.highAlert) return false
      if (bookmarkedOnly && !bookmarkedMeds.includes(m.id)) return false
      if (!q) return true
      const hay = `${m.genericName} ${m.brandNamesAU.join(' ')} ${m.drugClass} ${m.indications.join(' ')} ${m.plainEnglishSummary} ${m.apinch ?? ''}`.toLowerCase()
      return hay.includes(q)
    })
  }, [
    allMedications,
    search,
    settingFilter,
    commonalityFilter,
    highAlertOnly,
    bookmarkedOnly,
    bookmarkedMeds,
  ])

  const activeMed: Medication | null = useMemo(() => {
    if (selectedMedId) {
      return allMedications.find((m) => m.id === selectedMedId) ?? filteredMeds[0] ?? null
    }
    return filteredMeds[0] ?? null
  }, [allMedications, selectedMedId, filteredMeds])

  const handleSelectMed = (id: string) => {
    onSelectMed(id)
    setDeepDiveOpen(false)
  }

  const handleQuickAddSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!qaGeneric.trim() || !qaSummary.trim()) {
      toast.error('Please enter at least a generic medication name and summary.')
      return
    }
    const splitLines = (raw: string, fallback: string[]) => {
      const lines = raw
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
      return lines.length > 0 ? lines : fallback
    }

    const created = onAddMedication({
      genericName: qaGeneric.trim(),
      brandNamesAU: qaBrands
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      drugClass: qaClass.trim() || 'Custom Ward Medication',
      schedule: qaSchedule,
      highAlert: qaHighAlert,
      commonality: qaCommonality,
      settings: [qaSetting],
      routes: qaRoutes
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      plainEnglishSummary: qaSummary.trim(),
      indications: [qaClass.trim() || 'Added by user'],
      preAdminChecks: splitLines(qaPreChecks, ['Verify indication, dose, observations, and eMIMS/AMH guidance before administering.']),
      nursingConsiderations: splitLines(qaConsiderations, ['Monitor therapeutic response and local ward protocol.']),
      redFlagAdverseEffects: splitLines(qaRedFlags, ['Escalate unexpected deterioration or adverse reactions promptly.']),
      reversalAgent: qaAntidote.trim() || undefined,
      linkedLabIds: [],
      deepDive: {
        mechanismOfAction: 'Custom entry added by user. Add further pharmacology notes in the Ward Note box below.',
        pharmacokinetics: 'Verify local eMIMS / AMH monograph for full pharmacokinetics.',
        keyInteractions: ['Check eMIMS Interaction Checker for patient-specific drug interactions.'],
        administrationPearls: ['Verify AIDH / local hospital policy for parenteral dilution and rate.'],
      },
    })

    setQaGeneric('')
    setQaBrands('')
    setQaClass('')
    setQaRoutes('PO')
    setQaHighAlert(false)
    setQaSummary('')
    setQaPreChecks('')
    setQaConsiderations('')
    setQaRedFlags('')
    setQaAntidote('')
    setQuickAddOpen(false)
    handleSelectMed(created.id)
    toast.success(`Added ${created.genericName} to Medications`)
  }

  const flashcardDeck = filteredMeds.length > 0 ? filteredMeds : allMedications
  const currentCard = flashcardDeck[cardIndex % flashcardDeck.length]

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
            Medications Reference
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {allMedications.length} Australian hospital drugs with eMIMS brands, bedside checks, and
            expandable pharmacology.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setQuickAddOpen((v) => !v)
              setFlashcardMode(false)
            }}
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--primary)] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--primary-hover)] dark:text-slate-950"
          >
            {quickAddOpen ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            <span>{quickAddOpen ? 'Close Form' : 'Quick Add Medication'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setFlashcardMode((v) => !v)
              setQuickAddOpen(false)
              setCardIndex(0)
              setCardFlipped(false)
            }}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              flashcardMode
                ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)]'
            }`}
          >
            <span>{flashcardMode ? 'Back to List' : 'Flashcards'}</span>
          </button>
        </div>
      </div>

      {/* Quick Add Inline Drawer */}
      {quickAddOpen && (
        <form
          onSubmit={handleQuickAddSubmit}
          className="clinical-sheet space-y-4 bg-[var(--bg-subtle)] p-4 sm:p-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[var(--text)]">
              Quick Add Your Own Medication
            </h2>
            <span className="text-xs text-[var(--text-subtle)]">
              Saved locally to your Medications list &amp; search
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="qa-med-generic" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Generic Name *
              </label>
              <input
                id="qa-med-generic"
                type="text"
                required
                value={qaGeneric}
                onChange={(e) => setQaGeneric(e.target.value)}
                placeholder="e.g., Dabigatran"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-med-brands" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                AU Brand(s) (comma-separated)
              </label>
              <input
                id="qa-med-brands"
                type="text"
                value={qaBrands}
                onChange={(e) => setQaBrands(e.target.value)}
                placeholder="e.g., Pradaxa"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-med-class" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Drug Class
              </label>
              <input
                id="qa-med-class"
                type="text"
                value={qaClass}
                onChange={(e) => setQaClass(e.target.value)}
                placeholder="e.g., Direct Thrombin Inhibitor"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-med-routes" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Routes
              </label>
              <input
                id="qa-med-routes"
                type="text"
                value={qaRoutes}
                onChange={(e) => setQaRoutes(e.target.value)}
                placeholder="PO, IV, Subcut"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-med-setting" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Clinical Setting
              </label>
              <select
                id="qa-med-setting"
                value={qaSetting}
                onChange={(e) => setQaSetting(e.target.value as ClinicalSetting)}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--text)]"
              >
                {(Object.keys(SETTING_LABELS) as ClinicalSetting[]).map((s) => (
                  <option key={s} value={s}>
                    {SETTING_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qa-med-schedule" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Schedule
              </label>
              <select
                id="qa-med-schedule"
                value={qaSchedule}
                onChange={(e) => setQaSchedule(e.target.value as DrugSchedule)}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--text)]"
              >
                <option value="S4">S4 Prescription</option>
                <option value="S8">S8 Controlled Drug</option>
                <option value="S3">S3 Pharmacist Only</option>
                <option value="S2">S2 Pharmacy</option>
                <option value="Unscheduled">Unscheduled</option>
              </select>
            </div>

            <div>
              <label htmlFor="qa-med-freq" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Frequency
              </label>
              <select
                id="qa-med-freq"
                value={qaCommonality}
                onChange={(e) => setQaCommonality(e.target.value as 'common' | 'less-common')}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--text)]"
              >
                <option value="common">Common Ward Med</option>
                <option value="less-common">Less Common / Specialty</option>
              </select>
            </div>

            <div className="flex items-end pb-1">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text)]">
                <input
                  type="checkbox"
                  checked={qaHighAlert}
                  onChange={(e) => setQaHighAlert(e.target.checked)}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                <span>Flag as High-Alert / APINCH</span>
              </label>
            </div>

            <div className="sm:col-span-2 lg:col-span-4">
              <label htmlFor="qa-med-summary" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Plain-English Purpose *
              </label>
              <textarea
                id="qa-med-summary"
                rows={2}
                required
                value={qaSummary}
                onChange={(e) => setQaSummary(e.target.value)}
                placeholder="What does this drug do and why is the patient taking it?"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-med-checks" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Before You Give Checks (one per line)
              </label>
              <textarea
                id="qa-med-checks"
                rows={2}
                value={qaPreChecks}
                onChange={(e) => setQaPreChecks(e.target.value)}
                placeholder={'Check CrCl / eGFR\nDo NOT open capsules (75% jump in absorption)'}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-med-redflags" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Red Flags / Key Nursing Considerations (one per line)
              </label>
              <textarea
                id="qa-med-redflags"
                rows={2}
                value={qaRedFlags}
                onChange={(e) => setQaRedFlags(e.target.value)}
                placeholder={'Major GI/intracranial bleeding\nAccumulates rapidly if CrCl < 30'}
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-med-considerations" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Extra Bedside Pearls (optional, one per line)
              </label>
              <input
                id="qa-med-considerations"
                type="text"
                value={qaConsiderations}
                onChange={(e) => setQaConsiderations(e.target.value)}
                placeholder="e.g., Store in original blister pack (moisture sensitive)"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-med-antidote" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
                Reversal Agent / Antidote (optional)
              </label>
              <input
                id="qa-med-antidote"
                type="text"
                value={qaAntidote}
                onChange={(e) => setQaAntidote(e.target.value)}
                placeholder="e.g., Idarucizumab (Praxbind)"
                className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setQuickAddOpen(false)}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[var(--primary)] px-4 py-1.5 text-xs font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
            >
              Save Medication
            </button>
          </div>
        </form>
      )}

      {/* Flat Filter Strip */}
      <div className="space-y-3">
        <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by generic name, AU brand (Lasix, Clexane, Keppra), or class..."
              className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by frequency"
              value={commonalityFilter}
              onChange={(e) =>
                setCommonalityFilter(e.target.value as 'all' | 'common' | 'less-common')
              }
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-2 text-xs font-medium text-[var(--text)]"
            >
              <option value="all">All Frequencies</option>
              <option value="common">Common Only</option>
              <option value="less-common">Specialty / Less Common</option>
            </select>

            <button
              type="button"
              onClick={() => setHighAlertOnly((v) => !v)}
              className={`rounded-md border px-2.5 py-2 text-xs font-medium transition-colors ${
                highAlertOnly
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              High-Alert Only
            </button>

            <button
              type="button"
              onClick={() => setBookmarkedOnly((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-2 text-xs font-medium transition-colors ${
                bookmarkedOnly
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Saved ({bookmarkedMeds.length})</span>
            </button>
          </div>
        </div>

        {/* Clean Setting Tabs */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-[var(--border)]">
          {SETTINGS_FILTER.map((setting) => {
            const active = settingFilter === setting
            return (
              <button
                key={setting}
                type="button"
                onClick={() => setSettingFilter(setting)}
                className={`border-b-2 pb-2 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--primary)] text-[var(--primary)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {setting === 'all' ? 'All Settings' : SETTING_LABELS[setting]}
              </button>
            )
          })}
          <span className="ml-auto pb-2 font-mono-data text-xs text-[var(--text-subtle)]">
            {filteredMeds.length} shown
          </span>
        </div>
      </div>

      {/* Flashcard Mode */}
      {flashcardMode && currentCard ? (
        <div className="mx-auto max-w-2xl space-y-4 pt-2">
          <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
            <span>
              Card {(cardIndex % flashcardDeck.length) + 1} of {flashcardDeck.length}
            </span>
            <span>{currentCard.settings.map((s) => SETTING_LABELS[s]).join(', ')}</span>
          </div>

          <div className="clinical-sheet p-6">
            <div className="flex items-center gap-2 font-mono-data text-xs text-[var(--text-subtle)]">
              <span>{currentCard.schedule}</span>
              {currentCard.highAlert && (
                <span className="font-semibold text-[var(--accent)]">
                  · High-Alert{currentCard.apinch ? ` (${currentCard.apinch})` : ''}
                </span>
              )}
            </div>

            <h2 className="mt-2 text-2xl font-semibold text-[var(--text)]">
              {currentCard.genericName}
            </h2>
            {currentCard.brandNamesAU.length > 0 && (
              <p className="mt-1 font-mono-data text-xs text-[var(--text-muted)]">
                AU Brands: {currentCard.brandNamesAU.join(', ')}
              </p>
            )}

            {!cardFlipped ? (
              <div className="mt-6 space-y-4">
                <p className="text-sm text-[var(--text-muted)]">
                  Recall: What class is this drug, what must you check before administering, and
                  what is the key red flag?
                </p>
                <button
                  type="button"
                  onClick={() => setCardFlipped(true)}
                  className="w-full rounded-md bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
                >
                  Reveal Answer
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-4 border-t border-[var(--border)] pt-4 text-sm">
                <div>
                  <div className="font-semibold text-[var(--primary)]">{currentCard.drugClass}</div>
                  <p className="mt-1 text-[var(--text-muted)]">{currentCard.plainEnglishSummary}</p>
                </div>

                <div className="clinical-callout-teal">
                  <div className="text-xs font-semibold text-[var(--primary)]">Before You Give</div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-[var(--text)]">
                    {currentCard.preAdminChecks.slice(0, 3).map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="clinical-callout-red">
                  <div className="text-xs font-semibold text-[var(--accent)]">Red Flags</div>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-[var(--text)]">
                    {currentCard.redFlagAdverseEffects.slice(0, 2).map((rf, idx) => (
                      <li key={idx}>{rf}</li>
                    ))}
                  </ul>
                  {currentCard.reversalAgent && (
                    <div className="mt-2 text-xs font-medium text-[var(--accent)]">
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
                      className="rounded-md border border-[var(--warn-border)] bg-[var(--warn-soft)] px-3 py-1.5 text-xs font-medium text-[var(--warn)]"
                    >
                      Needs Review →
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSetMastery(`med:${currentCard.id}`, 'confident')
                        setCardIndex((i) => i + 1)
                        setCardFlipped(false)
                      }}
                      className="rounded-md bg-[var(--primary)] px-3 py-1.5 text-xs font-medium text-white dark:text-slate-950"
                    >
                      Confident →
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
                    Open Full Entry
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
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)]"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => {
                setCardIndex(Math.floor(Math.random() * flashcardDeck.length))
                setCardFlipped(false)
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Random</span>
            </button>
          </div>
        </div>
      ) : (
        /* Clean Flat Editorial Split Pane */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Flat Index */}
          <div className={`lg:col-span-4 ${selectedMedId ? 'hidden lg:block' : 'block'}`}>
            {filteredMeds.length === 0 ? (
              <div className="clinical-sheet p-6 text-center text-sm text-[var(--text-muted)]">
                No medications match these filters.
              </div>
            ) : (
              <div className="clinical-sheet divide-y divide-[var(--border)] lg:max-h-[calc(100vh-230px)] lg:overflow-y-auto">
                {filteredMeds.map((med) => {
                  const isSelected = activeMed?.id === med.id
                  const isSaved = bookmarkedMeds.includes(med.id)
                  const mStatus = mastery[`med:${med.id}`]

                  return (
                    <button
                      key={med.id}
                      type="button"
                      onClick={() => handleSelectMed(med.id)}
                      className={`w-full border-l-2 px-4 py-3 text-left transition-colors ${
                        isSelected
                          ? 'border-[var(--primary)] bg-[var(--primary-soft)]'
                          : 'border-transparent hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className="truncate text-sm font-semibold text-[var(--text)]">
                            {med.genericName}
                          </span>
                          {isSaved && (
                            <Bookmark className="h-3 w-3 shrink-0 fill-current text-[var(--primary)]" />
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5 font-mono-data text-[11px]">
                          {med.highAlert && (
                            <span className="font-semibold text-[var(--accent)]">APINCH</span>
                          )}
                          <span className="text-[var(--text-subtle)]">{med.schedule}</span>
                        </div>
                      </div>

                      <div className="mt-0.5 flex items-center justify-between gap-2 text-xs">
                        <span className="truncate text-[var(--text-muted)]">
                          {med.brandNamesAU.length > 0 ? med.brandNamesAU.join(', ') : med.drugClass}
                        </span>
                        {med.isCustom ? (
                          <span className="shrink-0 text-[11px] font-medium text-[var(--primary)]">
                            Custom
                          </span>
                        ) : mStatus ? (
                          <span
                            className={`shrink-0 text-[11px] font-medium ${
                              mStatus === 'confident'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-[var(--warn)]'
                            }`}
                          >
                            {mStatus === 'confident' ? 'Confident' : 'Review'}
                          </span>
                        ) : med.commonality === 'less-common' ? (
                          <span className="shrink-0 text-[11px] text-[var(--text-subtle)]">
                            Specialty
                          </span>
                        ) : null}
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right White Monograph Sheet */}
          <div className={`lg:col-span-8 ${selectedMedId ? 'block' : 'hidden lg:block'}`}>
            {activeMed ? (
              <article className="clinical-sheet p-5 sm:p-7">
                <button
                  type="button"
                  onClick={() => onSelectMed(null)}
                  className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)] lg:hidden"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Medications</span>
                </button>

                {/* Header */}
                <div className="border-b border-[var(--border)] pb-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono-data text-xs">
                        <span className="font-semibold text-[var(--text)]">
                          {activeMed.schedule}
                        </span>
                        <span className="text-[var(--text-subtle)]">/</span>
                        <span className="text-[var(--text-muted)]">
                          {activeMed.commonality === 'common' ? 'Common' : 'Specialty'}
                        </span>
                        {activeMed.highAlert && (
                          <>
                            <span className="text-[var(--text-subtle)]">/</span>
                            <span className="font-semibold text-[var(--accent)]">
                              High-Alert{activeMed.apinch ? ` · ${activeMed.apinch}` : ''}
                            </span>
                          </>
                        )}
                        {activeMed.isCustom && (
                          <>
                            <span className="text-[var(--text-subtle)]">/</span>
                            <span className="font-semibold text-[var(--primary)]">
                              Added by you
                            </span>
                          </>
                        )}
                      </div>

                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)]">
                        {activeMed.genericName}
                      </h2>
                      <p className="mt-0.5 text-sm font-medium text-[var(--primary)]">
                        {activeMed.drugClass}
                      </p>
                    </div>

                    {activeMed.isCustom && (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteMedication(activeMed.id)
                          onSelectMed(null)
                          toast.info(`Deleted ${activeMed.genericName}`)
                        }}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>

                  {/* Clean Metadata Strip (no extra nested card) */}
                  <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-[var(--border)] pt-3 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="text-[var(--text-subtle)]">AU Brands (eMIMS)</dt>
                      <dd className="mt-0.5 font-mono-data font-medium text-[var(--text)]">
                        {activeMed.brandNamesAU.length > 0 ? activeMed.brandNamesAU.join(', ') : '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[var(--text-subtle)]">Routes</dt>
                      <dd className="mt-0.5 font-mono-data font-medium text-[var(--text)]">
                        {activeMed.routes.join(', ')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[var(--text-subtle)]">Clinical Settings</dt>
                      <dd className="mt-0.5 font-medium text-[var(--text)]">
                        {activeMed.settings.map((s) => SETTING_LABELS[s]).join(', ')}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Sections separated cleanly by whitespace & hairlines */}
                <div className="divide-y divide-[var(--border)]">
                  <section className="space-y-2 py-5">
                    <h3 className="text-sm font-semibold text-[var(--text)]">Bedside Summary</h3>
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                      {activeMed.plainEnglishSummary}
                    </p>
                    {activeMed.indications.length > 0 && (
                      <p className="text-xs text-[var(--text-subtle)]">
                        <strong className="font-medium text-[var(--text-muted)]">
                          Indications:{' '}
                        </strong>
                        {activeMed.indications.join('; ')}
                      </p>
                    )}
                  </section>

                  <section className="py-5">
                    <div className="clinical-callout-teal">
                      <h3 className="text-sm font-semibold text-[var(--primary)]">
                        Before You Give (Pre-Administration Checks)
                      </h3>
                      <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-sm leading-relaxed text-[var(--text)]">
                        {activeMed.preAdminChecks.map((check, idx) => (
                          <li key={idx}>{check}</li>
                        ))}
                      </ol>
                    </div>
                  </section>

                  <section className="space-y-2 py-5">
                    <h3 className="text-sm font-semibold text-[var(--text)]">
                      Nursing Considerations &amp; Monitoring
                    </h3>
                    <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {activeMed.nursingConsiderations.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </section>

                  <section className="py-5">
                    <div className="clinical-callout-red">
                      <h3 className="text-sm font-semibold text-[var(--accent)]">
                        Red-Flag Adverse Effects (Hold / Escalate)
                      </h3>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text)]">
                        {activeMed.redFlagAdverseEffects.map((rf, idx) => (
                          <li key={idx}>{rf}</li>
                        ))}
                      </ul>
                      {activeMed.reversalAgent && (
                        <div className="mt-3 border-t border-[var(--accent-border)] pt-2.5 text-xs">
                          <span className="font-semibold text-[var(--accent)]">
                            Reversal Agent:{' '}
                          </span>
                          <span className="font-medium text-[var(--text)]">
                            {activeMed.reversalAgent}
                          </span>
                        </div>
                      )}
                    </div>
                  </section>

                  {activeMed.linkedLabIds.length > 0 && (
                    <section className="space-y-2.5 py-5">
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                        Blood Tests to Monitor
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
                              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                            >
                              <FlaskConical className="h-3.5 w-3.5 text-[var(--primary)]" />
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

                  {/* Layer 2 Deep Dive */}
                  <section className="py-4">
                    <button
                      type="button"
                      onClick={() => setDeepDiveOpen((v) => !v)}
                      className="flex w-full items-center justify-between py-1 text-left text-sm font-semibold text-[var(--text)]"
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
                      <div className="mt-3 space-y-4 border-l-2 border-[var(--border)] pl-4 text-sm leading-relaxed">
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
                            Pharmacokinetics
                          </h4>
                          <p className="mt-1 text-[var(--text-muted)]">
                            {activeMed.deepDive.pharmacokinetics}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                            Key Interactions
                          </h4>
                          <ul className="mt-1 list-disc space-y-1 pl-5 text-[var(--text-muted)]">
                            {activeMed.deepDive.keyInteractions.map((inter, idx) => (
                              <li key={idx}>{inter}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                            Administration Pearls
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
                </div>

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
              <div className="clinical-sheet p-8 text-center text-sm text-[var(--text-muted)]">
                Select a medication to view bedside nursing guidance.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
