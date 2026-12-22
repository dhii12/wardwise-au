import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Lightbulb,
  X,
} from 'lucide-react'
import { FULL_APP_QUICK_TOUR, PAGE_GUIDES } from '../data/tutorials'
import type { AppSection } from '../types/clinical'
import { hapticSelection, hapticSuccess, hapticTap } from '../utils/nativeBridge'
import { SECTION_TONES } from '../utils/themeTones'
import {
  PixelBook,
  PixelBookmarkStar,
  PixelClipboard,
  PixelHome,
  PixelNurseHeart,
  PixelPill,
  PixelSparkle,
  PixelSpeechBubble,
  PixelTestTube,
} from './PixelIcons'

export type TutorialModalMode = 'quick-tour' | 'page-guide'

interface TutorialModalProps {
  open: boolean
  mode: TutorialModalMode
  activeSection: AppSection
  isForcedLaunch?: boolean
  onSwitchMode: (mode: TutorialModalMode) => void
  onNavigateSection: (section: AppSection) => void
  onDismiss: (completed: boolean) => void
}

function renderSectionPixelIcon(section: AppSection, size = 32) {
  switch (section) {
    case 'home':
      return <PixelHome size={size} />
    case 'learn':
      return <PixelBook size={size} />
    case 'medications':
      return <PixelPill size={size} />
    case 'labs':
      return <PixelTestTube size={size} />
    case 'quiz':
      return <PixelClipboard size={size} />
    case 'abbreviations':
      return <PixelSpeechBubble size={size} />
    case 'study-hub':
      return <PixelBookmarkStar size={size} />
  }
}

