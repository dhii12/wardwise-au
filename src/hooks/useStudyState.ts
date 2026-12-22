import { useCallback, useEffect, useState } from 'react'
import { LEGAL_METADATA } from '../data/legalAndSources'
import type {
  AppSection,
  CustomWardItem,
  LearnTrackId,
  MasteryStatus,
  MedicalAbbreviation,
  Medication,
  StudyReminderSettings,
  UserStudyState,
} from '../types/clinical'
import { syncNativeChrome } from '../utils/nativeBridge'

const STORAGE_KEY = 'wardwise-au-study-state-v2'
const LEGACY_STORAGE_KEY = 'wardwise-au-study-state-v1'

function createDefaultState(): UserStudyState {
  return {
    theme: 'light',
    bookmarkedMeds: [],
    bookmarkedLabs: [],
    bookmarkedAbbrs: [],
    mastery: {},
    personalNotes: {},
    completedCases: {},
    completedLessons: [],
    abbrQuizBest: { correct: 0, total: 0 },
    learnTrackQuizBest: {},
    tutorialProgress: { fullTourSeen: false, viewedPageGuides: [] },
    customItems: [],
    customMedications: [],
    customAbbreviations: [],
    hiddenMedIds: [],
    hiddenAbbrIds: [],
  }
}

function loadState(): UserStudyState {
  try {
    const rawV2 = localStorage.getItem(STORAGE_KEY)
    const raw = rawV2 ?? localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return createDefaultState()
    const parsed = JSON.parse(raw) as Partial<UserStudyState>
    return {
      ...createDefaultState(),
      ...parsed,
      // Default cleanly to white/light interface when migrating from v1
      theme: rawV2 && parsed.theme === 'dark' ? 'dark' : 'light',
      bookmarkedMeds: Array.isArray(parsed.bookmarkedMeds) ? parsed.bookmarkedMeds : [],
      bookmarkedLabs: Array.isArray(parsed.bookmarkedLabs) ? parsed.bookmarkedLabs : [],
      bookmarkedAbbrs: Array.isArray(parsed.bookmarkedAbbrs) ? parsed.bookmarkedAbbrs : [],
      mastery: parsed.mastery && typeof parsed.mastery === 'object' ? parsed.mastery : {},
      personalNotes:
        parsed.personalNotes && typeof parsed.personalNotes === 'object' ? parsed.personalNotes : {},
      completedCases:
        parsed.completedCases && typeof parsed.completedCases === 'object'
          ? parsed.completedCases
          : {},
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      abbrQuizBest:
        parsed.abbrQuizBest && typeof parsed.abbrQuizBest.correct === 'number'
          ? parsed.abbrQuizBest
          : { correct: 0, total: 0 },
      learnTrackQuizBest:
        parsed.learnTrackQuizBest && typeof parsed.learnTrackQuizBest === 'object'
          ? parsed.learnTrackQuizBest
          : {},
      tutorialProgress:
        parsed.tutorialProgress && typeof parsed.tutorialProgress === 'object'
          ? {
              fullTourSeen: Boolean(parsed.tutorialProgress.fullTourSeen),
              viewedPageGuides: Array.isArray(parsed.tutorialProgress.viewedPageGuides)
                ? parsed.tutorialProgress.viewedPageGuides
                : [],
            }
          : { fullTourSeen: false, viewedPageGuides: [] },
      customItems: Array.isArray(parsed.customItems) ? parsed.customItems : [],
      customMedications: Array.isArray(parsed.customMedications) ? parsed.customMedications : [],
      customAbbreviations: Array.isArray(parsed.customAbbreviations)
        ? parsed.customAbbreviations
        : [],
      hiddenMedIds: Array.isArray(parsed.hiddenMedIds) ? parsed.hiddenMedIds : [],
      hiddenAbbrIds: Array.isArray(parsed.hiddenAbbrIds) ? parsed.hiddenAbbrIds : [],
    }
  } catch {
    return createDefaultState()
  }
}

