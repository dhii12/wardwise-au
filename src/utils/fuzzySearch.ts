import type { BloodTest, MedicalAbbreviation, Medication } from '../types/clinical'
import { getLaymanDrugClass } from './laymanTerms.ts'

/**
 * Normalises common clinical spelling variations (e.g., AU/US/phonetic typos:
 * frusemide -> furosemide, y/i, ph/f, double letters, punctuation).
 */
function normalizeClinicalToken(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/frusemide/g, 'furosemide')
    .replace(/acetaminophen/g, 'paracetamol')
    .replace(/epinephrine/g, 'adrenaline')
    .replace(/norepinephrine/g, 'noradrenaline')
    .replace(/albuterol/g, 'salbutamol')
    .replace(/lignocaine/g, 'lidocaine')
    .replace(/ph/g, 'f')
    .replace(/ae/g, 'e')
    .replace(/oe/g, 'e')
    .replace(/y/g, 'i')
    .replace(/ck/g, 'k')
    .replace(/c(?=[eiy])/g, 's')
    .replace(/c/g, 'k')
    .replace(/z/g, 's')
    .replace(/(.)\1+/g, '$1')
    .replace(/[^a-z0-9]/g, '')
}

/**
 * Optimal String Alignment (Damerau-Levenshtein) distance — treats adjacent
 * character transpositions (e.g. "bisopralol" vs "bisoprolol") as cost 1.
 */
export function damerauLevenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  if (m === 0) return n
  if (n === 0) return m

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0))
  for (let i = 0; i <= m; i++) dp[i][0] = i
  for (let j = 0; j <= n; j++) dp[0][j] = j

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1)
      }
    }
  }
  return dp[m][n]
}

/**
 * Computes a similarity score in [0, 1] between a query and a candidate string.
 * Combines raw & phonetically-normalised edit distance, prefix matches, and bigrams.
 */
export function tokenSimilarity(rawQuery: string, rawCandidate: string): number {
  const q = rawQuery.toLowerCase().trim()
  const c = rawCandidate.toLowerCase().trim()
  if (!q || !c) return 0
  if (c === q) return 1
  if (c.startsWith(q)) return 0.96
  if (c.includes(q)) return 0.9

  const nq = normalizeClinicalToken(q)
  const nc = normalizeClinicalToken(c)
  if (!nq || !nc) return 0
  if (nc === nq) return 0.95
  if (nc.startsWith(nq)) return 0.9
  if (nc.includes(nq) && nq.length >= 3) return 0.85

  // Compare full token edit distance
  const maxLen = Math.max(nq.length, nc.length)
  const fullDist = damerauLevenshtein(nq, nc)
  let score = 1 - fullDist / maxLen

  // Also compare against same-length prefix when the user typed a partial name with a typo
  if (nc.length > nq.length && nq.length >= 3) {
    const prefix = nc.slice(0, Math.min(nc.length, nq.length + 1))
    const prefDist = damerauLevenshtein(nq, prefix)
    const prefScore = (1 - prefDist / Math.max(nq.length, prefix.length)) * 0.92
    if (prefScore > score) score = prefScore
  }

  // Raw (non-normalised) edit distance bonus to keep exact-letter matches ahead
  const rawDist = damerauLevenshtein(q, c)
  const rawScore = 1 - rawDist / Math.max(q.length, c.length)
  return Math.max(score, rawScore)
}

function splitTokens(text: string): string[] {
  return text
    .split(/[\s/,()\-+]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2)
}

export interface ScoredMatch<T> {
  item: T
  score: number
  isExact: boolean
  matchedHint?: string
}

/**
 * Scores a medication against a free-text query, tolerating spelling typos across
 * generic names, AU brand names, medical class, layman terms, and indications.
 */
