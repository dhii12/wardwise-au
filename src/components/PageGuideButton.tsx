import { HelpCircle } from 'lucide-react'
import type { AppSection } from '../types/clinical'
import { SECTION_TONES } from '../utils/themeTones'

interface PageGuideButtonProps {
  section: AppSection
  isUnseen?: boolean
  onClick: () => void
}

export function PageGuideButton({ section, isUnseen = false, onClick }: PageGuideButtonProps) {
  const tone = SECTION_TONES[section]
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors hover:opacity-90 ${tone.badge}`}
      title="Open in-depth guide for this page"
    >
      <HelpCircle className="h-3.5 w-3.5 shrink-0" />
      <span>Page Guide</span>
      {isUnseen && (
        <span
          className="h-2 w-2 rounded-full bg-current opacity-85"
          aria-hidden="true"
        />
      )}
    </button>
  )
}
