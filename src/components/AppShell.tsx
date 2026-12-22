import type { ReactNode } from 'react'
import {
  BookA,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  Moon,
  Pill,
  Search,
  Sun,
} from 'lucide-react'
import type { AppSection } from '../types/clinical'

interface AppShellProps {
  activeSection: AppSection
  onChangeSection: (section: AppSection) => void
  onOpenSearch: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  completedLessonsCount: number
  totalLessonsCount: number
  completedCaseCount: number
  totalCaseCount: number
  children: ReactNode
}

interface NavItem {
  id: AppSection
  label: string
  shortLabel: string
  icon: typeof Pill
}

const NAV_ITEMS: NavItem[] = [
  { id: 'learn', label: 'Learn', shortLabel: 'Learn', icon: BookOpen },
  { id: 'medications', label: 'Medications', shortLabel: 'Meds', icon: Pill },
  { id: 'labs', label: 'Blood Tests', shortLabel: 'Labs', icon: FlaskConical },
  { id: 'quiz', label: 'Lab Quiz', shortLabel: 'Quiz', icon: ClipboardCheck },
  { id: 'abbreviations', label: 'Abbreviations', shortLabel: 'Abbr', icon: BookA },
  { id: 'study-hub', label: 'Notes & Saved', shortLabel: 'Saved', icon: Bookmark },
]

export function AppShell({
  activeSection,
  onChangeSection,
  onOpenSearch,
  theme,
  onToggleTheme,
  completedLessonsCount,
  totalLessonsCount,
  completedCaseCount,
  totalCaseCount,
  children,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      {/* Clean White Top Header matching Patch & Pixel Anatomy Map */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Brand */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => onChangeSection('learn')}
              className="flex items-center gap-2 text-left"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--primary)] font-mono-data text-sm font-bold text-white dark:text-slate-950">
                +
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold tracking-tight text-[var(--text)]">
                  WardWise AU
                </span>
                <span className="hidden text-[11px] font-medium text-[var(--primary)] sm:block">
                  Nursing Clinical Guide
                </span>
              </span>
            </button>
          </div>

          {/* Center: Desktop Underline Tabs */}
          <nav
            className="hidden h-full items-stretch gap-1 lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              const progressHint =
                item.id === 'learn' && completedLessonsCount > 0
                  ? `${completedLessonsCount}/${totalLessonsCount}`
                  : item.id === 'quiz' && completedCaseCount > 0
                    ? `${completedCaseCount}/${totalCaseCount}`
                    : null

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeSection(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex items-center gap-1.5 border-b-2 px-3 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'border-[var(--primary)] text-[var(--primary)]'
                      : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {progressHint && (
                    <span className="font-mono-data text-[11px] text-[var(--text-subtle)]">
                      {progressHint}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>

          {/* Right: Search & Optional Night Shift Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-subtle)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:w-52 sm:justify-between"
              aria-label="Search medications, labs, and abbreviations"
            >
              <span className="flex items-center gap-1.5">
                <Search className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Search guide...</span>
                <span className="sm:hidden">Search</span>
              </span>
              <kbd className="hidden rounded border border-[var(--border)] bg-[var(--surface)] px-1 font-mono-data text-[10px] sm:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to night shift dark theme'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:py-7 lg:pb-10">
        {children}
      </main>

      {/* Slim Clinical Disclaimer Footer matching Anatomy Map */}
      <footer className="hidden border-t border-[var(--border)] bg-[var(--surface)] px-6 py-2.5 text-[11px] text-[var(--text-subtle)] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <span>
            <strong className="font-semibold text-[var(--text-muted)]">
              Educational reference only.
            </strong>{' '}
            Verify doses, contraindications, and local protocols against eMIMS, AMH, AIDH, and
            hospital clinical guidelines.
          </span>
          <span className="shrink-0 font-mono-data">Australian SI Units · ACSQHC Standards</span>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="safe-pb fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--surface)] lg:hidden"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-6">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeSection(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[10px] font-medium transition-colors ${
                  isActive ? 'text-[var(--primary)]' : 'text-[var(--text-subtle)]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="h-4 w-4" />
                <span>{item.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
