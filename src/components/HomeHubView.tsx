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
      danger?: boolean
    }[] = []

    for (const m of allMedications) {
      if (
        `${m.genericName} ${m.brandNamesAU.join(' ')} ${m.drugClass}`
          .toLowerCase()
          .includes(q)
      ) {
        hits.push({
          type: 'med',
          id: m.id,
          title:
            m.brandNamesAU.length > 0
              ? `${m.genericName} (${m.brandNamesAU.slice(0, 2).join(', ')})`
              : m.genericName,
          meta: `Medication · ${m.drugClass}`,
          danger: m.highAlert,
        })
      }
    }

    for (const l of BLOOD_TESTS) {
      if (`${l.name} ${l.shortCode} ${l.high.term} ${l.low.term}`.toLowerCase().includes(q)) {
        hits.push({
          type: 'lab',
          id: l.id,
          title: `${l.name} (${l.shortCode})`,
          meta: `Blood Test · Normal ${l.normalRangeText}`,
        })
      }
    }

    for (const a of allAbbreviations) {
      if (`${a.abbr} ${a.meaning}`.toLowerCase().includes(q)) {
        hits.push({
          type: 'abbr',
          id: a.id,
          title: `${a.abbr} — ${a.meaning}`,
          meta: a.isErrorProne ? 'ACSQHC Do Not Use' : 'Hospital Abbreviation',
          danger: Boolean(a.isErrorProne),
        })
      }
    }

    for (const c of LAB_QUIZ_CASES) {
      if (`${c.title} ${c.panelName}`.toLowerCase().includes(q)) {
        hits.push({
          type: 'case',
          id: c.id,
          title: c.title,
          meta: `Lab Case Quiz · ${c.panelName}`,
        })
      }
    }

    return hits.slice(0, 8)
  }, [query, allMedications, allAbbreviations])

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Clean Welcome + Direct Instant Search */}
      <section className="space-y-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
            What would you like to study or look up?
          </h1>
          <p className="mt-1.5 text-[15px] text-[var(--text-muted)]">
            Australian nursing guide for hospital medications, SI blood tests, clinical cases, and
            ward abbreviations.
          </p>
        </div>

        {/* Always-Visible Instant Search Box */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-subtle)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any drug or eMIMS brand (Lasix, Clexane, Keppra), blood test (K+, INR), or abbreviation (NBM, #NOF)..."
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-3.5 pl-12 pr-10 text-[15px] text-[var(--text)] shadow-xs placeholder:text-[var(--text-subtle)] focus:border-[var(--primary)] focus:outline-none"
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
                  No direct matches for "{query}". You can add custom medications or abbreviations
                  using Quick Add inside those sections.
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
                        <div
                          className={`truncate text-xs ${
                            hit.danger ? 'font-medium text-[var(--accent)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {hit.meta}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Primary Destination Hub Grid */}
      <section aria-label="Main sections" className="space-y-4">
        {/* Highlighted Guided Course Banner (Clean White Card with Left Accent) */}
        <div className="clinical-sheet flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--primary)]">
              <BookOpen className="h-4 w-4" />
              <span>Start-to-Finish Guided Course</span>
              <span className="font-mono-data text-[var(--text-subtle)]">
                · {lessonsDone}/{CURRICULUM_LESSONS.length} done
              </span>
            </div>
            <h2 className="text-lg font-semibold text-[var(--text)]">
              {lessonsDone === 0
                ? 'Learn Everything Step by Step'
                : lessonsDone === CURRICULUM_LESSONS.length
                  ? 'Guided Course Completed — Review Any Module'
                  : `Continue Lesson ${nextLesson.lessonNumber}: ${nextLesson.title}`}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
              Walk sequentially through Australian medication charts, APINCH safety rules, core and
              specialty ward drugs, SI blood test interpretation, and ward handover shorthand.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectLesson(nextLesson.id)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)] dark:text-slate-950"
          >
            <span>{lessonsDone === 0 ? 'Start Lesson 1.1' : 'Open Course'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Four Core Reference & Practice Destinations */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onNavigateSection('medications')}
            className="clinical-sheet group flex flex-col justify-between p-5 text-left transition-colors hover:border-[var(--primary)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                  <Pill className="h-5 w-5" />
                </span>
                <span className="font-mono-data text-xs font-medium text-[var(--text-subtle)]">
                  {allMedications.length} drugs
                </span>
              </div>
              <h2 className="mt-4 text-base font-semibold text-[var(--text)] group-hover:text-[var(--primary)]">
                Medications Guide
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                Common &amp; specialty ward drugs with eMIMS brands, pre-administration checks,
                red flags, reversal agents, and Quick Add.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--primary)]">
              <span>Browse Medications</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('labs')}
            className="clinical-sheet group flex flex-col justify-between p-5 text-left transition-colors hover:border-[var(--primary)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                  <FlaskConical className="h-5 w-5" />
                </span>
                <span className="font-mono-data text-xs font-medium text-[var(--text-subtle)]">
                  {BLOOD_TESTS.length} SI tests
                </span>
              </div>
              <h2 className="mt-4 text-base font-semibold text-[var(--text)] group-hover:text-[var(--primary)]">
                Blood Tests &amp; SI Ranges
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                Understand UEC, FBC, LFTs, Coags, Sepsis, CMP &amp; ABG/VBG — what High vs Low
                means and how patient care changes.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--primary)]">
              <span>Explore Blood Tests</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('quiz')}
            className="clinical-sheet group flex flex-col justify-between p-5 text-left transition-colors hover:border-[var(--primary)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                  <ClipboardCheck className="h-5 w-5" />
                </span>
                <span className="font-mono-data text-xs font-medium text-[var(--text-subtle)]">
                  {casesDone}/{LAB_QUIZ_CASES.length} completed
                </span>
              </div>
              <h2 className="mt-4 text-base font-semibold text-[var(--text)] group-hover:text-[var(--primary)]">
                Blood Test Case Quizzes
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                Test yourself on 15 realistic hospital pathology panels, spot meds to hold, and
                practise bedside escalation steps.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--primary)]">
              <span>Practice Clinical Cases</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('abbreviations')}
            className="clinical-sheet group flex flex-col justify-between p-5 text-left transition-colors hover:border-[var(--primary)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-[var(--primary)]">
                  <BookA className="h-5 w-5" />
                </span>
                <span className="font-mono-data text-xs font-medium text-[var(--text-subtle)]">
                  {allAbbreviations.length} terms · {errorProneCount} unsafe
                </span>
              </div>
              <h2 className="mt-4 text-base font-semibold text-[var(--text)] group-hover:text-[var(--primary)]">
                Hospital Abbreviations
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                Ward shorthand glossary, ACSQHC error-prone "Do Not Use" warnings, Quick Add, and
                the hard acronym-matched quiz.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--primary)]">
              <span>Open Abbreviations</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </button>
        </div>
      </section>

      {/* Secondary Row: Saved Notes + High-Yield Quick Jumps */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="clinical-sheet flex flex-col justify-between gap-4 p-5 md:col-span-7">
          <div>
            <h2 className="text-sm font-semibold text-[var(--text)]">Quick Study Shortcuts</h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              Jump straight to high-frequency ward checks or test yourself right away.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onStartHardAbbrQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <BookA className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>Hard Acronym Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectLab('potassium')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <FlaskConical className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>Potassium (K+) Protocol</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectAbbreviation('err-u-iu')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 text-xs font-medium text-[var(--accent)]"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>ACSQHC Do-Not-Use Traps</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('medications')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <Plus className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>Add Custom Drug</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigateSection('study-hub')}
          className="clinical-sheet group flex flex-col justify-between p-5 text-left transition-colors hover:border-[var(--primary)] md:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text)] group-hover:text-[var(--primary)]">
                <Bookmark className="h-4 w-4 text-[var(--primary)]" />
                <span>Saved Items, Notes &amp; Backup</span>
              </span>
              <span className="font-mono-data text-xs text-[var(--text-subtle)]">
                {savedTotal} saved
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
              Review your bookmarked drugs &amp; labs, Needs Review queue, personal ward notes, and
              export/import JSON backups.
            </p>
          </div>
          <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[var(--primary)]">
            <span>Open Saved Hub</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>
      </section>
    </div>
  )
}
