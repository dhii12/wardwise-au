import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Circle,
  ClipboardCheck,
  Clock,
  FlaskConical,
  Pill,
  RefreshCw,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { CURRICULUM_LESSONS } from '../data/curriculum'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TEST_BY_ID } from '../data/labs'
import {
  LEARN_TRACKS,
  generateLearnTrackQuiz,
  getLessonsForTrack,
  type LearnQuizQuestion,
} from '../data/learnTracks'
import {
  DOSING_STUDY_EXAMPLE_NOTE,
  getAbbreviationSources,
  getLessonSources,
} from '../data/legalAndSources'
import { MEDICATION_BY_ID } from '../data/medications'
import type {
  CurriculumLesson,
  LearnTrackId,
  MedicalAbbreviation,
  Medication,
  QuizBestScore,
} from '../types/clinical'
import { hapticSelection, hapticSuccess, hapticWarning } from '../utils/nativeBridge'
import { PageGuideButton } from './PageGuideButton'
import {
  PixelBook,
  PixelClipboard,
  PixelPill,
  PixelSparkle,
  PixelSpeechBubble,
  PixelTestTube,
  PixelTrophy,
} from './PixelIcons'
import { SourceCitationsBar } from './SourceCitationsBar'

interface LearnViewProps {
  selectedLessonId: string | null
  onSelectLesson: (id: string) => void
  completedLessons: string[]
  onToggleLessonComplete: (id: string, forceComplete?: boolean) => void
  visibleMedications: Medication[]
  visibleAbbreviations: MedicalAbbreviation[]
  learnTrackQuizBest: Partial<Record<LearnTrackId, QuizBestScore>>
  onRecordTrackQuizScore: (track: LearnTrackId, correct: number, total: number) => void
  onNavigateToMedication: (medId: string) => void
  onNavigateToLab: (labId: string) => void
  onNavigateToCase: (caseId: string) => void
  onNavigateToAbbreviation: (abbrId: string) => void
  onStartAbbrQuiz: () => void
  onOpenLegal: () => void
  onOpenPageGuide: () => void
  pageGuideUnseen?: boolean
}

function renderTrackIcon(track: LearnTrackId, size = 22) {
  switch (track) {
    case 'all':
      return <PixelBook size={size} />
    case 'medications':
      return <PixelPill size={size} />
    case 'labs':
      return <PixelTestTube size={size} />
    case 'abbreviations':
      return <PixelSpeechBubble size={size} />
    case 'safety-handover':
      return <PixelClipboard size={size} />
  }
}