export function scoreMedicationQuery(med: Medication, query: string): ScoredMatch<Medication> {
  const q = query.trim().toLowerCase()
  if (!q) return { item: med, score: 1, isExact: true }

  const layman = getLaymanDrugClass(med)
  const exactHay = `${med.genericName} ${med.brandNamesAU.join(' ')} ${med.drugClass} ${layman} ${med.indications.join(' ')} ${med.plainEnglishSummary} ${med.apinch ?? ''}`.toLowerCase()

  if (exactHay.includes(q)) {
    const primaryMatch =
      med.genericName.toLowerCase().startsWith(q) ||
      med.brandNamesAU.some((b) => b.toLowerCase().startsWith(q))
    return {
      item: med,
      score: primaryMatch ? 1 : 0.94,
      isExact: true,
    }
  }

  // Fuzzy scoring against high-signal fields (name & brands weighted slightly higher)
  const primaryCandidates: { text: string; label: string; weight: number }[] = [
    { text: med.genericName, label: med.genericName, weight: 1.0 },
    ...splitTokens(med.genericName).map((t) => ({ text: t, label: med.genericName, weight: 0.99 })),
    ...med.brandNamesAU.map((b) => ({ text: b, label: b, weight: 1.0 })),
    ...med.brandNamesAU.flatMap((b) =>
      splitTokens(b).map((t) => ({ text: t, label: b, weight: 0.98 })),
    ),
    { text: med.drugClass, label: med.drugClass, weight: 0.88 },
    ...splitTokens(med.drugClass).map((t) => ({ text: t, label: med.drugClass, weight: 0.86 })),
    ...(layman
      ? [
          { text: layman, label: layman, weight: 0.88 },
          ...splitTokens(layman).map((t) => ({ text: t, label: layman, weight: 0.86 })),
        ]
      : []),
    ...med.indications.flatMap((ind) =>
      splitTokens(ind).map((t) => ({ text: t, label: ind, weight: 0.78 })),
    ),
  ]

  const queryParts = splitTokens(q)
  let bestScore = 0
  let matchedHint: string | undefined

  if (queryParts.length > 1) {
    // Multi-word query (e.g., "water pil", "blod thiner"): reward matching ALL words
    let total = 0
    for (const part of queryParts) {
      let partBest = 0
      for (const cand of primaryCandidates) {
        const s = tokenSimilarity(part, cand.text) * cand.weight
        if (s > partBest) {
          partBest = s
          if (partBest > bestScore) matchedHint = cand.label
        }
      }
      total += partBest
    }
    bestScore = total / queryParts.length
    // Also check full phrase similarity in case user concatenated or typed full phrase
    for (const cand of primaryCandidates) {
      const s = tokenSimilarity(q, cand.text) * cand.weight
      if (s > bestScore) {
        bestScore = s
        matchedHint = cand.label
      }
    }
  } else {
    for (const cand of primaryCandidates) {
      const s = tokenSimilarity(q, cand.text) * cand.weight
      if (s > bestScore) {
        bestScore = s
        matchedHint = cand.label
      }
    }
  }

  return {
    item: med,
    score: bestScore,
    isExact: false,
    matchedHint,
  }
}

/**
 * Ranks medications for a query with automatic typo tolerance:
 * - Exact/substring matches always rank first.
 * - If there are no exact matches (typos or unlisted sibling names), automatically
 *   returns the closest medications ranked by similarity so the user always sees
 *   the nearest drugs to what they tried to spell.
 */
export function rankMedicationsFuzzy(
  meds: Medication[],
  query: string,
): {
  matches: ScoredMatch<Medication>[]
  hasExactMatches: boolean
  usedFuzzyFallback: boolean
} {
  const q = query.trim()
  if (!q) {
    return {
      matches: meds.map((item) => ({ item, score: 1, isExact: true })),
      hasExactMatches: true,
      usedFuzzyFallback: false,
    }
  }

  const scored = meds.map((m) => scoreMedicationQuery(m, q)).sort((a, b) => b.score - a.score)
  const exact = scored.filter((s) => s.isExact)

  if (exact.length > 0) {
    const strongFuzzy =
      q.length >= 4 ? scored.filter((s) => !s.isExact && s.score >= 0.78).slice(0, 3) : []
    return {
      matches: [...exact, ...strongFuzzy],
      hasExactMatches: true,
      usedFuzzyFallback: strongFuzzy.length > 0,
    }
  }

  // Zero exact hits -> automatically surface the closest spelling/phonetic matches
  const confident = scored.filter((s) => s.score >= 0.42).slice(0, 8)
  const closest = confident.length > 0 ? confident : scored.filter((s) => s.score >= 0.25).slice(0, 5)
  return {
    matches: closest.length > 0 ? closest : scored.slice(0, 4),
    hasExactMatches: false,
    usedFuzzyFallback: true,
  }
}

export function scoreBloodTestQuery(lab: BloodTest, query: string): ScoredMatch<BloodTest> {
  const q = query.trim().toLowerCase()
  if (!q) return { item: lab, score: 1, isExact: true }
  const hay = `${lab.name} ${lab.shortCode} ${lab.high.term} ${lab.low.term} ${lab.whatItMeasures}`.toLowerCase()
  if (hay.includes(q)) return { item: lab, score: 0.96, isExact: true }

  const candidates = [
    lab.name,
    lab.shortCode,
    lab.high.term,
    lab.low.term,
    ...splitTokens(lab.name),
    ...splitTokens(lab.high.term),
    ...splitTokens(lab.low.term),
  ]
  let best = 0
  for (const cand of candidates) {
    const s = tokenSimilarity(q, cand)
    if (s > best) best = s
  }
  return { item: lab, score: best, isExact: false }
}

export function scoreAbbreviationQuery(
  abbr: MedicalAbbreviation,
  query: string,
): ScoredMatch<MedicalAbbreviation> {
  const q = query.trim().toLowerCase()
  if (!q) return { item: abbr, score: 1, isExact: true }
  const hay = `${abbr.abbr} ${abbr.meaning} ${abbr.nursingNote} ${abbr.safeAlternative ?? ''}`.toLowerCase()
  if (hay.includes(q)) return { item: abbr, score: 0.96, isExact: true }

  const candidates = [abbr.abbr, abbr.meaning, ...splitTokens(abbr.meaning)]
  let best = 0
  for (const cand of candidates) {
    const s = tokenSimilarity(q, cand)
    if (s > best) best = s
  }
  return { item: abbr, score: best, isExact: false }
}
