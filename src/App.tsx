import { useEffect, useMemo, useState } from 'react'
import { Toaster } from 'sonner'
import { AbbreviationsView } from './components/AbbreviationsView'
import { AppShell } from './components/AppShell'
import { BloodTestsView } from './components/BloodTestsView'
import { GlobalSearchModal } from './components/GlobalSearchModal'
import { HomeHubView } from './components/HomeHubView'
import { LabQuizView } from './components/LabQuizView'
import { LearnView } from './components/LearnView'
import { LegalDisclaimerGate } from './components/LegalDisclaimerGate'
import { MedicationsView } from './components/MedicationsView'
import { SourcesAndLegalModal } from './components/SourcesAndLegalModal'
import { StudyHubView } from './components/StudyHubView'
import { MEDICAL_ABBREVIATIONS } from './data/abbreviations'
import { LEGAL_METADATA } from './data/legalAndSources'
import { MEDICATIONS } from './data/medications'
import { useStudyState } from './hooks/useStudyState'
import type { AppSection } from './types/clinical'
import { hideNativeSplash, registerNativeBackHandler } from './utils/nativeBridge'

export default function App() {
  const {
    state,
    toggleTheme,
    acceptDisclaimer,
    updateStudyReminder,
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
  const [legalOpen, setLegalOpen] = useState(false)
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null)
  const [selectedMedId, setSelectedMedId] = useState<string | null>(null)
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null)
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)
  const [highlightedAbbrId, setHighlightedAbbrId] = useState<string | null>(null)
  const [launchAbbrQuiz, setLaunchAbbrQuiz] = useState(false)

  const disclaimerNeeded = state.disclaimerAcceptedVersion !== LEGAL_METADATA.disclaimerVersion

  const allMedications = useMemo(
    () => [...state.customMedications, ...MEDICATIONS],
    [state.customMedications],
  )

  const allAbbreviations = useMemo(
    () => [...state.customAbbreviations, ...MEDICAL_ABBREVIATIONS],
    [state.customAbbreviations],
  )

  useEffect(() => {
    void hideNativeSplash()
  }, [])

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

  useEffect(() => {
    return registerNativeBackHandler(() => {
      if (legalOpen) {
        setLegalOpen(false)
        return true
      }
      if (searchOpen) {
        setSearchOpen(false)
        return true
      }
      if (section === 'medications' && selectedMedId) {
        setSelectedMedId(null)
        return true
      }
      if (section === 'labs' && selectedLabId) {
        setSelectedLabId(null)
        return true
      }
      if (section === 'quiz' && selectedCaseId) {
        setSelectedCaseId(null)
        return true
      }
      if (section !== 'home') {
        setSection('home')
        return true
      }
      return false
    })
  }, [legalOpen, searchOpen, section, selectedMedId, selectedLabId, selectedCaseId])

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

  const openLegal = () => setLegalOpen(true)

  return (
    <>
      <Toaster position="bottom-right" richColors theme={state.theme} />

      {disclaimerNeeded && <LegalDisclaimerGate onAccept={acceptDisclaimer} />}

      <SourcesAndLegalModal
        open={legalOpen}
        onClose={() => setLegalOpen(false)}
        acceptedAt={state.disclaimerAcceptedAt}
      />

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
        onOpenLegal={openLegal}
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
            onOpenLegal={openLegal}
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
            onOpenLegal={openLegal}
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
            onOpenLegal={openLegal}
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
            onOpenLegal={openLegal}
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
            onOpenLegal={openLegal}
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
            onOpenLegal={openLegal}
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
            onUpdateStudyReminder={updateStudyReminder}
            onOpenLegal={openLegal}
          />
        )}
      </AppShell>
    </>
  )
}
