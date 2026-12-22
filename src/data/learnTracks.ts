import type {
  BloodTest,
  CurriculumLesson,
  LearnTrackId,
  MedicalAbbreviation,
  Medication,
} from '../types/clinical'
import { MEDICAL_ABBREVIATIONS } from './abbreviations'
import { CURRICULUM_LESSONS } from './curriculum'
import { BLOOD_TESTS } from './labs'
import { MEDICATIONS } from './medications'

export interface LearnTrackMeta {
  id: LearnTrackId
  label: string
  shortLabel: string
  description: string
  quizTitle: string
  quizSubtitle: string
  lessonIds: string[]
  accentBorder: string
  accentSoft: string
  accentText: string
  accentSolid: string
}

export interface LearnQuizQuestion {
  id: string
  track: Exclude<LearnTrackId, 'all'>
  categoryTag: string
  prompt: string
  contextHint?: string
  options: { id: string; text: string }[]
  correctOptionId: string
  explanation: string
  refLink?: {
    type: 'med' | 'lab' | 'abbr'
    id: string
    label: string
  }
}

export const LEARN_TRACKS: LearnTrackMeta[] = [
  {
    id: 'all',
    label: 'Full Course',
    shortLabel: 'All Topics',
    description: 'All 5 modules (12 lessons) from start to finish + Mixed Mastery Quiz.',
    quizTitle: 'Mixed Ward Mastery Quiz',
    quizSubtitle: 'Blends Australian medications, SI blood tests, abbreviations & safety checks.',
    lessonIds: CURRICULUM_LESSONS.map((l) => l.id),
    accentBorder: 'border-indigo-300 dark:border-indigo-700',
    accentSoft: 'bg-indigo-50/75 dark:bg-indigo-950/45',
    accentText: 'text-indigo-700 dark:text-indigo-300',
    accentSolid: 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-400 dark:text-slate-950',
  },
  {
    id: 'medications',
    label: 'Medications Track',
    shortLabel: 'Medications',
    description: 'Charts, APINCH high-alerts, common Med-Surg & specialty Neuro/Spinal/ICU/MH drugs.',
    quizTitle: 'Medications Learning Quiz',
    quizSubtitle: 'Test AU brands vs generics, pre-admin safety checks, red flags & antidotes.',
    lessonIds: [
      'lesson-1-1-au-med-charts',
      'lesson-1-2-pre-admin-check',
      'lesson-2-1-cardiac-fluid',
      'lesson-2-2-anticoagulants',
      'lesson-2-3-analgesia-opioids',
      'lesson-2-4-endocrine-electrolytes-abx',
      'lesson-3-1-neuro-stroke',
      'lesson-3-2-spinal-acute-mh',
    ],
    accentBorder: 'border-teal-300 dark:border-teal-700',
    accentSoft: 'bg-teal-50/75 dark:bg-teal-950/45',
    accentText: 'text-teal-700 dark:text-teal-300',
    accentSolid: 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-400 dark:text-slate-950',
  },
  {
    id: 'labs',
    label: 'Blood Tests Track',
    shortLabel: 'Blood Tests',
    description: 'UEC, FBC, LFTs, Coags, Lactate, Glucose/DKA, Troponin & ABG/VBG in AU SI units.',
    quizTitle: 'Blood Tests (SI) Learning Quiz',
    quizSubtitle: 'Match high/low SI abnormalities to priority nursing care concepts & traps.',
    lessonIds: [
      'lesson-4-1-uec-renal',
      'lesson-4-2-fbc-coags-acute',
    ],
    accentBorder: 'border-rose-300 dark:border-rose-700',
    accentSoft: 'bg-rose-50/75 dark:bg-rose-950/45',
    accentText: 'text-rose-700 dark:text-rose-300',
    accentSolid: 'bg-rose-600 text-white hover:bg-rose-700 dark:bg-rose-400 dark:text-slate-950',
  },
  {
    id: 'abbreviations',
    label: 'Abbreviations Track',
    shortLabel: 'Abbreviations',
    description: 'ACSQHC "Do Not Use" traps, medication order shorthand & real ward handovers.',
    quizTitle: 'Abbreviations Learning Quiz',
    quizSubtitle: 'Acronym-matched hard distractors + ACSQHC error-prone safety rules.',
    lessonIds: ['lesson-1-3-acsqhc-abbreviations', 'lesson-5-1-handover-fluency'],
    accentBorder: 'border-violet-300 dark:border-violet-700',
    accentSoft: 'bg-violet-50/75 dark:bg-violet-950/45',
    accentText: 'text-violet-700 dark:text-violet-300',
    accentSolid: 'bg-violet-700 text-white hover:bg-violet-800 dark:bg-violet-400 dark:text-slate-950',
  },
  {
    id: 'safety-handover',
    label: 'Safety & Handovers',
    shortLabel: 'Safety & Handover',
    description: 'APINCH checks, antidotes, ACSQHC rules & putting meds + bloods together on shift.',
    quizTitle: 'Safety, Antidotes & APINCH Quiz',
    quizSubtitle: 'High-alert medication checks, reversal agents, escalation & error-prone traps.',
    lessonIds: [
      'lesson-1-1-au-med-charts',
      'lesson-1-2-pre-admin-check',
      'lesson-1-3-acsqhc-abbreviations',
      'lesson-5-1-handover-fluency',
    ],
    accentBorder: 'border-amber-300 dark:border-amber-700',
    accentSoft: 'bg-amber-50/75 dark:bg-amber-950/45',
    accentText: 'text-amber-800 dark:text-amber-300',
    accentSolid: 'bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-400 dark:text-slate-950',
  },
]

