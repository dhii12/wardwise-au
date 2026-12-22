import { useState } from 'react'
import { Bookmark, CheckCircle2, RotateCcw, StickyNote } from 'lucide-react'
import { toast } from 'sonner'
import type { MasteryStatus } from '../types/clinical'
import { hapticSelection, hapticTap } from '../utils/nativeBridge'

interface StudyControlsProps {
  itemKey: string
  itemLabel: string
  isBookmarked: boolean
  onToggleBookmark: () => boolean
  mastery?: MasteryStatus
  onSetMastery: (status: MasteryStatus | null) => void
  note?: string
  onSaveNote: (text: string) => void
}

export function StudyControls({
  itemKey,
  itemLabel,
  isBookmarked,
  onToggleBookmark,
  mastery,
  onSetMastery,
  note,
  onSaveNote,
}: StudyControlsProps) {
  const [prevKey, setPrevKey] = useState(itemKey)
  const [noteOpen, setNoteOpen] = useState(Boolean(note))
  const [draft, setDraft] = useState(note ?? '')

  if (prevKey !== itemKey) {
    setPrevKey(itemKey)
    setDraft(note ?? '')
    setNoteOpen(Boolean(note))
  }

  const handleBookmark = () => {
    void hapticTap('light')
    const added = onToggleBookmark()
    toast.success(added ? `Saved ${itemLabel}` : `Removed ${itemLabel} from saved`)
  }

  const handleMastery = (target: MasteryStatus) => {
    void hapticSelection()
    const next = mastery === target ? null : target
    onSetMastery(next)
    if (next === 'confident') toast.success(`Marked ${itemLabel} as Confident`)
    else if (next === 'review') toast.info(`Added ${itemLabel} to Needs Review`)
  }

  const handleSave = () => {
    void hapticTap('light')
    onSaveNote(draft)
    toast.success(draft.trim() ? 'Study note saved locally' : 'Study note cleared')
  }

  return (
    <div className="space-y-3 border-t border-[var(--border)] pt-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleBookmark}
          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
            isBookmarked
              ? 'border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          <span>{isBookmarked ? 'Saved' : 'Save'}</span>
        </button>

        <button
          type="button"
          onClick={() => handleMastery('confident')}
          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
            mastery === 'confident'
              ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>Confident</span>
        </button>

        <button
          type="button"
          onClick={() => handleMastery('review')}
          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
            mastery === 'review'
              ? 'border-[var(--warn)] bg-[var(--warn-soft)] text-[var(--warn)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Needs Review</span>
        </button>

        <button
          type="button"
          onClick={() => setNoteOpen((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
            noteOpen || note
              ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <StickyNote className="h-3.5 w-3.5" />
          <span>{note ? 'Edit Note' : 'Add Note'}</span>
        </button>
      </div>

      {noteOpen && (
        <div className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] p-3">
          <label
            htmlFor={`note-${itemKey}`}
            className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]"
          >
            Personal study note (stored locally — do not enter patient details)
          </label>
          <textarea
            id={`note-${itemKey}`}
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Exam tip, class summary, or personal study reminder..."
            className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)] placeholder:text-[var(--text-subtle)]"
          />
          <div className="mt-2 flex justify-end gap-2">
            {note && (
              <button
                type="button"
                onClick={() => {
                  setDraft('')
                  onSaveNote('')
                  toast.info('Note cleared')
                }}
                className="rounded-md px-2.5 py-1 text-xs text-[var(--text-subtle)] hover:text-[var(--text)]"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={handleSave}
              className="rounded-md bg-[var(--primary)] px-3 py-1 text-xs font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
            >
              Save Note
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
