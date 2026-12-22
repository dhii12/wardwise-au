import type { AppSection } from '../types/clinical'

export interface QuickTourStep {
  id: string
  section: AppSection
  badge: string
  title: string
  summary: string
  highlights: string[]
  tip: string
}

export interface PageGuideStep {
  title: string
  subtitle: string
  description: string
  featureBullets: { label: string; detail: string }[]
  proTip?: string
}

export interface PageGuideDefinition {
  section: AppSection
  pageTitle: string
  tagline: string
  estimatedRead: string
  steps: PageGuideStep[]
}

/**
 * Concise full-app quick tour (~45 sec) — forcibly launches once on first visit
 * (right after accepting the educational disclaimer), dismissible anytime,
 * and replayable from the top-bar Tour button or Saved tab.
 */
export const FULL_APP_QUICK_TOUR: QuickTourStep[] = [
  {
    id: 'tour-home',
    section: 'home',
    badge: 'Welcome · 1 min Quick Tour',
    title: 'Your Cozy Australian Nursing Study Hub',
    summary:
      'WardWise AU organises Australian pharmacology, SI blood tests, clinical case quizzes, and hospital abbreviations in one offline-first study companion.',
    highlights: [
      'Start from the Home Hub anytime to search across everything instantly.',
      'Look for the colour-coded Page Guide button on every screen for an in-depth walkthrough of that specific page.',
    ],
    tip: 'You can dismiss this tour right now and reopen it anytime via the ? Guide button in the top bar.',
  },
  {
    id: 'tour-learn',
    section: 'learn',
    badge: 'Guided Course',
    title: 'Learn Everything Step by Step',
    summary:
      'New to ward pharmacology or SI blood tests? The Learn tab teaches all core Australian concepts from start to finish across 5 structured modules (12 lessons).',
    highlights: [
      'Short 4–6 minute lessons with comparison tables & Key Safety Principles.',
      'Built-in Check Your Understanding questions with instant rationales and progress tracking.',
    ],
    tip: 'Your Home Hub card automatically remembers and resumes your next unfinished lesson.',
  },
  {
    id: 'tour-medications',
    section: 'medications',
    badge: 'Medications',
    title: '67 Australian Meds, Flashcards & Quick Add',
    summary:
      'Browse common Med-Surg and specialty Neuro, Spinal, ICU, and Mental Health medications using Australian Approved Names alongside common AU brand tags.',
    highlights: [
      'Filter by ward setting, Common vs Specialty, or APINCH High-Alert drugs.',
      'Switch to Flashcards for active recall, or tap Quick Add Medication to save your own study cards.',
    ],
    tip: 'Tap the Page Guide inside Medications for a full breakdown of pharmacology layers, mastery tags & sharing.',
  },
  {
    id: 'tour-labs',
    section: 'labs',
    badge: 'Blood Tests (SI)',
    title: '31 Australian SI Labs — High vs Low Care Changes',
    summary:
      'Understand what each blood test actually measures, inspect visual SI normal/critical scales, and toggle between HIGH and LOW to see how nursing priorities shift.',
    highlights: [
      'Covers UEC, FBC, LFTs, Coags, Cardiac/Sepsis, CMP/Endocrine & ABG/VBG.',
      'Every analyte links straight to relevant medications and practice cases.',
    ],
    tip: 'All ranges are illustrative Australian adult SI study intervals — always check the reporting lab in practice.',
  },
  {
    id: 'tour-quiz',
    section: 'quiz',
    badge: 'Lab Case Quizzes',
    title: 'Test Your Clinical Reasoning on Real SI Panels',
    summary:
      'Work through 15 multi-stage clinical cases or launch endless Rapid Action Drills to practise linking abnormal pathology to unsafe medications and escalation.',
    highlights: [
      'Toggle Challenge Mode to hide H/L flags and test true SI range recall.',
      'Every answer option explains why it is safe or unsafe.',
    ],
    tip: 'Great for 2-minute pre-placement or exam warm-ups!',
  },
  {
    id: 'tour-abbreviations',
    section: 'abbreviations',
    badge: 'Abbreviations',
    title: '89 Hospital Terms & Hard Acronym Quiz',
    summary:
      'Decode ward handovers, spot the 12 ACSQHC Error-Prone ("Do Not Use") abbreviations, Quick Add local shorthand, and test yourself with tough acronym-matched distractors.',
    highlights: [
      'In Hard Acronym Quiz, every multiple-choice distractor matches the exact initials (e.g., all 4 choices for NDR match N-D-R).',
      'Error-prone items highlight the exact safe written alternative.',
    ],
    tip: 'Add placement-specific abbreviations with Quick Add and they appear in your quiz pool right away.',
  },
  {
    id: 'tour-saved',
    section: 'study-hub',
    badge: 'Saved & Offline',
    title: 'Private Notebook, Backups & Deep-Dive Guides',
    summary:
      'Everything you bookmark, flag as Needs Review, or write in personal notes stays 100% private and offline on your device — with JSON backup/share and optional daily study reminders.',
    highlights: [
      'Tap Sources in the top bar anytime for official TGA, ACSQHC & RCPA references.',
      'Tap Page Guide on any tab whenever you want an in-depth tour of every feature on that screen.',
    ],
    tip: 'Ready to dive in? Pick any tile on the Home Hub or open a Page Guide for deeper tips.',
  },
]

