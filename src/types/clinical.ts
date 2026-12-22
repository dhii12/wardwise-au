export type ClinicalSetting =
  | 'med-surg'
  | 'neuro'
  | 'spinal'
  | 'acute-icu'
  | 'clinical-mh'

export type DrugSchedule = 'S2' | 'S3' | 'S4' | 'S8' | 'Unscheduled'

export type ApinchCategory =
  | 'Antimicrobial'
  | 'Potassium & Electrolytes'
  | 'Insulin'
  | 'Narcotics & Sedatives'
  | 'Chemotherapeutic'
  | 'Heparin & Anticoagulants'

export interface Medication {
  id: string
  genericName: string
  brandNamesAU: string[]
  drugClass: string
  laymanClass?: string
  schedule: DrugSchedule
  apinch?: ApinchCategory
  highAlert: boolean
  commonality: 'common' | 'less-common'
  settings: ClinicalSetting[]
  routes: string[]
  plainEnglishSummary: string
  indications: string[]
  preAdminChecks: string[]
  nursingConsiderations: string[]
  redFlagAdverseEffects: string[]
  reversalAgent?: string
  linkedLabIds: string[]
  isCustom?: boolean
  deepDive: {
    mechanismOfAction: string
    pharmacokinetics: string
    keyInteractions: string[]
    administrationPearls: string[]
    specialPopulations?: string
  }
}

export type LabPanelCategory =
  | 'uec'
  | 'fbc'
  | 'lfts'
  | 'coags'
  | 'cardiac-sepsis'
  | 'bone-endocrine'
  | 'blood-gas'

export interface LabAbnormalProfile {
  term: string
  commonCauses: string[]
  clinicalSigns: string[]
  careChanges: string[]
  escalationTrigger: string
}

export interface BloodTest {
  id: string
  name: string
  shortCode: string
  panel: LabPanelCategory
  unit: string
  normalRangeText: string
  rangeScale: {
    min: number
    criticalLow?: number
    low: number
    high: number
    criticalHigh?: number
    max: number
  }
  criticalNote?: string
  whatItMeasures: string
  deeperPhysiology: string
  high: LabAbnormalProfile
  low: LabAbnormalProfile
  specimenPearls: string[]
  linkedMedicationIds: string[]
}

export interface LabPanelRow {
  labId?: string
  label: string
  value: string
  unit: string
  referenceRange: string
  flag?: 'H' | 'L' | 'CRIT-H' | 'CRIT-L'
}

export interface CaseQuestionOption {
  id: string
  text: string
  explanation: string
}

export interface CaseQuestion {
  id: string
  stageLabel:
    | 'Interpret Result'
    | 'Medication & Safety Check'
    | 'Nursing Action & Escalation'
  prompt: string
  options: CaseQuestionOption[]
  correctOptionId: string
  clinicalTakeaway: string
}

export interface LabQuizCase {
  id: string
  title: string
  setting: ClinicalSetting
  difficulty: 'foundational' | 'intermediate' | 'acute'
  patientSummary: string
  vitals: { label: string; value: string; abnormal?: boolean }[]
  currentMeds: string[]
  panelName: string
  labRows: LabPanelRow[]
  questions: CaseQuestion[]
  linkedLabIds: string[]
  linkedMedicationIds: string[]
}

export type AbbreviationCategory =
  | 'charting-obs'
  | 'med-orders'
  | 'diagnoses'
  | 'pathology-imaging'
  | 'error-prone'

export interface MedicalAbbreviation {
  id: string
  abbr: string
  meaning: string
  category: AbbreviationCategory
  settings: ClinicalSetting[]
  contextExample: string
  nursingNote: string
  plausibleDistractors?: [string, string, string]
  isErrorProne?: boolean
  errorProneReason?: string
  safeAlternative?: string
  isCustom?: boolean
}

export interface LessonCheckQuestion {
  id: string
  prompt: string
  options: { id: string; text: string; rationale: string }[]
  correctOptionId: string
}

export interface LessonSection {
  heading: string
  body: string
  bullets?: string[]
  clinicalRule?: string
  comparisonRows?: { col1: string; col2: string; col3: string }[]
  comparisonHeaders?: [string, string, string]
}

export interface CurriculumLesson {
  id: string
  moduleNumber: number
  moduleTitle: string
  lessonNumber: string
  title: string
  estimatedMinutes: number
  summary: string
  objectives: string[]
  sections: LessonSection[]
  linkedMedIds?: string[]
  linkedLabIds?: string[]
  linkedCaseIds?: string[]
  checkQuestions: LessonCheckQuestion[]
}

export interface CustomWardItem {
  id: string
  kind: 'medication' | 'lab' | 'abbreviation' | 'ward-pearl'
  title: string
  subtitle?: string
  content: string
  setting: ClinicalSetting
  createdAt: string
}

export type MasteryStatus = 'confident' | 'review'

export interface CaseAttemptRecord {
  score: number
  total: number
  lastAttemptAt: string
}

export interface StudyReminderSettings {
  enabled: boolean
  hour: number
  minute: number
}

export interface TutorialProgress {
  fullTourSeen: boolean
  viewedPageGuides: AppSection[]
}

export type LearnTrackId =
  | 'all'
  | 'medications'
  | 'labs'
  | 'abbreviations'
  | 'safety-handover'

export interface QuizBestScore {
  correct: number
  total: number
}

export interface UserStudyState {
  theme: 'light' | 'dark'
  disclaimerAcceptedVersion?: string
  disclaimerAcceptedAt?: string
  studyReminder?: StudyReminderSettings
  tutorialProgress?: TutorialProgress
  bookmarkedMeds: string[]
  bookmarkedLabs: string[]
  bookmarkedAbbrs: string[]
  mastery: Record<string, MasteryStatus>
  personalNotes: Record<string, string>
  completedCases: Record<string, CaseAttemptRecord>
  completedLessons: string[]
  abbrQuizBest: QuizBestScore
  learnTrackQuizBest?: Partial<Record<LearnTrackId, QuizBestScore>>
  customItems: CustomWardItem[]
  customMedications: Medication[]
  customAbbreviations: MedicalAbbreviation[]
  hiddenMedIds: string[]
  hiddenAbbrIds: string[]
}

export type AppSection =
  | 'home'
  | 'learn'
  | 'medications'
  | 'labs'
  | 'quiz'
  | 'abbreviations'
  | 'study-hub'

export const SETTING_LABELS: Record<ClinicalSetting, string> = {
  'med-surg': 'Med-Surg',
  neuro: 'Neuro & Stroke',
  spinal: 'Spinal & Rehab',
  'acute-icu': 'Acute / ED / ICU',
  'clinical-mh': 'Clinic & Mental Health',
}

export const LAB_PANEL_LABELS: Record<LabPanelCategory, string> = {
  uec: 'UEC / Electrolytes & Renal',
  fbc: 'FBC / Full Blood Count',
  lfts: 'LFTs / Liver Function',
  coags: 'Coagulation Profile',
  'cardiac-sepsis': 'Cardiac, Sepsis & Inflammatory',
  'bone-endocrine': 'CMP, Glucose & Endocrine',
  'blood-gas': 'ABG / VBG Blood Gases',
}

export const ABBR_CATEGORY_LABELS: Record<AbbreviationCategory, string> = {
  'charting-obs': 'Charting & Obs',
  'med-orders': 'Med Orders & Routes',
  diagnoses: 'Diagnoses & Ward Shorthand',
  'pathology-imaging': 'Pathology & Imaging',
  'error-prone': 'ACSQHC Error-Prone (Do Not Use)',
}
