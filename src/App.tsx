import { useEffect, useMemo, useState } from 'react'
import { Toaster, toast } from 'sonner'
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
import { TutorialModal, type TutorialModalMode } from './components/TutorialModal'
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
  } = useStudyState()

  const [section, setSection] = useState<AppSection>('home')
  const [searchOpen, setSearchOpen] = useState(false)
  const [legalOpen, setLegalOpen] = useState(false)
  const [manualTutorialOpen, setManualTutorialOpen] = useState(false)
  const [tutorialMode, setTutorialMode] = useState<TutorialModalMode>('quick-tour')
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null)
  const [selectedMedId, setSelectedMedId] = useState<string | null>(null)
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null)
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null)
  const [highlightedAbbrId, setHighlightedAbbrId] = useState<string | null>(null)
  const [launchAbbrQuiz, setLaunchAbbrQuiz] = useState(false)

  const disclaimerNeeded = state.disclaimerAcceptedVersion !== LEGAL_METADATA.disclaimerVersion
  const shouldForceQuickTour = !disclaimerNeeded && !state.tutorialProgress?.fullTourSeen
  const tutorialOpen = shouldForceQuickTour || manualTutorialOpen
  const effectiveTutorialMode: TutorialModalMode =
    shouldForceQuickTour && !manualTutorialOpen ? 'quick-tour' : tutorialMode

  const viewedGuides = state.tutorialProgress?.viewedPageGuides ?? []

  const allUnfilteredMedications = useMemo(
    () => [...state.customMedications, ...MEDICATIONS],
    [state.customMedications],
  )

  const visibleMedications = useMemo(() => {
    const hidden = new Set(state.hiddenMedIds)
    return allUnfilteredMedications.filter((m) => !hidden.has(m.id))
  }, [allUnfilteredMedications, state.hiddenMedIds])

  const allUnfilteredAbbreviations = useMemo(
    () => [...state.customAbbreviations, ...MEDICAL_ABBREVIATIONS],
    [state.customAbbreviations],
  )

  const visibleAbbreviations = useMemo(() => {
    const hidden = new Set(state.hiddenAbbrIds)
    return allUnfilteredAbbreviations.filter((a) => !hidden.has(a.id))
  }, [allUnfilteredAbbreviations, state.hiddenAbbrIds])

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
      if (tutorialOpen) {
        if (shouldForceQuickTour) markFullTourSeen()
        setManualTutorialOpen(false)
        return true
      }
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
  }, [
    tutorialOpen,
    shouldForceQuickTour,
    markFullTourSeen,
    legalOpen,
    searchOpen,
    section,
    selectedMedId,
    selectedLabId,
    selectedCaseId,
  ])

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
    if (state.hiddenMedIds.includes(id)) {
      unhideMedication(id)
      toast.info('Restored hidden medication to view it')
    }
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
    if (state.hiddenAbbrIds.includes(id)) {
      unhideAbbreviation(id)
      toast.info('Restored hidden abbreviation to view it')
    }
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

  const openQuickTour = () => {
    setTutorialMode('quick-tour')
    setManualTutorialOpen(true)
  }

  const openPageGuide = () => {
    setTutorialMode('page-guide')
    setManualTutorialOpen(true)
    markPageGuideViewed(section)
  }

  const handleDismissTutorial = (completed: boolean) => {
    const wasForced = shouldForceQuickTour && !manualTutorialOpen
    if (effectiveTutorialMode === 'quick-tour' || wasForced) {
      markFullTourSeen()
      if (!completed && wasForced) {
        toast.info('Quick Tour dismissed — tap ? Guide in the top bar anytime to replay.')
      }
    } else {
      markPageGuideViewed(section)
    }
    setManualTutorialOpen(false)
  }

  const handleSwitchTutorialMode = (nextMode: TutorialModalMode) => {
    if (shouldForceQuickTour) markFullTourSeen()
    setTutorialMode(nextMode)
    setManualTutorialOpen(true)
    if (nextMode === 'page-guide') {
      markPageGuideViewed(section)
    }
  }

  const openLegal = () => setLegalOpen(true)

  return (
    <>
      <Toaster position="bottom-right" richColors theme={state.theme} />

      {disclaimerNeeded && <LegalDisclaimerGate onAccept={acceptDisclaimer} />}

      <TutorialModal
        open={tutorialOpen}
        mode={effectiveTutorialMode}
        activeSection={section}
        isForcedLaunch={shouldForceQuickTour && !manualTutorialOpen}
        onSwitchMode={handleSwitchTutorialMode}
        onNavigateSection={navigateSection}
        onDismiss={handleDismissTutorial}
      />

      <SourcesAndLegalModal
        open={legalOpen}
        onClose={() => setLegalOpen(false)}
        acceptedAt={state.disclaimerAcceptedAt}
      />

      {searchOpen && (
        <GlobalSearchModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          allMedications={visibleMedications}
          allAbbreviations={visibleAbbreviations}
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
        onOpenTutorial={openPageGuide}
        onOpenLegal={openLegal}
        theme={state.theme}
        onToggleTheme={toggleTheme}
      >
        {section === 'home' && (
          <HomeHubView
            state={state}
            allMedications={visibleMedications}
            allAbbreviations={visibleAbbreviations}
            onNavigateSection={navigateSection}
            onSelectLesson={navigateToLesson}
            onSelectMedication={navigateToMedication}
            onSelectLab={navigateToLab}
            onSelectCase={navigateToCase}
            onSelectAbbreviation={navigateToAbbreviation}
            onStartHardAbbrQuiz={handleStartHardAbbrQuiz}
            onOpenLegal={openLegal}
            onOpenQuickTour={openQuickTour}
            onOpenPageGuide={openPageGuide}
            pageGuideUnseen={!viewedGuides.includes('home')}
          />
        )}

        {section === 'learn' && (
          <LearnView
            selectedLessonId={selectedLessonId}
            onSelectLesson={setSelectedLessonId}
            completedLessons={state.completedLessons}
            onToggleLessonComplete={toggleLessonComplete}
            visibleMedications={visibleMedications}
            visibleAbbreviations={visibleAbbreviations}
            learnTrackQuizBest={state.learnTrackQuizBest ?? {}}
            onRecordTrackQuizScore={recordLearnTrackQuizScore}
            onNavigateToMedication={navigateToMedication}
            onNavigateToLab={navigateToLab}
            onNavigateToCase={navigateToCase}
            onNavigateToAbbreviation={navigateToAbbreviation}
            onStartAbbrQuiz={handleStartHardAbbrQuiz}
            onOpenLegal={openLegal}
            onOpenPageGuide={openPageGuide}
            pageGuideUnseen={!viewedGuides.includes('learn')}
          />
        )}

        {section === 'medications' && (
          <MedicationsView
            allMedications={visibleMedications}
            allUnfilteredMedications={allUnfilteredMedications}
            hiddenMedIds={state.hiddenMedIds}
            selectedMedId={selectedMedId}
            onSelectMed={setSelectedMedId}
            onAddMedication={addCustomMedication}
            onDeleteMedication={deleteCustomMedication}
            onHideMedication={hideMedication}
            onUnhideMedication={unhideMedication}
            onRestoreAllHiddenMedications={restoreAllHiddenMedications}
            onNavigateToLab={navigateToLab}
            bookmarkedMeds={state.bookmarkedMeds}
            onToggleBookmark={(id) => toggleBookmark('med', id)}
            mastery={state.mastery}
            onSetMastery={setMasteryStatus}
            personalNotes={state.personalNotes}
            onSaveNote={savePersonalNote}
            onOpenLegal={openLegal}
            onOpenPageGuide={openPageGuide}
            pageGuideUnseen={!viewedGuides.includes('medications')}
          />
        )}

        {section === 'labs' && (
          <BloodTestsView
            allMedications={allUnfilteredMedications}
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
            onOpenPageGuide={openPageGuide}
            pageGuideUnseen={!viewedGuides.includes('labs')}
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
            onOpenPageGuide={openPageGuide}
            pageGuideUnseen={!viewedGuides.includes('quiz')}
          />
        )}

        {section === 'abbreviations' && (
          <AbbreviationsView
            allAbbreviations={visibleAbbreviations}
            allUnfilteredAbbreviations={allUnfilteredAbbreviations}
            hiddenAbbrIds={state.hiddenAbbrIds}
            onAddAbbreviation={addCustomAbbreviation}
            onDeleteAbbreviation={deleteCustomAbbreviation}
            onHideAbbreviation={hideAbbreviation}
            onUnhideAbbreviation={unhideAbbreviation}
            onRestoreAllHiddenAbbreviations={restoreAllHiddenAbbreviations}
            highlightedAbbrId={highlightedAbbrId}
            initialQuizOpen={launchAbbrQuiz}
            bookmarkedAbbrs={state.bookmarkedAbbrs}
            onToggleBookmark={(id) => toggleBookmark('abbr', id)}
            abbrQuizBest={state.abbrQuizBest}
            onRecordQuizScore={recordAbbrQuizScore}
            onOpenLegal={openLegal}
            onOpenPageGuide={openPageGuide}
            pageGuideUnseen={!viewedGuides.includes('abbreviations')}
          />
        )}

        {section === 'study-hub' && (
          <StudyHubView
            state={state}
            allMedications={allUnfilteredMedications}
            allAbbreviations={allUnfilteredAbbreviations}
            onNavigateToLesson={navigateToLesson}
            onNavigateToMedication={navigateToMedication}
            onNavigateToLab={navigateToLab}
            onNavigateToCase={navigateToCase}
            onNavigateToAbbreviation={navigateToAbbreviation}
            onAddCustomItem={addCustomItem}
            onDeleteCustomItem={deleteCustomItem}
            onUnhideMedication={unhideMedication}
            onRestoreAllHiddenMedications={restoreAllHiddenMedications}
            onUnhideAbbreviation={unhideAbbreviation}
            onRestoreAllHiddenAbbreviations={restoreAllHiddenAbbreviations}
            onExportBackup={exportBackupJson}
            onImportBackup={importBackupJson}
            onResetProgress={resetProgress}
            onUpdateStudyReminder={updateStudyReminder}
            onOpenLegal={openLegal}
            onOpenQuickTour={openQuickTour}
            onOpenPageGuide={openPageGuide}
            pageGuideUnseen={!viewedGuides.includes('study-hub')}
          />
        )}
      </AppShell>
    </>
  )
}
