import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FlaskConical,
  Pill,
  RefreshCw,
  RotateCcw,
  XCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TESTS, BLOOD_TEST_BY_ID } from '../data/labs'
import { MEDICATION_BY_ID } from '../data/medications'
import type { CaseAttemptRecord, ClinicalSetting, LabQuizCase } from '../types/clinical'
import { SETTING_LABELS } from '../types/clinical'

interface LabQuizViewProps {
  selectedCaseId: string | null
  onSelectCase: (id: string | null) => void
  completedCases: Record<string, CaseAttemptRecord>
  onCompleteCase: (caseId: string, score: number, total: number) => void
  onNavigateToLab: (labId: string) => void
  onNavigateToMedication: (medId: string) => void
}

const SETTINGS: ('all' | ClinicalSetting)[] = [
  'all',
  'med-surg',
  'acute-icu',
  'neuro',
  'spinal',
  'clinical-mh',
]

interface RapidQuestion {
  prompt: string
  subtitle: string
  options: { id: string; text: string }[]
  correctId: string
  rationale: string
  labId: string
}

function buildRapidQuestion(seed: number): RapidQuestion {
  const pool = BLOOD_TESTS.filter(
    (t) =>
      t.high.careChanges.length > 0 &&
      t.low.careChanges.length > 0 &&
      t.high.term !== 'Normal / Hyperfiltration (> 90)' &&
      t.low.term !== 'Normal / Low ALT' &&
      t.low.term !== 'Normal / Low AST' &&
      t.low.term !== 'Normal Bilirubin',
  )
  const target = pool[seed % pool.length]
  const isHigh = (seed + target.name.length) % 2 === 0
  const profile = isHigh ? target.high : target.low

  const others = pool.filter((p) => p.id !== target.id)
  const distractors: string[] = []
  for (let i = 0; i < others.length && distractors.length < 3; i++) {
    const pick = others[(seed * 3 + i * 5) % others.length]
    const txt = (i % 2 === 0 ? pick.high : pick.low).careChanges[0]
    if (txt && !distractors.includes(txt) && txt !== profile.careChanges[0]) {
      distractors.push(txt)
    }
  }

  const allOptions = [
    { id: 'correct', text: profile.careChanges[0] },
    ...distractors.map((text, idx) => ({ id: `d-${idx}`, text })),
  ].sort((a, b) => {
    const ha = (a.text.length * 17 + seed * 13) % 97
    const hb = (b.text.length * 17 + seed * 13) % 97
    return ha - hb
  })

  return {
    prompt: `A patient's ${target.name} (${target.shortCode}) comes back markedly ${isHigh ? 'HIGH' : 'LOW'} (${profile.term}). Which priority nursing care change applies?`,
    subtitle: `Normal SI range: ${target.normalRangeText}`,
    options: allOptions,
    correctId: 'correct',
    rationale: `${profile.escalationTrigger} Key causes: ${profile.commonCauses.slice(0, 2).join('; ')}.`,
    labId: target.id,
  }
}

