import type { ReactNode } from 'react'
import {
  ArrowLeft,
  BookA,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  Home,
  Moon,
  Pill,
  Search,
  Sun,
} from 'lucide-react'
import type { AppSection } from '../types/clinical'
import { SECTION_TONES } from '../utils/themeTones'

interface AppShellProps {
  activeSection: AppSection
  onChangeSection: (section: AppSection) => void
  onOpenSearch: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  children: ReactNode
}

interface NavItem {
  id: AppSection
  label: string
  shortLabel: string
  icon: typeof Home
}

const DESKTOP_NAV: NavItem[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', icon: Home },
  { id: 'learn', label: 'Learn', shortLabel: 'Learn', icon: BookOpen },
  { id: 'medications', label: 'Medications', shortLabel: 'Meds', icon: Pill },
  { id: 'labs', label: 'Blood Tests', shortLabel: 'Labs', icon: FlaskConical },
  { id: 'quiz', label: 'Lab Quiz', shortLabel: 'Quiz', icon: ClipboardCheck },
  { id: 'abbreviations', label: 'Abbreviations', shortLabel: 'Abbr', icon: BookA },
  { id: 'study-hub', label: 'Saved', shortLabel: 'Saved', icon: Bookmark },
]

const MOBILE_NAV: NavItem[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', icon: Home },
  { id: 'learn', label: 'Learn', shortLabel: 'Learn', icon: BookOpen },
  { id: 'medications', label: 'Medications', shortLabel: 'Meds', icon: Pill },
  { id: 'labs', label: 'Blood Tests', shortLabel: 'Labs', icon: FlaskConical },
  { id: 'quiz', label: 'Lab Quiz', shortLabel: 'Quiz', icon: ClipboardCheck },
]

export function AppShell({
  activeSection,
  onChangeSection,
  onOpenSearch,
  theme,
  onToggleTheme,
  children,
}: AppShellProps) {
  const activeTone = SECTION_TONES[activeSection]

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      {/* Crisp White Top Bar with subtle active section accent strip */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Brand / Home Link */}
          <div className="flex shrink-0 items-center gap-2.5">
            {activeSection !== 'home' && (
              <button
                type="button"
                onClick={() => onChangeSection('home')}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-subtle)] lg:hidden"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Home</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onChangeSection('home')}
              className="flex items-center gap-2.5 text-left"
              aria-label="Go to WardWise AU Home"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-mono-data text-base font-bold text-teal-300 dark:bg-teal-500 dark:text-slate-950">
                +
              </span>
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold tracking-tight text-[var(--text)]">
                  WardWise AU
                </span>
                <span className={`hidden text-[11px] font-semibold sm:block ${activeTone.text}`}>
                  Australian Nursing Guide
                </span>
              </span>
            </button>
          </div>

          {/* Center: Section-Toned Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {DESKTOP_NAV.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              const tone = SECTION_TONES[item.id]
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeSection(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? `${tone.navActive} font-semibold`
                      : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Right: Quick Search & Night Shift Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeSection('abbreviations')}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium lg:hidden ${
                activeSection === 'abbreviations'
                  ? SECTION_TONES.abbreviations.badge
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
              }`}
            >
              <BookA className="h-3.5 w-3.5" />
              <span>Abbr</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              aria-label="Open quick search"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to night shift dark theme'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:py-8 lg:pb-12">
        {children}
      </main>

      {/* Slim Footer */}
      <footer className="hidden border-t border-[var(--border)] bg-[var(--surface)] px-6 py-2.5 text-xs text-[var(--text-subtle)] lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <span>
            <strong className="font-semibold text-[var(--text-muted)]">
              Educational reference only.
            </strong>{' '}
            Always verify doses and protocols against eMIMS, AMH, AIDH, and local hospital policy.
          </span>
          <span className="shrink-0 font-mono-data">Australian SI Units · ACSQHC Standards</span>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar with Section Tones */}
      <nav
        className="safe-pb fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--surface)] lg:hidden"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5">
          {MOBILE_NAV.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            const tone = SECTION_TONES[item.id]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeSection(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                  isActive ? `${tone.mobileActive} font-semibold` : 'text-[var(--text-subtle)]'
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
