import { useMemo, useState } from 'react'
import {
  Bookmark,
  CheckCircle2,
  Eye,
  EyeOff,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  X,
  XCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { getAbbreviationSources } from '../data/legalAndSources'
import type { AbbreviationCategory, MedicalAbbreviation } from '../types/clinical'
import { ABBR_CATEGORY_LABELS } from '../types/clinical'
import { scoreAbbreviationQuery } from '../utils/fuzzySearch'
import { hapticSuccess, hapticTap, hapticWarning } from '../utils/nativeBridge'
import { ABBR_CAT_ACTIVE_CLASSES, ABBR_CAT_BADGE_CLASSES } from '../utils/themeTones'
import { PageGuideButton } from './PageGuideButton'
import { PixelSpeechBubble, PixelTrophy, PixelWarning } from './PixelIcons'
import { SourceCitationsBar } from './SourceCitationsBar'

interface AbbreviationsViewProps {
  allAbbreviations: MedicalAbbreviation[]
  allUnfilteredAbbreviations: MedicalAbbreviation[]
  hiddenAbbrIds: string[]
  onAddAbbreviation: (abbr: Omit<MedicalAbbreviation, 'id' | 'isCustom'>) => MedicalAbbreviation
  onDeleteAbbreviation: (id: string) => void
  onHideAbbreviation: (id: string) => void
  onUnhideAbbreviation: (id: string) => void
  onRestoreAllHiddenAbbreviations: () => void
  highlightedAbbrId: string | null
  initialQuizOpen?: boolean
  bookmarkedAbbrs: string[]
  onToggleBookmark: (id: string) => boolean
  abbrQuizBest: { correct: number; total: number }
  onRecordQuizScore: (correct: number, total: number) => void
  onOpenLegal: () => void
  onOpenPageGuide: () => void
  pageGuideUnseen?: boolean
}

const CATEGORIES: ('all' | AbbreviationCategory)[] = [
  'all',
  'error-prone',
  'med-orders',
  'charting-obs',
  'diagnoses',
  'pathology-imaging',
]

interface AbbrQuizQuestion {
  target: MedicalAbbreviation
  options: { id: string; label: string }[]
  correctId: string
}

function buildFallbackAcronymDistractors(abbr: string): [string, string, string] {
  const letters = abbr.replace(/[^A-Za-z]/g, '').toUpperCase().split('')
  const wordBank: Record<string, string[]> = {
    A: ['Acute', 'Arterial', 'Assessment', 'Airway'],
    B: ['Baseline', 'Bedside', 'Bilateral', 'Blood'],
    C: ['Clinical', 'Cardiac', 'Central', 'Catheter'],
    D: ['Daily', 'Drainage', 'Dose', 'Disorder'],
    E: ['Emergency', 'Electrolyte', 'Endoscopic', 'Evaluation'],
    F: ['Fluid', 'Function', 'Fraction', 'Follow-up'],
    G: ['General', 'Gastric', 'Glucose', 'Gradient'],
    H: ['Hospital', 'Hepatic', 'Haemodynamic', 'Hourly'],
    I: ['Inpatient', 'Intravenous', 'Intensive', 'Index'],
    J: ['Jugular', 'Joint', 'Jejunal', 'Junction'],
    K: ['Kidney', 'Kinetic', 'Ketone', 'Kalium'],
    L: ['Level', 'Lumbar', 'Line', 'Laboratory'],
    M: ['Medical', 'Monitoring', 'Metabolic', 'Management'],
    N: ['Nursing', 'Neurological', 'Normal', 'Nocturnal'],
    O: ['Observation', 'Oral', 'Output', 'Oxygen'],
    P: ['Patient', 'Pressure', 'Protocol', 'Peripheral'],
    Q: ['Quarterly', 'Quick', 'Quantitative', 'Quality'],
    R: ['Renal', 'Respiratory', 'Rate', 'Review'],
    S: ['Systemic', 'Standard', 'Score', 'Support'],
    T: ['Therapy', 'Timing', 'Tube', 'Test'],
    U: ['Urinary', 'Urgent', 'Unit', 'Ultrasound'],
    V: ['Venous', 'Volume', 'Vital', 'Ventilation'],
    W: ['Ward', 'Wound', 'Weight', 'Workup'],
    X: ['X-Ray', 'Crossmatch', 'External', 'Excretion'],
    Y: ['Yearly', 'Yield', 'Y-Site', 'Yellow'],
    Z: ['Zone', 'Zeroed', 'Zinc', 'Z-Track'],
  }

  if (letters.length === 0) {
    return [
      'Routine Ward Observation Protocol',
      'Standard Inpatient Clinical Check',
      'Scheduled Nursing Assessment Code',
    ]
  }

  return [0, 1, 2].map((variant) =>
    letters
      .map((ch, idx) => {
        const list = wordBank[ch] ?? ['Clinical', 'Ward', 'Patient']
        return list[(variant + idx) % list.length]
      })
      .join(' '),
  ) as [string, string, string]
}

function generateHardAbbrQuiz(pool: MedicalAbbreviation[], count = 10): AbbrQuizQuestion[] {
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length))

  return shuffled.map((target) => {
    const correctLabel =
      target.isErrorProne && target.safeAlternative
        ? `UNSAFE — ${target.safeAlternative}`
        : target.meaning

    const distractors = target.plausibleDistractors ?? buildFallbackAcronymDistractors(target.abbr)

    const options = [
      { id: 'correct', label: correctLabel },
      ...distractors.map((label, i) => ({ id: `d-${i}`, label })),
    ].sort(() => Math.random() - 0.5)

    return {
      target,
      options,
      correctId: 'correct',
    }
  })
}

