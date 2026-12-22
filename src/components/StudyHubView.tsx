import { useRef, useState } from 'react'
import {
  Bell,
  BookA,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Download,
  Eye,
  EyeOff,
  FlaskConical,
  Pill,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react'
import { toast } from 'sonner'
import { CURRICULUM_LESSONS } from '../data/curriculum'
import { LAB_QUIZ_CASES } from '../data/labQuizCases'
import { BLOOD_TEST_BY_ID } from '../data/labs'
import { LEGAL_METADATA } from '../data/legalAndSources'
import type {
  ClinicalSetting,
  CustomWardItem,
  MedicalAbbreviation,
  Medication,
  StudyReminderSettings,
  UserStudyState,
} from '../types/clinical'
import { SETTING_LABELS } from '../types/clinical'
import {
  cancelDailyStudyReminder,
  hapticSuccess,
  hapticTap,
  isNativePlatform,
  scheduleDailyStudyReminder,
  shareStudyText,
} from '../utils/nativeBridge'
import { PageGuideButton } from './PageGuideButton'
import { PixelBookmarkStar } from './PixelIcons'

interface StudyHubViewProps {
  state: UserStudyState
  allMedications: Medication[]
  allAbbreviations: MedicalAbbreviation[]
  onNavigateToLesson: (id: string) => void
  onNavigateToMedication: (id: string) => void
  onNavigateToLab: (id: string) => void
  onNavigateToCase: (id: string) => void
  onNavigateToAbbreviation: (id: string) => void
  onAddCustomItem: (item: Omit<CustomWardItem, 'id' | 'createdAt'>) => void
  onDeleteCustomItem: (id: string) => void
  onUnhideMedication: (id: string) => void
  onRestoreAllHiddenMedications: () => void
  onUnhideAbbreviation: (id: string) => void
  onRestoreAllHiddenAbbreviations: () => void
  onExportBackup: () => string
  onImportBackup: (raw: string) => { ok: boolean; error?: string }
  onResetProgress: () => void
  onUpdateStudyReminder: (settings: StudyReminderSettings) => void
  onOpenLegal: () => void
  onOpenQuickTour: () => void
  onOpenPageGuide: () => void
  pageGuideUnseen?: boolean
}

export function StudyHubView({
  state,
  allMedications,
  allAbbreviations,
  onNavigateToLesson,
  onNavigateToMedication,
  onNavigateToLab,
  onNavigateToCase,
  onNavigateToAbbreviation,
  onAddCustomItem,
  onDeleteCustomItem,
  onUnhideMedication,
  onRestoreAllHiddenMedications,
  onUnhideAbbreviation,
  onRestoreAllHiddenAbbreviations,
  onExportBackup,
  onImportBackup,
  onResetProgress,
  onUpdateStudyReminder,
  onOpenLegal,
  onOpenQuickTour,
  onOpenPageGuide,
  pageGuideUnseen,
}: StudyHubViewProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [setting, setSetting] = useState<ClinicalSetting>('med-surg')
  const [confirmReset, setConfirmReset] = useState(false)
  const reminder = state.studyReminder ?? { enabled: false, hour: 19, minute: 30 }
  const reminderTimeValue = `${String(reminder.hour).padStart(2, '0')}:${String(reminder.minute).padStart(2, '0')}`
  const fileInputRef = useRef<HTMLInputElement>(null)

  const medById = Object.fromEntries(allMedications.map((m) => [m.id, m]))
  const abbrById = Object.fromEntries(allAbbreviations.map((a) => [a.id, a]))
  const hiddenMeds = state.hiddenMedIds.map((id) => medById[id]).filter((m): m is Medication => Boolean(m))
  const hiddenAbbrs = state.hiddenAbbrIds
    .map((id) => abbrById[id])
    .filter((a): a is MedicalAbbreviation => Boolean(a))

  const reviewItems = Object.entries(state.mastery)
    .filter(([, status]) => status === 'review')
    .map(([key]) => {
      const [type, id] = key.split(':')
      if (type === 'med' && medById[id]) {
        return {
          type: 'med' as const,
          id,
          label: medById[id].genericName,
          sub: medById[id].drugClass,
        }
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

  const personalNoteEntries = Object.entries(state.personalNotes)
  const nextIncompleteLesson =
    CURRICULUM_LESSONS.find((l) => !state.completedLessons.includes(l.id)) ?? CURRICULUM_LESSONS[0]

  const handleAddPearl = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      toast.error('Please enter both a title and clinical pearl.')
      return
    }
    onAddCustomItem({
      kind: 'ward-pearl',
      title: title.trim(),
      content: content.trim(),
      setting,
    })
    setTitle('')
    setContent('')
    toast.success('Ward pearl saved locally')
  }

  const handleDownloadBackup = () => {
    void hapticTap('light')
    const json = onExportBackup()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `wardwise-au-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Downloaded JSON backup')
  }

  const handleShareBackup = async () => {
    void hapticTap('light')
    const json = onExportBackup()
    const res = await shareStudyText({
      title: `WardWise AU Study Backup (${new Date().toISOString().slice(0, 10)})`,
      text: json,
      dialogTitle: 'Share or Save WardWise AU Backup',
    })
    if (res === 'copied') {
      toast.success('JSON backup copied to clipboard')
    } else if (res === 'shared') {
      toast.success('Opened share sheet')
    }
  }

  const handleToggleReminder = async () => {
    void hapticTap('medium')
    if (reminder.enabled) {
      await cancelDailyStudyReminder()
      onUpdateStudyReminder({ ...reminder, enabled: false })
      toast.info('Daily study reminder turned off')
      return
    }
    if (!isNativePlatform()) {
      onUpdateStudyReminder({ ...reminder, enabled: true })
      toast.info('Preference saved — native reminders trigger automatically in the iOS/Android app')
      return
    }
    const result = await scheduleDailyStudyReminder(reminder.hour, reminder.minute)
    if (result.ok) {
      void hapticSuccess()
      onUpdateStudyReminder({ ...reminder, enabled: true })
      toast.success(result.message)
    } else {
      toast.error(result.message)
    }
  }

  const handleChangeReminderTime = async (value: string) => {
    const [hh, mm] = value.split(':').map(Number)
    if (Number.isNaN(hh) || Number.isNaN(mm)) return
    const next = { ...reminder, hour: hh, minute: mm }
    onUpdateStudyReminder(next)
    if (next.enabled && isNativePlatform()) {
      const result = await scheduleDailyStudyReminder(hh, mm)
      if (result.ok) toast.success(result.message)
    }
  }

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    const res = onImportBackup(text)
    if (res.ok) toast.success('Backup restored')
    else toast.error(res.error ?? 'Import failed')
    e.target.value = ''
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3.5 border-b border-[var(--border)] pb-4">
        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-sky-200 bg-sky-50 dark:border-sky-800 dark:bg-sky-950/60 sm:inline-flex">
          <PixelBookmarkStar size={30} />
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text)]">
              My Saved Notes &amp; Offline Backup
            </h1>
            <PageGuideButton
              section="study-hub"
              isUnseen={pageGuideUnseen}
              onClick={onOpenPageGuide}
            />
          </div>
          <p className="mt-1 text-[15px] text-[var(--text-muted)]">
            Stored privately on this device. Export a JSON backup anytime to transfer bookmarks,
            custom medications, and abbreviations between devices.
          </p>
        </div>
      </div>

      {/* Progress & Review Two-Column */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="clinical-sheet space-y-4 border-t-[3px] border-t-indigo-600 p-5 dark:border-t-indigo-400">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <BookOpen className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span>Course &amp; Quiz Progress</span>
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Guided Learn Course</span>
              <span className="font-mono-data font-semibold text-[var(--text)]">
                {state.completedLessons.length}/{CURRICULUM_LESSONS.length} lessons
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Lab Clinical Cases</span>
              <span className="font-mono-data font-semibold text-[var(--text)]">
                {Object.keys(state.completedCases).length}/{LAB_QUIZ_CASES.length} cases
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Hard Abbreviation Quiz Best</span>
              <span className="font-mono-data font-semibold text-[var(--text)]">
                {state.abbrQuizBest.total > 0
                  ? `${state.abbrQuizBest.correct}/${state.abbrQuizBest.total}`
                  : 'Not attempted'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-muted)]">Custom Terms Added</span>
              <span className="font-mono-data font-semibold text-[var(--text)]">
                {state.customMedications.length} meds · {state.customAbbreviations.length} abbrs
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-3">
            <button
              type="button"
              onClick={() => onNavigateToLesson(nextIncompleteLesson.id)}
              className="rounded-md bg-[var(--primary)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
            >
              Continue Lesson {nextIncompleteLesson.lessonNumber}
            </button>
            <button
              type="button"
              onClick={() => onNavigateToCase(LAB_QUIZ_CASES[0].id)}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
            >
              <ClipboardCheck className="h-3.5 w-3.5 text-[var(--primary)]" />
              <span>Open Lab Quiz</span>
            </button>
          </div>
        </section>

        <section className="clinical-sheet border-t-[3px] border-t-amber-500 p-5 dark:border-t-amber-400">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <RotateCcw className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span>Needs Review Queue</span>
            </h2>
            <span className="font-mono-data text-xs text-[var(--text-subtle)]">
              {reviewItems.length} items
            </span>
          </div>

          {reviewItems.length === 0 ? (
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
              Nothing flagged for review yet. Tap <strong>Needs Review</strong> on any medication or
              blood test to build a focused pre-shift revision list.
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
                    <span className="shrink-0 text-xs font-medium text-[var(--warn)]">Review</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Bookmarks */}
      <section className="clinical-sheet border-t-[3px] border-t-sky-600 p-5 dark:border-t-sky-400">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
          <Bookmark className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          <span>Bookmarked Reference Entries</span>
        </h2>

        {state.bookmarkedMeds.length === 0 &&
        state.bookmarkedLabs.length === 0 &&
        state.bookmarkedAbbrs.length === 0 ? (
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Bookmark medications, blood tests, or hospital abbreviations to keep quick links here.
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {state.bookmarkedMeds.map((id) => {
              const med = medById[id]
              if (!med) return null
              return (
                <button
                  key={`bm-med-${id}`}
                  type="button"
                  onClick={() => onNavigateToMedication(id)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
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
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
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
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
                >
                  <BookA className="h-3.5 w-3.5 text-[var(--primary)]" />
                  <span className="font-mono-data font-semibold">{abbr.abbr}</span>
                </button>
              )
            })}
          </div>
        )}

        {personalNoteEntries.length > 0 && (
          <div className="mt-5 border-t border-[var(--border)] pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-subtle)]">
              Attached Ward Notes ({personalNoteEntries.length})
            </h3>
            <div className="mt-2 divide-y divide-[var(--border)]">
              {personalNoteEntries.map(([key, text]) => {
                const [type, id] = key.split(':')
                const label =
                  type === 'med'
                    ? medById[id]?.genericName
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
                    className="block w-full py-2 text-left hover:text-[var(--primary)]"
                  >
                    <div className="text-xs font-semibold text-[var(--primary)]">{label}</div>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{text}</p>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </section>

      {/* General Ward Pearls */}
      <section className="clinical-sheet space-y-4 border-t-[3px] border-t-teal-600 p-5 dark:border-t-teal-400">
        <div>
          <h2 className="text-sm font-semibold text-[var(--text)]">General Ward Pearls</h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Tip: To add new medications or abbreviations directly into the searchable guides, use
            the <strong>Quick Add</strong> button on the Medications or Abbreviations tab.
          </p>
        </div>

        <form onSubmit={handleAddPearl} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="pearl-title" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Title
            </label>
            <input
              id="pearl-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Ward 4B IV Iron Dilution"
              className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
            />
          </div>

          <div>
            <label htmlFor="pearl-setting" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Setting
            </label>
            <select
              id="pearl-setting"
              value={setting}
              onChange={(e) => setSetting(e.target.value as ClinicalSetting)}
              className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--text)]"
            >
              {(Object.keys(SETTING_LABELS) as ClinicalSetting[]).map((s) => (
                <option key={s} value={s}>
                  {SETTING_LABELS[s]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[var(--primary)] px-3 py-1.5 text-sm font-medium text-white hover:bg-[var(--primary-hover)] dark:text-slate-950"
            >
              <Plus className="h-4 w-4" />
              <span>Save Pearl</span>
            </button>
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="pearl-body" className="mb-1 block text-xs font-medium text-[var(--text-muted)]">
              Clinical Note
            </label>
            <textarea
              id="pearl-body"
              rows={2}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write local ward protocol reminders, smart-pump tips, or handover checklists..."
              className="w-full rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--text)]"
            />
          </div>
        </form>

        {state.customItems.length > 0 && (
          <div className="divide-y divide-[var(--border)] border-t border-[var(--border)] pt-2">
            {state.customItems.map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-3 py-3">
                <div>
                  <div className="text-sm font-semibold text-[var(--text)]">
                    {item.title}{' '}
                    <span className="font-normal text-xs text-[var(--text-subtle)]">
                      · {SETTING_LABELS[item.setting]}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.content}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteCustomItem(item.id)
                    toast.info('Removed note')
                  }}
                  className="rounded p-1 text-[var(--text-subtle)] hover:text-[var(--accent)]"
                  aria-label={`Delete ${item.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Hidden Medications & Abbreviations Manager */}
      {(hiddenMeds.length > 0 || hiddenAbbrs.length > 0) && (
        <section className="clinical-sheet space-y-4 border-t-[3px] border-t-amber-500 p-5 dark:border-t-amber-400">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                <EyeOff className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>
                  Hidden Items ({hiddenMeds.length} meds · {hiddenAbbrs.length} abbrs)
                </span>
              </h2>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                Hidden items are removed from your browse lists, search, flashcards, and quizzes. Tap
                any chip below to restore it.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {hiddenMeds.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onRestoreAllHiddenMedications()
                    toast.success('Restored all hidden medications')
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Restore All Meds</span>
                </button>
              )}
              {hiddenAbbrs.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    onRestoreAllHiddenAbbreviations()
                    toast.success('Restored all hidden abbreviations')
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Restore All Abbrs</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {hiddenMeds.map((m) => (
              <button
                key={`hm-${m.id}`}
                type="button"
                onClick={() => {
                  onUnhideMedication(m.id)
                  toast.success(`Restored ${m.genericName}`)
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <Eye className="h-3.5 w-3.5 text-[var(--primary)]" />
                <span>{m.genericName}</span>
                <span className="text-[10px] text-[var(--text-subtle)]">Med</span>
              </button>
            ))}
            {hiddenAbbrs.map((a) => (
              <button
                key={`ha-${a.id}`}
                type="button"
                onClick={() => {
                  onUnhideAbbreviation(a.id)
                  toast.success(`Restored ${a.abbr}`)
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <Eye className="h-3.5 w-3.5 text-[var(--primary)]" />
                <span className="font-mono-data font-semibold">{a.abbr}</span>
                <span className="text-[10px] text-[var(--text-subtle)]">Abbr</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Backup & Reset */}
      <section className="clinical-sheet flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-semibold text-[var(--text)]">JSON Backup &amp; Sync</h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            Includes all completed lessons, quiz scores, bookmarks, personal notes, custom
            medications, and custom abbreviations.
          </p>
        </div>

            <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void handleShareBackup()}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share Backup</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--primary)]"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Import JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent-soft)]"
            >
              Reset
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onResetProgress()
                setConfirmReset(false)
                toast.info('Local study data reset')
              }}
              className="inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Confirm Reset</span>
            </button>
          )}
        </div>
      </section>

      {/* Native Daily Study Reminder + Legal & Sources Row */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="clinical-sheet flex flex-col justify-between gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
                <Bell className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>Daily Study Reminder (On-Device)</span>
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                Schedule a gentle local reminder on iOS &amp; Android to keep your pharmacology and
                SI lab review streak active — zero push servers used.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
              <span>Reminder Time:</span>
              <input
                type="time"
                value={reminderTimeValue}
                onChange={(e) => void handleChangeReminderTime(e.target.value)}
                className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono-data text-xs text-[var(--text)]"
              />
            </label>

            <button
              type="button"
              onClick={() => void handleToggleReminder()}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                reminder.enabled
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] dark:text-slate-950'
              }`}
            >
              {reminder.enabled ? 'Reminder On — Turn Off' : 'Enable Daily Reminder'}
            </button>
          </div>
        </section>

        <section className="clinical-sheet flex flex-col justify-between gap-3 p-5">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[var(--text)]">
              <ShieldCheck className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              <span>Sources, Legal Disclaimer &amp; Privacy</span>
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
              View official Australian citations (TGA PI, ACSQHC, RCPA Manual, Australian
              Prescriber), trademark notice, privacy policy, or flag content for review.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
            <span className="font-mono-data text-[11px] text-[var(--text-subtle)]">
              {LEGAL_METADATA.contentEdition} · {LEGAL_METADATA.lastReviewedLabel}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenQuickTour}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Replay Quick Tour</span>
              </button>
              <button
                type="button"
                onClick={onOpenLegal}
                className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300"
              >
                Open Legal &amp; Sources
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
