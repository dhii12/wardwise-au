import type { ReactNode } from 'react'
import {
  BookA,
  BookmarkCheck,
  ClipboardCheck,
  FlaskConical,
  Moon,
  Pill,
  Search,
  ShieldAlert,
  Sun,
} from 'lucide-react'
import type { AppSection } from '../types/clinical'

interface AppShellProps {
  activeSection: AppSection
  onChangeSection: (section: AppSection) => void
  onOpenSearch: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  bookmarkCount: number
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
  { id: 'medications', label: 'Medications', shortLabel: 'Meds', icon: Pill },
  { id: 'labs', label: 'Blood Tests', shortLabel: 'Labs', icon: FlaskConical },
  { id: 'quiz', label: 'Lab Case Quizzes', shortLabel: 'Quiz', icon: ClipboardCheck },
  { id: 'abbreviations', label: 'Abbreviations', shortLabel: 'Abbr', icon: BookA },
  { id: 'study-hub', label: 'Study Hub & Notes', shortLabel: 'Study', icon: BookmarkCheck },
]

export function AppShell({
  activeSection,
  onChangeSection,
  onOpenSearch,
  theme,
  onToggleTheme,
  bookmarkCount,
  completedCaseCount,
  totalCaseCount,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Desktop Fixed Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-[var(--border)] bg-[var(--surface)] lg:flex">
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-5 py-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--primary)] text-white dark:text-slate-950">
            <span className="font-mono-data text-sm font-bold">+</span>
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold tracking-tight text-[var(--text)]">
              WardWise AU
            </div>
            <div className="text-xs text-[var(--text-subtle)]">AU Nursing Reference</div>
          </div>
        </div>

        <div className="p-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex w-full items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-left text-sm text-[var(--text-subtle)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <span className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              <span>Quick search...</span>
            </span>
            <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono-data text-[10px] text-[var(--text-subtle)]">
              Ctrl K
            </kbd>
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            const countText =
              item.id === 'quiz' && completedCaseCount > 0
                ? `${completedCaseCount}/${totalCaseCount}`
                : item.id === 'study-hub' && bookmarkCount > 0
                  ? `${bookmarkCount}`
                  : null

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeSection(item.id)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--primary-soft)] text-[var(--primary)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg)] hover:text-[var(--text)]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {countText && (
                  <span className="font-mono-data text-xs text-[var(--text-subtle)]">
                    {countText}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="space-y-3 border-t border-[var(--border)] p-4">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex w-full items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
          >
            <span className="flex items-center gap-2">
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span>{theme === 'dark' ? 'Day Shift Theme' : 'Night Shift Theme'}</span>
            </span>
            <span className="font-mono-data text-[10px] uppercase text-[var(--text-subtle)]">
              {theme}
            </span>
          </button>

          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-2.5 text-[11px] leading-relaxed text-[var(--text-subtle)]">
            <div className="mb-1 flex items-center gap-1.5 font-semibold text-[var(--text-muted)]">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
              <span>Educational Use Only</span>
            </div>
            Verify doses, contraindications, and local protocols against eMIMS, AMH, AIDH, and
            hospital clinical guidelines.
          </div>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--primary)] text-white dark:text-slate-950">
            <span className="font-mono-data text-xs font-bold">+</span>
          </div>
          <span className="text-sm font-semibold tracking-tight text-[var(--text)]">
            WardWise AU
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)]"
            aria-label="Open global search"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-1.5 text-[var(--text-muted)]"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="min-h-screen pb-24 lg:ml-[252px] lg:pb-10">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
          {children}

          <footer className="mt-10 border-t border-[var(--border)] pt-4 text-xs leading-relaxed text-[var(--text-subtle)] lg:hidden">
            <strong className="font-medium text-[var(--text-muted)]">Educational reference only:</strong>{' '}
            Australian SI units &amp; ACSQHC standards. Always verify clinical decisions against
            eMIMS, AMH, AIDH, and local hospital policy.
          </footer>
        </div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="safe-pb fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--surface)] lg:hidden"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeSection(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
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
