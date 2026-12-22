import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  FlaskConical,
  Layers,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import { BLOOD_TEST_BY_ID } from '../data/labs'
import {
  DOSING_STUDY_EXAMPLE_NOTE,
  TRADEMARK_NOTICE,
  USER_CONTENT_NOTICE,
  getMedicationSources,
} from '../data/legalAndSources'
import type {
  ClinicalSetting,
  DrugSchedule,
  MasteryStatus,
  Medication,
} from '../types/clinical'
import { SETTING_LABELS } from '../types/clinical'
import { rankMedicationsFuzzy } from '../utils/fuzzySearch'
import { getLaymanDrugClass } from '../utils/laymanTerms'
import { hapticTap, shareStudyText } from '../utils/nativeBridge'
import { SETTING_ACTIVE_TAB_CLASSES, SETTING_BADGE_CLASSES } from '../utils/themeTones'
import { PageGuideButton } from './PageGuideButton'
import {
  PixelBrain,
  PixelPill,
  PixelSiren,
  PixelSparkle,
  PixelSpine,
  PixelStethoscope,
} from './PixelIcons'
import { SourceCitationsBar } from './SourceCitationsBar'
import { StudyControls } from './StudyControls'

interface MedicationsViewProps {
  allMedications: Medication[]
  allUnfilteredMedications: Medication[]
  hiddenMedIds: string[]
  selectedMedId: string | null
  onSelectMed: (id: string | null) => void
  onAddMedication: (med: Omit<Medication, 'id' | 'isCustom'>) => Medication
  onDeleteMedication: (id: string) => void
  onHideMedication: (id: string) => void
  onUnhideMedication: (id: string) => void
  onRestoreAllHiddenMedications: () => void
  onNavigateToLab: (labId: string) => void
  bookmarkedMeds: string[]
  onToggleBookmark: (id: string) => boolean
  mastery: Record<string, MasteryStatus>
  onSetMastery: (key: string, status: MasteryStatus | null) => void
  personalNotes: Record<string, string>
  onSaveNote: (key: string, text: string) => void
  onOpenLegal: () => void
  onOpenPageGuide: () => void
  pageGuideUnseen?: boolean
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
  allUnfilteredMedications,
  hiddenMedIds,
  selectedMedId,
  onSelectMed,
  onAddMedication,
  onDeleteMedication,
  onHideMedication,
  onUnhideMedication,
  onRestoreAllHiddenMedications,
  onNavigateToLab,
  bookmarkedMeds,
  onToggleBookmark,
  mastery,
  onSetMastery,
  personalNotes,
  onSaveNote,
  onOpenLegal,
  onOpenPageGuide,
  pageGuideUnseen,
}: MedicationsViewProps) {
  const [search, setSearch] = useState('')
  const [settingFilter, setSettingFilter] = useState<'all' | ClinicalSetting>('all')
  const [commonalityFilter, setCommonalityFilter] = useState<'all' | 'common' | 'less-common'>('all')
  const [highAlertOnly, setHighAlertOnly] = useState(false)
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false)
  const [hiddenPanelOpen, setHiddenPanelOpen] = useState(false)
  const [deepDiveOpen, setDeepDiveOpen] = useState(false)

  // Quick Add Medication form state
  const [quickAddOpen, setQuickAddOpen] = useState(false)
  const [qaGeneric, setQaGeneric] = useState('')
  const [qaBrands, setQaBrands] = useState('')
  const [qaClass, setQaClass] = useState('')
  const [qaLaymanClass, setQaLaymanClass] = useState('')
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

  const searchResult = useMemo(() => {
    const basePool = allMedications.filter((m) => {
      if (settingFilter !== 'all' && !m.settings.includes(settingFilter)) return false
      if (commonalityFilter !== 'all' && m.commonality !== commonalityFilter) return false
      if (highAlertOnly && !m.highAlert) return false
      if (bookmarkedOnly && !bookmarkedMeds.includes(m.id)) return false
      return true
    })
    return rankMedicationsFuzzy(basePool, search)
  }, [
    allMedications,
    search,
    settingFilter,
    commonalityFilter,
    highAlertOnly,
    bookmarkedOnly,
    bookmarkedMeds,
  ])

  const filteredMeds = useMemo(() => searchResult.matches.map((m) => m.item), [searchResult])
  const fuzzyMedIds = useMemo(
    () => new Set(searchResult.matches.filter((m) => !m.isExact).map((m) => m.item.id)),
    [searchResult],
  )

  const hiddenMeds = useMemo(
    () => allUnfilteredMedications.filter((m) => hiddenMedIds.includes(m.id)),
    [allUnfilteredMedications, hiddenMedIds],
  )

  const activeMed: Medication | null = useMemo(() => {
    if (selectedMedId) {
      return allMedications.find((m) => m.id === selectedMedId) ?? filteredMeds[0] ?? null
    }
    return filteredMeds[0] ?? null
  }, [allMedications, selectedMedId, filteredMeds])

  const activeIndex = activeMed ? filteredMeds.findIndex((m) => m.id === activeMed.id) : -1
  const prevMed = activeIndex > 0 ? filteredMeds[activeIndex - 1] : null
  const nextMed =
    activeIndex >= 0 && activeIndex < filteredMeds.length - 1
      ? filteredMeds[activeIndex + 1]
      : null

  const handleSelectMed = (id: string) => {
    onSelectMed(id)
    setDeepDiveOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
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
      laymanClass: qaLaymanClass.trim() || undefined,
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
      preAdminChecks: splitLines(qaPreChecks, [
        'Verify indication, observations, and official TGA PI / AMH / local hospital policy.',
      ]),
      nursingConsiderations: splitLines(qaConsiderations, [
        'Review therapeutic response and local hospital guidelines.',
      ]),
      redFlagAdverseEffects: splitLines(qaRedFlags, [
        'Escalate unexpected deterioration or adverse reactions promptly.',
      ]),
      reversalAgent: qaAntidote.trim() || undefined,
      linkedLabIds: [],
      deepDive: {
        mechanismOfAction:
          'Personal study entry added on this device (unverified). Add pharmacology notes below.',
        pharmacokinetics: 'Verify official TGA Product Information or AMH monograph for full pharmacokinetics.',
        keyInteractions: ['Check an official clinical interaction reference (AMH / TGA PI) for patient-specific interactions.'],
        administrationPearls: ['Verify AIDH / local hospital policy for parenteral dilution and rate.'],
      },
    })

    setQaGeneric('')
    setQaBrands('')
    setQaClass('')
    setQaLaymanClass('')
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-teal-200 bg-teal-50 dark:border-teal-800 dark:bg-teal-950/60 sm:inline-flex">
            <PixelPill size={30} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
                Medications Guide
              </h1>
              <PageGuideButton
                section="medications"
                isUnseen={pageGuideUnseen}
                onClick={onOpenPageGuide}
              />
            </div>
            <p className="mt-1 text-[15px] text-[var(--text-muted)]">
              {allMedications.length} Australian hospital medication study cards with generic names,
              plain-English categories, common brand tags, safety checks &amp; pharmacology.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setQuickAddOpen((v) => !v)
              setFlashcardMode(false)
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--primary-hover)] dark:text-slate-950"
          >
            {quickAddOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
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
            className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
              flashcardMode
                ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)]'
            }`}
          >
            {flashcardMode ? 'Back to List' : 'Flashcards'}
          </button>
        </div>
      </div>

      {/* Quick Add Inline Panel */}
      {quickAddOpen && (
        <form onSubmit={handleQuickAddSubmit} className="clinical-sheet space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <h2 className="text-base font-semibold text-[var(--text)]">
              Add a Medication to Your Guide
            </h2>
            <span className="text-xs text-[var(--text-subtle)]">
              Saved locally &amp; searchable
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="qa-med-generic" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Generic Name *
              </label>
              <input
                id="qa-med-generic"
                type="text"
                required
                value={qaGeneric}
                onChange={(e) => setQaGeneric(e.target.value)}
                placeholder="e.g., Dabigatran"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-med-brands" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                AU Brand(s)
              </label>
              <input
                id="qa-med-brands"
                type="text"
                value={qaBrands}
                onChange={(e) => setQaBrands(e.target.value)}
                placeholder="e.g., Pradaxa"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-med-class" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Medical Drug Class
              </label>
              <input
                id="qa-med-class"
                type="text"
                value={qaClass}
                onChange={(e) => setQaClass(e.target.value)}
                placeholder="e.g., Direct Thrombin Inhibitor"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-med-layman" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Plain-English / Layman Term
              </label>
              <input
                id="qa-med-layman"
                type="text"
                value={qaLaymanClass}
                onChange={(e) => setQaLaymanClass(e.target.value)}
                placeholder="e.g., Oral Blood Thinner, Water Pill, Painkiller"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-med-routes" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Routes
              </label>
              <input
                id="qa-med-routes"
                type="text"
                value={qaRoutes}
                onChange={(e) => setQaRoutes(e.target.value)}
                placeholder="PO, IV, Subcut"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-med-setting" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Clinical Setting
              </label>
              <select
                id="qa-med-setting"
                value={qaSetting}
                onChange={(e) => setQaSetting(e.target.value as ClinicalSetting)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              >
                {(Object.keys(SETTING_LABELS) as ClinicalSetting[]).map((s) => (
                  <option key={s} value={s}>
                    {SETTING_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qa-med-schedule" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Schedule
              </label>
              <select
                id="qa-med-schedule"
                value={qaSchedule}
                onChange={(e) => setQaSchedule(e.target.value as DrugSchedule)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              >
                <option value="S4">S4 Prescription</option>
                <option value="S8">S8 Controlled Drug</option>
                <option value="S3">S3 Pharmacist Only</option>
                <option value="S2">S2 Pharmacy</option>
                <option value="Unscheduled">Unscheduled</option>
              </select>
            </div>

            <div>
              <label htmlFor="qa-med-freq" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Frequency
              </label>
              <select
                id="qa-med-freq"
                value={qaCommonality}
                onChange={(e) => setQaCommonality(e.target.value as 'common' | 'less-common')}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              >
                <option value="common">Common Ward Med</option>
                <option value="less-common">Less Common / Specialty</option>
              </select>
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[var(--text)]">
                <input
                  type="checkbox"
                  checked={qaHighAlert}
                  onChange={(e) => setQaHighAlert(e.target.checked)}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                <span>High-Alert / APINCH</span>
              </label>
            </div>

            <div className="sm:col-span-2 lg:col-span-4">
              <label htmlFor="qa-med-summary" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Plain-English Purpose *
              </label>
              <textarea
                id="qa-med-summary"
                rows={2}
                required
                value={qaSummary}
                onChange={(e) => setQaSummary(e.target.value)}
                placeholder="What does this drug do and why is the patient taking it?"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-med-checks" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Key Pre-Admin Study Checks (one per line)
              </label>
              <textarea
                id="qa-med-checks"
                rows={2}
                value={qaPreChecks}
                onChange={(e) => setQaPreChecks(e.target.value)}
                placeholder={'Check CrCl / eGFR\nDo NOT open capsules'}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-med-redflags" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Red Flags / Adverse Effects (one per line)
              </label>
              <textarea
                id="qa-med-redflags"
                rows={2}
                value={qaRedFlags}
                onChange={(e) => setQaRedFlags(e.target.value)}
                placeholder={'Major GI/intracranial bleeding\nAccumulates if CrCl < 30'}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-med-considerations" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Extra Study Pearls (optional)
              </label>
              <input
                id="qa-med-considerations"
                type="text"
                value={qaConsiderations}
                onChange={(e) => setQaConsiderations(e.target.value)}
                placeholder="e.g., Store in original blister pack"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-med-antidote" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Reversal Agent / Antidote (optional)
              </label>
              <input
                id="qa-med-antidote"
                type="text"
                value={qaAntidote}
                onChange={(e) => setQaAntidote(e.target.value)}
                placeholder="e.g., Idarucizumab (Praxbind)"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setQuickAddOpen(false)}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-muted)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[var(--primary)] px-5 py-2 text-sm font-semibold text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
            >
              Save Medication
            </button>
          </div>
        </form>
      )}

      {/* Search & Filters Sheet */}
      <div className="clinical-sheet space-y-3.5 p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && filteredMeds.length > 0) {
                  e.preventDefault()
                  handleSelectMed(filteredMeds[0].id)
                }
              }}
              placeholder="Search generic, AU brand (Entresto, Lasix, Endep), plain term (painkiller, water pill) — typos OK..."
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] py-2.5 pl-10 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by frequency"
              value={commonalityFilter}
              onChange={(e) =>
                setCommonalityFilter(e.target.value as 'all' | 'common' | 'less-common')
              }
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text)]"
            >
              <option value="all">All Frequencies</option>
              <option value="common">Common Only</option>
              <option value="less-common">Specialty / Less Common</option>
            </select>

            <button
              type="button"
              onClick={() => setHighAlertOnly((v) => !v)}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                highAlertOnly
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              High-Alert
            </button>

            <button
              type="button"
              onClick={() => setBookmarkedOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                bookmarkedOnly
                  ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              <span>Saved ({bookmarkedMeds.length})</span>
            </button>

            {hiddenMeds.length > 0 && (
              <button
                type="button"
                onClick={() => setHiddenPanelOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                  hiddenPanelOpen
                    ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                <EyeOff className="h-4 w-4" />
                <span>Hidden ({hiddenMeds.length})</span>
              </button>
            )}
          </div>
        </div>

        {hiddenPanelOpen && hiddenMeds.length > 0 && (
          <div className="space-y-2.5 rounded-xl border border-amber-200 bg-amber-50/55 p-3.5 dark:border-amber-800/70 dark:bg-amber-950/30">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-amber-900 dark:text-amber-200">
                Hidden Medications ({hiddenMeds.length}) — Excluded from list, search, flashcards &amp; quizzes
              </span>
              <button
                type="button"
                onClick={() => {
                  onRestoreAllHiddenMedications()
                  setHiddenPanelOpen(false)
                  toast.success('Restored all hidden medications')
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:text-amber-300"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Restore All</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {hiddenMeds.map((hm) => (
                <button
                  key={hm.id}
                  type="button"
                  onClick={() => {
                    onUnhideMedication(hm.id)
                    toast.success(`Restored ${hm.genericName}`)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  <Eye className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span>{hm.genericName}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
          {SETTINGS_FILTER.map((setting) => {
            const active = settingFilter === setting
            const activeCls =
              setting === 'all'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                : SETTING_ACTIVE_TAB_CLASSES[setting]
            const idleCls =
              setting === 'all'
                ? 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)]'
                : `border ${SETTING_BADGE_CLASSES[setting]} opacity-85 hover:opacity-100`
            return (
              <button
                key={setting}
                type="button"
                onClick={() => setSettingFilter(setting)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                  active ? activeCls : idleCls
                }`}
              >
                {setting === 'med-surg' && <PixelStethoscope size={15} />}
                {setting === 'neuro' && <PixelBrain size={15} />}
                {setting === 'spinal' && <PixelSpine size={15} />}
                {setting === 'acute-icu' && <PixelSiren size={15} />}
                {setting === 'clinical-mh' && <PixelSparkle size={14} />}
                <span>{setting === 'all' ? 'All Settings' : SETTING_LABELS[setting]}</span>
              </button>
            )
          })}
          <span className="ml-auto font-mono-data text-xs text-[var(--text-subtle)]">
            {search.trim() && !searchResult.hasExactMatches
              ? `${filteredMeds.length} closest`
              : `${filteredMeds.length} shown`}
          </span>
        </div>

        {search.trim().length > 0 && !searchResult.hasExactMatches && filteredMeds.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200">
            <span>
              No exact match for <strong>"{search.trim()}"</strong> — showing closest medications to
              what you typed.
            </span>
            <button
              type="button"
              onClick={() => {
                setQaGeneric(search.trim())
                setQuickAddOpen(true)
                setFlashcardMode(false)
              }}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-amber-300 bg-[var(--surface)] px-2.5 py-1 text-xs font-bold text-teal-800 hover:border-teal-500 dark:border-amber-700 dark:text-teal-300"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Quick Add "{search.trim()}"</span>
            </button>
          </div>
        )}
      </div>

      {/* Flashcard Mode */}
      {flashcardMode && currentCard ? (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-sm text-[var(--text-muted)]">
            <span>
              Card {(cardIndex % flashcardDeck.length) + 1} of {flashcardDeck.length}
            </span>
            <span>{currentCard.settings.map((s) => SETTING_LABELS[s]).join(', ')}</span>
          </div>

          <div className="clinical-sheet p-6 sm:p-8">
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
              <p className="mt-1 font-mono-data text-sm text-[var(--text-muted)]">
                AU Brands: {currentCard.brandNamesAU.join(', ')}
              </p>
            )}

            {!cardFlipped ? (
              <div className="mt-6 space-y-4">
                <p className="text-[15px] text-[var(--text-muted)]">
                  Test yourself: What class is this drug, what must you check before giving it, and
                  what is the key red flag?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    void hapticTap('light')
                    setCardFlipped(true)
                  }}
                  className="w-full rounded-lg bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
                >
                  Reveal Answer
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-4 border-t border-[var(--border)] pt-5 text-[15px]">
                <div>
                  <div className="font-semibold text-[var(--primary)]">{currentCard.drugClass}</div>
                  {getLaymanDrugClass(currentCard) && (
                    <div className="mt-0.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                      Plain English: {getLaymanDrugClass(currentCard)}
                    </div>
                  )}
                  <p className="mt-1.5 text-[var(--text-muted)]">{currentCard.plainEnglishSummary}</p>
                </div>

                <div className="clinical-callout-teal">
                  <div className="text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
                    Key Study Safety Checks
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1.5 pl-4 text-sm text-[var(--text)]">
                    {currentCard.preAdminChecks.slice(0, 3).map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div className="clinical-callout-red">
                  <div className="text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
                    Red Flags
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1.5 pl-4 text-sm text-[var(--text)]">
                    {currentCard.redFlagAdverseEffects.slice(0, 2).map((rf, idx) => (
                      <li key={idx}>{rf}</li>
                    ))}
                  </ul>
                  {currentCard.reversalAgent && (
                    <div className="mt-2 text-sm font-medium text-[var(--accent)]">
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
                      className="rounded-lg border border-[var(--warn-border)] bg-[var(--warn-soft)] px-3.5 py-2 text-sm font-medium text-[var(--warn)]"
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
                      className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white dark:text-slate-950"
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
                    className="text-sm font-medium text-[var(--primary)] hover:underline"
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
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-muted)]"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => {
                setCardIndex(Math.floor(Math.random() * flashcardDeck.length))
                setCardFlipped(false)
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-muted)]"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Random</span>
            </button>
          </div>
        </div>
      ) : (
        /* Spacious Split Reference Layout */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Index */}
          <div className={`lg:col-span-4 ${selectedMedId ? 'hidden lg:block' : 'block'}`}>
            {filteredMeds.length === 0 ? (
              <div className="clinical-sheet p-6 text-center text-sm text-[var(--text-muted)]">
                No medications match these filters.
              </div>
            ) : (
              <div className="clinical-sheet divide-y divide-[var(--border)] lg:sticky lg:top-20 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto">
                {filteredMeds.map((med) => {
                  const isSelected = activeMed?.id === med.id
                  const isSaved = bookmarkedMeds.includes(med.id)
                  const mStatus = mastery[`med:${med.id}`]

                  return (
                    <button
                      key={med.id}
                      type="button"
                      onClick={() => handleSelectMed(med.id)}
                      className={`flex w-full items-center justify-between gap-2 border-l-[3px] px-4 py-3.5 text-left transition-colors ${
                        isSelected
                          ? 'border-[var(--primary)] bg-[var(--primary-soft)]'
                          : 'border-transparent hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[15px] font-semibold text-[var(--text)]">
                            {med.genericName}
                          </span>
                          {isSaved && (
                            <Bookmark className="h-3.5 w-3.5 shrink-0 fill-current text-[var(--primary)]" />
                          )}
                          {fuzzyMedIds.has(med.id) && (
                            <span className="shrink-0 rounded border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                              Closest
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                          {med.brandNamesAU.length > 0 ? med.brandNamesAU.join(', ') : med.drugClass}
                        </div>
                        {getLaymanDrugClass(med) && (
                          <div className="mt-0.5 truncate text-[11px] font-medium text-teal-800/85 dark:text-teal-300/85">
                            {getLaymanDrugClass(med)}
                          </div>
                        )}
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono-data text-[11px]">
                          <span
                            className={`rounded border px-1.5 py-0.5 font-semibold ${
                              med.schedule === 'S8'
                                ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                                : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-subtle)]'
                            }`}
                          >
                            {med.schedule}
                          </span>
                          {med.highAlert && (
                            <span className="rounded border border-rose-200 bg-rose-50 px-1.5 py-0.5 font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">
                              High-Alert
                            </span>
                          )}
                          {med.settings[0] && (
                            <span
                              className={`rounded border px-1.5 py-0.5 font-sans text-[10px] font-semibold ${
                                SETTING_BADGE_CLASSES[med.settings[0]]
                              }`}
                            >
                              {SETTING_LABELS[med.settings[0]]}
                            </span>
                          )}
                          {med.isCustom && (
                            <span className="font-semibold text-sky-700 dark:text-sky-400">Custom</span>
                          )}
                          {mStatus === 'confident' && (
                            <span className="text-emerald-700 dark:text-emerald-400">Confident</span>
                          )}
                          {mStatus === 'review' && (
                            <span className="text-amber-700 dark:text-amber-400">Review</span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-subtle)] lg:hidden" />
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Right Clinical Sheet */}
          <div className={`lg:col-span-8 ${selectedMedId ? 'block' : 'hidden lg:block'}`}>
            {activeMed ? (
              <article className="clinical-sheet border-t-[3px] border-t-teal-600 p-5 dark:border-t-teal-400 sm:p-8">
                <button
                  type="button"
                  onClick={() => onSelectMed(null)}
                  className="mb-4 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] lg:hidden"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>All Medications</span>
                </button>

                {/* Header */}
                <div className="border-b border-[var(--border)] pb-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono-data font-semibold ${
                            activeMed.schedule === 'S8'
                              ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                              : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text)]'
                          }`}
                        >
                          {activeMed.schedule}
                        </span>
                        <span
                          className={`rounded-md border px-2 py-0.5 font-semibold ${
                            activeMed.commonality === 'less-common'
                              ? 'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300'
                              : 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                          }`}
                        >
                          {activeMed.commonality === 'common' ? 'Common Ward Med' : 'Specialty Med'}
                        </span>
                        {activeMed.highAlert && (
                          <span className="rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 font-semibold text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                            High-Alert{activeMed.apinch ? ` · ${activeMed.apinch}` : ''}
                          </span>
                        )}
                        {activeMed.isCustom && (
                          <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-semibold text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                            Personal Study Note (Unverified)
                          </span>
                        )}
                      </div>

                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)]">
                        {activeMed.genericName}
                      </h2>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <p className="text-[15px] font-medium text-[var(--primary)]">
                          {activeMed.drugClass}
                        </p>
                        {getLaymanDrugClass(activeMed) && (
                          <span className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300">
                            Plain English: {getLaymanDrugClass(activeMed)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          void hapticTap('light')
                          const medToHide = activeMed
                          onHideMedication(medToHide.id)
                          onSelectMed(nextMed?.id ?? prevMed?.id ?? null)
                          toast(`Hid ${medToHide.genericName} from your list`, {
                            action: {
                              label: 'Undo',
                              onClick: () => {
                                onUnhideMedication(medToHide.id)
                                onSelectMed(medToHide.id)
                              },
                            },
                          })
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:border-amber-400 hover:text-amber-800 dark:hover:text-amber-300"
                        title="Hide this medication if not relevant to your ward"
                      >
                        <EyeOff className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Hide</span>
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          void hapticTap('light')
                          const result = await shareStudyText({
                            title: `WardWise AU Study Card — ${activeMed.genericName}`,
                            text: [
                              `${activeMed.genericName} (${activeMed.drugClass})`,
                              activeMed.brandNamesAU.length > 0
                                ? `Common AU Brands: ${activeMed.brandNamesAU.join(', ')}`
                                : '',
                              `Summary: ${activeMed.plainEnglishSummary}`,
                              `Key Safety Checks:\n- ${activeMed.preAdminChecks.slice(0, 3).join('\n- ')}`,
                              'Educational study note only (WardWise AU) — verify TGA PI / AMH / AIDH & local protocol.',
                            ]
                              .filter(Boolean)
                              .join('\n\n'),
                          })
                          if (result === 'copied') toast.success('Study card copied to clipboard')
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        title="Share study card"
                      >
                        <Share2 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Share</span>
                      </button>

                      {activeMed.isCustom && (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteMedication(activeMed.id)
                            onSelectMed(null)
                            toast.info(`Deleted ${activeMed.genericName}`)
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {activeMed.isCustom && (
                    <p className="mt-3 rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-2 text-xs text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-200">
                      {USER_CONTENT_NOTICE}
                    </p>
                  )}

                  <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 rounded-lg bg-[var(--bg-subtle)] p-4 text-sm sm:grid-cols-3">
                    <div>
                      <dt className="text-xs text-[var(--text-subtle)]">Common AU Brand Names*</dt>
                      <dd className="mt-0.5 font-mono-data font-medium text-[var(--text)]">
                        {activeMed.brandNamesAU.length > 0 ? activeMed.brandNamesAU.join(', ') : '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-subtle)]">Routes</dt>
                      <dd className="mt-0.5 font-mono-data font-medium text-[var(--text)]">
                        {activeMed.routes.join(', ')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[var(--text-subtle)]">Clinical Settings</dt>
                      <dd className="mt-1 flex flex-wrap gap-1">
                        {activeMed.settings.map((s) => (
                          <span
                            key={s}
                            className={`rounded border px-1.5 py-0.5 text-[11px] font-semibold ${SETTING_BADGE_CLASSES[s]}`}
                          >
                            {SETTING_LABELS[s]}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Sections */}
                <div className="divide-y divide-[var(--border)]">
                  <section className="space-y-2.5 py-6">
                    <h3 className="text-base font-semibold text-[var(--text)]">Educational Summary</h3>
                    <p className="text-[15px] leading-relaxed text-[var(--text-muted)]">
                      {activeMed.plainEnglishSummary}
                    </p>
                    {activeMed.indications.length > 0 && (
                      <p className="text-sm text-[var(--text-subtle)]">
                        <strong className="font-semibold text-[var(--text-muted)]">
                          Common Indications:{' '}
                        </strong>
                        {activeMed.indications.join('; ')}
                      </p>
                    )}
                  </section>

                  <section className="py-6">
                    <div className="clinical-callout-teal">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-[var(--primary)]">
                          Key Pre-Administration Study Checks
                        </h3>
                        <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                          Study Examples Only · Verify Local Protocol
                        </span>
                      </div>
                      <ol className="mt-2.5 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--text)]">
                        {activeMed.preAdminChecks.map((check, idx) => (
                          <li key={idx}>{check}</li>
                        ))}
                      </ol>
                    </div>
                  </section>

                  <section className="space-y-2.5 py-6">
                    <h3 className="text-base font-semibold text-[var(--text)]">
                      Nursing Considerations &amp; Monitoring
                    </h3>
                    <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--text-muted)]">
                      {activeMed.nursingConsiderations.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </section>

                  <section className="py-6">
                    <div className="clinical-callout-red">
                      <h3 className="flex items-center gap-2 text-base font-bold text-[var(--accent)]">
                        <PixelSiren size={18} />
                        <span>Red-Flag Adverse Effects (Hold / Escalate)</span>
                      </h3>
                      <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--text)]">
                        {activeMed.redFlagAdverseEffects.map((rf, idx) => (
                          <li key={idx}>{rf}</li>
                        ))}
                      </ul>
                      {activeMed.reversalAgent && (
                        <div className="mt-3.5 border-t border-[var(--accent-border)] pt-3 text-sm">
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
                    <section className="space-y-3 py-6">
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
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                            >
                              <FlaskConical className="h-4 w-4 text-[var(--primary)]" />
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
                  <section className="py-5">
                    <button
                      type="button"
                      onClick={() => setDeepDiveOpen((v) => !v)}
                      className="flex w-full items-center justify-between py-1 text-left text-base font-semibold text-[var(--text)]"
                      aria-expanded={deepDiveOpen}
                    >
                      <span className="flex items-center gap-2">
                        <Layers className="h-4 w-4 text-[var(--primary)]" />
                        <span>Deeper Pharmacology, Interactions &amp; Admin Pearls</span>
                      </span>
                      {deepDiveOpen ? (
                        <ChevronUp className="h-5 w-5 text-[var(--text-subtle)]" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-[var(--text-subtle)]" />
                      )}
                    </button>

                    {deepDiveOpen && (
                      <div className="mt-4 space-y-4 border-l-2 border-[var(--border)] pl-4 text-[15px] leading-relaxed">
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
                          <ul className="mt-1 list-disc space-y-1.5 pl-5 text-[var(--text-muted)]">
                            {activeMed.deepDive.keyInteractions.map((inter, idx) => (
                              <li key={idx}>{inter}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                            Administration Pearls
                          </h4>
                          <ul className="mt-1 list-disc space-y-1.5 pl-5 text-[var(--text-muted)]">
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

                <div className="mt-5 space-y-2">
                  <SourceCitationsBar
                    sources={getMedicationSources(activeMed)}
                    note={DOSING_STUDY_EXAMPLE_NOTE}
                    onOpenLegal={onOpenLegal}
                  />
                  <p className="px-1 text-[11px] leading-relaxed text-[var(--text-subtle)]">
                    *{TRADEMARK_NOTICE}
                  </p>
                </div>

                {/* Smooth Prev / Next Entry Navigation */}
                {(prevMed || nextMed) && (
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                    {prevMed ? (
                      <button
                        type="button"
                        onClick={() => handleSelectMed(prevMed.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{prevMed.genericName}</span>
                      </button>
                    ) : (
                      <span />
                    )}
                    {nextMed && (
                      <button
                        type="button"
                        onClick={() => handleSelectMed(nextMed.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                      >
                        <span>{nextMed.genericName}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </article>
            ) : (
              <div className="clinical-sheet p-8 text-center text-sm text-[var(--text-muted)]">
                Select a medication from the list to view educational pharmacology &amp; safety
                study notes.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
