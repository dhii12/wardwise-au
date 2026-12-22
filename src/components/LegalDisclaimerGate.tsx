import { useState } from 'react'
import { CheckCircle2, ExternalLink, ShieldAlert } from 'lucide-react'
import {
  EDUCATIONAL_DISCLAIMER_POINTS,
  LEGAL_METADATA,
  PRIVACY_SUMMARY,
  TRADEMARK_NOTICE,
} from '../data/legalAndSources'
import { hapticSuccess, openExternalLink } from '../utils/nativeBridge'
import { PixelNurseHeart } from './PixelIcons'

interface LegalDisclaimerGateProps {
  onAccept: () => void
}

export function LegalDisclaimerGate({ onAccept }: LegalDisclaimerGateProps) {
  const [checked, setChecked] = useState(false)

  const handleConfirm = () => {
    if (!checked) return
    void hapticSuccess()
    onAccept()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-gate-title"
    >
      <div className="clinical-sheet my-auto w-full max-w-xl overflow-hidden border-2 border-amber-300 dark:border-amber-700">
        {/* Top Banner */}
        <div className="border-b border-[var(--border)] bg-amber-50/75 px-5 py-5 dark:bg-amber-950/35 sm:px-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-teal-200 bg-white dark:border-teal-800 dark:bg-slate-900">
              <PixelNurseHeart size={34} />
            </span>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Educational Use &amp; Safety Notice</span>
              </div>
              <h1
                id="legal-gate-title"
                className="mt-0.5 text-xl font-extrabold tracking-tight text-[var(--text)]"
              >
                Welcome to {LEGAL_METADATA.appName}
              </h1>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Before starting, please review and confirm how this educational study companion is
                intended to be used.
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Terms Body */}
        <div className="max-h-[55vh] space-y-4 overflow-y-auto px-5 py-5 text-sm leading-relaxed sm:px-6">
          <ul className="list-disc space-y-2.5 pl-5 text-[var(--text)]">
            {EDUCATIONAL_DISCLAIMER_POINTS.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-muted)]">
            <p>
              <strong className="font-semibold text-[var(--text)]">Trademarks: </strong>
              {TRADEMARK_NOTICE}
            </p>
            <p className="mt-2">
              <strong className="font-semibold text-[var(--text)]">Privacy: </strong>
              {PRIVACY_SUMMARY}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-subtle)]">
            <span className="font-mono-data">
              {LEGAL_METADATA.contentEdition} · Reviewed {LEGAL_METADATA.lastReviewedLabel}
            </span>
            <button
              type="button"
              onClick={() => void openExternalLink(LEGAL_METADATA.privacyPolicyUrl)}
              className="inline-flex items-center gap-1 font-semibold text-[var(--primary)] hover:underline"
            >
              <span>Privacy Policy</span>
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Explicit Acknowledgement Footer */}
        <div className="space-y-3 border-t border-[var(--border)] bg-[var(--surface-subtle)] px-5 py-4 sm:px-6">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs font-medium leading-relaxed text-[var(--text)]">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-teal-700"
            />
            <span>
              I understand that <strong>WardWise AU is for educational study only</strong>, is not a
              medical device or dosing guide, and I will always verify clinical decisions against
              official Australian references (TGA PI, AMH, AIDH) and local hospital policy.
            </span>
          </label>

          <button
            type="button"
            disabled={!checked}
            onClick={handleConfirm}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-b-[3px] border-teal-800 bg-teal-700 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-300 disabled:text-slate-500 dark:disabled:border-slate-700 dark:disabled:bg-slate-800 dark:disabled:text-slate-500"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>I Understand — Enter Study App</span>
          </button>
        </div>
      </div>
    </div>
  )
}
