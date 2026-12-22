interface PixelIconProps {
  className?: string
  size?: number
}

const baseProps = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 16 16',
  fill: 'none',
  shapeRendering: 'crispEdges' as const,
  className: `inline-block shrink-0 ${className ?? ''}`.trim(),
  'aria-hidden': true as const,
})

/** Cute pixel heart with tiny nurse cap & blush — WardWise mascot */
export function PixelNurseHeart({ size = 28, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      {/* Nurse cap (teal emblem — avoids protected Red Cross emblem) */}
      <rect x="4" y="1" width="8" height="1" fill="#1e293b" />
      <rect x="3" y="2" width="1" height="3" fill="#1e293b" />
      <rect x="12" y="2" width="1" height="3" fill="#1e293b" />
      <rect x="4" y="2" width="8" height="3" fill="#ffffff" />
      <rect x="7" y="2" width="2" height="3" fill="#0d9488" />
      <rect x="6" y="3" width="4" height="1" fill="#0d9488" />
      {/* Heart outline */}
      <rect x="3" y="5" width="3" height="1" fill="#1e293b" />
      <rect x="10" y="5" width="3" height="1" fill="#1e293b" />
      <rect x="6" y="6" width="4" height="1" fill="#1e293b" />
      <rect x="2" y="6" width="1" height="4" fill="#1e293b" />
      <rect x="13" y="6" width="1" height="4" fill="#1e293b" />
      <rect x="3" y="10" width="1" height="1" fill="#1e293b" />
      <rect x="12" y="10" width="1" height="1" fill="#1e293b" />
      <rect x="4" y="11" width="1" height="1" fill="#1e293b" />
      <rect x="11" y="11" width="1" height="1" fill="#1e293b" />
      <rect x="5" y="12" width="1" height="1" fill="#1e293b" />
      <rect x="10" y="12" width="1" height="1" fill="#1e293b" />
      <rect x="6" y="13" width="1" height="1" fill="#1e293b" />
      <rect x="9" y="13" width="1" height="1" fill="#1e293b" />
      <rect x="7" y="14" width="2" height="1" fill="#1e293b" />
      {/* Heart body fill */}
      <rect x="3" y="6" width="3" height="4" fill="#fb7185" />
      <rect x="10" y="6" width="3" height="4" fill="#fb7185" />
      <rect x="6" y="7" width="4" height="6" fill="#fb7185" />
      <rect x="4" y="10" width="8" height="1" fill="#fb7185" />
      <rect x="5" y="11" width="6" height="1" fill="#f43f5e" />
      <rect x="6" y="12" width="4" height="1" fill="#f43f5e" />
      <rect x="7" y="13" width="2" height="1" fill="#e11d48" />
      {/* Highlight */}
      <rect x="4" y="7" width="1" height="1" fill="#ffe4e6" />
      {/* Cute kawaii eyes & blush */}
      <rect x="5" y="9" width="1" height="1" fill="#1e293b" />
      <rect x="10" y="9" width="1" height="1" fill="#1e293b" />
      <rect x="7" y="10" width="2" height="1" fill="#881337" />
      <rect x="4" y="10" width="1" height="1" fill="#fda4af" />
      <rect x="11" y="10" width="1" height="1" fill="#fda4af" />
    </svg>
  )
}

/** Cozy pixel cottage for Home Hub */
export function PixelHome({ size = 24, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      {/* Chimney */}
      <rect x="11" y="2" width="2" height="3" fill="#f97316" />
      <rect x="11" y="1" width="2" height="1" fill="#1e293b" />
      {/* Roof */}
      <rect x="7" y="2" width="2" height="1" fill="#1e293b" />
      <rect x="6" y="3" width="4" height="1" fill="#f97316" />
      <rect x="5" y="4" width="6" height="1" fill="#fb923c" />
      <rect x="4" y="5" width="8" height="1" fill="#f97316" />
      <rect x="3" y="6" width="10" height="1" fill="#ea580c" />
      <rect x="2" y="7" width="12" height="1" fill="#1e293b" />
      {/* Walls */}
      <rect x="3" y="8" width="10" height="6" fill="#fef3c7" />
      <rect x="2" y="8" width="1" height="6" fill="#1e293b" />
      <rect x="13" y="8" width="1" height="6" fill="#1e293b" />
      <rect x="2" y="14" width="12" height="1" fill="#1e293b" />
      {/* Door & Window */}
      <rect x="5" y="10" width="3" height="4" fill="#0d9488" />
      <rect x="7" y="12" width="1" height="1" fill="#fde68a" />
      <rect x="9" y="9" width="3" height="3" fill="#38bdf8" />
      <rect x="10" y="9" width="1" height="1" fill="#e0f2fe" />
    </svg>
  )
}

