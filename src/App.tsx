import { useEffect, useState } from 'react'
import { Toaster } from 'sonner'
import { AbbreviationsView } from './components/AbbreviationsView'
import { AppShell } from './components/AppShell'
import { BloodTestsView } from './components/BloodTestsView'
import { GlobalSearchModal } from './components/GlobalSearchModal'
import { LabQuizView } from './components/LabQuizView'
import { MedicationsView } from './components/MedicationsView'
import { StudyHubView } from './components/StudyHubView'
import { LAB_QUIZ_CASES } from './data/labQuizCases'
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
    recordAbbrQuizScore,
    addCustomItem,
    deleteCustomItem,
    exportBackupJson,
    importBackupJson,
    resetProgress,
  } = useStudyState()

  const [section, setSection] = useState<AppSection>('medications')
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedMedId, setSelectedMedId] = useState<string | null>(null)
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null)
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)
  const [highlightedAbbrId, setHighlightedAbbrId] = useState<string | null>(null)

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
    setHighlightedAbbrId(id)
    setSection('abbreviations')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const totalBookmarks =
    state.bookmarkedMeds.length + state.bookmarkedLabs.length + state.bookmarkedAbbrs.length

  return (
    <>
      <Toaster position="bottom-right" richColors theme={state.theme} />

      {searchOpen && (
        <GlobalSearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectMedication={navigateToMedication}
          onSelectLab={navigateToLab}
          onSelectCase={navigateToCase}
          onSelectAbbreviation={navigateToAbbreviation}
        />
      )}

      <AppShell
        activeSection={section}
        onChangeSection={(next) => {
          setSection(next)
          window.scrollTo({ top: 0 })
        }}
        onOpenSearch={() => setSearchOpen(true)}
        theme={state.theme}
        onToggleTheme={toggleTheme}
        bookmarkCount={totalBookmarks}
        completedCaseCount={Object.keys(state.completedCases).length}
        totalCaseCount={LAB_QUIZ_CASES.length}
      >
        {section === 'medications' && (
          <MedicationsView
            selectedMedId={selectedMedId}
            onSelectMed={setSelectedMedId}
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
            highlightedAbbrId={highlightedAbbrId}
            bookmarkedAbbrs={state.bookmarkedAbbrs}
            onToggleBookmark={(id) => toggleBookmark('abbr', id)}
            abbrQuizBest={state.abbrQuizBest}
            onRecordQuizScore={recordAbbrQuizScore}
          />
        )}

        {section === 'study-hub' && (
          <StudyHubView
            state={state}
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
