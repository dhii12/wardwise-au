import type { ReactNode } from 'react'
import { ArrowLeft, HelpCircle, Search, ShieldCheck } from 'lucide-react'
import type { AppSection } from '../types/clinical'
import { hapticSelection } from '../utils/nativeBridge'
import { SECTION_TONES } from '../utils/themeTones'
import {
  PixelBook,
  PixelBookmarkStar,
  PixelClipboard,
  PixelHome,
  PixelMoon,
  PixelNurseHeart,
  PixelPill,
  PixelSpeechBubble,
  PixelSun,
  PixelTestTube,
} from './PixelIcons'

interface AppShellProps {
  activeSection: AppSection
  onChangeSection: (section: AppSection) => void
  onOpenSearch: () => void
  onOpenTutorial: () => void
  onOpenLegal: () => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  children: ReactNode
}

interface NavItem {
  id: AppSection
  label: string
  shortLabel: string
  renderIcon: (size: number) => ReactNode
}

const DESKTOP_NAV: NavItem[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home', renderIcon: (s) => <PixelHome size={s} /> },
  { id: 'learn', label: 'Learn', shortLabel: 'Learn', renderIcon: (s) => <PixelBook size={s} /> },
  {
    id: 'medications',
    label: 'Meds',
    shortLabel: 'Meds',
    renderIcon: (s) => <PixelPill size={s} />,
  },
  {
    id: 'labs',
    label: 'Blood Tests',
    shortLabel: 'Labs',
    renderIcon: (s) => <PixelTestTube size={s} />,
  },
  {
    id: 'quiz',
    label: 'Lab Quiz',
    shortLabel: 'Quiz',
    renderIcon: (s) => <PixelClipboard size={s} />,
  },
  {
    id: 'abbreviations',
    label: 'Abbr',
    shortLabel: 'Abbr',
    renderIcon: (s) => <PixelSpeechBubble size={s} />,
  },
  {
    id: 'study-hub',
    label: 'Saved',
    shortLabel: 'Saved',
    renderIcon: (s) => <PixelBookmarkStar size={s} />,
  },
]

const MOBILE_NAV: NavItem[] = DESKTOP_NAV.slice(0, 5)

export function AppShell({
  activeSection,
  onChangeSection,
  onOpenSearch,
  onOpenTutorial,
  onOpenLegal,
  theme,
  onToggleTheme,
  children,
}: AppShellProps) {
  const activeTone = SECTION_TONES[activeSection]

  const handleNav = (next: AppSection) => {
    void hapticSelection()
    onChangeSection(next)
  }

  return (
    <div className="flex min-h-screen flex-col text-[var(--text)]">
      {/* Warm Cozy Top Bar with iOS Safe Area */}
      <header className="safe-pt sticky top-0 z-30 border-b-[1.5px] border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Mascot Brand / Mobile Back */}
          <div className="flex shrink-0 items-center gap-2.5">
            {activeSection !== 'home' && (
              <button
                type="button"
                onClick={() => handleNav('home')}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] hover:bg-[var(--bg-subtle)] lg:hidden"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Home</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex items-center gap-2.5 text-left"
              aria-label="Go to WardWise AU Home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-200 bg-teal-50/70 dark:border-teal-800/60 dark:bg-teal-950/50">
                <PixelNurseHeart size={28} />
              </span>
              <span className="leading-tight">
                <span className="font-display block text-[16px] font-bold tracking-tight text-[var(--text)]">
                  WardWise AU
                </span>
                <span className={`hidden text-[11px] font-semibold sm:block ${activeTone.text}`}>
                  Nursing Study Companion
                </span>
              </span>
            </button>
          </div>

          {/* Center: Pixel-Icon Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {DESKTOP_NAV.map((item) => {
              const isActive = activeSection === item.id
              const tone = SECTION_TONES[item.id]
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors ${
                    isActive
                      ? `${tone.navActive}`
                      : 'text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]'
                  }`}
                >
                  {item.renderIcon(18)}
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Right: Abbr, Search, Sources/Legal & Day/Night Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => handleNav('abbreviations')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold lg:hidden ${
                activeSection === 'abbreviations'
                  ? SECTION_TONES.abbreviations.badge
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]'
              }`}
            >
              <PixelSpeechBubble size={16} />
              <span>Abbr</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-2 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:px-3"
              aria-label="Open quick search"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={onOpenTutorial}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
              title="Open Quick App Tour or In-Depth Page Guide"
              aria-label="Open app tour and page guides"
            >
              <HelpCircle className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span className="hidden xl:inline">Guide</span>
            </button>

            <button
              type="button"
              onClick={onOpenLegal}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:border-teal-400 hover:text-[var(--primary)]"
              title="Authoritative Sources, Educational Disclaimer & Privacy"
              aria-label="Open authoritative sources and legal disclaimer"
            >
              <ShieldCheck className="h-4 w-4 text-teal-700 dark:text-teal-400" />
              <span className="hidden xl:inline">Sources</span>
            </button>

            <button
              type="button"
              onClick={() => {
                void hapticSelection()
                onToggleTheme()
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:bg-[var(--bg-subtle)]"
              title={theme === 'dark' ? 'Switch to cozy day mode' : 'Switch to night shift mode'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {theme === 'dark' ? <PixelSun size={20} /> : <PixelMoon size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:py-8 lg:pb-12">
        {children}
      </main>

      {/* Slim Friendly Footer */}
      <footer className="hidden border-t border-[var(--border)] bg-[var(--surface)]/90 px-6 py-2.5 text-xs text-[var(--text-subtle)] lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <span>
            <strong className="font-semibold text-[var(--text-muted)]">
              Educational study only — not for clinical use.
            </strong>{' '}
            Verify doses and care against TGA PI, AMH, AIDH, and local hospital policy.
          </span>
          <button
            type="button"
            onClick={onOpenLegal}
            className="shrink-0 font-semibold text-[var(--primary)] hover:underline"
          >
            Sources, Trademarks &amp; Disclaimer
          </button>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar with Pixel Art Icons */}
      <nav
        className="safe-pb fixed inset-x-0 bottom-0 z-30 border-t-[1.5px] border-[var(--border)] bg-[var(--surface)] lg:hidden"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5">
          {MOBILE_NAV.map((item) => {
            const isActive = activeSection === item.id
            const tone = SECTION_TONES[item.id]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeSection(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-2 text-[11px] font-semibold transition-colors ${
                  isActive ? tone.mobileActive : 'text-[var(--text-subtle)]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.renderIcon(20)}
                <span>{item.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