export function LabQuizView({
  selectedCaseId,
  onSelectCase,
  completedCases,
  onCompleteCase,
  onNavigateToLab,
  onNavigateToMedication,
}: LabQuizViewProps) {
  const [mode, setMode] = useState<'cases' | 'rapid'>('cases')
  const [settingFilter, setSettingFilter] = useState<'all' | ClinicalSetting>('all')
  const [hideFlags, setHideFlags] = useState(false)

  const [questionIdx, setQuestionIdx] = useState(0)
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null)
  const [answersByQ, setAnswersByQ] = useState<Record<string, string>>({})
  const [caseFinished, setCaseFinished] = useState(false)

  const [rapidSeed, setRapidSeed] = useState(() => Math.floor(Math.random() * 500))
  const [rapidSelected, setRapidSelected] = useState<string | null>(null)
  const [rapidStreak, setRapidStreak] = useState({ correct: 0, answered: 0 })

  const activeCase: LabQuizCase | null = useMemo(
    () => (selectedCaseId ? LAB_QUIZ_CASES.find((c) => c.id === selectedCaseId) ?? null : null),
    [selectedCaseId],
  )

  const [prevCaseId, setPrevCaseId] = useState<string | null>(selectedCaseId)
  if (prevCaseId !== selectedCaseId) {
    setPrevCaseId(selectedCaseId)
    setQuestionIdx(0)
    setSelectedOptionId(null)
    setAnswersByQ({})
    setCaseFinished(false)
  }

  const filteredCases = useMemo(() => {
    if (settingFilter === 'all') return LAB_QUIZ_CASES
    return LAB_QUIZ_CASES.filter((c) => c.setting === settingFilter)
  }, [settingFilter])

  const rapidQuestion = useMemo(() => buildRapidQuestion(rapidSeed), [rapidSeed])

  const handleAnswerCaseQuestion = (optionId: string) => {
    if (!activeCase || selectedOptionId !== null) return
    const q = activeCase.questions[questionIdx]
    setSelectedOptionId(optionId)
    setAnswersByQ((prev) => ({ ...prev, [q.id]: optionId }))
  }

  const handleNextQuestion = () => {
    if (!activeCase) return
    if (questionIdx + 1 < activeCase.questions.length) {
      setQuestionIdx((i) => i + 1)
      setSelectedOptionId(null)
    } else {
      const score = activeCase.questions.reduce(
        (acc, q) => acc + (answersByQ[q.id] === q.correctOptionId ? 1 : 0),
        0,
      )
      setCaseFinished(true)
      onCompleteCase(activeCase.id, score, activeCase.questions.length)
      toast.success(`Case completed: ${score}/${activeCase.questions.length} correct`)
    }
  }

  const handleRestartCase = () => {
    setQuestionIdx(0)
    setSelectedOptionId(null)
    setAnswersByQ({})
    setCaseFinished(false)
  }

  const openNextCase = () => {
    if (!activeCase) return
    const idx = LAB_QUIZ_CASES.findIndex((c) => c.id === activeCase.id)
    const next = LAB_QUIZ_CASES[(idx + 1) % LAB_QUIZ_CASES.length]
    onSelectCase(next.id)
  }

  if (activeCase && mode === 'cases') {
    const currentQ = activeCase.questions[questionIdx]
    const finalScore = activeCase.questions.reduce(
      (acc, q) => acc + (answersByQ[q.id] === q.correctOptionId ? 1 : 0),
      0,
    )

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
          <button
            type="button"
            onClick={() => onSelectCase(null)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Clinical Cases</span>
          </button>

          <button
            type="button"
            onClick={() => setHideFlags((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
              hideFlags
                ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
            }`}
          >
            {hideFlags ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span>{hideFlags ? 'Show H/L Flags' : 'Challenge Mode (Hide H/L Flags)'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Patient Handover + Pathology Table */}
          <div className="space-y-5 lg:col-span-6">
            <section className="clinical-sheet p-5">
              <div className="flex items-center gap-2 font-mono-data text-xs text-[var(--text-subtle)]">
                <span>{SETTING_LABELS[activeCase.setting]}</span>
                <span>/</span>
                <span className={activeCase.difficulty === 'acute' ? 'font-semibold text-[var(--accent)]' : 'capitalize'}>
                  {activeCase.difficulty}
                </span>
              </div>

              <h1 className="mt-2 text-lg font-semibold text-[var(--text)] sm:text-xl">
                {activeCase.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {activeCase.patientSummary}
              </p>

              {/* Observations table-style strip */}
              <div className="mt-4 border-t border-[var(--border)] pt-3">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                  Observations
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-3">
                  {activeCase.vitals.map((v, i) => (
                    <div key={i}>
                      <dt className="text-[var(--text-subtle)]">{v.label}</dt>
                      <dd
                        className={`font-mono-data font-semibold ${
                          v.abnormal ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                        }`}
                      >
                        {v.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-4 border-t border-[var(--border)] pt-3">
                <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                  Charted Medications &amp; Fluids
                </div>
                <ul className="space-y-1 font-mono-data text-xs text-[var(--text-muted)]">
                  {activeCase.currentMeds.map((m, i) => (
                    <li key={i}>• {m}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Pathology Table */}
            <section className="clinical-sheet overflow-hidden">
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5">
                <span className="text-xs font-semibold text-[var(--text)]">
                  {activeCase.panelName}
                </span>
                <span className="font-mono-data text-[11px] text-[var(--text-subtle)]">
                  AU SI Units
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-[11px] text-[var(--text-subtle)]">
                      <th className="px-4 py-2 font-medium">Analyte</th>
                      <th className="px-3 py-2 font-medium">Result</th>
                      <th className="px-3 py-2 font-medium">Reference</th>
                      {!hideFlags && <th className="px-3 py-2 text-right font-medium">Flag</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {activeCase.labRows.map((row, idx) => {
                      const isCrit = row.flag === 'CRIT-H' || row.flag === 'CRIT-L'
                      const isAbn = Boolean(row.flag)
                      return (
                        <tr
                          key={idx}
                          className={!hideFlags && isCrit ? 'bg-[var(--accent-soft)]' : undefined}
                        >
                          <td className="px-4 py-2.5 font-medium text-[var(--text)]">
                            {row.label}
                          </td>
                          <td
                            className={`px-3 py-2.5 font-mono-data font-semibold ${
                              !hideFlags && isCrit
                                ? 'text-[var(--accent)]'
                                : !hideFlags && isAbn
                                  ? 'text-[var(--warn)]'
                                  : 'text-[var(--text)]'
                            }`}
                          >
                            {row.value}{' '}
                            <span className="font-normal text-[var(--text-subtle)]">
                              {row.unit}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 font-mono-data text-[var(--text-subtle)]">
                            {row.referenceRange}
                          </td>
                          {!hideFlags && (
                            <td className="px-3 py-2.5 text-right font-mono-data">
                              {row.flag ? (
                                <span
                                  className={`font-bold ${
                                    isCrit ? 'text-[var(--accent)]' : 'text-[var(--warn)]'
                                  }`}
                                >
                                  {row.flag}
                                </span>
                              ) : (
                                <span className="text-[var(--text-subtle)]">—</span>
                              )}
                            </td>
                          )}
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right: Question Workspace */}
          <div className="lg:col-span-6">
            {caseFinished ? (
              <div className="clinical-sheet space-y-5 p-6">
                <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
                      Case Summary
                    </div>
                    <h2 className="mt-1 text-2xl font-semibold text-[var(--text)]">
                      {finalScore} / {activeCase.questions.length} Correct
                    </h2>
                  </div>
                  <span className="font-mono-data text-lg font-bold text-[var(--primary)]">
                    {Math.round((finalScore / activeCase.questions.length) * 100)}%
                  </span>
                </div>

                <div className="divide-y divide-[var(--border)]">
                  {activeCase.questions.map((q, idx) => {
                    const gotRight = answersByQ[q.id] === q.correctOptionId
                    return (
                      <div key={q.id} className="py-3 first:pt-0">
                        <div className="flex items-center gap-2 text-sm font-medium text-[var(--text)]">
                          {gotRight ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <XCircle className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                          )}
                          <span>
                            Step {idx + 1}: {q.stageLabel}
                          </span>
                        </div>
                        <p className="mt-1 pl-6 text-xs leading-relaxed text-[var(--text-muted)]">
                          {q.clinicalTakeaway}
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="space-y-2 border-t border-[var(--border)] pt-4">
                  <div className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                    Revise Referenced Entries
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeCase.linkedLabIds.map((labId) => {
                      const lab = BLOOD_TEST_BY_ID[labId]
                      if (!lab) return null
                      return (
                        <button
                          key={labId}
                          type="button"
                          onClick={() => onNavigateToLab(labId)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
                        >
                          <FlaskConical className="h-3.5 w-3.5 text-[var(--primary)]" />
                          <span>{lab.name}</span>
                        </button>
                      )
                    })}
                    {activeCase.linkedMedicationIds.map((medId) => {
                      const med = MEDICATION_BY_ID[medId]
                      if (!med) return null
                      return (
                        <button
                          key={medId}
                          type="button"
                          onClick={() => onNavigateToMedication(medId)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
                        >
                          <Pill className="h-3.5 w-3.5 text-[var(--primary)]" />
                          <span>{med.genericName}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={handleRestartCase}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Retry Case</span>
                  </button>
                  <button
                    type="button"
                    onClick={openNextCase}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--primary)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
                  >
                    <span>Next Clinical Case</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="clinical-sheet space-y-4 p-5 sm:p-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--primary)]">{currentQ.stageLabel}</span>
                  <span className="font-mono-data text-[var(--text-subtle)]">
                    Step {questionIdx + 1} of {activeCase.questions.length}
                  </span>
                </div>

                <h2 className="text-base font-semibold leading-snug text-[var(--text)]">
                  {currentQ.prompt}
                </h2>

                <div className="space-y-2">
                  {currentQ.options.map((opt) => {
                    const isPicked = selectedOptionId === opt.id
                    const isCorrect = opt.id === currentQ.correctOptionId
                    const revealed = selectedOptionId !== null

                    let style =
                      'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                    if (revealed) {
                      if (isCorrect) {
                        style =
                          'border-emerald-600 bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/40'
                      } else if (isPicked && !isCorrect) {
                        style = 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      } else {
                        style = 'border-[var(--border)] opacity-70'
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={revealed}
                        onClick={() => handleAnswerCaseQuestion(opt.id)}
                        className={`w-full rounded-md border p-3.5 text-left transition-colors ${style}`}
                      >
                        <div className="flex items-start gap-2.5 text-sm font-medium text-[var(--text)]">
                          <span className="mt-0.5 font-mono-data text-xs font-bold uppercase text-[var(--text-subtle)]">
                            {opt.id}.
                          </span>
                          <span className="flex-1 leading-relaxed">{opt.text}</span>
                          {revealed && isCorrect && (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          )}
                          {revealed && isPicked && !isCorrect && (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                          )}
                        </div>

                        {revealed && (isPicked || isCorrect) && (
                          <p className="mt-2 border-t border-[var(--border)] pt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                            {opt.explanation}
                          </p>
                        )}
                      </button>
                    )
                  })}
                </div>

                {selectedOptionId !== null && (
                  <div className="space-y-3 pt-1">
                    <div className="clinical-callout-teal text-xs leading-relaxed text-[var(--text)]">
                      <span className="font-semibold text-[var(--primary)]">Takeaway: </span>
                      {currentQ.clinicalTakeaway}
                    </div>

                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--primary)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
                    >
                      <span>
                        {questionIdx + 1 < activeCase.questions.length
                          ? 'Next Step'
                          : 'View Case Summary'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  const completedCount = Object.keys(completedCases).length

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
            Blood Test Case Quizzes
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Interpret Australian SI pathology panels, identify unsafe medications to hold, and pick
            priority bedside actions ({completedCount}/{LAB_QUIZ_CASES.length} completed).
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode('cases')}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
              mode === 'cases'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white dark:text-slate-950'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
            }`}
          >
            Clinical Cases ({LAB_QUIZ_CASES.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('rapid')}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
              mode === 'rapid'
                ? 'border-[var(--primary)] bg-[var(--primary)] text-white dark:text-slate-950'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
            }`}
          >
            Rapid Action Drill
          </button>
        </div>
      </div>

      {mode === 'rapid' ? (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-subtle)]">
            <span>Single-result bedside action drill</span>
            <span className="font-mono-data font-semibold text-[var(--primary)]">
              Session: {rapidStreak.correct}/{rapidStreak.answered}
            </span>
          </div>

          <div className="clinical-sheet space-y-4 p-5 sm:p-6">
            <div>
              <div className="font-mono-data text-xs text-[var(--primary)]">
                {rapidQuestion.subtitle}
              </div>
              <h2 className="mt-1.5 text-base font-semibold leading-snug text-[var(--text)]">
                {rapidQuestion.prompt}
              </h2>
            </div>

            <div className="space-y-2">
              {rapidQuestion.options.map((opt) => {
                const revealed = rapidSelected !== null
                const isCorrect = opt.id === rapidQuestion.correctId
                const isPicked = rapidSelected === opt.id
                let style =
                  'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                if (revealed) {
                  if (isCorrect) {
                    style =
                      'border-emerald-600 bg-emerald-50/70 dark:border-emerald-500 dark:bg-emerald-950/40'
                  } else if (isPicked) {
                    style = 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  } else {
                    style = 'border-[var(--border)] opacity-65'
                  }
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={revealed}
                    onClick={() => {
                      setRapidSelected(opt.id)
                      setRapidStreak((s) => ({
                        correct: s.correct + (isCorrect ? 1 : 0),
                        answered: s.answered + 1,
                      }))
                    }}
                    className={`w-full rounded-md border p-3.5 text-left text-sm leading-relaxed text-[var(--text)] transition-colors ${style}`}
                  >
                    {opt.text}
                  </button>
                )
              })}
            </div>

            {rapidSelected !== null && (
              <div className="space-y-3 border-t border-[var(--border)] pt-3">
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  <strong className="text-[var(--text)]">Context: </strong>
                  {rapidQuestion.rationale}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigateToLab(rapidQuestion.labId)}
                    className="text-xs font-medium text-[var(--primary)] hover:underline"
                  >
                    Open Blood Test Reference
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRapidSeed((s) => s + 7)
                      setRapidSelected(null)
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--primary)] px-4 py-2 text-xs font-medium text-white dark:text-slate-950"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Next Question</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-x-4 gap-y-1 border-b border-[var(--border)]">
            {SETTINGS.map((setting) => {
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
          </div>

          <div className="clinical-sheet divide-y divide-[var(--border)]">
            {filteredCases.map((c) => {
              const attempt = completedCases[c.id]
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCase(c.id)}
                  className="flex w-full flex-col justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-[var(--bg-subtle)] sm:flex-row sm:items-center sm:px-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 font-mono-data text-[11px] text-[var(--text-subtle)]">
                      <span>{SETTING_LABELS[c.setting]}</span>
                      <span>/</span>
                      <span
                        className={
                          c.difficulty === 'acute'
                            ? 'font-semibold text-[var(--accent)]'
                            : 'capitalize'
                        }
                      >
                        {c.difficulty}
                      </span>
                      <span>/</span>
                      <span>
                        {c.panelName} ({c.questions.length} steps)
                      </span>
                    </div>
                    <h2 className="mt-1 text-sm font-semibold text-[var(--text)] sm:text-base">
                      {c.title}
                    </h2>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-muted)]">
                      {c.patientSummary}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 text-xs">
                    {attempt && (
                      <span className="inline-flex items-center gap-1 font-mono-data font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {attempt.score}/{attempt.total}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 font-medium text-[var(--primary)]">
                      <span>{attempt ? 'Review' : 'Start'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
