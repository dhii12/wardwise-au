import { useCallback, useEffect, useState } from 'react'
import type { CustomWardItem, MasteryStatus, UserStudyState } from '../types/clinical'

const STORAGE_KEY = 'wardwise-au-study-state-v1'

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function createDefaultState(): UserStudyState {
  return {
    theme: getInitialTheme(),
    bookmarkedMeds: [],
    bookmarkedLabs: [],
    bookmarkedAbbrs: [],
    mastery: {},
    personalNotes: {},
    completedCases: {},
    abbrQuizBest: { correct: 0, total: 0 },
    customItems: [],
  }
}

function loadState(): UserStudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultState()
    const parsed = JSON.parse(raw) as Partial<UserStudyState>
    return {
      ...createDefaultState(),
      ...parsed,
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
      abbrQuizBest:
        parsed.abbrQuizBest && typeof parsed.abbrQuizBest.correct === 'number'
          ? parsed.abbrQuizBest
          : { correct: 0, total: 0 },
      customItems: Array.isArray(parsed.customItems) ? parsed.customItems : [],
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
  }, [state.theme])

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }))
  }, [])

  const toggleBookmark = useCallback(
    (kind: 'med' | 'lab' | 'abbr', id: string): boolean => {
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
    },
    [],
  )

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

  const recordAbbrQuizScore = useCallback((correct: number, total: number) => {
    setState((prev) => {
      const prevPct = prev.abbrQuizBest.total > 0 ? prev.abbrQuizBest.correct / prev.abbrQuizBest.total : -1
      const nextPct = total > 0 ? correct / total : 0
      if (nextPct > prevPct || (nextPct === prevPct && total > prev.abbrQuizBest.total)) {
        return { ...prev, abbrQuizBest: { correct, total } }
      }
      return prev
    })
  }, [])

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

  const exportBackupJson = useCallback(() => {
    const payload = {
      app: 'WardWise AU',
      schemaVersion: 1,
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
        customItems: Array.isArray(data.customItems) ? data.customItems : prev.customItems,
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
    }))
  }, [])

  return {
    state,
    toggleTheme,
    toggleBookmark,
    setMasteryStatus,
    savePersonalNote,
    recordCaseCompletion,
    recordAbbrQuizScore,
    addCustomItem,
    deleteCustomItem,
    exportBackupJson,
    importBackupJson,
    resetProgress,
  }
}