export function AbbreviationsView({
  allAbbreviations,
  allUnfilteredAbbreviations,
  hiddenAbbrIds,
  onAddAbbreviation,
  onDeleteAbbreviation,
  onHideAbbreviation,
  onUnhideAbbreviation,
  onRestoreAllHiddenAbbreviations,
  highlightedAbbrId,
  initialQuizOpen,
  bookmarkedAbbrs,
  onToggleBookmark,
  abbrQuizBest,
  onRecordQuizScore,
  onOpenLegal,
  onOpenPageGuide,
  pageGuideUnseen,
}: AbbreviationsViewProps) {
  const [viewMode, setViewMode] = useState<'glossary' | 'quiz'>(
    initialQuizOpen ? 'quiz' : 'glossary',
  )
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<'all' | AbbreviationCategory>('all')
  const [hiddenPanelOpen, setHiddenPanelOpen] = useState(false)

  // Quick Add state
  const [quickAddOpen, setQuickAddOpen] = useState(false)
  const [qaAbbr, setQaAbbr] = useState('')
  const [qaMeaning, setQaMeaning] = useState('')
  const [qaCategory, setQaCategory] = useState<AbbreviationCategory>('charting-obs')
  const [qaExample, setQaExample] = useState('')
  const [qaNote, setQaNote] = useState('')
  const [qaErrorProne, setQaErrorProne] = useState(false)
  const [qaSafeAlt, setQaSafeAlt] = useState('')

  // Quiz state
  const [quizScope, setQuizScope] = useState<'all' | AbbreviationCategory>('all')
  const [questions, setQuestions] = useState<AbbrQuizQuestion[]>(() =>
    generateHardAbbrQuiz(allAbbreviations, 10),
  )
  const [qIdx, setQIdx] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const { filteredAbbrs, isClosestAbbrFallback } = useMemo(() => {
    const q = search.trim().toLowerCase()
    const scoped = allAbbreviations.filter((a) => category === 'all' || a.category === category)
    if (!q) return { filteredAbbrs: scoped, isClosestAbbrFallback: false }

    const exact = scoped.filter((a) => {
      const hay = `${a.abbr} ${a.meaning} ${a.nursingNote} ${a.contextExample} ${a.safeAlternative ?? ''}`.toLowerCase()
      return hay.includes(q)
    })
    if (exact.length > 0) return { filteredAbbrs: exact, isClosestAbbrFallback: false }

    const closest = scoped
      .map((a) => scoreAbbreviationQuery(a, q))
      .filter((s) => s.score >= 0.45)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((s) => s.item)

    return { filteredAbbrs: closest, isClosestAbbrFallback: closest.length > 0 }
  }, [allAbbreviations, search, category])

  const hiddenAbbrs = useMemo(
    () => allUnfilteredAbbreviations.filter((a) => hiddenAbbrIds.includes(a.id)),
    [allUnfilteredAbbreviations, hiddenAbbrIds],
  )

  const startQuiz = (scope: 'all' | AbbreviationCategory) => {
    setQuizScope(scope)
    const pool =
      scope === 'all'
        ? allAbbreviations
        : allAbbreviations.filter((a) => a.category === scope)
    setQuestions(generateHardAbbrQuiz(pool, Math.min(10, pool.length)))
    setQIdx(0)
    setPicked(null)
    setScore(0)
    setFinished(false)
    setViewMode('quiz')
    setQuickAddOpen(false)
  }

  const handleQuickAddSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!qaAbbr.trim() || !qaMeaning.trim()) {
      toast.error('Please enter both the abbreviation and its full meaning.')
      return
    }
    const created = onAddAbbreviation({
      abbr: qaAbbr.trim(),
      meaning: qaMeaning.trim(),
      category: qaErrorProne ? 'error-prone' : qaCategory,
      settings: ['med-surg'],
      contextExample: qaExample.trim() || `"${qaAbbr.trim()} noted on ward handover."`,
      nursingNote: qaNote.trim() || 'Custom hospital abbreviation added by user.',
      isErrorProne: qaErrorProne,
      errorProneReason: qaErrorProne ? 'Flagged as error-prone by user.' : undefined,
      safeAlternative: qaErrorProne ? qaSafeAlt.trim() || 'Write in full' : undefined,
    })
    setQaAbbr('')
    setQaMeaning('')
    setQaExample('')
    setQaNote('')
    setQaErrorProne(false)
    setQaSafeAlt('')
    setQuickAddOpen(false)
    setSearch(created.abbr)
    toast.success(`Added ${created.abbr} to Abbreviations`)
  }

  const currentQ = questions[qIdx]

  const handleAnswer = (optId: string) => {
    if (picked !== null || !currentQ) return
    setPicked(optId)
    if (optId === currentQ.correctId) {
      void hapticSuccess()
      setScore((s) => s + 1)
    } else {
      void hapticWarning()
    }
  }

  const handleNext = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1)
      setPicked(null)
    } else {
      setFinished(true)
      onRecordQuizScore(score, questions.length)
      toast.success(`Hard abbreviation drill finished: ${score}/${questions.length}`)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-violet-200 bg-violet-50 dark:border-violet-800 dark:bg-violet-950/60 sm:inline-flex">
            <PixelSpeechBubble size={30} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
                Hospital Abbreviations
              </h1>
              <PageGuideButton
                section="abbreviations"
                isUnseen={pageGuideUnseen}
                onClick={onOpenPageGuide}
              />
            </div>
            <p className="mt-1 text-[15px] text-[var(--text-muted)]">
              {allAbbreviations.length} ward abbreviations, ACSQHC error-prone safety rules, Quick
              Add, hide/restore, and an acronym-matched quiz.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setQuickAddOpen((v) => !v)
              setViewMode('glossary')
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-700 px-3.5 py-2 text-sm font-medium text-white hover:bg-violet-800 dark:bg-violet-400 dark:text-slate-950"
          >
            {quickAddOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{quickAddOpen ? 'Close Form' : 'Quick Add Term'}</span>
          </button>

          <button
            type="button"
            onClick={() => (viewMode === 'quiz' ? setViewMode('glossary') : startQuiz(quizScope))}
            className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${
              viewMode === 'quiz'
                ? 'border-violet-600 bg-violet-50 text-violet-800 dark:border-violet-400 dark:bg-violet-950/60 dark:text-violet-300'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-violet-400'
            }`}
          >
            {viewMode === 'quiz' ? 'Back to Glossary' : 'Hard Acronym Quiz'}
          </button>
        </div>
      </div>

      {/* Quick Add Panel */}
      {quickAddOpen && (
        <form onSubmit={handleQuickAddSubmit} className="clinical-sheet space-y-4 p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <h2 className="text-base font-semibold text-[var(--text)]">
              Add a Hospital Abbreviation
            </h2>
            <span className="text-xs text-[var(--text-subtle)]">Saved locally &amp; searchable</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="qa-abbr-code" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Abbreviation *
              </label>
              <input
                id="qa-abbr-code"
                type="text"
                required
                value={qaAbbr}
                onChange={(e) => setQaAbbr(e.target.value)}
                placeholder="e.g., NDR, WOB, ROE"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono-data text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-abbr-meaning" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Full Clinical Meaning *
              </label>
              <input
                id="qa-abbr-meaning"
                type="text"
                required
                value={qaMeaning}
                onChange={(e) => setQaMeaning(e.target.value)}
                placeholder="e.g., Work of Breathing"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div>
              <label htmlFor="qa-abbr-cat" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Category
              </label>
              <select
                id="qa-abbr-cat"
                value={qaCategory}
                onChange={(e) => setQaCategory(e.target.value as AbbreviationCategory)}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              >
                <option value="charting-obs">Charting &amp; Obs</option>
                <option value="med-orders">Med Orders &amp; Routes</option>
                <option value="diagnoses">Diagnoses &amp; Ward Shorthand</option>
                <option value="pathology-imaging">Pathology &amp; Imaging</option>
                <option value="error-prone">ACSQHC Error-Prone</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="qa-abbr-example" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Ward Handover Example (optional)
              </label>
              <input
                id="qa-abbr-example"
                type="text"
                value={qaExample}
                onChange={(e) => setQaExample(e.target.value)}
                placeholder='e.g., "Increased WOB with accessory muscle use."'
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div className="sm:col-span-3">
              <label htmlFor="qa-abbr-note" className="mb-1.5 block text-xs font-semibold text-[var(--text-muted)]">
                Personal Study Note (optional)
              </label>
              <input
                id="qa-abbr-note"
                type="text"
                value={qaNote}
                onChange={(e) => setQaNote(e.target.value)}
                placeholder="Key check or ward pearl..."
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:col-span-3">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[var(--text)]">
                <input
                  type="checkbox"
                  checked={qaErrorProne}
                  onChange={(e) => setQaErrorProne(e.target.checked)}
                  className="h-4 w-4 accent-[var(--accent)]"
                />
                <span>Mark as Error-Prone / Do Not Use</span>
              </label>

              {qaErrorProne && (
                <input
                  type="text"
                  value={qaSafeAlt}
                  onChange={(e) => setQaSafeAlt(e.target.value)}
                  placeholder="Write safe alternative instead..."
                  className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
                />
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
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
              Save Abbreviation
            </button>
          </div>
        </form>
      )}

      {viewMode === 'quiz' ? (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="clinical-sheet flex flex-wrap items-center justify-between gap-2 p-3">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => startQuiz(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    quizScope === cat
                      ? 'bg-[var(--primary)] text-white dark:text-slate-950'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {cat === 'all' ? 'All Terms' : ABBR_CATEGORY_LABELS[cat].split(' (')[0]}
                </button>
              ))}
            </div>
            {abbrQuizBest.total > 0 && (
              <span className="font-mono-data text-xs font-medium text-[var(--text-subtle)]">
                Best: {abbrQuizBest.correct}/{abbrQuizBest.total}
              </span>
            )}
          </div>

          {finished ? (
            <div className="clinical-sheet space-y-4 p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/60">
                <PixelTrophy size={36} />
              </div>
              <div className="text-xs font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">
                Hard Acronym Drill Complete!
              </div>
              <div className="font-mono-data text-4xl font-bold text-[var(--text)]">
                {score} / {questions.length}
              </div>
              <p className="text-[15px] text-[var(--text-muted)]">
                Every option matched the exact initials — true clinical recall without letter
                guessing.
              </p>
              <div className="flex justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setViewMode('glossary')}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)]"
                >
                  Open Glossary
                </button>
                <button
                  type="button"
                  onClick={() => startQuiz(quizScope)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white dark:text-slate-950"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>New 10-Term Set</span>
                </button>
              </div>
            </div>
          ) : currentQ ? (
            <div className="clinical-sheet space-y-5 p-6 sm:p-7">
              <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
                <span>
                  Question {qIdx + 1} of {questions.length}
                </span>
                <span className="font-mono-data font-semibold text-[var(--primary)]">
                  Score: {score}
                </span>
              </div>

              <div>
                <div className="font-mono-data text-3xl font-bold tracking-tight text-[var(--text)]">
                  {currentQ.target.abbr}
                </div>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  {currentQ.target.isErrorProne
                    ? 'You spot this on a medication order. Which ACSQHC safety standard is correct?'
                    : 'Every choice matches this abbreviation’s exact letters. Choose the real hospital meaning:'}
                </p>
              </div>

              <div className="space-y-2.5">
                {currentQ.options.map((opt) => {
                  const revealed = picked !== null
                  const isCorrect = opt.id === currentQ.correctId
                  const isPicked = picked === opt.id
                  let cls =
                    'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)]'
                  if (revealed) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-600 bg-emerald-50/80 dark:border-emerald-500 dark:bg-emerald-950/40'
                    } else if (isPicked) {
                      cls = 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    } else {
                      cls = 'border-[var(--border)] opacity-65'
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleAnswer(opt.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-left text-[15px] font-medium text-[var(--text)] transition-colors ${cls}`}
                    >
                      <span>{opt.label}</span>
                      {revealed && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {revealed && isPicked && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                      )}
                    </button>
                  )
                })}
              </div>

              {picked !== null && (
                <div className="space-y-3 border-t border-[var(--border)] pt-4">
                  <div
                    className={
                      currentQ.target.isErrorProne
                        ? 'clinical-callout-red text-sm leading-relaxed text-[var(--text)]'
                        : 'clinical-callout-teal text-sm leading-relaxed text-[var(--text)]'
                    }
                  >
                    {currentQ.target.isErrorProne ? (
                      <>
                        <div className="font-semibold text-[var(--accent)]">
                          Risk: {currentQ.target.errorProneReason}
                        </div>
                        <div className="mt-1">
                          <strong>Write instead:</strong> {currentQ.target.safeAlternative}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="font-mono-data text-xs text-[var(--text-muted)]">
                          {currentQ.target.contextExample}
                        </div>
                        <div className="mt-1.5">{currentQ.target.nursingNote}</div>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full rounded-lg bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
                  >
                    {qIdx + 1 < questions.length ? 'Next Abbreviation' : 'See Final Score'}
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      ) : (
        <>
          {/* Search & Category Filter Sheet */}
          <div className="clinical-sheet space-y-3.5 p-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search abbreviation or meaning (e.g., #NOF, BD, NBM, TWOC, GCS, AD, U, Q-ADDS)..."
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] py-2.5 pl-10 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
              {CATEGORIES.map((cat) => {
                const active = category === cat
                const isDanger = cat === 'error-prone'
                const activeCls =
                  cat === 'all'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : ABBR_CAT_ACTIVE_CLASSES[cat]
                const idleCls =
                  cat === 'all'
                    ? 'border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)]'
                    : `border ${ABBR_CAT_BADGE_CLASSES[cat]} opacity-90 hover:opacity-100`
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active ? activeCls : idleCls
                    }`}
                  >
                    {isDanger && <PixelWarning size={14} />}
                    <span>{cat === 'all' ? 'All Categories' : ABBR_CATEGORY_LABELS[cat]}</span>
                  </button>
                )
              })}
              <div className="ml-auto flex items-center gap-2">
                {hiddenAbbrs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setHiddenPanelOpen((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                      hiddenPanelOpen
                        ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    <span>Hidden ({hiddenAbbrs.length})</span>
                  </button>
                )}
                <span className="font-mono-data text-xs text-[var(--text-subtle)]">
                  {isClosestAbbrFallback
                    ? `${filteredAbbrs.length} closest`
                    : `${filteredAbbrs.length} shown`}
                </span>
              </div>
            </div>

            {isClosestAbbrFallback && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2 text-xs text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200">
                No exact match for <strong>"{search.trim()}"</strong> — showing closest hospital
                abbreviations to what you typed.
              </div>
            )}

            {hiddenPanelOpen && hiddenAbbrs.length > 0 && (
              <div className="space-y-2.5 rounded-xl border border-amber-200 bg-amber-50/55 p-3.5 dark:border-amber-800/70 dark:bg-amber-950/30">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-amber-900 dark:text-amber-200">
                    Hidden Abbreviations ({hiddenAbbrs.length}) — Excluded from glossary, search &amp; quizzes
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onRestoreAllHiddenAbbreviations()
                      setHiddenPanelOpen(false)
                      toast.success('Restored all hidden abbreviations')
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:text-amber-300"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Restore All</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {hiddenAbbrs.map((ha) => (
                    <button
                      key={ha.id}
                      type="button"
                      onClick={() => {
                        onUnhideAbbreviation(ha.id)
                        toast.success(`Restored ${ha.abbr}`)
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[var(--primary)]" />
                      <span className="font-mono-data font-semibold">{ha.abbr}</span>
                      <span className="text-[var(--text-subtle)]">— {ha.meaning}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Spacious Glossary Rows */}
          <div className="clinical-sheet divide-y divide-[var(--border)] border-t-[3px] border-t-violet-600 dark:border-t-violet-400">
            {filteredAbbrs.length === 0 ? (
              <div className="p-8 text-center text-sm text-[var(--text-muted)]">
                No abbreviations match "{search}". Tap <strong>Quick Add Term</strong> above to add
                it to your personal hospital glossary.
              </div>
            ) : (
              filteredAbbrs.map((item) => {
                const isSaved = bookmarkedAbbrs.includes(item.id)
                const isHighlighted = highlightedAbbrId === item.id
                return (
                  <div
                    key={item.id}
                    className={`flex flex-col gap-2 border-l-[3px] px-5 py-4 sm:flex-row sm:items-start sm:gap-6 ${
                      item.isErrorProne
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]/35'
                        : isHighlighted
                          ? 'border-[var(--primary)] bg-[var(--primary-soft)]'
                          : 'border-transparent'
                    }`}
                  >
                    <div className="flex shrink-0 items-center justify-between sm:w-48 sm:flex-col sm:items-start sm:gap-1.5">
                      <span
                        className={`font-mono-data text-base font-bold ${
                          item.isErrorProne
                            ? 'text-rose-700 dark:text-rose-400'
                            : 'text-violet-700 dark:text-violet-400'
                        }`}
                      >
                        {item.abbr}
                      </span>
                      <span
                        className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                          item.isCustom
                            ? 'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300'
                            : ABBR_CAT_BADGE_CLASSES[item.category]
                        }`}
                      >
                        {item.isErrorProne
                          ? 'Do Not Use (ACSQHC)'
                          : item.isCustom
                            ? 'Personal Note (Unverified)'
                            : ABBR_CATEGORY_LABELS[item.category]}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="text-[15px] font-semibold text-[var(--text)]">
                        {item.meaning}
                      </div>
                      {item.isErrorProne && item.safeAlternative ? (
                        <div className="text-sm leading-relaxed">
                          <span className="font-medium text-[var(--accent)]">
                            Risk: {item.errorProneReason}{' '}
                          </span>
                          <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                            Write instead: {item.safeAlternative}
                          </span>
                        </div>
                      ) : (
                        <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.nursingNote}
                        </p>
                      )}
                      <p className="font-mono-data text-xs text-[var(--text-subtle)]">
                        {item.contextExample}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 self-end sm:self-start">
                      <button
                        type="button"
                        onClick={() => {
                          void hapticTap('light')
                          onHideAbbreviation(item.id)
                          toast(`Hid "${item.abbr}" from your glossary`, {
                            action: {
                              label: 'Undo',
                              onClick: () => onUnhideAbbreviation(item.id),
                            },
                          })
                        }}
                        className="rounded-lg p-1.5 text-[var(--text-subtle)] transition-colors hover:text-amber-700 dark:hover:text-amber-300"
                        title="Hide this abbreviation if not relevant to your ward"
                        aria-label={`Hide ${item.abbr}`}
                      >
                        <EyeOff className="h-4 w-4" />
                      </button>

                      {item.isCustom && (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteAbbreviation(item.id)
                            toast.info(`Deleted ${item.abbr}`)
                          }}
                          className="rounded-lg p-1.5 text-[var(--text-subtle)] hover:text-[var(--accent)]"
                          aria-label={`Delete ${item.abbr}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          void hapticTap('light')
                          const added = onToggleBookmark(item.id)
                          toast.success(
                            added ? `Saved ${item.abbr}` : `Removed ${item.abbr} from saved`,
                          )
                        }}
                        className={`rounded-lg p-1.5 transition-colors ${
                          isSaved
                            ? 'text-[var(--primary)]'
                            : 'text-[var(--text-subtle)] hover:text-[var(--text)]'
                        }`}
                        aria-label={isSaved ? `Remove ${item.abbr} bookmark` : `Bookmark ${item.abbr}`}
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          <SourceCitationsBar
            sources={getAbbreviationSources()}
            note="ACSQHC prohibits error-prone abbreviations in Australian medicines documentation. Local shorthand conventions vary across Australian states and hospitals."
            onOpenLegal={onOpenLegal}
            compact
          />
        </>
      )}
    </div>
  )
}
