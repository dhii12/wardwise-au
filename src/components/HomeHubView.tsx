import { useMemo, useState } from 'react'
import { ArrowRight, Compass, Plus, Search, ShieldCheck, X } from 'lucide-react'
import { CURRICULUM_LESSONS } from '../data/curriculum'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TESTS } from '../data/labs'
import { LEGAL_METADATA } from '../data/legalAndSources'
import type {
  AppSection,
  MedicalAbbreviation,
  Medication,
  UserStudyState,
} from '../types/clinical'
import {
  rankMedicationsFuzzy,
  scoreAbbreviationQuery,
  scoreBloodTestQuery,
} from '../utils/fuzzySearch'
import { getLaymanDrugClass } from '../utils/laymanTerms'
import { SECTION_TONES } from '../utils/themeTones'
import { PageGuideButton } from './PageGuideButton'
import {
  PixelBook,
  PixelBookmarkStar,
  PixelClipboard,
  PixelNurseHeart,
  PixelPill,
  PixelSparkle,
  PixelSpeechBubble,
  PixelTestTube,
  PixelTrophy,
  PixelWarning,
} from './PixelIcons'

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
  onOpenLegal: () => void
  onOpenQuickTour: () => void
  onOpenPageGuide: () => void
  pageGuideUnseen?: boolean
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
  onOpenLegal,
  onOpenQuickTour,
  onOpenPageGuide,
  pageGuideUnseen,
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

  const { instantHits, isClosestFallback } = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return { instantHits: [], isClosestFallback: false }

    const hits: {
      type: 'med' | 'lab' | 'abbr' | 'case' | 'lesson'
      id: string
      title: string
      meta: string
      badge: string
      badgeClass: string
      isFuzzy?: boolean
    }[] = []

    const medRanked = rankMedicationsFuzzy(allMedications, q)
    for (const mHit of medRanked.matches.filter((x) => x.isExact).slice(0, 6)) {
      const m = mHit.item
      const layman = getLaymanDrugClass(m)
      hits.push({
        type: 'med',
        id: m.id,
        title:
          m.brandNamesAU.length > 0
            ? `${m.genericName} (${m.brandNamesAU.slice(0, 2).join(', ')})`
            : m.genericName,
        meta: layman ? `${m.drugClass} · ${layman}` : m.drugClass,
        badge: m.highAlert ? 'High-Alert' : 'Medication',
        badgeClass: m.highAlert ? SECTION_TONES.labs.badge : SECTION_TONES.medications.badge,
      })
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

    if (hits.length > 0) {
      return { instantHits: hits.slice(0, 8), isClosestFallback: false }
    }

    // Automatic closest-match fallback for typos or partial spellings!
    const fuzzyCandidates: {
      score: number
      hit: (typeof hits)[number]
    }[] = []

    for (const mHit of medRanked.matches.slice(0, 5)) {
      const m = mHit.item
      const layman = getLaymanDrugClass(m)
      fuzzyCandidates.push({
        score: mHit.score + 0.04,
        hit: {
          type: 'med',
          id: m.id,
          title:
            m.brandNamesAU.length > 0
              ? `${m.genericName} (${m.brandNamesAU.slice(0, 2).join(', ')})`
              : m.genericName,
          meta: layman ? `${m.drugClass} · ${layman}` : m.drugClass,
          badge: 'Closest Med',
          badgeClass: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
          isFuzzy: true,
        },
      })
    }

    for (const l of BLOOD_TESTS) {
      const scored = scoreBloodTestQuery(l, q)
      if (scored.score >= 0.5) {
        fuzzyCandidates.push({
          score: scored.score,
          hit: {
            type: 'lab',
            id: l.id,
            title: `${l.name} (${l.shortCode})`,
            meta: `Illustrative SI range: ${l.normalRangeText}`,
            badge: 'Closest Lab',
            badgeClass: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
            isFuzzy: true,
          },
        })
      }
    }

    for (const a of allAbbreviations) {
      const scored = scoreAbbreviationQuery(a, q)
      if (scored.score >= 0.55) {
        fuzzyCandidates.push({
          score: scored.score,
          hit: {
            type: 'abbr',
            id: a.id,
            title: `${a.abbr} — ${a.meaning}`,
            meta: a.isErrorProne ? `Write instead: ${a.safeAlternative}` : a.nursingNote,
            badge: 'Closest Abbr',
            badgeClass: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
            isFuzzy: true,
          },
        })
      }
    }

    const sortedFuzzy = fuzzyCandidates
      .sort((a, b) => b.score - a.score)
      .slice(0, 7)
      .map((x) => x.hit)

    return { instantHits: sortedFuzzy, isClosestFallback: sortedFuzzy.length > 0 }
  }, [query, allMedications, allAbbreviations])

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Cozy Mascot Greeting & Instant Search */}
      <section className="cozy-tile border-amber-200/80 bg-amber-50/45 p-5 dark:border-slate-700 dark:bg-slate-800/75 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-rose-200 bg-white shadow-xs dark:border-rose-800/70 dark:bg-slate-900">
              <PixelNurseHeart size={40} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                  <PixelSparkle size={14} />
                  <span>Welcome back to WardWise AU</span>
                </div>
                <PageGuideButton
                  section="home"
                  isUnseen={pageGuideUnseen}
                  onClick={onOpenPageGuide}
                />
              </div>
              <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
                What would you like to explore today?
              </h1>
              <p className="mt-1 text-[15px] text-[var(--text-muted)]">
                Your cozy Australian nursing handbook for ward meds, SI blood tests, lab cases &amp;
                shorthand.
              </p>
            </div>
          </div>

          {(lessonsDone > 0 || casesDone > 0) && (
            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-amber-200 bg-white px-3.5 py-2 text-xs font-semibold text-amber-800 dark:border-amber-800/60 dark:bg-slate-900 dark:text-amber-300 sm:self-center">
              <PixelTrophy size={20} />
              <span>
                {lessonsDone} lessons · {casesDone} cases done
              </span>
            </div>
          )}
        </div>

        {/* Instant Search */}
        <div className="relative mt-5">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-subtle)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && instantHits.length > 0) {
                e.preventDefault()
                const top = instantHits[0]
                setQuery('')
                if (top.type === 'med') onSelectMedication(top.id)
                else if (top.type === 'lab') onSelectLab(top.id)
                else if (top.type === 'abbr') onSelectAbbreviation(top.id)
                else if (top.type === 'case') onSelectCase(top.id)
                else onSelectLesson(top.id)
              }
            }}
            placeholder="Quick lookup: try Entresto, Bisoprolol, Endep, water pill, painkiller, Potassium (typos OK!)..."
            className="w-full rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] py-3.5 pl-12 pr-10 text-[15px] text-[var(--text)] placeholder:text-[var(--text-subtle)] focus:border-teal-600 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[var(--text-subtle)] hover:text-[var(--text)]"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {query.trim().length > 0 && (
            <div className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] shadow-lg">
              {instantHits.length === 0 ? (
                <div className="px-4 py-5 text-sm text-[var(--text-muted)]">
                  No direct matches for "{query}". You can add custom drugs or terms with Quick Add!
                </div>
              ) : (
                <div>
                  {isClosestFallback && (
                    <div className="border-b border-amber-200 bg-amber-50/75 px-4 py-2 text-xs font-medium text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200">
                      No exact match for <strong>"{query.trim()}"</strong> — showing closest
                      results to what you typed:
                    </div>
                  )}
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
                      <div className="flex min-w-0 items-center gap-3">
                        {hit.type === 'med' && <PixelPill size={20} />}
                        {hit.type === 'lab' && <PixelTestTube size={20} />}
                        {hit.type === 'abbr' && <PixelSpeechBubble size={20} />}
                        {hit.type === 'case' && <PixelClipboard size={20} />}
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-[var(--text)]">
                            {hit.title}
                          </div>
                          <div className="truncate text-xs text-[var(--text-muted)]">{hit.meta}</div>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-lg border px-2 py-0.5 text-[11px] font-semibold ${hit.badgeClass}`}
                      >
                        {hit.badge}
                      </span>
                    </button>
                  ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Guided Start-to-Finish Course — Cozy Indigo Banner */}
      <section aria-label="Guided course">
        <div className="cozy-tile overflow-hidden border-indigo-200 dark:border-indigo-800/70">
          <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-indigo-200 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/60">
                <PixelBook size={36} />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                    Start-to-Finish Learning Path
                  </span>
                  <span className="font-mono-data text-xs font-semibold text-[var(--text-subtle)]">
                    {lessonsDone}/{CURRICULUM_LESSONS.length} lessons ({lessonsPct}%)
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[var(--text)]">
                  {lessonsDone === 0
                    ? 'Learn Everything Step by Step'
                    : lessonsDone === CURRICULUM_LESSONS.length
                      ? 'Course Complete — Revisit Any Lesson!'
                      : `Continue Lesson ${nextLesson.lessonNumber}: ${nextLesson.title}`}
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                  Bite-sized guided lessons covering AU med charts, APINCH safety, specialty drugs,
                  SI blood tests, and real ward handovers.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectLesson(nextLesson.id)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border-b-[3px] border-indigo-800 bg-indigo-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700 dark:border-indigo-600 dark:bg-indigo-400 dark:text-slate-950"
            >
              <span>{lessonsDone === 0 ? 'Start Lesson 1.1' : 'Open Course'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          {lessonsDone > 0 && (
            <div className="h-2 w-full bg-indigo-100 dark:bg-indigo-950">
              <div
                className="h-full bg-indigo-500 transition-all dark:bg-indigo-400"
                style={{ width: `${lessonsPct}%` }}
              />
            </div>
          )}
        </div>
      </section>

      {/* Four Playful Pixel-Icon Destination Tiles */}
      <section aria-label="Core sections" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Medications — Mint Teal */}
        <button
          type="button"
          onClick={() => onNavigateSection('medications')}
          className="cozy-tile group flex flex-col justify-between border-teal-200/90 p-5 text-left hover:border-teal-400 dark:border-teal-800/70"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-teal-200 bg-teal-50 dark:border-teal-800 dark:bg-teal-950/60">
                <PixelPill size={34} />
              </span>
              <span className="rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1 font-mono-data text-xs font-bold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                {allMedications.length} drugs
              </span>
            </div>
            <h2 className="mt-4 text-lg font-bold text-[var(--text)] group-hover:text-teal-700 dark:group-hover:text-teal-400">
              Medications Guide
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              Common &amp; specialty ward meds with Australian brand tags, study safety checks, red
              flags, antidotes &amp; Quick Add.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 dark:text-teal-400">
            <span>Browse Medications</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </button>

        {/* Blood Tests — Berry Rose */}
        <button
          type="button"
          onClick={() => onNavigateSection('labs')}
          className="cozy-tile group flex flex-col justify-between border-rose-200/90 p-5 text-left hover:border-rose-400 dark:border-rose-800/70"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/60">
                <PixelTestTube size={34} />
              </span>
              <span className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 font-mono-data text-xs font-bold text-rose-800 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                {BLOOD_TESTS.length} SI tests
              </span>
            </div>
            <h2 className="mt-4 text-lg font-bold text-[var(--text)] group-hover:text-rose-700 dark:group-hover:text-rose-400">
              Blood Tests &amp; SI Ranges
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              UEC, FBC, LFTs, Coags, Sepsis, CMP &amp; ABG/VBG — illustrative SI ranges and key
              nursing concepts when levels are high or low.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-rose-700 dark:text-rose-400">
            <span>Explore Blood Tests</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </button>

        {/* Lab Case Quizzes — Honey Amber */}
        <button
          type="button"
          onClick={() => onNavigateSection('quiz')}
          className="cozy-tile group flex flex-col justify-between border-amber-200/90 p-5 text-left hover:border-amber-400 dark:border-amber-800/70"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/60">
                <PixelClipboard size={34} />
              </span>
              <span className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono-data text-xs font-bold text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                {casesDone}/{LAB_QUIZ_CASES.length} done
              </span>
            </div>
            <h2 className="mt-4 text-lg font-bold text-[var(--text)] group-hover:text-amber-700 dark:group-hover:text-amber-400">
              Blood Test Case Quizzes
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              Practise 15 study pathology panels, spot medication risks, and test your priority
              clinical reasoning.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 dark:text-amber-400">
            <span>Play Lab Cases</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </button>

        {/* Abbreviations — Cozy Violet */}
        <button
          type="button"
          onClick={() => onNavigateSection('abbreviations')}
          className="cozy-tile group flex flex-col justify-between border-violet-200/90 p-5 text-left hover:border-violet-400 dark:border-violet-800/70"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-violet-200 bg-violet-50 dark:border-violet-800 dark:bg-violet-950/60">
                <PixelSpeechBubble size={34} />
              </span>
              <span className="rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1 font-mono-data text-xs font-bold text-violet-800 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
                {allAbbreviations.length} terms · {errorProneCount} traps
              </span>
            </div>
            <h2 className="mt-4 text-lg font-bold text-[var(--text)] group-hover:text-violet-700 dark:group-hover:text-violet-400">
              Hospital Abbreviations
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
              Decode ward shorthand, learn ACSQHC "Do Not Use" traps, Quick Add terms &amp; beat the
              hard acronym quiz.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-violet-700 dark:text-violet-400">
            <span>Open Abbreviations</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </button>
      </section>

      {/* Bottom Row: Cozy Quick Jumps + Sky-Blue Saved Notebook */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="cozy-tile flex flex-col justify-between gap-4 p-5 md:col-span-7">
          <div>
            <h2 className="flex items-center gap-1.5 text-sm font-bold text-[var(--text)]">
              <PixelSparkle size={16} />
              <span>Quick Study Shortcuts</span>
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              Jump straight into a 2-minute drill or a classic ward safety check.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onStartHardAbbrQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-bold text-violet-800 hover:bg-violet-100 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-300"
            >
              <PixelSpeechBubble size={16} />
              <span>Hard Acronym Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectLab('potassium')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-bold text-sky-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
            >
              <PixelTestTube size={16} />
              <span>Potassium (K+) Care</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectAbbreviation('err-u-iu')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
            >
              <PixelWarning size={16} />
              <span>ACSQHC Do-Not-Use</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('medications')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-bold text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Quick Add Drug</span>
            </button>
            <button
              type="button"
              onClick={onOpenQuickTour}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>App Quick Tour</span>
            </button>
          </div>
        </div>

        {/* Saved & Notes — Sky Blue Notebook */}
        <button
          type="button"
          onClick={() => onNavigateSection('study-hub')}
          className="cozy-tile group flex flex-col justify-between border-sky-200/90 p-5 text-left hover:border-sky-400 dark:border-sky-800/70 md:col-span-5"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2.5 text-sm font-bold text-[var(--text)] group-hover:text-sky-700 dark:group-hover:text-sky-400">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-sky-200 bg-sky-50 dark:border-sky-800 dark:bg-sky-950/60">
                  <PixelBookmarkStar size={24} />
                </span>
                <span>My Saved &amp; Notes</span>
              </span>
              <span className="rounded-lg border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono-data text-xs font-bold text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                {savedTotal} saved
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
              Bookmarked drugs &amp; labs, Needs Review queue, personal ward pearls &amp; JSON
              backup.
            </p>
          </div>
          <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-400">
            <span>Open My Notebook</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </button>
      </section>

      {/* Always-Visible Educational Disclaimer & Authoritative Sources Strip (Mobile + Desktop) */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-xs text-[var(--text-muted)]">
        <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
            <span>
              <strong className="font-semibold text-[var(--text)]">
                Educational study companion only
              </strong>{' '}
              — not for clinical dosing or patient care. Always verify against TGA PI, AMH, AIDH
              &amp; local hospital policy. ({LEGAL_METADATA.lastReviewedLabel})
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenLegal}
            className="shrink-0 self-start rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300 sm:self-center"
          >
            Sources &amp; Disclaimer
          </button>
        </div>
      </section>
    </div>
  )
}
