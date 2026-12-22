import { useEffect, useMemo, useState } from 'react'
import { Toaster } from 'sonner'
import { AbbreviationsView } from './components/AbbreviationsView'
import { AppShell } from './components/AppShell'
import { BloodTestsView } from './components/BloodTestsView'
import { GlobalSearchModal } from './components/GlobalSearchModal'
import { HomeHubView } from './components/HomeHubView'
import { LabQuizView } from './components/LabQuizView'
import { LearnView } from './components/LearnView'
import { MedicationsView } from './components/MedicationsView'
import { StudyHubView } from './components/StudyHubView'
import { MEDICAL_ABBREVIATIONS } from './data/abbreviations'
import { MEDICATIONS } from './data/medications'
import { useStudyState } from './hooks/useStudyState'
import type { AppSection } from './types/clinical'

export default function App() {
  const {
    state,
    toggleTheme,
    toggleBookmark,
    setMasteryStatus,
    savePersonalNote,
    recordCaseCompletion,
    toggleLessonComplete,
    recordAbbrQuizScore,
    addCustomItem,
    deleteCustomItem,
    addCustomMedication,
    deleteCustomMedication,
    addCustomAbbreviation,
    deleteCustomAbbreviation,
    exportBackupJson,
    importBackupJson,
    resetProgress,
  } = useStudyState()

  const [section, setSection] = useState<AppSection>('home')
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null)
  const [selectedMedId, setSelectedMedId] = useState<string | null>(null)
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null)
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)
  const [highlightedAbbrId, setHighlightedAbbrId] = useState<string | null>(null)
  const [launchAbbrQuiz, setLaunchAbbrQuiz] = useState(false)

  const allMedications = useMemo(
    () => [...state.customMedications, ...MEDICATIONS],
    [state.customMedications],
  )

  const allAbbreviations = useMemo(
    () => [...state.customAbbreviations, ...MEDICAL_ABBREVIATIONS],
    [state.customAbbreviations],
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const navigateSection = (next: AppSection) => {
    if (next !== 'abbreviations') setLaunchAbbrQuiz(false)
    setSection(next)
    window.scrollTo({ top: 0 })
  }

  const navigateToLesson = (id: string) => {
    setSelectedLessonId(id)
    setSection('learn')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToMedication = (id: string) => {
    setSelectedMedId(id)
    setSection('medications')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToLab = (id: string) => {
    setSelectedLabId(id)
    setSection('labs')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToCase = (id: string) => {
    setSelectedCaseId(id)
    setSection('quiz')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigateToAbbreviation = (id: string) => {
    setLaunchAbbrQuiz(false)
    setHighlightedAbbrId(id)
    setSection('abbreviations')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleStartHardAbbrQuiz = () => {
    setLaunchAbbrQuiz(true)
    setSection('abbreviations')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Toaster position="bottom-right" richColors theme={state.theme} />

      {searchOpen && (
        <GlobalSearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          allMedications={allMedications}
          allAbbreviations={allAbbreviations}
          onSelectLesson={navigateToLesson}
          onSelectMedication={navigateToMedication}
          onSelectLab={navigateToLab}
          onSelectCase={navigateToCase}
          onSelectAbbreviation={navigateToAbbreviation}
        />
      )}

      <AppShell
        activeSection={section}
        onChangeSection={navigateSection}
        onOpenSearch={() => setSearchOpen(true)}
        theme={state.theme}
        onToggleTheme={toggleTheme}
      >
        {section === 'home' && (
          <HomeHubView
            state={state}
            allMedications={allMedications}
            allAbbreviations={allAbbreviations}
            onNavigateSection={navigateSection}
            onSelectLesson={navigateToLesson}
            onSelectMedication={navigateToMedication}
            onSelectLab={navigateToLab}
            onSelectCase={navigateToCase}
            onSelectAbbreviation={navigateToAbbreviation}
            onStartHardAbbrQuiz={handleStartHardAbbrQuiz}
          />
        )}

        {section === 'learn' && (
          <LearnView
            selectedLessonId={selectedLessonId}
            onSelectLesson={setSelectedLessonId}
            completedLessons={state.completedLessons}
            onToggleLessonComplete={toggleLessonComplete}
            onNavigateToMedication={navigateToMedication}
            onNavigateToLab={navigateToLab}
            onNavigateToCase={navigateToCase}
            onStartAbbrQuiz={handleStartHardAbbrQuiz}
          />
        )}

        {section === 'medications' && (
          <MedicationsView
            allMedications={allMedications}
            selectedMedId={selectedMedId}
            onSelectMed={setSelectedMedId}
            onAddMedication={addCustomMedication}
            onDeleteMedication={deleteCustomMedication}
            onNavigateToLab={navigateToLab}
            bookmarkedMeds={state.bookmarkedMeds}
            onToggleBookmark={(id) => toggleBookmark('med', id)}
            mastery={state.mastery}
            onSetMastery={setMasteryStatus}
            personalNotes={state.personalNotes}
            onSaveNote={savePersonalNote}
          />
        )}

        {section === 'labs' && (
          <BloodTestsView
            allMedications={allMedications}
            selectedLabId={selectedLabId}
            onSelectLab={setSelectedLabId}
            onNavigateToMedication={navigateToMedication}
            onNavigateToCase={navigateToCase}
            bookmarkedLabs={state.bookmarkedLabs}
            onToggleBookmark={(id) => toggleBookmark('lab', id)}
            mastery={state.mastery}
            onSetMastery={setMasteryStatus}
            personalNotes={state.personalNotes}
            onSaveNote={savePersonalNote}
          />
        )}

        {section === 'quiz' && (
          <LabQuizView
            selectedCaseId={selectedCaseId}
            onSelectCase={setSelectedCaseId}
            completedCases={state.completedCases}
            onCompleteCase={recordCaseCompletion}
            onNavigateToLab={navigateToLab}
            onNavigateToMedication={navigateToMedication}
          />
        )}

        {section === 'abbreviations' && (
          <AbbreviationsView
            allAbbreviations={allAbbreviations}
            onAddAbbreviation={addCustomAbbreviation}
            onDeleteAbbreviation={deleteCustomAbbreviation}
            highlightedAbbrId={highlightedAbbrId}
            initialQuizOpen={launchAbbrQuiz}
            bookmarkedAbbrs={state.bookmarkedAbbrs}
            onToggleBookmark={(id) => toggleBookmark('abbr', id)}
            abbrQuizBest={state.abbrQuizBest}
            onRecordQuizScore={recordAbbrQuizScore}
          />
        )}

        {section === 'study-hub' && (
          <StudyHubView
            state={state}
            allMedications={allMedications}
            allAbbreviations={allAbbreviations}
            onNavigateToLesson={navigateToLesson}
            onNavigateToMedication={navigateToMedication}
            onNavigateToLab={navigateToLab}
            onNavigateToCase={navigateToCase}
            onNavigateToAbbreviation={navigateToAbbreviation}
            onAddCustomItem={addCustomItem}
            onDeleteCustomItem={deleteCustomItem}
            onExportBackup={exportBackupJson}
            onImportBackup={importBackupJson}
            onResetProgress={resetProgress}
          />
        )}
      </AppShell>
    </>
  )
}
