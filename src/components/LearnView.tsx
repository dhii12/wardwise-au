import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Circle,
  ClipboardCheck,
  Clock,
  FlaskConical,
  Pill,
  XCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { CURRICULUM_LESSONS } from '../data/curriculum'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TEST_BY_ID } from '../data/labs'
import { DOSING_STUDY_EXAMPLE_NOTE, getLessonSources } from '../data/legalAndSources'
import { MEDICATION_BY_ID } from '../data/medications'
import type { CurriculumLesson } from '../types/clinical'
import { hapticSuccess, hapticWarning } from '../utils/nativeBridge'
import { PixelBook, PixelSparkle, PixelTrophy } from './PixelIcons'
import { SourceCitationsBar } from './SourceCitationsBar'

interface LearnViewProps {
  selectedLessonId: string | null
  onSelectLesson: (id: string) => void
  completedLessons: string[]
  onToggleLessonComplete: (id: string, forceComplete?: boolean) => void
  onNavigateToMedication: (medId: string) => void
  onNavigateToLab: (labId: string) => void
  onNavigateToCase: (caseId: string) => void
  onStartAbbrQuiz: () => void
  onOpenLegal: () => void
}

export function LearnView({
  selectedLessonId,
  onSelectLesson,
  completedLessons,
  onToggleLessonComplete,
  onNavigateToMedication,
  onNavigateToLab,
  onNavigateToCase,
  onStartAbbrQuiz,
  onOpenLegal,
}: LearnViewProps) {
  const [mobileShowReader, setMobileShowReader] = useState(Boolean(selectedLessonId))
  const [checkAnswers, setCheckAnswers] = useState<Record<string, string>>({})

  const activeLesson: CurriculumLesson = useMemo(() => {
    if (selectedLessonId) {
      return (
        CURRICULUM_LESSONS.find((l) => l.id === selectedLessonId) ?? CURRICULUM_LESSONS[0]
      )
    }
    const firstIncomplete = CURRICULUM_LESSONS.find((l) => !completedLessons.includes(l.id))
    return firstIncomplete ?? CURRICULUM_LESSONS[0]
  }, [selectedLessonId, completedLessons])

  const activeIndex = CURRICULUM_LESSONS.findIndex((l) => l.id === activeLesson.id)
  const prevLesson = activeIndex > 0 ? CURRICULUM_LESSONS[activeIndex - 1] : null
  const nextLesson =
    activeIndex < CURRICULUM_LESSONS.length - 1 ? CURRICULUM_LESSONS[activeIndex + 1] : null

  const modules = useMemo(() => {
    const grouped: { moduleNumber: number; moduleTitle: string; lessons: CurriculumLesson[] }[] =
      []
    for (const lesson of CURRICULUM_LESSONS) {
      let mod = grouped.find((m) => m.moduleNumber === lesson.moduleNumber)
      if (!mod) {
        mod = {
          moduleNumber: lesson.moduleNumber,
          moduleTitle: lesson.moduleTitle,
          lessons: [],
        }
        grouped.push(mod)
      }
      mod.lessons.push(lesson)
    }
    return grouped
  }, [])

  const progressPct = Math.round((completedLessons.length / CURRICULUM_LESSONS.length) * 100)
  const isDone = completedLessons.includes(activeLesson.id)

  const handleChooseLesson = (id: string) => {
    onSelectLesson(id)
    setMobileShowReader(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCompleteAndNext = () => {
    void hapticSuccess()
    onToggleLessonComplete(activeLesson.id, true)
    toast.success(`Completed Lesson ${activeLesson.lessonNumber}`)
    if (nextLesson) {
      handleChooseLesson(nextLesson.id)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-indigo-200 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/60 sm:inline-flex">
            <PixelBook size={30} />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
              Guided Nursing Course
            </h1>
            <p className="mt-1 text-[15px] text-[var(--text-muted)]">
              Read lesson by lesson from Australian medication safety through SI blood tests and
              ward handovers.
            </p>
          </div>
        </div>

        <div className="clinical-sheet w-full border-t-[3px] border-t-indigo-600 px-4 py-3 dark:border-t-indigo-400 sm:w-64">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-[var(--text-muted)]">Course Progress</span>
            <span className="font-mono-data font-semibold text-indigo-700 dark:text-indigo-400">
              {completedLessons.length} / {CURRICULUM_LESSONS.length} ({progressPct}%)
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-indigo-100 dark:bg-indigo-950">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all dark:bg-indigo-400"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Course Outline + Spacious Book-Style Reader */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className={`lg:col-span-4 ${mobileShowReader ? 'hidden lg:block' : 'block'}`}>
          <div className="clinical-sheet divide-y divide-[var(--border)] lg:sticky lg:top-20 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto">
            {modules.map((mod) => (
              <div key={mod.moduleNumber} className="py-3.5">
                <div className="px-4 pb-2 text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                  Module {mod.moduleNumber} · {mod.moduleTitle}
                </div>
                <div>
                  {mod.lessons.map((lesson) => {
                    const active = lesson.id === activeLesson.id
                    const done = completedLessons.includes(lesson.id)
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => handleChooseLesson(lesson.id)}
                        className={`flex w-full items-center gap-3 border-l-[3px] px-4 py-3 text-left transition-colors ${
                          active
                            ? 'border-indigo-600 bg-indigo-50/75 dark:border-indigo-400 dark:bg-indigo-950/40'
                            : 'border-transparent hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <span className="shrink-0">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle
                              className={`h-4 w-4 ${
                                active
                                  ? 'text-indigo-600 dark:text-indigo-400'
                                  : 'text-[var(--border-strong)]'
                              }`}
                            />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block text-sm leading-snug ${
                              active
                                ? 'font-semibold text-[var(--text)]'
                                : 'font-medium text-[var(--text-muted)]'
                            }`}
                          >
                            <span className="font-mono-data text-xs text-[var(--text-subtle)]">
                              {lesson.lessonNumber}
                            </span>{' '}
                            {lesson.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-[var(--text-subtle)]">
                            {lesson.estimatedMinutes} min read
                          </span>
                        </span>
                        <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-subtle)] lg:hidden" />
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        <article className={`lg:col-span-8 ${mobileShowReader ? 'block' : 'hidden lg:block'}`}>
          <div className="clinical-sheet border-t-[3px] border-t-indigo-600 p-5 dark:border-t-indigo-400 sm:p-8">
            {/* Top Mobile Back + Quick Prev/Next Bar */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
              <button
                type="button"
                onClick={() => setMobileShowReader(false)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 lg:hidden"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Lessons</span>
              </button>

              <span className="rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-mono-data text-xs font-semibold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                Lesson {activeIndex + 1} of {CURRICULUM_LESSONS.length} · Module{' '}
                {activeLesson.moduleNumber}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!prevLesson}
                  onClick={() => prevLesson && handleChooseLesson(prevLesson.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={!nextLesson}
                  onClick={() => nextLesson && handleChooseLesson(nextLesson.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] disabled:opacity-40"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Lesson Title & Objectives */}
            <div className="border-b border-[var(--border)] pb-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-subtle)]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {activeLesson.estimatedMinutes} min read
                </span>
                {isDone && (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Completed
                  </span>
                )}
              </div>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text)]">
                {activeLesson.title}
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--text-muted)]">
                {activeLesson.summary}
              </p>

              <div className="mt-5 rounded-lg border border-indigo-100 bg-indigo-50/55 p-4 dark:border-indigo-900/60 dark:bg-indigo-950/30">
                <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
                  What you will learn
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text)]">
                  {activeLesson.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Teaching Sections */}
            <div className="divide-y divide-[var(--border)]">
              {activeLesson.sections.map((sec, sIdx) => (
                <section key={sIdx} className="space-y-4 py-6">
                  <h3 className="text-lg font-semibold text-[var(--text)]">{sec.heading}</h3>
                  <p className="text-[15px] leading-relaxed text-[var(--text-muted)]">{sec.body}</p>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-[var(--text)]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.comparisonRows && sec.comparisonHeaders && (
                    <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs text-[var(--text-subtle)]">
                            <th className="px-4 py-3 font-semibold">{sec.comparisonHeaders[0]}</th>
                            <th className="px-4 py-3 font-semibold">{sec.comparisonHeaders[1]}</th>
                            <th className="px-4 py-3 font-semibold">{sec.comparisonHeaders[2]}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)]">
                          {sec.comparisonRows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              <td className="px-4 py-3 font-semibold text-[var(--text)]">
                                {row.col1}
                              </td>
                              <td className="px-4 py-3 text-[var(--text-muted)]">{row.col2}</td>
                              <td className="px-4 py-3 text-[var(--text-muted)]">{row.col3}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.clinicalRule && (
                    <div className="clinical-callout-indigo flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--text)]">
                      <PixelSparkle size={18} className="mt-1" />
                      <div>
                        <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                          Key Safety Principle:{' '}
                        </span>
                        {sec.clinicalRule}
                      </div>
                    </div>
                  )}
                </section>
              ))}

              {/* Linked Entries */}
              {((activeLesson.linkedMedIds && activeLesson.linkedMedIds.length > 0) ||
                (activeLesson.linkedLabIds && activeLesson.linkedLabIds.length > 0) ||
                (activeLesson.linkedCaseIds && activeLesson.linkedCaseIds.length > 0)) && (
                <section className="space-y-3 py-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
                    Jump Straight to Referenced Entries
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activeLesson.linkedMedIds?.map((id) => {
                      const med = MEDICATION_BY_ID[id]
                      if (!med) return null
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onNavigateToMedication(id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        >
                          <Pill className="h-3.5 w-3.5 text-[var(--primary)]" />
                          <span>{med.genericName}</span>
                        </button>
                      )
                    })}
                    {activeLesson.linkedLabIds?.map((id) => {
                      const lab = BLOOD_TEST_BY_ID[id]
                      if (!lab) return null
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onNavigateToLab(id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                        >
                          <FlaskConical className="h-3.5 w-3.5 text-[var(--primary)]" />
                          <span>
                            {lab.name} ({lab.shortCode})
                          </span>
                        </button>
                      )
                    })}
                    {activeLesson.linkedCaseIds?.map((id) => {
                      const c = LAB_QUIZ_CASES.find((x) => x.id === id)
                      if (!c) return null
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onNavigateToCase(id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--primary-border)] bg-[var(--primary-soft)] px-3 py-2 text-xs font-semibold text-[var(--primary)] hover:border-[var(--primary)]"
                        >
                          <ClipboardCheck className="h-3.5 w-3.5" />
                          <span>Case: {c.title}</span>
                        </button>
                      )
                    })}
                  </div>
                </section>
              )}

              {/* Check Your Understanding */}
              <section className="space-y-4 py-6">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text)]">
                    Check Your Understanding
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                    Quick sanity check before moving on.
                  </p>
                </div>

                {activeLesson.checkQuestions.map((q, qIdx) => {
                  const chosen = checkAnswers[q.id]
                  return (
                    <div key={q.id} className="space-y-2.5">
                      <p className="text-[15px] font-medium text-[var(--text)]">
                        {qIdx + 1}. {q.prompt}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((opt) => {
                          const revealed = Boolean(chosen)
                          const isCorrect = opt.id === q.correctOptionId
                          const isPicked = chosen === opt.id
                          let borderCls =
                            'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)]'
                          if (revealed) {
                            if (isCorrect) {
                              borderCls =
                                'border-emerald-600 bg-emerald-50/80 dark:border-emerald-500 dark:bg-emerald-950/40'
                            } else if (isPicked) {
                              borderCls = 'border-[var(--accent)] bg-[var(--accent-soft)]'
                            } else {
                              borderCls = 'border-[var(--border)] opacity-70'
                            }
                          }
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={revealed}
                              onClick={() => {
                                if (isCorrect) void hapticSuccess()
                                else void hapticWarning()
                                setCheckAnswers((prev) => ({ ...prev, [q.id]: opt.id }))
                              }}
                              className={`w-full rounded-lg border px-4 py-3 text-left transition-colors ${borderCls}`}
                            >
                              <div className="flex items-start justify-between gap-3 text-[15px] text-[var(--text)]">
                                <span>{opt.text}</span>
                                {revealed && isCorrect && (
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                )}
                                {revealed && isPicked && !isCorrect && (
                                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                                )}
                              </div>
                              {revealed && (isPicked || isCorrect) && (
                                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                                  {opt.rationale}
                                </p>
                              )}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </section>
            </div>

            <div className="mb-5">
              <SourceCitationsBar
                sources={getLessonSources(activeLesson)}
                note={DOSING_STUDY_EXAMPLE_NOTE}
                onOpenLegal={onOpenLegal}
              />
            </div>

            {/* Bottom Lesson Pagination */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              {prevLesson ? (
                <button
                  type="button"
                  onClick={() => handleChooseLesson(prevLesson.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous ({prevLesson.lessonNumber})</span>
                </button>
              ) : (
                <span />
              )}

              <div className="flex flex-wrap items-center gap-2">
                {!nextLesson && (
                  <button
                    type="button"
                    onClick={onStartAbbrQuiz}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--primary)]"
                  >
                    Try Hard Abbreviation Quiz
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCompleteAndNext}
                  className="inline-flex items-center gap-2 rounded-xl border-b-[3px] border-indigo-800 bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-indigo-700 dark:border-indigo-600 dark:bg-indigo-400 dark:text-slate-950 dark:hover:bg-indigo-300"
                >
                  {!nextLesson && <PixelTrophy size={18} />}
                  <span>
                    {nextLesson
                      ? `Complete & Continue (${nextLesson.lessonNumber})`
                      : isDone
                        ? 'Course Completed!'
                        : 'Finish Course'}
                  </span>
                  {nextLesson && <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}