export function TutorialModal({
  open,
  mode,
  activeSection,
  isForcedLaunch = false,
  onSwitchMode,
  onNavigateSection,
  onDismiss,
}: TutorialModalProps) {
  const [stepIdx, setStepIdx] = useState(0)
  const [prevKey, setPrevKey] = useState(`${mode}:${activeSection}:${open}`)

  const currentKey = `${mode}:${activeSection}:${open}`
  if (prevKey !== currentKey) {
    setPrevKey(currentKey)
    setStepIdx(0)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDismiss(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onDismiss])

  if (!open) return null

  const pageGuide = PAGE_GUIDES[activeSection]
  const totalSteps = mode === 'quick-tour' ? FULL_APP_QUICK_TOUR.length : pageGuide.steps.length
  const safeIdx = Math.min(stepIdx, Math.max(0, totalSteps - 1))
  const isLast = safeIdx === totalSteps - 1

  const quickStep = FULL_APP_QUICK_TOUR[safeIdx] ?? FULL_APP_QUICK_TOUR[0]
  const pageStep = pageGuide.steps[safeIdx] ?? pageGuide.steps[0]

  const visualSection = mode === 'quick-tour' ? quickStep.section : activeSection
  const tone = SECTION_TONES[visualSection]

  const handleNext = () => {
    if (!isLast) {
      void hapticSelection()
      setStepIdx((i) => i + 1)
    } else {
      void hapticSuccess()
      onDismiss(true)
    }
  }

  const handlePrev = () => {
    if (safeIdx > 0) {
      void hapticSelection()
      setStepIdx((i) => i - 1)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onDismiss(false)
      }}
    >
      <div className="clinical-sheet my-auto flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden border-2 border-[var(--border-strong)]">
        {/* Top Mode Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 sm:px-5">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                void hapticSelection()
                onSwitchMode('quick-tour')
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-colors ${
                mode === 'quick-tour'
                  ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              <Compass className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
              <span>Quick App Tour</span>
            </button>
            <button
              type="button"
              onClick={() => {
                void hapticSelection()
                onSwitchMode('page-guide')
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-colors ${
                mode === 'page-guide'
                  ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{pageGuide.pageTitle}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onDismiss(false)}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-[var(--text-subtle)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
            aria-label="Close tutorial"
          >
            <span className="hidden sm:inline">{isForcedLaunch ? 'Skip' : 'Close'}</span>
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Colour-Toned Hero Header */}
        <div className={`border-b border-[var(--border)] px-5 py-4 sm:px-6 ${tone.softBand}`}>
          <div className="flex items-start gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] shadow-xs">
              {mode === 'quick-tour' && safeIdx === 0 ? (
                <PixelNurseHeart size={34} />
              ) : (
                renderSectionPixelIcon(visualSection, 32)
              )}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${tone.badge}`}>
                  {mode === 'quick-tour' ? quickStep.badge : `${pageGuide.pageTitle} · Deep Dive`}
                </span>
                <span className="font-mono-data text-[11px] font-semibold text-[var(--text-subtle)]">
                  Step {safeIdx + 1} of {totalSteps}
                  {mode === 'page-guide' ? ` · ${pageGuide.estimatedRead}` : ''}
                </span>
              </div>

              <h2
                id="tutorial-modal-title"
                className="mt-1 text-lg font-extrabold tracking-tight text-[var(--text)] sm:text-xl"
              >
                {mode === 'quick-tour' ? quickStep.title : pageStep.title}
              </h2>
              {mode === 'page-guide' && (
                <p className={`mt-0.5 text-xs font-semibold ${tone.text}`}>{pageStep.subtitle}</p>
              )}
            </div>
          </div>

          {/* Step Dots Bar */}
          <div className="mt-3.5 flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  void hapticSelection()
                  setStepIdx(i)
                }}
                className={`h-2 rounded-full transition-all ${
                  i === safeIdx
                    ? 'w-7 bg-[var(--primary)]'
                    : i < safeIdx
                      ? 'w-2.5 bg-[var(--primary)]/50'
                      : 'w-2.5 bg-[var(--border-strong)]'
                }`}
                aria-label={`Jump to step ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="space-y-4 overflow-y-auto px-5 py-5 text-sm leading-relaxed sm:px-6">
          {mode === 'quick-tour' ? (
            <>
              <p className="text-[15px] text-[var(--text)]">{quickStep.summary}</p>

              <ul className="space-y-2">
                {quickStep.highlights.map((h, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--text)]"
                  >
                    <PixelSparkle size={16} className="mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/65 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{quickStep.tip}</span>
              </div>

              {quickStep.section !== activeSection && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      void hapticTap('light')
                      onNavigateSection(quickStep.section)
                      onDismiss(true)
                    }}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold hover:underline ${tone.text}`}
                  >
                    <span>Jump straight to {PAGE_GUIDES[quickStep.section].pageTitle.replace(' Guide', '')}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="text-[15px] text-[var(--text)]">{pageStep.description}</p>

              <div className="space-y-2.5">
                {pageStep.featureBullets.map((b, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5"
                  >
                    <div className="text-xs font-bold text-[var(--text)]">{b.label}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {b.detail}
                    </p>
                  </div>
                ))}
              </div>

              {pageStep.proTip && (
                <div className="flex items-start gap-2 rounded-xl border border-teal-200 bg-teal-50/65 px-3.5 py-2.5 text-xs leading-relaxed text-teal-950 dark:border-teal-800/70 dark:bg-teal-950/35 dark:text-teal-200">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-400" />
                  <span>
                    <strong className="font-semibold">Tip: </strong>
                    {pageStep.proTip}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface-subtle)] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2">
            {safeIdx > 0 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onDismiss(false)}
                className="rounded-lg px-2.5 py-2 text-xs font-semibold text-[var(--text-subtle)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
              >
                {mode === 'quick-tour' ? 'Skip / View Later' : 'Close Guide'}
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {mode === 'quick-tour' && isLast && (
              <button
                type="button"
                onClick={() => {
                  void hapticSelection()
                  onSwitchMode('page-guide')
                }}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-semibold text-[var(--text)] hover:border-[var(--primary)]"
              >
                Open {pageGuide.pageTitle}
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-xl border-b-[3px] border-teal-800 bg-teal-700 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-teal-800 dark:border-teal-600 dark:bg-teal-400 dark:text-slate-950"
            >
              {isLast ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{mode === 'quick-tour' ? 'Start Exploring' : 'Got It!'}</span>
                </>
              ) : (
                <>
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
