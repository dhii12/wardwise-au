import { useRef, useState } from 'react'
import {
  BookA,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FlaskConical,
  Pill,
  Plus,
  RotateCcw,
  Smartphone,
  StickyNote,
  Trash2,
  Upload,
} from 'lucide-react'
import { toast } from 'sonner'
import { MEDICAL_ABBREVIATIONS } from '../data/abbreviations'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TEST_BY_ID } from '../data/labs'
import { MEDICATION_BY_ID } from '../data/medications'
import type { ClinicalSetting, CustomWardItem, UserStudyState } from '../types/clinical'
import { SETTING_LABELS } from '../types/clinical'

interface StudyHubViewProps {
  state: UserStudyState
  onNavigateToMedication: (id: string) => void
  onNavigateToLab: (id: string) => void
  onNavigateToCase: (id: string) => void
  onNavigateToAbbreviation: (id: string) => void
  onAddCustomItem: (item: Omit<CustomWardItem, 'id' | 'createdAt'>) => void
  onDeleteCustomItem: (id: string) => void
  onExportBackup: () => string
  onImportBackup: (raw: string) => { ok: boolean; error?: string }
  onResetProgress: () => void
}

export function StudyHubView({
  state,
  onNavigateToMedication,
  onNavigateToLab,
  onNavigateToCase,
  onNavigateToAbbreviation,
  onAddCustomItem,
  onDeleteCustomItem,
  onExportBackup,
  onImportBackup,
  onResetProgress,
}: StudyHubViewProps) {
  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [content, setContent] = useState('')
  const [kind, setKind] = useState<CustomWardItem['kind']>('ward-pearl')
  const [setting, setSetting] = useState<ClinicalSetting>('med-surg')
  const [confirmReset, setConfirmReset] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const reviewItems = Object.entries(state.mastery)
    .filter(([, status]) => status === 'review')
    .map(([key]) => {
      const [type, id] = key.split(':')
      if (type === 'med' && MEDICATION_BY_ID[id]) {
        return { type: 'med' as const, id, label: MEDICATION_BY_ID[id].genericName, sub: MEDICATION_BY_ID[id].drugClass }
      }
      if (type === 'lab' && BLOOD_TEST_BY_ID[id]) {
        return {
          type: 'lab' as const,
          id,
          label: `${BLOOD_TEST_BY_ID[id].name} (${BLOOD_TEST_BY_ID[id].shortCode})`,
          sub: BLOOD_TEST_BY_ID[id].normalRangeText,
        }
      }
      return null
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  const confidentCount = Object.values(state.mastery).filter((s) => s === 'confident').length
  const completedCaseIds = Object.keys(state.completedCases)
  const personalNoteEntries = Object.entries(state.personalNotes)

  const abbrById = Object.fromEntries(MEDICAL_ABBREVIATIONS.map((a) => [a.id, a]))

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      toast.error('Please enter both a title and clinical note.')
      return
    }
    onAddCustomItem({
      kind,
      title: title.trim(),
      subtitle: subtitle.trim() || undefined,
      content: content.trim(),
      setting,
    })
    setTitle('')
    setSubtitle('')
    setContent('')
    toast.success('Custom ward note saved locally')
  }

  const handleDownloadBackup = () => {
    const json = onExportBackup()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `wardwise-au-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Downloaded WardWise AU JSON backup')
  }

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    const res = onImportBackup(text)
    if (res.ok) {
      toast.success('Backup imported successfully')
    } else {
      toast.error(res.error ?? 'Failed to import backup')
    }
    e.target.value = ''
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-[var(--text)] sm:text-2xl">
          Study Hub, Ward Notes &amp; Offline Backup
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          All bookmarks, mastery flags, quiz scores, and personal ward pearls stay privately on this
          device and work offline.
        </p>
      </div>

      {/* Actionable Progress Summary */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Needs Review Queue */}
        <section className="surface-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <RotateCcw className="h-4 w-4 text-[var(--warn)]" />
              <span>Needs Review Queue</span>
            </h2>
            <span className="font-mono-data text-xs text-[var(--text-subtle)]">
              {reviewItems.length} queued · {confidentCount} confident
            </span>
          </div>

          {reviewItems.length === 0 ? (
            <p className="mt-3 text-sm text-[var(--text-muted)]">
              No items flagged for review yet. Tap <strong>Needs Review</strong> on any medication
              or blood test card to build a focused revision queue.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-[var(--border)]">
              {reviewItems.map((item) => (
                <li key={`${item.type}-${item.id}`} className="py-2 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() =>
                      item.type === 'med'
                        ? onNavigateToMedication(item.id)
                        : onNavigateToLab(item.id)
                    }
                    className="flex w-full items-center justify-between gap-2 text-left hover:text-[var(--primary)]"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-[var(--text)]">
                        {item.label}
                      </div>
                      <div className="truncate text-xs text-[var(--text-subtle)]">{item.sub}</div>
                    </div>
                    <span className="shrink-0 rounded border border-[var(--warn-border)] bg-[var(--warn-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--warn)]">
                      Review
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Quiz Progress */}
        <section className="surface-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <ClipboardCheck className="h-4 w-4 text-[var(--primary)]" />
              <span>Blood Test Case Progress</span>
            </h2>
            <span className="font-mono-data text-xs font-semibold text-[var(--primary)]">
              {completedCaseIds.length} / {LAB_QUIZ_CASES.length} completed
            </span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--bg)]">
            <div
              className="h-full bg-[var(--primary)] transition-all"
              style={{
                width: `${Math.round((completedCaseIds.length / LAB_QUIZ_CASES.length) * 100)}%`,
              }}
            />
          </div>

          {completedCaseIds.length === 0 ? (
            <div className="mt-3 flex items-center justify-between gap-2">
              <p className="text-sm text-[var(--text-muted)]">
                Try your first bedside pathology scenario.
              </p>
              <button
                type="button"
                onClick={() => onNavigateToCase(LAB_QUIZ_CASES[0].id)}
                className="shrink-0 rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-medium text-white dark:text-slate-950"
              >
                Start Case 1
              </button>
            </div>
          ) : (
            <ul className="mt-3 max-h-48 divide-y divide-[var(--border)] overflow-y-auto">
              {LAB_QUIZ_CASES.filter((c) => state.completedCases[c.id]).map((c) => {
                const rec = state.completedCases[c.id]
                return (
                  <li key={c.id} className="py-2">
                    <button
                      type="button"
                      onClick={() => onNavigateToCase(c.id)}
                      className="flex w-full items-center justify-between gap-2 text-left text-xs hover:text-[var(--primary)]"
                    >
                      <span className="truncate font-medium text-[var(--text)]">{c.title}</span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono-data font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {rec.score}/{rec.total}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          {state.abbrQuizBest.total > 0 && (
            <div className="mt-3 border-t border-[var(--border)] pt-2.5 text-xs text-[var(--text-muted)]">
              Abbreviation Quiz Best:{' '}
              <span className="font-mono-data font-semibold text-[var(--text)]">
                {state.abbrQuizBest.correct}/{state.abbrQuizBest.total}
              </span>
            </div>
          )}
        </section>
      </div>

      {/* Saved Bookmarks */}
      <section className="surface-card p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
          <Bookmark className="h-4 w-4 text-[var(--primary)]" />
          <span>Bookmarked Reference Items</span>
        </h2>

        {state.bookmarkedMeds.length === 0 &&
        state.bookmarkedLabs.length === 0 &&
        state.bookmarkedAbbrs.length === 0 ? (
          <p className="mt-2.5 text-sm text-[var(--text-muted)]">
            No bookmarks saved yet. Bookmark high-yield drugs, blood tests, or abbreviations you see
            frequently on your current ward rotation.
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {state.bookmarkedMeds.map((id) => {
              const med = MEDICATION_BY_ID[id]
              if (!med) return null
              return (
                <button
                  key={`bm-med-${id}`}
                  type="button"
                  onClick={() => onNavigateToMedication(id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
                >
                  <Pill className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span>{med.genericName}</span>
                </button>
              )
            })}
            {state.bookmarkedLabs.map((id) => {
              const lab = BLOOD_TEST_BY_ID[id]
              if (!lab) return null
              return (
                <button
                  key={`bm-lab-${id}`}
                  type="button"
                  onClick={() => onNavigateToLab(id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
                >
                  <FlaskConical className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span>
                    {lab.name} ({lab.shortCode})
                  </span>
                </button>
              )
            })}
            {state.bookmarkedAbbrs.map((id) => {
              const abbr = abbrById[id]
              if (!abbr) return null
              return (
                <button
                  key={`bm-abbr-${id}`}
                  type="button"
                  onClick={() => onNavigateToAbbreviation(id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
                >
                  <BookA className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span className="font-mono-data font-semibold">{abbr.abbr}</span>
                </button>
              )
            })}
          </div>
        )}
      </section>

      {/* Personal Notes Attached to Meds / Labs */}
      {personalNoteEntries.length > 0 && (
        <section className="surface-card p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
            <StickyNote className="h-4 w-4 text-[var(--primary)]" />
            <span>Your Notes on Meds &amp; Blood Tests ({personalNoteEntries.length})</span>
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            {personalNoteEntries.map(([key, text]) => {
              const [type, id] = key.split(':')
              const label =
                type === 'med'
                  ? MEDICATION_BY_ID[id]?.genericName
                  : type === 'lab'
                    ? BLOOD_TEST_BY_ID[id]?.name
                    : key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    type === 'med' ? onNavigateToMedication(id) : onNavigateToLab(id)
                  }
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3 text-left hover:border-[var(--primary)]"
                >
                  <div className="text-xs font-semibold text-[var(--primary)]">{label}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">{text}</p>
                </button>
              )
            })}
          </div>
        </section>
      )}

      {/* Custom Ward Pearls / Local Hospital Abbreviations */}
      <section className="surface-card p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
          <Plus className="h-4 w-4 text-[var(--primary)]" />
          <span>Add Custom Ward Pearl, Local Abbreviation, or Drug Note</span>
        </h2>

        <form onSubmit={handleAddCustom} className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="custom-kind"
              className="mb-1 block text-xs font-medium text-[var(--text-muted)]"
            >
              Type
            </label>
            <select
              id="custom-kind"
              value={kind}
              onChange={(e) => setKind(e.target.value as CustomWardItem['kind'])}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-sm text-[var(--text)]"
            >
              <option value="ward-pearl">Ward Pearl / Clinical Tip</option>
              <option value="medication">Extra Medication Note</option>
              <option value="abbreviation">Local Hospital Abbreviation</option>
              <option value="lab">Pathology Note</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="custom-setting"
              className="mb-1 block text-xs font-medium text-[var(--text-muted)]"
            >
              Clinical Setting
            </label>
            <select
              id="custom-setting"
              value={setting}
              onChange={(e) => setSetting(e.target.value as ClinicalSetting)}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-sm text-[var(--text)]"
            >
              {(Object.keys(SETTING_LABELS) as ClinicalSetting[]).map((s) => (
                <option key={s} value={s}>
                  {SETTING_LABELS[s]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="custom-title"
              className="mb-1 block text-xs font-medium text-[var(--text-muted)]"
            >
              Title / Term
            </label>
            <input
              id="custom-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., IV Iron (Ferinject) protocol or Local Abbr"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </div>

          <div>
            <label
              htmlFor="custom-subtitle"
              className="mb-1 block text-xs font-medium text-[var(--text-muted)]"
            >
              Short Subtitle (optional)
            </label>
            <input
              id="custom-subtitle"
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g., Ward 6B Spinal / Infuse over 15 min"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="custom-content"
              className="mb-1 block text-xs font-medium text-[var(--text-muted)]"
            >
              Clinical Details
            </label>
            <textarea
              id="custom-content"
              rows={2}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write what to check, monitor, or escalate..."
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-sm text-[var(--text)]"
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
            >
              <Plus className="h-4 w-4" />
              <span>Save Custom Entry</span>
            </button>
          </div>
        </form>

        {state.customItems.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-4 md:grid-cols-2">
            {state.customItems.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-medium uppercase text-[var(--text-subtle)]">
                        {item.kind}
                      </span>
                      <span className="text-[11px] text-[var(--text-subtle)]">
                        {SETTING_LABELS[item.setting]}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[var(--text)]">{item.title}</div>
                    {item.subtitle && (
                      <div className="font-mono-data text-xs text-[var(--text-subtle)]">
                        {item.subtitle}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteCustomItem(item.id)
                      toast.info('Removed custom entry')
                    }}
                    className="rounded p-1 text-[var(--text-subtle)] hover:text-[var(--accent)]"
                    aria-label={`Delete ${item.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Backup, Export & Phone Install */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="surface-card space-y-3 p-5">
          <h2 className="text-sm font-semibold text-[var(--text)]">
            Local Data Backup &amp; Device Transfer
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            Export your bookmarks, personal ward notes, and quiz progress as a JSON file to keep a
            backup or transfer between your phone and laptop.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON Backup</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Import JSON Backup</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>

          <div className="border-t border-[var(--border)] pt-3">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-xs font-medium text-[var(--accent)] hover:underline"
              >
                Reset local progress &amp; bookmarks
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[var(--text-muted)]">Clear all local study data?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress()
                    setConfirmReset(false)
                    toast.info('Local study progress reset')
                  }}
                  className="rounded-md bg-[var(--accent)] px-2.5 py-1 font-medium text-white"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-md border border-[var(--border)] px-2.5 py-1 text-[var(--text-muted)]"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="surface-card space-y-2.5 p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
            <Smartphone className="h-4 w-4 text-[var(--primary)]" />
            <span>Install on Phone for Offline Ward Study (PWA)</span>
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            WardWise AU caches all medications, blood test ranges, clinical cases, and abbreviations
            on your device so it opens instantly even with poor hospital reception:
          </p>
          <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--text-muted)]">
            <li>
              <strong className="text-[var(--text)]">iPhone (Safari):</strong> Tap Share →{' '}
              <em>Add to Home Screen</em>.
            </li>
            <li>
              <strong className="text-[var(--text)]">Android (Chrome):</strong> Tap menu (⋮) →{' '}
              <em>Install app</em> or <em>Add to Home screen</em>.
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}