export function getLessonsForTrack(track: LearnTrackId): CurriculumLesson[] {
  const meta = LEARN_TRACKS.find((t) => t.id === track) ?? LEARN_TRACKS[0]
  const idSet = new Set(meta.lessonIds)
  return CURRICULUM_LESSONS.filter((l) => idSet.has(l.id))
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr]
  let s = Math.abs(seed) || 1
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296
    const j = s % (i + 1)
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function buildMedicationQuestions(
  medsPool: Medication[],
  seed: number,
  count: number,
): LearnQuizQuestion[] {
  const source = medsPool.length >= 4 ? medsPool : MEDICATIONS
  const meds: Medication[] = seededShuffle(source, seed + 11)
  const questions: LearnQuizQuestion[] = []

  for (let i = 0; i < meds.length && questions.length < count; i++) {
    const target = meds[i]
    const mode = i % 3

    if (mode === 0 && target.brandNamesAU.length > 0) {
      // Brand -> Generic / Class
      const distractors = seededShuffle(
        source.filter((m) => m.id !== target.id && m.drugClass !== target.drugClass),
        seed + i * 7,
      ).slice(0, 3)

      if (distractors.length < 3) continue
      const options = seededShuffle(
        [
          { id: 'correct', text: `${target.genericName} (${target.drugClass})` },
          ...distractors.map((d, idx) => ({
            id: `d-${idx}`,
            text: `${d.genericName} (${d.drugClass})`,
          })),
        ],
        seed + i * 13,
      )

      questions.push({
        id: `lq-med-brand-${target.id}-${seed}`,
        track: 'medications',
        categoryTag: 'AU Brands & Generics',
        prompt: `You hear the common Australian brand "${target.brandNamesAU[0]}" during handover. Which Australian Approved Name (generic) and drug class does it match?`,
        contextHint: `Schedule ${target.schedule} · Routes: ${target.routes.join(', ')}`,
        options,
        correctOptionId: 'correct',
        explanation: `${target.brandNamesAU.join(' / ')} is a common Australian brand of ${target.genericName} (${target.drugClass}). ${target.plainEnglishSummary}`,
        refLink: { type: 'med', id: target.id, label: `Review ${target.genericName}` },
      })
    } else if (mode === 1 && target.preAdminChecks.length > 0) {
      // Pre-admin safety check
      const distractors = seededShuffle(
        source.filter((m) => m.id !== target.id && m.preAdminChecks.length > 0),
        seed + i * 19,
      )
        .map((d) => d.preAdminChecks[0])
        .filter((txt, idx, arr) => txt !== target.preAdminChecks[0] && arr.indexOf(txt) === idx)
        .slice(0, 3)

      if (distractors.length < 3) continue
      const options = seededShuffle(
        [
          { id: 'correct', text: target.preAdminChecks[0] },
          ...distractors.map((text, idx) => ({ id: `d-${idx}`, text })),
        ],
        seed + i * 23,
      )

      questions.push({
        id: `lq-med-check-${target.id}-${seed}`,
        track: 'medications',
        categoryTag: target.highAlert ? 'APINCH Pre-Admin Check' : 'Pre-Admin Study Check',
        prompt: `Which key pre-administration study check directly applies to ${target.genericName}${target.brandNamesAU[0] ? ` (${target.brandNamesAU[0]})` : ''}?`,
        contextHint: `${target.drugClass}${target.apinch ? ` · APINCH: ${target.apinch}` : ''}`,
        options,
        correctOptionId: 'correct',
        explanation: `${target.genericName}: ${target.preAdminChecks[0]} Key red flag to watch for: ${target.redFlagAdverseEffects[0] ?? 'unexpected adverse reactions.'}`,
        refLink: { type: 'med', id: target.id, label: `Open ${target.genericName} card` },
      })
    } else if (target.redFlagAdverseEffects.length > 0) {
      // Red-flag adverse effect
      const distractors = seededShuffle(
        source.filter(
          (m) =>
            m.id !== target.id &&
            m.drugClass !== target.drugClass &&
            m.redFlagAdverseEffects.length > 0,
        ),
        seed + i * 29,
      )
        .map((d) => d.redFlagAdverseEffects[0])
        .filter(
          (txt, idx, arr) => txt !== target.redFlagAdverseEffects[0] && arr.indexOf(txt) === idx,
        )
        .slice(0, 3)

      if (distractors.length < 3) continue
      const options = seededShuffle(
        [
          { id: 'correct', text: target.redFlagAdverseEffects[0] },
          ...distractors.map((text, idx) => ({ id: `d-${idx}`, text })),
        ],
        seed + i * 31,
      )

      questions.push({
        id: `lq-med-rf-${target.id}-${seed}`,
        track: 'medications',
        categoryTag: 'Red-Flag Adverse Effect',
        prompt: `Which major red-flag adverse effect should you recognise immediately for ${target.genericName} (${target.drugClass})?`,
        contextHint: target.reversalAgent ? 'Has an emergency reversal agent' : undefined,
        options,
        correctOptionId: 'correct',
        explanation: `Key red flag for ${target.genericName}: ${target.redFlagAdverseEffects[0]}.${target.reversalAgent ? ` Reversal concept: ${target.reversalAgent}.` : ''}`,
        refLink: { type: 'med', id: target.id, label: `Open ${target.genericName} card` },
      })
    }
  }

  return questions
}