/** Cute indigo spellbook / nursing textbook with bookmark ribbon for Learn */
export function PixelBook({ size = 26, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      {/* Outline */}
      <rect x="3" y="2" width="10" height="1" fill="#1e293b" />
      <rect x="2" y="3" width="1" height="10" fill="#1e293b" />
      <rect x="13" y="3" width="1" height="10" fill="#1e293b" />
      <rect x="3" y="13" width="10" height="1" fill="#1e293b" />
      {/* Book cover */}
      <rect x="3" y="3" width="2" height="10" fill="#4338ca" />
      <rect x="5" y="3" width="8" height="8" fill="#6366f1" />
      <rect x="6" y="4" width="6" height="1" fill="#818cf8" />
      {/* Cute emblem star on cover */}
      <rect x="8" y="5" width="2" height="1" fill="#fde047" />
      <rect x="7" y="6" width="4" height="1" fill="#fef08a" />
      <rect x="8" y="7" width="2" height="1" fill="#fde047" />
      {/* Pages bottom */}
      <rect x="5" y="11" width="8" height="2" fill="#f8fafc" />
      <rect x="5" y="12" width="8" height="1" fill="#cbd5e1" />
      {/* Hanging coral bookmark ribbon */}
      <rect x="9" y="12" width="2" height="3" fill="#f43f5e" />
      <rect x="10" y="14" width="1" height="1" fill="#fb7185" />
    </svg>
  )
}

/** Cute two-tone mint & peach pixel capsule pill with shine for Medications */
export function PixelPill({ size = 26, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      {/* Sparkle */}
      <rect x="3" y="2" width="1" height="3" fill="#fbbf24" />
      <rect x="2" y="3" width="3" height="1" fill="#fbbf24" />
      {/* Capsule outline (angled) */}
      <rect x="8" y="2" width="4" height="1" fill="#1e293b" />
      <rect x="7" y="3" width="1" height="1" fill="#1e293b" />
      <rect x="12" y="3" width="1" height="1" fill="#1e293b" />
      <rect x="6" y="4" width="1" height="1" fill="#1e293b" />
      <rect x="13" y="4" width="1" height="4" fill="#1e293b" />
      <rect x="5" y="5" width="1" height="1" fill="#1e293b" />
      <rect x="4" y="6" width="1" height="1" fill="#1e293b" />
      <rect x="3" y="7" width="1" height="1" fill="#1e293b" />
      <rect x="2" y="8" width="1" height="4" fill="#1e293b" />
      <rect x="3" y="12" width="1" height="1" fill="#1e293b" />
      <rect x="4" y="13" width="4" height="1" fill="#1e293b" />
      <rect x="8" y="12" width="1" height="1" fill="#1e293b" />
      <rect x="9" y="11" width="1" height="1" fill="#1e293b" />
      <rect x="10" y="10" width="1" height="1" fill="#1e293b" />
      <rect x="11" y="9" width="1" height="1" fill="#1e293b" />
      <rect x="12" y="8" width="1" height="1" fill="#1e293b" />
      {/* Top half: teal */}
      <rect x="8" y="3" width="4" height="1" fill="#14b8a6" />
      <rect x="7" y="4" width="6" height="1" fill="#14b8a6" />
      <rect x="6" y="5" width="7" height="1" fill="#0d9488" />
      <rect x="7" y="6" width="6" height="1" fill="#0d9488" />
      <rect x="8" y="7" width="5" height="1" fill="#0f766e" />
      <rect x="9" y="8" width="3" height="1" fill="#0f766e" />
      {/* Shine on teal */}
      <rect x="9" y="4" width="2" height="1" fill="#99f6e4" />
      {/* Bottom half: warm coral/cream */}
      <rect x="5" y="6" width="2" height="1" fill="#fda4af" />
      <rect x="4" y="7" width="4" height="1" fill="#fb7185" />
      <rect x="3" y="8" width="6" height="1" fill="#fb7185" />
      <rect x="3" y="9" width="7" height="1" fill="#f43f5e" />
      <rect x="3" y="10" width="7" height="1" fill="#f43f5e" />
      <rect x="3" y="11" width="6" height="1" fill="#e11d48" />
      <rect x="4" y="12" width="4" height="1" fill="#e11d48" />
      {/* Shine on coral */}
      <rect x="4" y="8" width="1" height="2" fill="#ffe4e6" />
    </svg>
  )
}