export function LearnView({
  selectedLessonId,
  onSelectLesson,
  completedLessons,
  onToggleLessonComplete,
  visibleMedications,
  visibleAbbreviations,
  learnTrackQuizBest,
  onRecordTrackQuizScore,
  onNavigateToMedication,
  onNavigateToLab,
  onNavigateToCase,
  onNavigateToAbbreviation,
  onStartAbbrQuiz,
  onOpenLegal,
  onOpenPageGuide,
  pageGuideUnseen,
}: LearnViewProps) {
  const [activeTrack, setActiveTrack] = useState<LearnTrackId>('all')
  const [learnMode, setLearnMode] = useState<'lessons' | 'quiz'>('lessons')
  const [mobileShowReader, setMobileShowReader] = useState(Boolean(selectedLessonId))
  const [checkAnswers, setCheckAnswers] = useState<Record<string, string>>({})

  // Track Quiz state
  const [quizSeed, setQuizSeed] = useState(() => Math.floor(Math.random() * 1000) + 1)
  const [quizQuestions, setQuizQuestions] = useState<LearnQuizQuestion[]>([])
  const [quizIdx, setQuizIdx] = useState(0)
  const [quizPicked, setQuizPicked] = useState<string | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)

  const activeTrackMeta = useMemo(
    () => LEARN_TRACKS.find((t) => t.id === activeTrack) ?? LEARN_TRACKS[0],
    [activeTrack],
  )

  const trackLessons = useMemo(() => getLessonsForTrack(activeTrack), [activeTrack])

  const activeLesson: CurriculumLesson = useMemo(() => {
    if (selectedLessonId) {
      const inTrack = trackLessons.find((l) => l.id === selectedLessonId)
      if (inTrack) return inTrack
    }
    const firstIncomplete = trackLessons.find((l) => !completedLessons.includes(l.id))
    return firstIncomplete ?? trackLessons[0] ?? CURRICULUM_LESSONS[0]
  }, [selectedLessonId, trackLessons, completedLessons])

  const activeIndex = trackLessons.findIndex((l) => l.id === activeLesson.id)
  const prevLesson = activeIndex > 0 ? trackLessons[activeIndex - 1] : null
  const nextLesson =
    activeIndex >= 0 && activeIndex < trackLessons.length - 1 ? trackLessons[activeIndex + 1] : null

  const modules = useMemo(() => {
    const grouped: { moduleNumber: number; moduleTitle: string; lessons: CurriculumLesson[] }[] = []
    for (const lesson of trackLessons) {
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
  }, [trackLessons])

  const progressPct = Math.round((completedLessons.length / CURRICULUM_LESSONS.length) * 100)
  const isDone = completedLessons.includes(activeLesson.id)

  const launchTrackQuiz = (track: LearnTrackId, customSeed?: number) => {
    const nextSeed = customSeed ?? quizSeed + 17
    setActiveTrack(track)
    setQuizSeed(nextSeed)
    setQuizQuestions(
      generateLearnTrackQuiz(track, nextSeed, 8, visibleMedications, visibleAbbreviations),
    )
    setQuizIdx(0)
    setQuizPicked(null)
    setQuizScore(0)
    setQuizFinished(false)
    setLearnMode('quiz')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectTrack = (track: LearnTrackId) => {
    void hapticSelection()
    setActiveTrack(track)
    const nextLessons = getLessonsForTrack(track)
    if (nextLessons.length > 0 && !nextLessons.some((l) => l.id === selectedLessonId)) {
      onSelectLesson(nextLessons[0].id)
    }
    if (learnMode === 'quiz') {
      launchTrackQuiz(track, quizSeed + 23)
    }
  }

  const handleChooseLesson = (id: string) => {
    onSelectLesson(id)
    setLearnMode('lessons')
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

  const currentQuizQ = quizQuestions[quizIdx]

  const handleAnswerQuiz = (optionId: string) => {
    if (!currentQuizQ || quizPicked !== null) return
    setQuizPicked(optionId)
    if (optionId === currentQuizQ.correctOptionId) {
      void hapticSuccess()
      setQuizScore((s) => s + 1)
    } else {
      void hapticWarning()
    }
  }

  const handleNextQuizQuestion = () => {
    if (quizIdx + 1 < quizQuestions.length) {
      setQuizIdx((i) => i + 1)
      setQuizPicked(null)
    } else {
      setQuizFinished(true)
      onRecordTrackQuizScore(activeTrack, quizScore, quizQuestions.length)
      toast.success(
        `${activeTrackMeta.quizTitle} finished: ${quizScore}/${quizQuestions.length}`,
      )
    }
  }

  const activeTrackBest = learnTrackQuizBest[activeTrack]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-indigo-200 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/60 sm:inline-flex">
            <PixelBook size={30} />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
                Guided Nursing Course
              </h1>
              <PageGuideButton
                section="learn"
                isUnseen={pageGuideUnseen}
                onClick={onOpenPageGuide}
              />
            </div>
            <p className="mt-1 text-[15px] text-[var(--text-muted)]">
              Study start-to-finish OR break down into Medications, Blood Tests, Abbreviations, and
              Safety tracks with dedicated Learning Quizzes.
            </p>
          </div>
        </div>

        <div className="clinical-sheet w-full border-t-[3px] border-t-indigo-600 px-4 py-3 dark:border-t-indigo-400 sm:w-64">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-[var(--text-muted)]">Overall Course</span>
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

      {/* Topic Breakdown Track Cards */}
      <section aria-label="Learning topic tracks" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {LEARN_TRACKS.map((track) => {
          const selected = activeTrack === track.id
          const doneInTrack = track.lessonIds.filter((id) => completedLessons.includes(id)).length
          const best = learnTrackQuizBest[track.id]
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => handleSelectTrack(track.id)}
              className={`rounded-2xl border-[1.5px] p-3 text-left transition-all ${
                selected
                  ? `${track.accentBorder} ${track.accentSoft} shadow-xs`
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                {renderTrackIcon(track.id, 22)}
                <span className="font-mono-data text-[11px] font-bold text-[var(--text-subtle)]">
                  {doneInTrack}/{track.lessonIds.length}
                </span>
              </div>
              <div
                className={`mt-2 text-xs font-bold leading-snug sm:text-sm ${
                  selected ? track.accentText : 'text-[var(--text)]'
                }`}
              >
                {track.shortLabel}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-subtle)]">
                {best && best.total > 0 ? `Quiz best: ${best.correct}/${best.total}` : 'Lessons + Quiz'}
              </div>
            </button>
          )
        })}
      </section>

      {/* Active Track Mode Bar (Lessons vs Dedicated Topic Quiz) */}
      <div
        className={`clinical-sheet flex flex-col justify-between gap-3 border-[1.5px] p-4 sm:flex-row sm:items-center ${activeTrackMeta.accentBorder} ${activeTrackMeta.accentSoft}`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-sm font-extrabold ${activeTrackMeta.accentText}`}>
              {activeTrackMeta.label}
            </span>
            {activeTrackBest && activeTrackBest.total > 0 && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono-data text-[11px] font-semibold text-[var(--text)]">
                <PixelTrophy size={13} />
                Best Quiz: {activeTrackBest.correct}/{activeTrackBest.total}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
            {learnMode === 'quiz' ? activeTrackMeta.quizSubtitle : activeTrackMeta.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              void hapticSelection()
              setLearnMode('lessons')
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
              learnMode === 'lessons'
                ? activeTrackMeta.accentSolid + ' border-transparent'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Lessons ({trackLessons.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              void hapticSelection()
              launchTrackQuiz(activeTrack)
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors ${
              learnMode === 'quiz'
                ? activeTrackMeta.accentSolid + ' border-transparent'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {learnMode === 'quiz' ? 'Restart Quiz' : `Take ${activeTrackMeta.shortLabel} Quiz`}
            </span>
          </button>
        </div>
      </div>

      {/* MODE A: INTERACTIVE TRACK LEARNING QUIZ */}
      {learnMode === 'quiz' ? (
        <div className="mx-auto max-w-2xl space-y-5">
          {quizFinished ? (
            <div className="clinical-sheet space-y-5 p-6 text-center sm:p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/50">
                <PixelTrophy size={40} />
              </div>
              <div>
                <div className={`text-xs font-bold uppercase tracking-wide ${activeTrackMeta.accentText}`}>
                  {activeTrackMeta.quizTitle} Complete
                </div>
                <h2 className="mt-1 text-2xl font-extrabold text-[var(--text)]">
                  You scored {quizScore} / {quizQuestions.length} (
                  {quizQuestions.length > 0
                    ? Math.round((quizScore / quizQuestions.length) * 100)
                    : 0}
                  %)
                </h2>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  {quizScore >= Math.ceil(quizQuestions.length * 0.8)
                    ? 'Strong clinical recall across this track! Try another fresh set or jump into a new topic track.'
                    : 'Nice practice run! Review the linked lessons in this track and try a new randomised set to lock it in.'}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => launchTrackQuiz(activeTrack, quizSeed + 31)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold ${activeTrackMeta.accentSolid}`}
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>New Randomised Set</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLearnMode('lessons')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--primary)]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Back to {activeTrackMeta.shortLabel} Lessons</span>
                </button>
              </div>

              <SourceCitationsBar
                sources={
                  activeTrack === 'abbreviations'
                    ? getAbbreviationSources()
                    : getLessonSources(activeLesson)
                }
                note={DOSING_STUDY_EXAMPLE_NOTE}
                onOpenLegal={onOpenLegal}
                compact
              />
            </div>
          ) : currentQuizQ ? (
            <div className="clinical-sheet space-y-5 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className={`rounded-md border px-2 py-0.5 font-bold ${activeTrackMeta.accentBorder} ${activeTrackMeta.accentSoft} ${activeTrackMeta.accentText}`}>
                  {currentQuizQ.categoryTag}
                </span>
                <span className="font-mono-data font-semibold text-[var(--text-subtle)]">
                  Question {quizIdx + 1} of {quizQuestions.length} · Score: {quizScore}
                </span>
              </div>

              <div>
                <h2 className="text-lg font-semibold leading-snug text-[var(--text)]">
                  {currentQuizQ.prompt}
                </h2>
                {currentQuizQ.contextHint && (
                  <p className="mt-1.5 font-mono-data text-xs text-[var(--text-subtle)]">
                    {currentQuizQ.contextHint}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                {currentQuizQ.options.map((opt, idx) => {
                  const revealed = quizPicked !== null
                  const isCorrect = opt.id === currentQuizQ.correctOptionId
                  const isPicked = quizPicked === opt.id
                  let style =
                    'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)]'
                  if (revealed) {
                    if (isCorrect) {
                      style =
                        'border-emerald-600 bg-emerald-50/80 dark:border-emerald-500 dark:bg-emerald-950/40'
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
                      onClick={() => handleAnswerQuiz(opt.id)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors ${style}`}
                    >
                      <div className="flex items-start gap-2.5 text-[15px] font-medium text-[var(--text)]">
                        <span className="mt-0.5 font-mono-data text-xs font-bold uppercase text-[var(--text-subtle)]">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="flex-1 leading-relaxed">{opt.text}</span>
                        {revealed && isCorrect && (
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        )}
                        {revealed && isPicked && !isCorrect && (
                          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {quizPicked !== null && (
                <div className="space-y-3 pt-1">
                  <div className="clinical-callout-teal text-sm leading-relaxed text-[var(--text)]">
                    <span className="font-semibold text-[var(--primary)]">Study Rationale: </span>
                    {currentQuizQ.explanation}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {currentQuizQ.refLink ? (
                      <button
                        type="button"
                        onClick={() => {
                          const ref = currentQuizQ.refLink!
                          if (ref.type === 'med') onNavigateToMedication(ref.id)
                          else if (ref.type === 'lab') onNavigateToLab(ref.id)
                          else onNavigateToAbbreviation(ref.id)
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--primary)] hover:border-[var(--primary)]"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{currentQuizQ.refLink.label}</span>
                      </button>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      onClick={handleNextQuizQuestion}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-bold ${activeTrackMeta.accentSolid}`}
                    >
                      <span>
                        {quizIdx + 1 < quizQuestions.length ? 'Next Question' : 'View Results'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      ) : (
        /* MODE B: COURSE OUTLINE + SPACIOUS BOOK-STYLE LESSON READER */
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
                  Lesson {activeIndex + 1} of {trackLessons.length} · Module{' '}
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
                      onClick={() =>
                        activeTrack === 'abbreviations'
                          ? onStartAbbrQuiz()
                          : launchTrackQuiz(activeTrack)
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] hover:border-[var(--primary)]"
                    >
                      <Sparkles className="h-4 w-4 text-[var(--primary)]" />
                      <span>Take {activeTrackMeta.shortLabel} Quiz</span>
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
                          ? 'Track Completed!'
                          : 'Complete Lesson'}
                    </span>
                    {nextLesson && <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  )
}