function buildBloodTestQuestions(seed: number, count: number): LearnQuizQuestion[] {
  const usable: BloodTest[] = BLOOD_TESTS.filter(
    (t) =>
      t.high.careChanges.length > 0 &&
      t.low.careChanges.length > 0 &&
      !t.high.term.startsWith('Normal') &&
      !t.low.term.startsWith('Normal'),
  )
  const pool = seededShuffle(usable, seed + 37)
  const questions: LearnQuizQuestion[] = []

  for (let i = 0; i < pool.length && questions.length < count; i++) {
    const target = pool[i]
    const isHigh = (seed + i) % 2 === 0
    const profile = isHigh ? target.high : target.low

    if (i % 3 === 2 && target.specimenPearls.length > 0) {
      // What it measures / range identification
      const distractors = seededShuffle(
        BLOOD_TESTS.filter((l) => l.id !== target.id),
        seed + i * 17,
      ).slice(0, 3)

      const options = seededShuffle(
        [
          { id: 'correct', text: target.normalRangeText },
          ...distractors.map((d, idx) => ({ id: `d-${idx}`, text: d.normalRangeText })),
        ],
        seed + i * 41,
      )

      questions.push({
        id: `lq-lab-range-${target.id}-${seed}`,
        track: 'labs',
        categoryTag: 'Australian SI Study Range',
        prompt: `Which illustrative Australian adult SI reference range corresponds to ${target.name} (${target.shortCode})?`,
        contextHint: `Panel unit: ${target.unit}`,
        options,
        correctOptionId: 'correct',
        explanation: `${target.name} (${target.shortCode}) illustrative adult SI range: ${target.normalRangeText}. ${target.whatItMeasures}`,
        refLink: { type: 'lab', id: target.id, label: `Review ${target.name}` },
      })
    } else {
      // High / Low care-change priority
      const distractors = seededShuffle(
        usable.filter((l) => l.id !== target.id),
        seed + i * 43,
      )
        .map((d, idx) => (idx % 2 === 0 ? d.high.careChanges[0] : d.low.careChanges[0]))
        .filter((txt, idx, arr) => txt && txt !== profile.careChanges[0] && arr.indexOf(txt) === idx)
        .slice(0, 3)

      if (distractors.length < 3) continue
      const options = seededShuffle(
        [
          { id: 'correct', text: profile.careChanges[0] },
          ...distractors.map((text, idx) => ({ id: `d-${idx}`, text })),
        ],
        seed + i * 47,
      )

      questions.push({
        id: `lq-lab-care-${target.id}-${isHigh ? 'h' : 'l'}-${seed}`,
        track: 'labs',
        categoryTag: isHigh ? 'High Result Care Change' : 'Low Result Care Change',
        prompt: `A study panel shows markedly ${isHigh ? 'HIGH' : 'LOW'} ${target.name} (${target.shortCode} — ${profile.term}). Which priority nursing care concept applies?`,
        contextHint: `Illustrative AU SI range: ${target.normalRangeText}`,
        options,
        correctOptionId: 'correct',
        explanation: `${profile.escalationTrigger} Common hospital causes: ${profile.commonCauses.slice(0, 2).join('; ')}.`,
        refLink: { type: 'lab', id: target.id, label: `Open ${target.shortCode} guide` },
      })
    }
  }

  return questions
}