/** Cute pixel pathology test tube with bubbly ruby liquid for Blood Tests */
export function PixelTestTube({ size = 26, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      {/* Stopper cap */}
      <rect x="5" y="1" width="6" height="1" fill="#1e293b" />
      <rect x="5" y="2" width="6" height="2" fill="#a855f7" />
      <rect x="6" y="2" width="2" height="1" fill="#d8b4fe" />
      <rect x="4" y="3" width="1" height="1" fill="#1e293b" />
      <rect x="11" y="3" width="1" height="1" fill="#1e293b" />
      {/* Tube glass outline */}
      <rect x="5" y="4" width="1" height="9" fill="#1e293b" />
      <rect x="10" y="4" width="1" height="9" fill="#1e293b" />
      <rect x="6" y="13" width="1" height="1" fill="#1e293b" />
      <rect x="9" y="13" width="1" height="1" fill="#1e293b" />
      <rect x="7" y="14" width="2" height="1" fill="#1e293b" />
      {/* Clear top glass */}
      <rect x="6" y="4" width="4" height="3" fill="#e0f2fe" />
      <rect x="7" y="5" width="1" height="2" fill="#ffffff" />
      {/* Ruby blood fill */}
      <rect x="6" y="7" width="4" height="6" fill="#e11d48" />
      <rect x="7" y="13" width="2" height="1" fill="#be123c" />
      {/* Cute bubbles & specular highlight */}
      <rect x="7" y="8" width="1" height="1" fill="#fda4af" />
      <rect x="8" y="10" width="1" height="1" fill="#fda4af" />
      <rect x="6" y="7" width="1" height="4" fill="#fb7185" />
      {/* Sparkle */}
      <rect x="13" y="5" width="1" height="3" fill="#fb7185" />
      <rect x="12" y="6" width="3" height="1" fill="#fb7185" />
    </svg>
  )
}

/** Cute warm clipboard with green check & gold star for Lab Case Quizzes */
export function PixelClipboard({ size = 26, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      {/* Metal clip */}
      <rect x="6" y="1" width="4" height="1" fill="#1e293b" />
      <rect x="5" y="2" width="6" height="2" fill="#94a3b8" />
      <rect x="6" y="2" width="4" height="1" fill="#e2e8f0" />
      {/* Wooden board */}
      <rect x="3" y="3" width="2" height="1" fill="#1e293b" />
      <rect x="11" y="3" width="2" height="1" fill="#1e293b" />
      <rect x="2" y="4" width="1" height="10" fill="#1e293b" />
      <rect x="13" y="4" width="1" height="10" fill="#1e293b" />
      <rect x="3" y="14" width="10" height="1" fill="#1e293b" />
      <rect x="3" y="4" width="10" height="10" fill="#d97706" />
      {/* White paper */}
      <rect x="4" y="4" width="8" height="9" fill="#ffffff" />
      {/* Checkmarks & lines */}
      <rect x="5" y="6" width="2" height="2" fill="#10b981" />
      <rect x="8" y="6" width="3" height="1" fill="#94a3b8" />
      <rect x="5" y="9" width="2" height="2" fill="#f59e0b" />
      <rect x="8" y="9" width="3" height="1" fill="#94a3b8" />
      <rect x="8" y="11" width="2" height="1" fill="#cbd5e1" />
    </svg>
  )
}

/** Cute violet pixel speech bubble for Hospital Abbreviations */
export function PixelSpeechBubble({ size = 26, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      {/* Bubble outline */}
      <rect x="3" y="2" width="10" height="1" fill="#1e293b" />
      <rect x="2" y="3" width="1" height="8" fill="#1e293b" />
      <rect x="13" y="3" width="1" height="8" fill="#1e293b" />
      <rect x="3" y="11" width="3" height="1" fill="#1e293b" />
      <rect x="8" y="11" width="5" height="1" fill="#1e293b" />
      <rect x="5" y="12" width="1" height="2" fill="#1e293b" />
      <rect x="6" y="13" width="1" height="1" fill="#1e293b" />
      <rect x="7" y="12" width="1" height="1" fill="#1e293b" />
      {/* Fill */}
      <rect x="3" y="3" width="10" height="8" fill="#8b5cf6" />
      <rect x="3" y="3" width="10" height="1" fill="#a78bfa" />
      <rect x="6" y="11" width="2" height="2" fill="#8b5cf6" />
      {/* Cute dots / shorthand bars inside */}
      <rect x="5" y="6" width="2" height="2" fill="#ffffff" />
      <rect x="8" y="6" width="3" height="1" fill="#fef08a" />
      <rect x="8" y="8" width="3" height="1" fill="#ede9fe" />
    </svg>
  )
}

