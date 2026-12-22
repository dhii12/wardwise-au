import { BookOpen, ExternalLink, Flag, Info } from 'lucide-react'
import {
  LEGAL_METADATA,
  type AuthoritativeSource,
} from '../data/legalAndSources'
import { openExternalLink } from '../utils/nativeBridge'

interface SourceCitationsBarProps {
  sources: AuthoritativeSource[]
  note?: string
  onOpenLegal?: () => void
  compact?: boolean
}

export function SourceCitationsBar({
  sources,
  note,
  onOpenLegal,
  compact = false,
}: SourceCitationsBarProps) {
  return (
    <section
      className={`rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] ${
        compact ? 'p-3.5' : 'p-4'
      } space-y-2.5 text-xs`}
      aria-label="Clinical references and educational disclaimer"
    >
      {note && (
        <p className="flex items-start gap-2 leading-relaxed text-[var(--text-muted)]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
          <span>{note}</span>
        </p>
      )}

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text)]">
            <BookOpen className="h-3.5 w-3.5 text-[var(--primary)]" />
            <span>Verify with Official Australian References:</span>
          </span>
          <span className="font-mono-data text-[11px] text-[var(--text-subtle)]">
            Reviewed {LEGAL_METADATA.lastReviewedLabel}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {sources.map((src) => (
            <button
              key={src.id}
              type="button"
              onClick={() => void openExternalLink(src.url)}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--primary)] transition-colors hover:border-[var(--primary)]"
              title={`${src.organization} — ${src.title}`}
            >
              <span>{src.shortName}</span>
              <ExternalLink className="h-3 w-3" />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2 text-[11px] text-[var(--text-subtle)]">
        {onOpenLegal ? (
          <button
            type="button"
            onClick={onOpenLegal}
            className="font-semibold text-[var(--text-muted)] hover:text-[var(--primary)] hover:underline"
          >
            Educational Disclaimer &amp; Trademarks
          </button>
        ) : (
          <span>Educational study only — not for patient care.</span>
        )}

        <button
          type="button"
          onClick={() => void openExternalLink(LEGAL_METADATA.reportIssueUrl)}
          className="inline-flex items-center gap-1 font-medium text-[var(--text-muted)] hover:text-[var(--accent)]"
        >
          <Flag className="h-3 w-3" />
          <span>Report outdated info</span>
        </button>
      </div>
    </section>
  )
}