/**
 * In-depth, page-specific tutorials covering every single feature on each of the 7 screens.
 */
export const PAGE_GUIDES: Record<AppSection, PageGuideDefinition> = {
  home: {
    section: 'home',
    pageTitle: 'Home Hub Guide',
    tagline: 'Your launchpad for instant search, progress tracking, and 1-tap study jumps.',
    estimatedRead: '2 min guide',
    steps: [
      {
        title: 'Instant All-in-One Search Bar',
        subtitle: 'Find anything without clicking through menus',
        description:
          'The search bar at the top of the Home Hub searches across all built-in AND custom Quick Add medications (both generic & AU brand names), blood tests (including High/Low terms like "hyperkalaemia"), hospital abbreviations, and clinical cases at once.',
        featureBullets: [
          {
            label: 'Search by Brand or Generic',
            detail: 'Typing "Lasix", "Clexane", "Keppra", or "Furosemide" jumps straight to that drug card.',
          },
          {
            label: 'Global Search Anywhere',
            detail: 'Tap the Search button in the top bar (or press Ctrl+K / Cmd+K on desktop) from any screen.',
          },
        ],
        proTip: 'Searching a clinical sign like "hypoglycaemia" or "INR" surfaces matching blood tests and quiz cases together.',
      },
      {
        title: 'Smart Course Resume & Progress Badge',
        subtitle: 'Never lose your place in the curriculum',
        description:
          'The indigo Learning Path banner automatically detects your next unfinished lesson and displays your overall course completion bar. Once you finish lessons or lab cases, a golden trophy badge tracks your momentum in the hero card.',
        featureBullets: [
          {
            label: '1-Tap Continue',
            detail: 'Click Start / Open Course to jump straight into your exact next lesson.',
          },
          {
            label: 'Colour-Coded Destination Tiles',
            detail: 'Each section has its own consistent colour theme — Indigo (Learn), Teal (Meds), Rose (Labs), Amber (Quiz), Violet (Abbr), and Sky (Saved).',
          },
        ],
      },
      {
        title: 'Quick Study Shortcuts & Saved Notebook',
        subtitle: 'Built for quick 2-minute revision bursts',
        description:
          'At the bottom of the Home Hub, Quick Study Shortcuts jump directly into high-yield drills (Hard Acronym Quiz, Potassium Care, ACSQHC Do-Not-Use, or Quick Add Drug), right next to your Sky Blue Saved Notebook tile.',
        featureBullets: [
          {
            label: 'My Saved & Notes Count',
            detail: 'Shows your live count of bookmarked meds, labs, and abbreviations.',
          },
          {
            label: 'Top Bar Controls',
            detail: 'Switch between Cozy Day Mode and Night Shift Dark Mode (sun/moon icon), reopen Guides (? icon), or verify official Australian references (Sources shield icon).',
          },
        ],
      },
    ],
  },

  learn: {
    section: 'learn',
    pageTitle: 'Guided Course Guide',
    tagline: 'Break down learning by topic (Meds, Bloods, Abbreviations, Safety) and take built-in Track Quizzes.',
    estimatedRead: '2 min guide',
    steps: [
      {
        title: 'Filter by Focused Learning Tracks',
        subtitle: 'Study the Full Course OR isolate Medications, Blood Tests, Abbreviations, or Safety',
        description:
          'At the top of the Learn section, tap any colour-coded Track card to break the curriculum down into just the lessons you want right now — Medications (8 lessons), Blood Tests (2 lessons), Abbreviations (2 lessons), Safety & Handovers (4 lessons), or Full Course (all 12 lessons).',
        featureBullets: [
          {
            label: 'Per-Track Progress & Quiz Best Scores',
            detail: 'Each Track card shows your exact lesson completion count AND your best score on that topic’s dedicated Learning Quiz.',
          },
          {
            label: '1-Tap Switch Between Lessons & Track Quiz',
            detail: 'Toggle cleanly between reading structured lessons and testing yourself on that exact topic without leaving the Learn tab.',
          },
        ],
      },
      {
        title: 'Topic-Specific Learning Quizzes (Meds, Bloods, Abbr & Safety)',
        subtitle: 'Practice quizzes dynamically built from every entry in the app',
        description:
          'Each track includes its own interactive 8-question Learning Quiz: Medications (AU brands, pre-admin checks, red flags), Blood Tests (SI ranges & high/low care changes), Abbreviations (acronym-matched distractors & ACSQHC traps), Safety (antidotes & APINCH), or the Mixed Ward Mastery Quiz.',
        featureBullets: [
          {
            label: 'Instant Rationales & Reference Links',
            detail: 'Every answered question explains the clinical reasoning and lets you jump straight to the matching Medication, Blood Test, or Abbreviation card to revise.',
          },
          {
            label: 'Unlimited Fresh Sets',
            detail: 'Tap "New Question Set" anytime to draw a brand-new randomised set of questions.',
          },
        ],
      },
      {
        title: 'Structured Lessons, Tables & Cross-Links',
        subtitle: 'Move effortlessly from theory to live reference cards',
        description:
          'Each lesson breaks complex Australian ward topics into plain-English explanations, side-by-side comparison tables, indigo Key Safety Principle callouts, and built-in Check Your Understanding questions.',
        featureBullets: [
          {
            label: 'Jump Straight to Referenced Entries',
            detail: 'Tap any linked Medication, Blood Test, or Practice Case chip at the bottom of a lesson to open its full card immediately.',
          },
          {
            label: 'Complete & Continue Flow',
            detail: 'Mark lessons done to advance through your chosen track and verify official TGA, ACSQHC, and RCPA citations at the bottom of every lesson.',
          },
        ],
        proTip: 'On mobile, tap any lesson in the outline to enter clean full-width reading mode, then tap "All Lessons" to switch topics.',
      },
    ],
  },

  medications: {
    section: 'medications',
    pageTitle: 'Medications Explorer Guide',
    tagline: 'Get the most out of filters, study cards, flashcards, Quick Add, and personal notes.',
    estimatedRead: '3 min guide',
    steps: [
      {
        title: 'Smart Multi-Filter Search Bar',
        subtitle: 'Slice 67+ medications by ward setting or risk level',
        description:
          'Combine free-text search (generic name, common AU brand, drug class, or indication) with 3 instant filter layers so you only study the drugs relevant to your current rotation.',
        featureBullets: [
          {
            label: 'Clinical Setting Tabs',
            detail: 'Filter by Med-Surg, Neuro & Stroke, Spinal & Rehab, Acute / ED / ICU, or Clinic & Mental Health.',
          },
          {
            label: 'Common vs Specialty & APINCH High-Alert',
            detail: 'Toggle "Common Only", "Less Common / Specialty", or tick "High-Alert Only" to drill Australia’s 6 APINCH high-risk classes.',
          },
        ],
      },
      {
        title: 'Inside Every Medication Study Card',
        subtitle: 'Layered from quick-scan essentials to deeper pharmacology',
        description:
          'Every card keeps high-priority safety concepts scannable at the top while tucking deeper pharmacology into a clean collapsible drawer so you are never overwhelmed.',
        featureBullets: [
          {
            label: 'Schedule, APINCH & AU Brands',
            detail: 'See S2/S3/S4/S8 status, generic Australian Approved Name, common AU brand tags, routes, and settings.',
          },
          {
            label: 'Pre-Admin Study Checks & Red Flags',
            detail: 'Teal safety checklist + rose Red-Flag Adverse Effects box with highlighted emergency Reversal Agents.',
          },
          {
            label: 'Linked Labs & Deeper Pharmacology',
            detail: 'Tap linked Blood Test chips (e.g., K+, eGFR, INR) to jump straight to that analyte, or expand Deeper Pharmacology for Mechanism, Pharmacokinetics, Key Interactions & Admin Pearls.',
          },
        ],
      },
      {
        title: 'Active Recall Flashcards Mode',
        subtitle: 'Quiz yourself on your current filtered list',
        description:
          'Tap the "Flashcards" button in the top-right to flip through whichever medications match your current filters (for example, filter "Neuro & Stroke" first, then launch Flashcards to drill only neuro drugs!).',
        featureBullets: [
          {
            label: 'Self-Grading Mastery',
            detail: 'After tapping Reveal Answer, mark each card "Needs Review" (queues it in your Saved tab) or "Confident" to track mastery.',
          },
          {
            label: 'Shuffle Deck',
            detail: 'Randomise card order anytime so you learn concepts instead of list order.',
          },
        ],
      },
      {
        title: 'Quick Add, Hide Irrelevant Meds, Notes & Share',
        subtitle: 'Tailor the medication list strictly to your own ward or placement',
        description:
          'Encounter a rare drug on placement? Tap "Quick Add Medication" to create your own card locally. See a built-in medication that isn’t relevant to your clinical area? Tap "Hide" on its card to remove it cleanly from your list, search, flashcards, and quizzes.',
        featureBullets: [
          {
            label: 'Hide & Restore Anytime',
            detail: 'Tap Hide on any medication (with instant Undo!). Whenever items are hidden, a "Hidden (N)" pill appears in the filter bar — and in your Saved tab — so you can restore individual drugs or Restore All anytime.',
          },
          {
            label: 'Personal Study Notes, Mastery & Share',
            detail: 'Bookmark cards, flag Confident / Needs Review, attach private notes, share clean study summaries, and tap official TGA / Australian Prescriber / ACSQHC links.',
          },
        ],
        proTip: 'Hidden preferences and custom Quick Add entries are preserved automatically inside your JSON backup.',
      },
    ],
  },

  labs: {
    section: 'labs',
    pageTitle: 'Blood Tests & SI Guide',
    tagline: 'Visualise Australian SI ranges and master how High vs Low results change nursing care.',
    estimatedRead: '2 min guide',
    steps: [
      {
        title: '7 Pathology Panels & Instant Filtering',
        subtitle: 'Jump straight to UEC, FBC, LFTs, Coags, Sepsis, CMP & Blood Gases',
        description:
          'Use the colour-coded panel pills or type an analyte name, short code (e.g., K+, eGFR, INR, CRP, pH), or abnormal term (e.g., "hyponatraemia", "thrombocytopenia") to locate any of the 31 Australian SI blood tests.',
        featureBullets: [
          {
            label: 'Australian SI Units Throughout',
            detail: 'Every test uses Australian hospital SI reporting units (mmol/L, g/L, µmol/L, ×10⁹/L) rather than US conventional units.',
          },
        ],
      },
      {
        title: 'Visual Range Bar & Deeper Physiology',
        subtitle: 'See Normal, Abnormal, and Critical zones at a glance',
        description:
          'Each blood test header plots the illustrative Australian adult SI reference interval on a proportional bar: teal (normal), amber (abnormal), and rose (critical danger zones), paired with a plain-English explanation of what it measures.',
        featureBullets: [
          {
            label: 'Expandable Deeper Physiology',
            detail: 'Tap "Read deeper physiology & nuances" to uncover subtle ward traps (like pseudohyperkalaemia, corrected calcium, or euglycaemic DKA).',
          },
        ],
      },
      {
        title: 'If HIGH vs If LOW Care-Change Toggle',
        subtitle: 'Turn raw numbers into concrete nursing priorities',
        description:
          'Switch between the "If HIGH" and "If LOW" segmented tabs to compare the exact abnormal condition name, Key Nursing Care Concepts, red Escalation Trigger, Common Hospital Causes, and Clinical Signs to Recognise.',
        featureBullets: [
          {
            label: 'Specimen & Collection Pearls',
            detail: 'Check collection tips (e.g., avoiding haemolysis or drawing downstream of an IV KCl line) that save patients unnecessary repeat blood draws.',
          },
          {
            label: 'Linked Medications & Practice Cases',
            detail: 'Tap linked drugs (e.g., Furosemide, Ramipril, Insulin) or hit the amber "Practice Case" button at the top-right to test yourself immediately on that analyte!',
          },
        ],
        proTip: 'Always compare real patient pathology against the reporting laboratory’s printed reference range — assay intervals vary across Australian labs.',
      },
    ],
  },

  quiz: {
    section: 'quiz',
    pageTitle: 'Lab Case Quizzes Guide',
    tagline: 'Train realistic clinical reasoning with multi-stage cases, Challenge Mode, and Rapid Drills.',
    estimatedRead: '2 min guide',
    steps: [
      {
        title: 'Two Ways to Practise: Clinical Cases vs Rapid Drill',
        subtitle: 'Switch modes from the top-right toggle',
        description:
          'Choose between 15 structured multi-stage hospital cases (filterable by Med-Surg, Acute/ICU, Neuro, Spinal, and Clinic & MH) or launch the endless Rapid Action Drill for fast single-result priority questions.',
        featureBullets: [
          {
            label: 'Difficulty Badges & Completion Scores',
            detail: 'Cases progress from Foundational to Intermediate and Acute — completed cases display your latest score right on the card.',
          },
          {
            label: 'Rapid Action Drill Streak',
            detail: 'Great for quick commutes or exam cramming: draws randomly from High/Low care-change scenarios and tracks your live session streak.',
          },
        ],
      },
      {
        title: 'Reading the Handover & SI Pathology Table',
        subtitle: 'Practise connecting vitals, meds, and bloods together',
        description:
          'Inside a case, the left sheet presents a concise patient handover, abnormal-highlighted observations, current charted medications, and a full Australian SI pathology panel so you practise holistic nursing judgement.',
        featureBullets: [
          {
            label: 'Challenge Mode (Hide H/L Flags)',
            detail: 'Tap "Challenge Mode (Hide Flags)" at the top-right to hide the red/blue H, L, and CRIT badges — forcing you to spot abnormal SI values purely by memory!',
          },
        ],
      },
      {
        title: '3-Stage Questions & Post-Case Review',
        subtitle: 'Interpret → Medication Safety → Nursing Action',
        description:
          'Each case walks through progressive steps — identifying the abnormal pattern, catching which charted medication must be questioned or held, and choosing the safest escalation action.',
        featureBullets: [
          {
            label: 'Detailed Rationales & Takeaways',
            detail: 'Every option explains its clinical reasoning plus a highlighted Takeaway box after you answer.',
          },
          {
            label: 'Revise Referenced Entries',
            detail: 'On the Case Summary screen, tap any linked Blood Test or Medication chip to revise weak spots immediately before clicking "Next Clinical Case".',
          },
        ],
      },
    ],
  },

  abbreviations: {
    section: 'abbreviations',
    pageTitle: 'Hospital Abbreviations Guide',
    tagline: 'Decode Australian ward shorthand, avoid ACSQHC errors, and conquer the Hard Acronym Quiz.',
    estimatedRead: '2 min guide',
    steps: [
      {
        title: 'Glossary Categories & ACSQHC "Do Not Use" Traps',
        subtitle: 'Spot dangerous shorthand before it causes medication errors',
        description:
          'Filter 89+ hospital terms across Charting & Obs, Med Orders & Routes, Diagnoses, Pathology & Imaging, or isolate the 12 ACSQHC Error-Prone ("Do Not Use") abbreviations highlighted in rose.',
        featureBullets: [
          {
            label: 'Why Error-Prone Terms Are Banned',
            detail: 'Each ACSQHC Do-Not-Use row shows how it gets misread (e.g., "U" read as "0") AND the exact green "Write instead" national standard.',
          },
          {
            label: 'Real Ward Handover Examples',
            detail: 'Every term includes a sample handover sentence so you see how it sounds in real Australian clinical practice.',
          },
        ],
      },
      {
        title: 'The Hard Acronym-Matched Quiz',
        subtitle: 'No easy giveaways — every distractor shares the exact initials',
        description:
          'Tap "Hard Acronym Quiz" in the top-right to launch a 10-question drill where all 3 wrong answers are plausible clinical phrases built from the EXACT same letters (for example, all 4 choices for "NDR" start with N-D-R!).',
        featureBullets: [
          {
            label: 'Scoped Quiz Filters',
            detail: 'Drill All Abbreviations, or narrow the quiz specifically to ACSQHC Error-Prone rules, Med Orders, or Diagnoses.',
          },
          {
            label: 'Personal Best Score',
            detail: 'Your top Hard Acronym Quiz score is saved automatically to your Saved Notebook.',
          },
        ],
      },
      {
        title: 'Quick Add, Hide Irrelevant Terms & Bookmarking',
        subtitle: 'Customise your personal hospital dictionary',
        description:
          'Every hospital and specialty ward uses different shorthand. Tap "Quick Add Term" to add your unit’s acronyms, or tap the Hide (eye-off) icon on any abbreviation that isn’t specific to your setting.',
        featureBullets: [
          {
            label: 'Hide & Restore Abbreviations',
            detail: 'Hidden abbreviations are removed cleanly from the glossary, search, and Hard Acronym Quiz — tap the "Hidden (N)" pill anytime to restore one or Restore All.',
          },
          {
            label: 'Quick Add & Star Tricky Terms',
            detail: 'Custom entries immediately join Global Search and Quizzes (badged "Personal Note (Unverified)"). Tap Bookmark on any row to save it in your Saved tab.',
          },
        ],
      },
    ],
  },

  'study-hub': {
    section: 'study-hub',
    pageTitle: 'Saved Notes & Backup Guide',
    tagline: 'Track weak spots, manage personal pearls, schedule reminders, and back up privately.',
    estimatedRead: '2 min guide',
    steps: [
      {
        title: 'Progress Dashboard & Needs Review Queue',
        subtitle: 'Focus your revision where it counts most',
        description:
          'See all your completed Guided Learn lessons, finished Lab Cases, Hard Abbreviation Quiz personal best, and custom entries at a glance — alongside your dynamic "Needs Review Queue".',
        featureBullets: [
          {
            label: 'Automatic Revision List',
            detail: 'Any medication or blood test you tag "Needs Review" (in cards or Flashcards) collects here for quick pre-exam cramming.',
          },
          {
            label: 'Bookmarked Entries & Attached Notes',
            detail: 'Tap any bookmarked chip or attached note to jump straight back to that drug, lab, or abbreviation.',
          },
        ],
      },
      {
        title: 'General Study Pearls',
        subtitle: 'Jot down placement tips & checklists by specialty',
        description:
          'Use the General Ward Pearls form to capture short study tips, handover reminders, or specialty concepts tagged by clinical setting. Reminder: never enter real patient names or MRNs.',
        featureBullets: [
          {
            label: 'Quick Add Tip',
            detail: 'For searchable drug cards or acronyms, use Quick Add inside Medications or Abbreviations; use Pearls here for broader study reminders.',
          },
        ],
      },
      {
        title: 'Offline JSON Backup, Share & Daily Reminders',
        subtitle: '100% private on-device storage — zero cloud accounts',
        description:
          'Because WardWise AU stores everything strictly on your device with zero tracking or logins, use Share Backup or Export JSON to save a portable backup file and Import JSON to restore on another phone or browser.',
        featureBullets: [
          {
            label: 'Daily Study Reminder (Mobile)',
            detail: 'Pick your preferred reminder time and toggle it on to get a gentle on-device study nudge on iOS and Android (no push servers used).',
          },
          {
            label: 'Replay Tutorials & Legal Sources',
            detail: 'You can replay the Full-App Quick Tour or open official Australian citations & disclaimers right from this page anytime.',
          },
        ],
      },
    ],
  },
}
