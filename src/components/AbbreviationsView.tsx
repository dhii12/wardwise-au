import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  RefreshCw,
  Search,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { MEDICAL_ABBREVIATIONS } from '../data/abbreviations'
import type { AbbreviationCategory, MedicalAbbreviation } from '../types/clinical'
import { ABBR_CATEGORY_LABELS } from '../types/clinical'

interface AbbreviationsViewProps {
  highlightedAbbrId: string | null
  bookmarkedAbbrs: string[]
  onToggleBookmark: (id: string) => boolean
  abbrQuizBest: { correct: number; total: number }
  onRecordQuizScore: (correct: number, total: number) => void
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

function generateAbbrQuiz(pool: MedicalAbbreviation[], count = 10): AbbrQuizQuestion[] {
  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length))
  return shuffled.map((target) => {
    const others = pool
      .filter((x) => x.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)

    const labelFor = (item: MedicalAbbreviation) =>
      item.isErrorProne && item.safeAlternative
        ? `UNSAFE — ${item.safeAlternative}`
        : item.meaning

    const options = [
      { id: target.id, label: labelFor(target) },
      ...others.map((o) => ({ id: o.id, label: labelFor(o) })),
    ].sort(() => Math.random() - 0.5)

    return {
      target,
      options,
      correctId: target.id,
    }
  })
}