function buildAbbreviationQuestions(
  abbrPool: MedicalAbbreviation[],
  seed: number,
  count: number,
): LearnQuizQuestion[] {
  const usable = abbrPool.filter((a) => a.plausibleDistractors && a.plausibleDistractors.length >= 3)
  const source = usable.length >= 4 ? usable : MEDICAL_ABBREVIATIONS
  const pool: MedicalAbbreviation[] = seededShuffle(source, seed + 53)
  const questions: LearnQuizQuestion[] = []

  for (let i = 0; i < pool.length && questions.length < count; i++) {
    const target = pool[i]
    const distractors = target.plausibleDistractors
    if (!distractors || distractors.length < 3) continue

    const options = seededShuffle(
      [
        { id: 'correct', text: target.meaning },
        ...distractors.map((text, idx) => ({ id: `d-${idx}`, text })),
      ],
      seed + i * 59,
    )

    questions.push({
      id: `lq-abbr-${target.id}-${seed}`,
      track: 'abbreviations',
      categoryTag: target.isErrorProne ? 'ACSQHC Error-Prone Trap' : 'Acronym-Matched Recall',
      prompt: target.isErrorProne
        ? `"${target.abbr}" is on the ACSQHC Error-Prone ("Do Not Use") list. What is its intended meaning (and why must you write it out in full)?`
        : `What does "${target.abbr}" stand for in Australian hospital documentation?`,
      contextHint: target.contextExample,
      options,
      correctOptionId: 'correct',
      explanation: target.isErrorProne
        ? `${target.abbr} means "${target.meaning}". Risk: ${target.errorProneReason ?? 'Easily misread.'} Safe ACSQHC alternative: ${target.safeAlternative ?? 'Write in full.'}`
        : `${target.abbr} = ${target.meaning}. ${target.nursingNote}`,
      refLink: { type: 'abbr', id: target.id, label: `View ${target.abbr} in Glossary` },
    })
  }

  return questions
}