/** Cute sky-blue star ribbon for Saved & Notes */
export function PixelBookmarkStar({ size = 26, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="4" y="2" width="8" height="1" fill="#1e293b" />
      <rect x="3" y="3" width="1" height="11" fill="#1e293b" />
      <rect x="12" y="3" width="1" height="11" fill="#1e293b" />
      <rect x="4" y="3" width="8" height="10" fill="#0284c7" />
      <rect x="4" y="3" width="8" height="1" fill="#38bdf8" />
      <rect x="4" y="13" width="2" height="1" fill="#0284c7" />
      <rect x="10" y="13" width="2" height="1" fill="#0284c7" />
      <rect x="6" y="12" width="4" height="1" fill="#1e293b" />
      <rect x="4" y="14" width="2" height="1" fill="#1e293b" />
      <rect x="10" y="14" width="2" height="1" fill="#1e293b" />
      {/* Golden star inside */}
      <rect x="7" y="5" width="2" height="1" fill="#fde047" />
      <rect x="6" y="6" width="4" height="2" fill="#fef08a" />
      <rect x="7" y="8" width="2" height="1" fill="#facc15" />
    </svg>
  )
}

/** Cute pixel brain for Neuro & Stroke */
export function PixelBrain({ size = 20, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="4" y="3" width="8" height="1" fill="#1e293b" />
      <rect x="3" y="4" width="1" height="7" fill="#1e293b" />
      <rect x="12" y="4" width="1" height="7" fill="#1e293b" />
      <rect x="4" y="11" width="8" height="1" fill="#1e293b" />
      <rect x="7" y="12" width="2" height="2" fill="#f472b6" />
      <rect x="4" y="4" width="8" height="7" fill="#f9a8d4" />
      <rect x="5" y="5" width="2" height="2" fill="#fbcfe8" />
      <rect x="7" y="4" width="1" height="7" fill="#db2777" />
      <rect x="9" y="6" width="2" height="1" fill="#db2777" />
      <rect x="5" y="8" width="2" height="1" fill="#db2777" />
    </svg>
  )
}

/** Cute pixel stethoscope for Med-Surg */
export function PixelStethoscope({ size = 20, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="2" width="2" height="2" fill="#0f766e" />
      <rect x="9" y="2" width="2" height="2" fill="#0f766e" />
      <rect x="3" y="4" width="1" height="4" fill="#334155" />
      <rect x="10" y="4" width="1" height="4" fill="#334155" />
      <rect x="4" y="8" width="6" height="1" fill="#334155" />
      <rect x="6" y="9" width="2" height="3" fill="#0d9488" />
      <rect x="8" y="12" width="4" height="1" fill="#0d9488" />
      <rect x="11" y="9" width="3" height="3" fill="#14b8a6" />
      <rect x="12" y="10" width="1" height="1" fill="#ccfbf1" />
    </svg>
  )
}

/** Cute pixel spine icon for Spinal & Rehab */
export function PixelSpine({ size = 20, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="6" y="2" width="4" height="2" fill="#0284c7" />
      <rect x="5" y="5" width="6" height="2" fill="#38bdf8" />
      <rect x="6" y="8" width="4" height="2" fill="#0284c7" />
      <rect x="5" y="11" width="6" height="2" fill="#38bdf8" />
      <rect x="7" y="4" width="2" height="1" fill="#bae6fd" />
      <rect x="7" y="7" width="2" height="1" fill="#bae6fd" />
      <rect x="7" y="10" width="2" height="1" fill="#bae6fd" />
      <rect x="7" y="13" width="2" height="2" fill="#0369a1" />
    </svg>
  )
}