export function useStudyState() {
  const [state, setState] = useState<UserStudyState>(loadState)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore quota errors gracefully
    }
  }, [state])

  useEffect(() => {
    const root = document.documentElement
    if (state.theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    void syncNativeChrome(state.theme)
  }, [state.theme])

  const acceptDisclaimer = useCallback(() => {
    setState((prev) => ({
      ...prev,
      disclaimerAcceptedVersion: LEGAL_METADATA.disclaimerVersion,
      disclaimerAcceptedAt: new Date().toISOString(),
    }))
  }, [])

  const updateStudyReminder = useCallback((studyReminder: StudyReminderSettings) => {
    setState((prev) => ({ ...prev, studyReminder }))
  }, [])

  const markFullTourSeen = useCallback(() => {
    setState((prev) => ({
      ...prev,
      tutorialProgress: {
        fullTourSeen: true,
        viewedPageGuides: prev.tutorialProgress?.viewedPageGuides ?? [],
      },
    }))
  }, [])

  const markPageGuideViewed = useCallback((section: AppSection) => {
    setState((prev) => {
      const existing = prev.tutorialProgress?.viewedPageGuides ?? []
      if (existing.includes(section)) return prev
      return {
        ...prev,
        tutorialProgress: {
          fullTourSeen: prev.tutorialProgress?.fullTourSeen ?? false,
          viewedPageGuides: [...existing, section],
        },
      }
    })
  }, [])

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }))
  }, [])

  const toggleBookmark = useCallback((kind: 'med' | 'lab' | 'abbr', id: string): boolean => {
    let added = false
    setState((prev) => {
      const key =
        kind === 'med' ? 'bookmarkedMeds' : kind === 'lab' ? 'bookmarkedLabs' : 'bookmarkedAbbrs'
      const exists = prev[key].includes(id)
      added = !exists
      return {
        ...prev,
        [key]: exists ? prev[key].filter((x) => x !== id) : [...prev[key], id],
      }
    })
    return added
  }, [])

  const setMasteryStatus = useCallback((key: string, status: MasteryStatus | null) => {
    setState((prev) => {
      const next = { ...prev.mastery }
      if (status === null) {
        delete next[key]
      } else {
        next[key] = status
      }
      return { ...prev, mastery: next }
    })
  }, [])

  const savePersonalNote = useCallback((key: string, text: string) => {
    setState((prev) => {
      const next = { ...prev.personalNotes }
      const trimmed = text.trim()
      if (!trimmed) {
        delete next[key]
      } else {
        next[key] = trimmed
      }
      return { ...prev, personalNotes: next }
    })
  }, [])

  const recordCaseCompletion = useCallback((caseId: string, score: number, total: number) => {
    setState((prev) => ({
      ...prev,
      completedCases: {
        ...prev.completedCases,
        [caseId]: {
          score,
          total,
          lastAttemptAt: new Date().toISOString(),
        },
      },
    }))
  }, [])

  const toggleLessonComplete = useCallback((lessonId: string, forceComplete?: boolean) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId)
      if (forceComplete === true) {
        return exists
          ? prev
          : { ...prev, completedLessons: [...prev.completedLessons, lessonId] }
      }
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((x) => x !== lessonId)
          : [...prev.completedLessons, lessonId],
      }
    })
  }, [])

  const recordAbbrQuizScore = useCallback((correct: number, total: number) => {
    setState((prev) => {
      const prevPct =
        prev.abbrQuizBest.total > 0 ? prev.abbrQuizBest.correct / prev.abbrQuizBest.total : -1
      const nextPct = total > 0 ? correct / total : 0
      if (nextPct > prevPct || (nextPct === prevPct && total > prev.abbrQuizBest.total)) {
        return { ...prev, abbrQuizBest: { correct, total } }
      }
      return prev
    })
  }, [])

  const recordLearnTrackQuizScore = useCallback(
    (track: LearnTrackId, correct: number, total: number) => {
      setState((prev) => {
        const current = prev.learnTrackQuizBest?.[track]
        const prevPct = current && current.total > 0 ? current.correct / current.total : -1
        const nextPct = total > 0 ? correct / total : 0
        if (nextPct > prevPct || (nextPct === prevPct && total > (current?.total ?? 0))) {
          return {
            ...prev,
            learnTrackQuizBest: {
              ...(prev.learnTrackQuizBest ?? {}),
              [track]: { correct, total },
            },
          }
        }
        return prev
      })
    },
    [],
  )

  const addCustomItem = useCallback((item: Omit<CustomWardItem, 'id' | 'createdAt'>) => {
    const newItem: CustomWardItem = {
      ...item,
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    }
    setState((prev) => ({
      ...prev,
      customItems: [newItem, ...prev.customItems],
    }))
  }, [])

  const deleteCustomItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customItems: prev.customItems.filter((item) => item.id !== id),
    }))
  }, [])

  const addCustomMedication = useCallback((med: Omit<Medication, 'id' | 'isCustom'>): Medication => {
    const created: Medication = {
      ...med,
      id: `custom-med-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      isCustom: true,
    }
    setState((prev) => ({
      ...prev,
      customMedications: [created, ...prev.customMedications],
    }))
    return created
  }, [])

  const deleteCustomMedication = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customMedications: prev.customMedications.filter((m) => m.id !== id),
      bookmarkedMeds: prev.bookmarkedMeds.filter((x) => x !== id),
    }))
  }, [])

  const addCustomAbbreviation = useCallback(
    (abbr: Omit<MedicalAbbreviation, 'id' | 'isCustom'>): MedicalAbbreviation => {
      const created: MedicalAbbreviation = {
        ...abbr,
        id: `custom-abbr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        isCustom: true,
      }
      setState((prev) => ({
        ...prev,
        customAbbreviations: [created, ...prev.customAbbreviations],
      }))
      return created
    },
    [],
  )

  const deleteCustomAbbreviation = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customAbbreviations: prev.customAbbreviations.filter((a) => a.id !== id),
      bookmarkedAbbrs: prev.bookmarkedAbbrs.filter((x) => x !== id),
      hiddenAbbrIds: prev.hiddenAbbrIds.filter((x) => x !== id),
    }))
  }, [])

  const hideMedication = useCallback((id: string) => {
    setState((prev) =>
      prev.hiddenMedIds.includes(id)
        ? prev
        : { ...prev, hiddenMedIds: [...prev.hiddenMedIds, id] },
    )
  }, [])

  const unhideMedication = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      hiddenMedIds: prev.hiddenMedIds.filter((x) => x !== id),
    }))
  }, [])

  const restoreAllHiddenMedications = useCallback(() => {
    setState((prev) => ({ ...prev, hiddenMedIds: [] }))
  }, [])

  const hideAbbreviation = useCallback((id: string) => {
    setState((prev) =>
      prev.hiddenAbbrIds.includes(id)
        ? prev
        : { ...prev, hiddenAbbrIds: [...prev.hiddenAbbrIds, id] },
    )
  }, [])

  const unhideAbbreviation = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      hiddenAbbrIds: prev.hiddenAbbrIds.filter((x) => x !== id),
    }))
  }, [])

  const restoreAllHiddenAbbreviations = useCallback(() => {
    setState((prev) => ({ ...prev, hiddenAbbrIds: [] }))
  }, [])

  const exportBackupJson = useCallback(() => {
    const payload = {
      app: 'WardWise AU',
      schemaVersion: 2,
      exportedAt: new Date().toISOString(),
      data: state,
    }
    return JSON.stringify(payload, null, 2)
  }, [state])

  const importBackupJson = useCallback((rawText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawText) as { data?: Partial<UserStudyState> } | Partial<UserStudyState>
      const data = 'data' in parsed && parsed.data ? parsed.data : (parsed as Partial<UserStudyState>)
      if (!data || typeof data !== 'object') {
        return { ok: false, error: 'Backup file format is invalid.' }
      }
      setState((prev) => ({
        ...prev,
        ...data,
        bookmarkedMeds: Array.isArray(data.bookmarkedMeds) ? data.bookmarkedMeds : prev.bookmarkedMeds,
        bookmarkedLabs: Array.isArray(data.bookmarkedLabs) ? data.bookmarkedLabs : prev.bookmarkedLabs,
        bookmarkedAbbrs: Array.isArray(data.bookmarkedAbbrs) ? data.bookmarkedAbbrs : prev.bookmarkedAbbrs,
        mastery: data.mastery && typeof data.mastery === 'object' ? data.mastery : prev.mastery,
        personalNotes:
          data.personalNotes && typeof data.personalNotes === 'object'
            ? data.personalNotes
            : prev.personalNotes,
        completedCases:
          data.completedCases && typeof data.completedCases === 'object'
            ? data.completedCases
            : prev.completedCases,
        completedLessons: Array.isArray(data.completedLessons)
          ? data.completedLessons
          : prev.completedLessons,
        customItems: Array.isArray(data.customItems) ? data.customItems : prev.customItems,
        customMedications: Array.isArray(data.customMedications)
          ? data.customMedications
          : prev.customMedications,
        customAbbreviations: Array.isArray(data.customAbbreviations)
          ? data.customAbbreviations
          : prev.customAbbreviations,
        hiddenMedIds: Array.isArray(data.hiddenMedIds) ? data.hiddenMedIds : prev.hiddenMedIds,
        hiddenAbbrIds: Array.isArray(data.hiddenAbbrIds)
          ? data.hiddenAbbrIds
          : prev.hiddenAbbrIds,
      }))
      return { ok: true }
    } catch {
      return { ok: false, error: 'Could not read JSON file. Please select a valid WardWise AU backup.' }
    }
  }, [])

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...createDefaultState(),
      theme: prev.theme,
      disclaimerAcceptedVersion: prev.disclaimerAcceptedVersion,
      disclaimerAcceptedAt: prev.disclaimerAcceptedAt,
      studyReminder: prev.studyReminder,
      tutorialProgress: prev.tutorialProgress,
    }))
  }, [])

  return {
    state,
    toggleTheme,
    acceptDisclaimer,
    updateStudyReminder,
    markFullTourSeen,
    markPageGuideViewed,
    toggleBookmark,
    setMasteryStatus,
    savePersonalNote,
    recordCaseCompletion,
    toggleLessonComplete,
    recordAbbrQuizScore,
    recordLearnTrackQuizScore,
    addCustomItem,
    deleteCustomItem,
    addCustomMedication,
    deleteCustomMedication,
    addCustomAbbreviation,
    deleteCustomAbbreviation,
    hideMedication,
    unhideMedication,
    restoreAllHiddenMedications,
    hideAbbreviation,
    unhideAbbreviation,
    restoreAllHiddenAbbreviations,
    exportBackupJson,
    importBackupJson,
    resetProgress,
  }
}