export function AbbreviationsView({
  highlightedAbbrId,
  bookmarkedAbbrs,
  onToggleBookmark,
  abbrQuizBest,
  onRecordQuizScore,
}: AbbreviationsViewProps) {
  const [viewMode, setViewMode] = useState<'glossary' | 'quiz'>('glossary')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<'all' | AbbreviationCategory>('all')

  // Quiz state
  const [quizScope, setQuizScope] = useState<'all' | 'error-prone'>('all')
  const [questions, setQuestions] = useState<AbbrQuizQuestion[]>(() =>
    generateAbbrQuiz(MEDICAL_ABBREVIATIONS, 10),
  )
  const [qIdx, setQIdx] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const filteredAbbrs = useMemo(() => {
    const q = search.trim().toLowerCase()
    return MEDICAL_ABBREVIATIONS.filter((a) => {
      if (category !== 'all' && a.category !== category) return false
      if (!q) return true
      const hay = `${a.abbr} ${a.meaning} ${a.nursingNote} ${a.contextExample} ${a.safeAlternative ?? ''}`.toLowerCase()
      return hay.includes(q)
    })
  }, [search, category])

  const startQuiz = (scope: 'all' | 'error-prone') => {
    setQuizScope(scope)
    const pool =
      scope === 'error-prone'
        ? MEDICAL_ABBREVIATIONS.filter((a) => a.isErrorProne)
        : MEDICAL_ABBREVIATIONS
    setQuestions(generateAbbrQuiz(pool, Math.min(10, pool.length)))
    setQIdx(0)
    setPicked(null)
    setScore(0)
    setFinished(false)
    setViewMode('quiz')
  }

  const currentQ = questions[qIdx]

  const handleAnswer = (optId: string) => {
    if (picked !== null || !currentQ) return
    setPicked(optId)
    if (optId === currentQ.correctId) {
      setScore((s) => s + 1)
    }
  }

  const handleNext = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1)
      setPicked(null)
    } else {
      setFinished(true)
      onRecordQuizScore(score, questions.length)
      toast.success(`Abbreviation drill finished: ${score}/${questions.length}`)
    }
  }

  const errorProneCount = MEDICAL_ABBREVIATIONS.filter((a) => a.isErrorProne).length

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
            Hospital Medical Abbreviations
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {MEDICAL_ABBREVIATIONS.length} Australian ward abbreviations across charting, meds,
            pathology, and {errorProneCount} ACSQHC error-prone "Do Not Use" traps.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
          <button
            type="button"
            onClick={() => setViewMode('glossary')}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === 'glossary'
                ? 'bg-[var(--primary)] text-white dark:text-slate-950'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            Glossary
          </button>
          <button
            type="button"
            onClick={() => startQuiz(quizScope)}
            className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === 'quiz'
                ? 'bg-[var(--primary)] text-white dark:text-slate-950'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Quiz Drill</span>
          </button>
        </div>
      </div>

      {viewMode === 'quiz' ? (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => startQuiz('all')}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
                  quizScope === 'all'
                    ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
                }`}
              >
                All Hospital Abbreviations
              </button>
              <button
                type="button"
                onClick={() => startQuiz('error-prone')}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium ${
                  quizScope === 'error-prone'
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>ACSQHC Unsafe Abbreviations</span>
              </button>
            </div>
            {abbrQuizBest.total > 0 && (
              <span className="font-mono-data text-xs text-[var(--text-subtle)]">
                Best: {abbrQuizBest.correct}/{abbrQuizBest.total}
              </span>
            )}
          </div>

          {finished ? (
            <div className="surface-card-elevated space-y-4 p-6 text-center">
              <div className="text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
                Drill Complete
              </div>
              <div className="text-3xl font-bold text-[var(--text)]">
                {score} / {questions.length}
              </div>
              <p className="text-sm text-[var(--text-muted)]">
                {score === questions.length
                  ? 'Spotless accuracy across every hospital abbreviation.'
                  : 'Review any missed safety traps in the glossary and run another fresh set.'}
              </p>
              <div className="flex justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setViewMode('glossary')}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)]"
                >
                  Open Glossary
                </button>
                <button
                  type="button"
                  onClick={() => startQuiz(quizScope)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white dark:text-slate-950"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>New 10-Question Drill</span>
                </button>
              </div>
            </div>
          ) : currentQ ? (
            <div className="surface-card-elevated space-y-4 p-5 sm:p-6">
              <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
                <span>
                  Question {qIdx + 1} of {questions.length}
                </span>
                <span className="font-mono-data font-semibold text-[var(--primary)]">
                  Score: {score}
                </span>
              </div>

              <div>
                <div className="inline-block rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 font-mono-data text-2xl font-bold text-[var(--text)]">
                  {currentQ.target.abbr}
                </div>
                <p className="mt-2.5 text-sm text-[var(--text-muted)]">
                  {currentQ.target.isErrorProne
                    ? 'You spot this on a medication order. What is the ACSQHC safe standard?'
                    : 'What does this hospital abbreviation mean on shift?'}
                </p>
              </div>

              <div className="space-y-2">
                {currentQ.options.map((opt) => {
                  const revealed = picked !== null
                  const isCorrect = opt.id === currentQ.correctId
                  const isPicked = picked === opt.id
                  let style =
                    'border-[var(--border)] bg-[var(--surface-subtle)] hover:border-[var(--primary)]'
                  if (revealed) {
                    if (isCorrect) {
                      style =
                        'border-emerald-500 bg-emerald-50 dark:border-emerald-500/70 dark:bg-emerald-950/40'
                    } else if (isPicked) {
                      style = 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    } else {
                      style = 'border-[var(--border)] bg-[var(--surface-subtle)] opacity-70'
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={revealed}
                      onClick={() => handleAnswer(opt.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-3 text-left text-sm font-medium text-[var(--text)] transition-colors ${style}`}
                    >
                      <span>{opt.label}</span>
                      {revealed && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {revealed && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                      )}
                    </button>
                  )
                })}
              </div>

              {picked !== null && (
                <div className="space-y-3 border-t border-[var(--border)] pt-3">
                  <div
                    className={`rounded-lg border p-3 text-xs leading-relaxed ${
                      currentQ.target.isErrorProne
                        ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text)]'
                        : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    {currentQ.target.isErrorProne ? (
                      <>
                        <div className="font-semibold text-[var(--accent)]">
                          Why it causes harm: {currentQ.target.errorProneReason}
                        </div>
                        <div className="mt-1">
                          <strong>Write instead:</strong> {currentQ.target.safeAlternative}
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <strong className="text-[var(--text)]">Ward Example: </strong>
                          {currentQ.target.contextExample}
                        </div>
                        <div className="mt-1">
                          <strong className="text-[var(--text)]">Nursing Note: </strong>
                          {currentQ.target.nursingNote}
                        </div>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full rounded-lg bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
                  >
                    {qIdx + 1 < questions.length ? 'Next Question' : 'See Final Score'}
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      ) : (
        <>
          {/* Glossary Filter Bar */}
          <div className="surface-card space-y-3 p-3.5 sm:p-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-subtle)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search abbreviation or meaning (e.g., NOF, BD, NBM, TWOC, GCS, AD, U, Q-ADDS)..."
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] py-2 pl-9 pr-3 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
              {CATEGORIES.map((cat) => {
                const active = category === cat
                const isDanger = cat === 'error-prone'
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      active
                        ? isDanger
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                          : 'border-[var(--primary)] bg-[var(--primary)] text-white dark:text-slate-950'
                        : isDanger
                          ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {isDanger && <AlertTriangle className="h-3 w-3" />}
                    <span>{cat === 'all' ? 'All Categories' : ABBR_CATEGORY_LABELS[cat]}</span>
                  </button>
                )
              })}
              <span className="ml-auto self-center font-mono-data text-xs text-[var(--text-subtle)]">
                {filteredAbbrs.length} entries
              </span>
            </div>
          </div>

          {/* Abbreviations Grid */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredAbbrs.map((item) => {
              const isSaved = bookmarkedAbbrs.includes(item.id)
              const isHighlighted = highlightedAbbrId === item.id
              return (
                <article
                  key={item.id}
                  className={`rounded-xl border p-4 transition-colors ${
                    item.isErrorProne
                      ? 'border-[var(--accent-border)] bg-[var(--surface)]'
                      : isHighlighted
                        ? 'border-[var(--primary)] bg-[var(--primary-soft)]'
                        : 'border-[var(--border)] bg-[var(--surface)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono-data text-sm font-bold ${
                          item.isErrorProne
                            ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'border-[var(--primary-border)] bg-[var(--primary-soft)] text-[var(--primary)]'
                        }`}
                      >
                        {item.abbr}
                      </span>
                      {item.isErrorProne ? (
                        <span className="inline-flex items-center gap-1 rounded bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                          <AlertTriangle className="h-3 w-3" />
                          Do Not Use (ACSQHC)
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium text-[var(--text-subtle)]">
                          {ABBR_CATEGORY_LABELS[item.category]}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const added = onToggleBookmark(item.id)
                        toast.success(
                          added ? `Saved ${item.abbr}` : `Removed ${item.abbr} from bookmarks`,
                        )
                      }}
                      className={`rounded-md p-1 transition-colors ${
                        isSaved
                          ? 'text-[var(--primary)]'
                          : 'text-[var(--text-subtle)] hover:text-[var(--text)]'
                      }`}
                      aria-label={isSaved ? `Remove ${item.abbr} bookmark` : `Bookmark ${item.abbr}`}
                    >
                      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <h2 className="mt-2 text-sm font-semibold text-[var(--text)]">{item.meaning}</h2>

                  {item.isErrorProne && item.safeAlternative ? (
                    <div className="mt-2.5 space-y-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] p-2.5 text-xs">
                      <div className="text-[var(--text)]">
                        <strong className="text-[var(--accent)]">Risk: </strong>
                        {item.errorProneReason}
                      </div>
                      <div className="font-medium text-emerald-800 dark:text-emerald-300">
                        <strong>Write instead: </strong>
                        {item.safeAlternative}
                      </div>
                    </div>
                  ) : null}

                  <p className="mt-2 font-mono-data text-xs text-[var(--text-subtle)]">
                    {item.contextExample}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.nursingNote}
                  </p>
                </article>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