function buildSafetyHandoverQuestions(
  medsPool: Medication[],
  abbrPool: MedicalAbbreviation[],
  seed: number,
  count: number,
): LearnQuizQuestion[] {
  const questions: LearnQuizQuestion[] = []
  const medSource = medsPool.length >= 4 ? medsPool : MEDICATIONS
  const abbrSource = abbrPool.length >= 4 ? abbrPool : MEDICAL_ABBREVIATIONS

  // 1. Reversal Agent matching questions from real meds with antidotes
  const withAntidote = seededShuffle(
    medSource.filter((m) => Boolean(m.reversalAgent)),
    seed + 61,
  )
  for (let i = 0; i < Math.min(4, withAntidote.length); i++) {
    const target = withAntidote[i]
    const distractors = seededShuffle(
      withAntidote.filter((m) => m.id !== target.id && m.reversalAgent !== target.reversalAgent),
      seed + i * 67,
    )
      .map((d) => d.reversalAgent!)
      .filter((txt, idx, arr) => arr.indexOf(txt) === idx)
      .slice(0, 3)

    if (distractors.length < 3) continue
    const options = seededShuffle(
      [
        { id: 'correct', text: target.reversalAgent! },
        ...distractors.map((text, idx) => ({ id: `d-${idx}`, text })),
      ],
      seed + i * 71,
    )

    questions.push({
      id: `lq-safe-antidote-${target.id}-${seed}`,
      track: 'safety-handover',
      categoryTag: 'Emergency Reversal Agent',
      prompt: `Which emergency reversal agent / antidote corresponds to ${target.genericName} (${target.drugClass}) toxicity?`,
      contextHint: target.apinch ? `APINCH High-Alert: ${target.apinch}` : undefined,
      options,
      correctOptionId: 'correct',
      explanation: `${target.genericName} reversal concept: ${target.reversalAgent}. Always verify exact emergency dilution and protocol in AIDH / local hospital policy.`,
      refLink: { type: 'med', id: target.id, label: `Open ${target.genericName}` },
    })
  }

  // 2. ACSQHC Error-Prone "Write Instead" questions
  const errorProne = seededShuffle(
    abbrSource.filter((a) => a.isErrorProne && a.safeAlternative),
    seed + 73,
  )
  for (let i = 0; i < Math.min(3, errorProne.length); i++) {
    const target = errorProne[i]
    const distractors = seededShuffle(
      errorProne.filter((a) => a.id !== target.id && a.safeAlternative !== target.safeAlternative),
      seed + i * 79,
    )
      .map((d) => d.safeAlternative!)
      .slice(0, 3)

    if (distractors.length < 3) continue
    const options = seededShuffle(
      [
        { id: 'correct', text: target.safeAlternative! },
        ...distractors.map((text, idx) => ({ id: `d-${idx}`, text })),
      ],
      seed + i * 83,
    )

    questions.push({
      id: `lq-safe-acsqhc-${target.id}-${seed}`,
      track: 'safety-handover',
      categoryTag: 'ACSQHC Safe Charting',
      prompt: `You spot the banned abbreviation "${target.abbr}" (${target.meaning}) on a medication order. What is the ACSQHC-safe written alternative?`,
      contextHint: target.errorProneReason,
      options,
      correctOptionId: 'correct',
      explanation: `ACSQHC standard for "${target.abbr}": ${target.safeAlternative} (${target.errorProneReason ?? 'Prevents misreading errors.'})`,
      refLink: { type: 'abbr', id: target.id, label: `Inspect ${target.abbr} trap` },
    })
  }

  // 3. APINCH High-Alert safety checks
  const apinchMeds = seededShuffle(
    medSource.filter((m) => m.highAlert && m.apinch),
    seed + 89,
  )
  for (let i = 0; i < apinchMeds.length && questions.length < count; i++) {
    const target = apinchMeds[i]
    const nonApinch = seededShuffle(
      medSource.filter((m) => !m.highAlert),
      seed + i * 97,
    ).slice(0, 3)

    const options = seededShuffle(
      [
        { id: 'correct', text: `${target.genericName} (${target.drugClass})` },
        ...nonApinch.map((d, idx) => ({
          id: `d-${idx}`,
          text: `${d.genericName} (${d.drugClass})`,
        })),
      ],
      seed + i * 101,
    )

    questions.push({
      id: `lq-safe-apinch-${target.id}-${seed}`,
      track: 'safety-handover',
      categoryTag: 'APINCH High-Alert Identification',
      prompt: `Which of these medications belongs to Australia’s ACSQHC APINCH High-Risk Medicine list (${target.apinch})?`,
      options,
      correctOptionId: 'correct',
      explanation: `${target.genericName} is an APINCH High-Alert medicine (${target.apinch}). Priority check: ${target.preAdminChecks[0]}`,
      refLink: { type: 'med', id: target.id, label: `Open ${target.genericName}` },
    })
  }

  return seededShuffle(questions, seed + 107).slice(0, count)
}

export function generateLearnTrackQuiz(
  track: LearnTrackId,
  seed: number,
  count = 8,
  activeMeds: Medication[] = MEDICATIONS,
  activeAbbrs: MedicalAbbreviation[] = MEDICAL_ABBREVIATIONS,
): LearnQuizQuestion[] {
  if (track === 'medications') return buildMedicationQuestions(activeMeds, seed, count)
  if (track === 'labs') return buildBloodTestQuestions(seed, count)
  if (track === 'abbreviations') return buildAbbreviationQuestions(activeAbbrs, seed, count)
  if (track === 'safety-handover')
    return buildSafetyHandoverQuestions(activeMeds, activeAbbrs, seed, count)

  // 'all' => balanced Mixed Ward Mastery Quiz across all 4 tracks
  const meds = buildMedicationQuestions(activeMeds, seed + 1, 2)
  const labs = buildBloodTestQuestions(seed + 2, 2)
  const abbrs = buildAbbreviationQuestions(activeAbbrs, seed + 3, 2)
  const safety = buildSafetyHandoverQuestions(activeMeds, activeAbbrs, seed + 4, 2)
  return seededShuffle([...meds, ...labs, ...abbrs, ...safety], seed + 131).slice(0, count)
}
