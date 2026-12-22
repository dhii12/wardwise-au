import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  BookA,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  Pill,
  Plus,
  Search,
  X,
} from 'lucide-react'
import { CURRICULUM_LESSONS } from '../data/curriculum'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TESTS } from '../data/labs'
import type {
  AppSection,
  MedicalAbbreviation,
  Medication,
  UserStudyState,
} from '../types/clinical'
import { SECTION_TONES } from '../utils/themeTones'

interface HomeHubViewProps {
  state: UserStudyState
  allMedications: Medication[]
  allAbbreviations: MedicalAbbreviation[]
  onNavigateSection: (section: AppSection) => void
  onSelectLesson: (id: string) => void
  onSelectMedication: (id: string) => void
  onSelectLab: (id: string) => void
  onSelectCase: (id: string) => void
  onSelectAbbreviation: (id: string) => void
  onStartHardAbbrQuiz: () => void
}

export function HomeHubView({
  state,
  allMedications,
  allAbbreviations,
  onNavigateSection,
  onSelectLesson,
  onSelectMedication,
  onSelectLab,
  onSelectCase,
  onSelectAbbreviation,
  onStartHardAbbrQuiz,
}: HomeHubViewProps) {
  const [query, setQuery] = useState('')

  const nextLesson = useMemo(() => {
    return (
      CURRICULUM_LESSONS.find((l) => !state.completedLessons.includes(l.id)) ??
      CURRICULUM_LESSONS[0]
    )
  }, [state.completedLessons])

  const lessonsDone = state.completedLessons.length
  const lessonsPct = Math.round((lessonsDone / CURRICULUM_LESSONS.length) * 100)
  const casesDone = Object.keys(state.completedCases).length
  const savedTotal =
    state.bookmarkedMeds.length + state.bookmarkedLabs.length + state.bookmarkedAbbrs.length
  const errorProneCount = allAbbreviations.filter((a) => a.isErrorProne).length

  const instantHits = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []

    const hits: {
      type: 'med' | 'lab' | 'abbr' | 'case' | 'lesson'
      id: string
      title: string
      meta: string
      badge: string
      badgeClass: string
    }[] = []

    for (const m of allMedications) {
      if (`${m.genericName} ${m.brandNamesAU.join(' ')} ${m.drugClass}`.toLowerCase().includes(q)) {
        hits.push({
          type: 'med',
          id: m.id,
          title:
            m.brandNamesAU.length > 0
              ? `${m.genericName} (${m.brandNamesAU.slice(0, 2).join(', ')})`
              : m.genericName,
          meta: m.drugClass,
          badge: m.highAlert ? 'High-Alert' : 'Medication',
          badgeClass: m.highAlert ? SECTION_TONES.labs.badge : SECTION_TONES.medications.badge,
        })
      }
    }

    for (const l of BLOOD_TESTS) {
      if (`${l.name} ${l.shortCode} ${l.high.term} ${l.low.term}`.toLowerCase().includes(q)) {
        hits.push({
          type: 'lab',
          id: l.id,
          title: `${l.name} (${l.shortCode})`,
          meta: `Normal: ${l.normalRangeText}`,
          badge: 'Blood Test',
          badgeClass: SECTION_TONES.labs.badge,
        })
      }
    }

    for (const a of allAbbreviations) {
      if (`${a.abbr} ${a.meaning}`.toLowerCase().includes(q)) {
        hits.push({
          type: 'abbr',
          id: a.id,
          title: `${a.abbr} — ${a.meaning}`,
          meta: a.isErrorProne ? `Write instead: ${a.safeAlternative}` : a.nursingNote,
          badge: a.isErrorProne ? 'Do Not Use' : 'Abbr',
          badgeClass: a.isErrorProne ? SECTION_TONES.labs.badge : SECTION_TONES.abbreviations.badge,
        })
      }
    }

    for (const c of LAB_QUIZ_CASES) {
      if (`${c.title} ${c.panelName}`.toLowerCase().includes(q)) {
        hits.push({
          type: 'case',
          id: c.id,
          title: c.title,
          meta: c.panelName,
          badge: 'Lab Case',
          badgeClass: SECTION_TONES.quiz.badge,
        })
      }
    }

    return hits.slice(0, 8)
  }, [query, allMedications, allAbbreviations])

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Toned Welcome & Search Header Sheet */}
      <section className="rounded-xl border border-slate-200/90 bg-slate-50/90 p-5 shadow-xs dark:border-slate-700/80 dark:bg-slate-800/70 sm:p-7">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
            What would you like to study or look up?
          </h1>
          <p className="mt-1.5 text-[15px] text-[var(--text-muted)]">
            Australian nursing clinical reference for hospital medications, SI blood tests,
            bedside cases, and ward abbreviations.
          </p>
        </div>

        {/* Instant Search */}
        <div className="relative mt-5">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-subtle)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any drug or eMIMS brand (Lasix, Clexane, Keppra), blood test (K+, INR), or abbreviation..."
            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] py-3.5 pl-12 pr-10 text-[15px] text-[var(--text)] shadow-xs placeholder:text-[var(--text-subtle)] focus:border-[var(--primary)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[var(--text-subtle)] hover:text-[var(--text)]"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {query.trim().length > 0 && (
            <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-lg">
              {instantHits.length === 0 ? (
                <div className="px-4 py-5 text-sm text-[var(--text-muted)]">
                  No direct matches for "{query}". You can add custom drugs or terms with Quick Add.
                </div>
              ) : (
                <div className="divide-y divide-[var(--border)]">
                  {instantHits.map((hit) => (
                    <button
                      key={`${hit.type}-${hit.id}`}
                      type="button"
                      onClick={() => {
                        setQuery('')
                        if (hit.type === 'med') onSelectMedication(hit.id)
                        else if (hit.type === 'lab') onSelectLab(hit.id)
                        else if (hit.type === 'abbr') onSelectAbbreviation(hit.id)
                        else if (hit.type === 'case') onSelectCase(hit.id)
                        else onSelectLesson(hit.id)
                      }}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[var(--text)]">
                          {hit.title}
                        </div>
                        <div className="truncate text-xs text-[var(--text-muted)]">{hit.meta}</div>
                      </div>
                      <span
                        className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${hit.badgeClass}`}
                      >
                        {hit.badge}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Guided Start-to-Finish Course — Deep Indigo Identity */}
      <section aria-label="Guided course">
        <div className="clinical-sheet overflow-hidden border-t-[3px] border-t-indigo-600 dark:border-t-indigo-400">
          <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Guided Nursing Course</span>
                </span>
                <span className="font-mono-data text-xs font-medium text-[var(--text-subtle)]">
                  {lessonsDone}/{CURRICULUM_LESSONS.length} lessons completed ({lessonsPct}%)
                </span>
              </div>
              <h2 className="text-lg font-semibold text-[var(--text)]">
                {lessonsDone === 0
                  ? 'Learn Everything Step by Step (12 Lessons)'
                  : lessonsDone === CURRICULUM_LESSONS.length
                    ? 'Course Complete — Revisit Any Module'
                    : `Continue Lesson ${nextLesson.lessonNumber}: ${nextLesson.title}`}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
                Structured teaching from Australian medication charts &amp; APINCH rules through
                Med-Surg, Neuro, Spinal, SI blood tests, and ward handover fluency.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectLesson(nextLesson.id)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-400 dark:text-slate-950 dark:hover:bg-indigo-300"
            >
              <span>{lessonsDone === 0 ? 'Start Lesson 1.1' : 'Open Course'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          {lessonsDone > 0 && (
            <div className="h-1.5 w-full bg-indigo-100 dark:bg-indigo-950">
              <div
                className="h-full bg-indigo-600 dark:bg-indigo-400"
                style={{ width: `${lessonsPct}%` }}
              />
            </div>
          )}
        </div>
      </section>

      {/* Four Distinct Colour-Coded Core Destinations */}
      <section aria-label="Core sections" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Medications — Clinical Teal */}
        <button
          type="button"
          onClick={() => onNavigateSection('medications')}
          className="clinical-sheet group flex flex-col justify-between border-t-[3px] border-t-teal-600 p-5 text-left transition-colors hover:border-teal-500 dark:border-t-teal-400"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                <Pill className="h-5 w-5" />
              </span>
              <span className="rounded-md border border-teal-200 bg-teal-50 px-2 py-0.5 font-mono-data text-xs font-semibold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                {allMedications.length} drugs
              </span>
            </div>
            <h2 className="mt-4 text-base font-semibold text-[var(--text)] group-hover:text-teal-700 dark:group-hover:text-teal-400">
              Medications Guide
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              Common &amp; specialty ward drugs with eMIMS brands, pre-administration checks, red
              flags, antidotes, and Quick Add.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 dark:text-teal-400">
            <span>Browse Medications</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </button>

        {/* Blood Tests — Deep Rose / Crimson */}
        <button
          type="button"
          onClick={() => onNavigateSection('labs')}
          className="clinical-sheet group flex flex-col justify-between border-t-[3px] border-t-rose-600 p-5 text-left transition-colors hover:border-rose-500 dark:border-t-rose-400"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                <FlaskConical className="h-5 w-5" />
              </span>
              <span className="rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 font-mono-data text-xs font-semibold text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                {BLOOD_TESTS.length} SI tests
              </span>
            </div>
            <h2 className="mt-4 text-base font-semibold text-[var(--text)] group-hover:text-rose-700 dark:group-hover:text-rose-400">
              Blood Tests &amp; SI Ranges
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              UEC, FBC, LFTs, Coags, Sepsis, CMP &amp; ABG/VBG — what High vs Low means and how
              patient management changes.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-rose-700 dark:text-rose-400">
            <span>Explore Blood Tests</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </button>

        {/* Lab Case Quizzes — Warm Amber */}
        <button
          type="button"
          onClick={() => onNavigateSection('quiz')}
          className="clinical-sheet group flex flex-col justify-between border-t-[3px] border-t-amber-500 p-5 text-left transition-colors hover:border-amber-500 dark:border-t-amber-400"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                <ClipboardCheck className="h-5 w-5" />
              </span>
              <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono-data text-xs font-semibold text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                {casesDone}/{LAB_QUIZ_CASES.length} done
              </span>
            </div>
            <h2 className="mt-4 text-base font-semibold text-[var(--text)] group-hover:text-amber-700 dark:group-hover:text-amber-400">
              Blood Test Case Quizzes
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              Practise on 15 realistic hospital pathology panels, spot medications to withhold, and
              decide urgent escalation steps.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-amber-700 dark:text-amber-400">
            <span>Practice Clinical Cases</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </button>

        {/* Abbreviations — Rich Violet */}
        <button
          type="button"
          onClick={() => onNavigateSection('abbreviations')}
          className="clinical-sheet group flex flex-col justify-between border-t-[3px] border-t-violet-600 p-5 text-left transition-colors hover:border-violet-500 dark:border-t-violet-400"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                <BookA className="h-5 w-5" />
              </span>
              <span className="rounded-md border border-violet-200 bg-violet-50 px-2 py-0.5 font-mono-data text-xs font-semibold text-violet-800 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
                {allAbbreviations.length} terms · {errorProneCount} unsafe
              </span>
            </div>
            <h2 className="mt-4 text-base font-semibold text-[var(--text)] group-hover:text-violet-700 dark:group-hover:text-violet-400">
              Hospital Abbreviations
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              Ward shorthand glossary, ACSQHC error-prone "Do Not Use" traps, Quick Add, and the
              hard acronym-matched quiz.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-violet-700 dark:text-violet-400">
            <span>Open Abbreviations</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </button>
      </section>

      {/* Bottom Row: Multi-Tone Quick Shortcuts + Sky-Blue Saved Hub */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="clinical-sheet flex flex-col justify-between gap-4 p-5 md:col-span-7">
          <div>
            <h2 className="text-sm font-semibold text-[var(--text)]">Quick Study Shortcuts</h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              Jump directly to high-yield hospital safety protocols or active drills.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onStartHardAbbrQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300"
            >
              <BookA className="h-3.5 w-3.5" />
              <span>Hard Acronym Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectLab('potassium')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span>Potassium (K+) Care</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectAbbreviation('err-u-iu')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>ACSQHC Do-Not-Use</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('medications')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Quick Add Drug</span>
            </button>
          </div>
        </div>

        {/* Saved & Notes — Ocean Sky */}
        <button
          type="button"
          onClick={() => onNavigateSection('study-hub')}
          className="clinical-sheet group flex flex-col justify-between border-t-[3px] border-t-sky-600 p-5 text-left transition-colors hover:border-sky-500 dark:border-t-sky-400 md:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text)] group-hover:text-sky-700 dark:group-hover:text-sky-400">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                  <Bookmark className="h-4 w-4" />
                </span>
                <span>Saved, Notes &amp; Backup</span>
              </span>
              <span className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono-data text-xs font-semibold text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                {savedTotal} saved
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
              Bookmarks, Needs Review queue, personal ward notes, and JSON backup export/import.
            </p>
          </div>
          <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 dark:text-sky-400">
            <span>Open Saved Hub</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>
      </section>
    </div>
  )
}
