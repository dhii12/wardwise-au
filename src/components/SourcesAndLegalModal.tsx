import { useEffect } from 'react'
import { BookOpen, ExternalLink, Flag, Lock, ShieldCheck, X } from 'lucide-react'
import {
  ALL_AUTHORITATIVE_SOURCES,
  EDUCATIONAL_DISCLAIMER_POINTS,
  LEGAL_METADATA,
  PRIVACY_SUMMARY,
  TRADEMARK_NOTICE,
} from '../data/legalAndSources'
import { openExternalLink } from '../utils/nativeBridge'

interface SourcesAndLegalModalProps {
  open: boolean
  onClose: () => void
  acceptedAt?: string
}

export function SourcesAndLegalModal({
  open,
  onClose,
  acceptedAt,
}: SourcesAndLegalModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sources-legal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="clinical-sheet flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-teal-700 dark:text-teal-400" />
            <div>
              <h2 id="sources-legal-title" className="text-base font-bold text-[var(--text)]">
                Authoritative Sources, Legal Disclaimer &amp; Privacy
              </h2>
              <p className="font-mono-data text-[11px] text-[var(--text-subtle)]">
                {LEGAL_METADATA.contentEdition} · Last reviewed {LEGAL_METADATA.lastReviewedLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[var(--text-subtle)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
            aria-label="Close legal and sources dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 overflow-y-auto px-5 py-5 text-sm leading-relaxed">
          {/* Disclaimer */}
          <section className="clinical-callout-amber space-y-2">
            <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300">
              Educational Study Disclaimer (Not for Clinical Use)
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--text)]">
              {EDUCATIONAL_DISCLAIMER_POINTS.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            {acceptedAt && (
              <p className="pt-1 font-mono-data text-[11px] text-[var(--text-subtle)]">
                Acknowledged on this device: {new Date(acceptedAt).toLocaleDateString('en-AU')} (v
                {LEGAL_METADATA.disclaimerVersion})
              </p>
            )}
          </section>

          {/* Authoritative Sources Directory */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-[var(--text)]">
                Authoritative Australian Reference Sources
              </h3>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Educational concepts in WardWise AU are independently authored for study purposes and
              mapped to official Australian public clinical and regulatory authorities. Tap any
              source to verify the current guideline directly:
            </p>
            <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)]">
              {ALL_AUTHORITATIVE_SOURCES.map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => void openExternalLink(src.url)}
                  className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--primary)]">
                      {src.shortName}{' '}
                      <span className="font-normal text-[var(--text-subtle)]">
                        · {src.organization}
                      </span>
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-[var(--text)]">{src.title}</div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                      {src.scope}
                    </p>
                  </div>
                  <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[var(--text-subtle)]" />
                </button>
              ))}
            </div>
          </section>

          {/* Trademarks & Copyright */}
          <section className="space-y-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--text)]">
              Copyright &amp; Trademark Non-Affiliation Notice
            </h3>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">{TRADEMARK_NOTICE}</p>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              All explanatory study prose, practice cases, and pixel illustrations in WardWise AU
              are independently created educational content.
            </p>
          </section>

          {/* Privacy */}
          <section className="space-y-2 rounded-xl border border-[var(--border)] p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[var(--text)]">
              <Lock className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" />
              <span>Privacy (Data Not Collected)</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-muted)]">{PRIVACY_SUMMARY}</p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              <button
                type="button"
                onClick={() => void openExternalLink(LEGAL_METADATA.privacyPolicyUrl)}
                className="inline-flex items-center gap-1 font-semibold text-[var(--primary)] hover:underline"
              >
                <span>Full Privacy Policy</span>
                <ExternalLink className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => void openExternalLink(LEGAL_METADATA.supportUrl)}
                className="inline-flex items-center gap-1 font-semibold text-[var(--primary)] hover:underline"
              >
                <span>Support &amp; FAQ</span>
                <ExternalLink className="h-3 w-3" />
              </button>
            </div>
          </section>

          {/* Report Inaccuracy */}
          <section className="flex flex-col justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/60 p-4 dark:border-rose-800/60 dark:bg-rose-950/25 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xs font-bold text-rose-800 dark:text-rose-300">
                Spot an outdated guideline or error?
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                Australian guidelines evolve. Flag any study card for review so we can keep it
                accurate.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void openExternalLink(LEGAL_METADATA.reportIssueUrl)}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-50 dark:border-rose-700 dark:bg-slate-900 dark:text-rose-300"
            >
              <Flag className="h-3.5 w-3.5" />
              <span>Report Correction</span>
            </button>
          </section>
        </div>
      </div>
    </div>
  )
}