/** Cute pixel emergency siren for Acute / ICU & Red Flags */
export function PixelSiren({ size = 20, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      {/* Light rays */}
      <rect x="7" y="1" width="2" height="2" fill="#fbbf24" />
      <rect x="2" y="4" width="2" height="1" fill="#fbbf24" />
      <rect x="12" y="4" width="2" height="1" fill="#fbbf24" />
      {/* Dome */}
      <rect x="5" y="4" width="6" height="1" fill="#1e293b" />
      <rect x="4" y="5" width="8" height="6" fill="#e11d48" />
      <rect x="6" y="6" width="2" height="3" fill="#fda4af" />
      {/* Base */}
      <rect x="3" y="11" width="10" height="3" fill="#475569" />
      <rect x="2" y="13" width="12" height="1" fill="#1e293b" />
    </svg>
  )
}

/** Cute golden pixel trophy for completed lessons & quizzes */
export function PixelTrophy({ size = 24, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="4" y="2" width="8" height="1" fill="#1e293b" />
      <rect x="4" y="3" width="8" height="6" fill="#f59e0b" />
      <rect x="5" y="4" width="2" height="3" fill="#fef08a" />
      <rect x="2" y="4" width="2" height="3" fill="#fbbf24" />
      <rect x="12" y="4" width="2" height="3" fill="#fbbf24" />
      <rect x="5" y="9" width="6" height="1" fill="#d97706" />
      <rect x="7" y="10" width="2" height="2" fill="#d97706" />
      <rect x="5" y="12" width="6" height="2" fill="#b45309" />
      <rect x="4" y="14" width="8" height="1" fill="#1e293b" />
    </svg>
  )
}

/** Cute chunky pixel warning triangle for ACSQHC Error-Prone / Do Not Use */
export function PixelWarning({ size = 20, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="7" y="2" width="2" height="2" fill="#e11d48" />
      <rect x="6" y="4" width="4" height="2" fill="#f43f5e" />
      <rect x="5" y="6" width="6" height="2" fill="#f43f5e" />
      <rect x="4" y="8" width="8" height="2" fill="#e11d48" />
      <rect x="3" y="10" width="10" height="3" fill="#be123c" />
      <rect x="2" y="13" width="12" height="1" fill="#1e293b" />
      {/* Exclamation mark */}
      <rect x="7" y="6" width="2" height="4" fill="#ffffff" />
      <rect x="7" y="11" width="2" height="1" fill="#ffffff" />
    </svg>
  )
}

/** Cute pixel sparkle */
export function PixelSparkle({ size = 18, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="7" y="2" width="2" height="12" fill="#f59e0b" />
      <rect x="2" y="7" width="12" height="2" fill="#f59e0b" />
      <rect x="6" y="6" width="4" height="4" fill="#fde047" />
      <rect x="7" y="7" width="2" height="2" fill="#ffffff" />
    </svg>
  )
}

/** Cute pixel sun for Day Shift theme */
export function PixelSun({ size = 18, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="7" y="1" width="2" height="2" fill="#f59e0b" />
      <rect x="7" y="13" width="2" height="2" fill="#f59e0b" />
      <rect x="1" y="7" width="2" height="2" fill="#f59e0b" />
      <rect x="13" y="7" width="2" height="2" fill="#f59e0b" />
      <rect x="3" y="3" width="2" height="2" fill="#fbbf24" />
      <rect x="11" y="3" width="2" height="2" fill="#fbbf24" />
      <rect x="3" y="11" width="2" height="2" fill="#fbbf24" />
      <rect x="11" y="11" width="2" height="2" fill="#fbbf24" />
      <rect x="5" y="5" width="6" height="6" fill="#facc15" />
      <rect x="6" y="6" width="2" height="2" fill="#fef9c3" />
    </svg>
  )
}

/** Cute pixel crescent moon + star for Night Shift theme */
export function PixelMoon({ size = 18, className }: PixelIconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="6" y="2" width="4" height="2" fill="#818cf8" />
      <rect x="4" y="4" width="3" height="2" fill="#818cf8" />
      <rect x="3" y="6" width="3" height="4" fill="#6366f1" />
      <rect x="4" y="10" width="3" height="2" fill="#6366f1" />
      <rect x="6" y="12" width="5" height="2" fill="#4f46e5" />
      <rect x="10" y="10" width="2" height="2" fill="#6366f1" />
      <rect x="11" y="4" width="2" height="2" fill="#fde047" />
      <rect x="10" y="7" width="1" height="1" fill="#fef08a" />
    </svg>
  )
}
