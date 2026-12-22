import type {
  BloodTest,
  CurriculumLesson,
  LabQuizCase,
  MedicalAbbreviation,
  Medication,
} from '../types/clinical'

export interface AuthoritativeSource {
  id: string
  shortName: string
  organization: string
  title: string
  url: string
  scope: string
}

export const LEGAL_METADATA = {
  appName: 'WardWise AU',
  disclaimerVersion: '2026.1',
  contentEdition: 'Educational Edition v1.0',
  lastReviewedLabel: 'December 2026',
  reportIssueUrl:
    'https://github.com/dhii12/wardwise-au/issues/new?title=Content+Correction+or+Clinical+Review&body=Section+or+Entry%3A+%0AWhat+needs+updating%3A+%0AOfficial+Australian+source+URL%3A+',
  privacyPolicyUrl: 'https://dhii12.github.io/wardwise-au/privacy.html',
  supportUrl: 'https://dhii12.github.io/wardwise-au/support.html',
  repositoryUrl: 'https://github.com/dhii12/wardwise-au',
} as const

export const AUTHORITATIVE_SOURCES: Record<string, AuthoritativeSource> = {
  'tga-artg': {
    id: 'tga-artg',
    shortName: 'TGA ARTG / PI',
    organization: 'Therapeutic Goods Administration (Australian Government)',
    title: 'Australian Register of Therapeutic Goods — Product Information & CMI',
    url: 'https://www.tga.gov.au/resources/artg',
    scope:
      'Official Australian regulatory Product Information (PI), Consumer Medicine Information (CMI), scheduling, indications, and safety warnings.',
  },
  'acsqhc-apinch': {
    id: 'acsqhc-apinch',
    shortName: 'ACSQHC APINCH',
    organization: 'Australian Commission on Safety and Quality in Health Care',
    title: 'High-Risk Medicines & APINCH Medication Safety Framework',
    url: 'https://www.safetyandquality.gov.au/our-work/medication-safety/high-risk-medicines',
    scope:
      'National Australian high-risk medicine safety principles covering Antimicrobials, Potassium/electrolytes, Insulin, Narcotics/sedatives, Chemotherapeutics, and Heparin/anticoagulants.',
  },
  'acsqhc-abbr': {
    id: 'acsqhc-abbr',
    shortName: 'ACSQHC Abbreviations',
    organization: 'Australian Commission on Safety and Quality in Health Care',
    title: 'Recommendations for Terminology, Abbreviations and Symbols Used in Medicines Documentation',
    url: 'https://www.safetyandquality.gov.au/publications-and-resources/resource-library/recommendations-terminology-abbreviations-and-symbols-used-medicines-documentation',
    scope:
      'National Australian error-prone ("Do Not Use") abbreviations, symbols, and safe written alternatives.',
  },
  'acsqhc-deterioration': {
    id: 'acsqhc-deterioration',
    shortName: 'ACSQHC NSQHS Std 8',
    organization: 'Australian Commission on Safety and Quality in Health Care',
    title: 'Recognising and Responding to Acute Deterioration Standard',
    url: 'https://www.safetyandquality.gov.au/standards/nsqhs-standards/recognising-and-responding-acute-deterioration-standard',
    scope:
      'Australian acute deterioration recognition, sepsis pathway principles, and escalation systems.',
  },
  'rcpa-manual': {
    id: 'rcpa-manual',
    shortName: 'RCPA Manual',
    organization: 'Royal College of Pathologists of Australasia',
    title: 'RCPA Manual of Pathology Tests & SI Reference Guidance',
    url: 'https://www.rcpa.edu.au/Manuals/RCPA-Manual',
    scope:
      'Authoritative Australian pathology test explanations, specimen requirements, and SI reporting principles.',
  },
  'australian-prescriber': {
    id: 'australian-prescriber',
    shortName: 'Australian Prescriber',
    organization: 'Therapeutic Guidelines Limited (Independent Peer-Reviewed Journal)',
    title: 'Australian Prescriber — Clinical Pharmacology & Medicines Reviews',
    url: 'https://australianprescriber.tg.org.au/',
    scope:
      'Open-access peer-reviewed Australian clinical pharmacology, adverse effects, and therapeutic drug monitoring articles.',
  },
  'stroke-foundation': {
    id: 'stroke-foundation',
    shortName: 'Stroke Foundation AU',
    organization: 'Stroke Foundation Australia',
    title: 'Australian & New Zealand Living Clinical Guidelines for Stroke Management',
    url: 'https://informme.org.au/guidelines/living-clinical-guidelines-for-stroke-management',
    scope:
      'Australian acute ischaemic/haemorrhagic stroke concepts, thrombolysis considerations, and post-stroke care.',
  },
  anzcor: {
    id: 'anzcor',
    shortName: 'ANZCOR Guidelines',
    organization: 'Australian & New Zealand Committee on Resuscitation',
    title: 'ANZCOR Clinical Resuscitation & Emergency Guidelines',
    url: 'https://www.anzcor.org/',
    scope:
      'Australian emergency life support, anaphylaxis, and acute resuscitation guidelines.',
  },
  'ads-diabetes': {
    id: 'ads-diabetes',
    shortName: 'Australian Diabetes Society',
    organization: 'Australian Diabetes Society (ADS)',
    title: 'ADS Guidelines for Routine Glucose Control & Peri-operative/Inpatient Diabetes Care',
    url: 'https://www.diabetessociety.com.au/guidelines/',
    scope:
      'Australian inpatient glycaemia, hypoglycaemia, and diabetic ketoacidosis (DKA) educational guidance.',
  },
  'heart-foundation': {
    id: 'heart-foundation',
    shortName: 'Heart Foundation AU',
    organization: 'National Heart Foundation of Australia',
    title: 'Clinical Information & Cardiovascular Guidelines',
    url: 'https://www.heartfoundation.org.au/for-professionals/clinical-information',
    scope:
      'Australian acute coronary syndromes, atrial fibrillation, heart failure, and antihypertensive guidance.',
  },
}

export const ALL_AUTHORITATIVE_SOURCES: AuthoritativeSource[] = Object.values(AUTHORITATIVE_SOURCES)

export const EDUCATIONAL_DISCLAIMER_POINTS = [
  'WardWise AU is an independent educational study and revision companion designed solely for learning pharmacology concepts, Australian SI pathology literacy, and hospital abbreviations.',
  'This app is NOT a medical device, clinical decision support system, or point-of-care dosing tool. Do NOT rely on this app to prescribe, calculate doses, configure infusion pumps, diagnose, or direct care for any real patient.',
  'Any numeric doses, infusion rates, thresholds, or laboratory reference intervals shown in study cards and practice cases are illustrative educational examples only. Guidelines and local hospital policies change frequently and vary across Australian states and health services.',
  'Always verify medications, doses, dilutions, interactions, and escalation criteria against official current Australian clinical references (such as TGA Product Information, Australian Medicines Handbook, Australian Injectable Drugs Handbook, Therapeutic Guidelines) and your local hospital protocol.',
  'Custom medications, abbreviations, and notes created with Quick Add are stored locally as unverified personal study notes.',
] as const

export const TRADEMARK_NOTICE =
  'Generic drug names (Australian Approved Names / INNs) are used as primary headings. Common Australian pharmaceutical brand names and third-party names are referenced strictly for educational identification and remain the registered trademarks of their respective owners. No affiliation, sponsorship, or endorsement is implied.'

export const DOSING_STUDY_EXAMPLE_NOTE =
  'Illustrative study concepts only — not for clinical dosing or pump setup. Always confirm current dose, dilution, rate, and interactions in TGA PI, AMH, AIDH, and local hospital policy.'

export const LAB_RANGE_STUDY_NOTE =
  'Illustrative Australian adult SI study range — reference intervals vary by laboratory, assay, age, sex, and pregnancy. Always interpret real results against the reporting laboratory’s interval and local clinical policy.'

export const USER_CONTENT_NOTICE =
  'Personal study note added on this device — not clinically reviewed or verified by WardWise AU.'

export const PRIVACY_SUMMARY =
  'WardWise AU runs 100% locally on your device. No accounts, no analytics, no tracking SDKs, and no personal or patient health data are ever collected or transmitted. External links open official Australian reference websites only when you choose to tap them.'

function uniqueSources(ids: string[]): AuthoritativeSource[] {
  const seen = new Set<string>()
  const out: AuthoritativeSource[] = []
  for (const id of ids) {
    if (!seen.has(id) && AUTHORITATIVE_SOURCES[id]) {
      seen.add(id)
      out.push(AUTHORITATIVE_SOURCES[id])
    }
  }
  return out
}

export function getMedicationSources(med: Medication): AuthoritativeSource[] {
  const ids = ['tga-artg', 'australian-prescriber']
  if (med.highAlert || med.apinch) ids.push('acsqhc-apinch')
  const hay = `${med.genericName} ${med.drugClass} ${med.indications.join(' ')}`.toLowerCase()
  if (hay.includes('stroke') || hay.includes('thrombol') || hay.includes('tenecteplase') || hay.includes('alteplase')) {
    ids.push('stroke-foundation')
  }
  if (hay.includes('insulin') || hay.includes('metformin') || hay.includes('diabetes') || hay.includes('sglt2')) {
    ids.push('ads-diabetes')
  }
  if (
    hay.includes('adrenaline') ||
    hay.includes('noradrenaline') ||
    hay.includes('resus') ||
    hay.includes('anaphylaxis') ||
    med.settings.includes('acute-icu')
  ) {
    ids.push('anzcor')
  }
  if (
    hay.includes('cardiac') ||
    hay.includes('heart') ||
    hay.includes('anticoag') ||
    hay.includes('antiplatelet') ||
    hay.includes('beta-blocker') ||
    hay.includes('ace inhibitor') ||
    hay.includes('diuretic')
  ) {
    ids.push('heart-foundation')
  }
  return uniqueSources(ids)
}

export function getBloodTestSources(lab: BloodTest): AuthoritativeSource[] {
  const ids = ['rcpa-manual']
  if (lab.panel === 'cardiac-sepsis' || lab.panel === 'blood-gas') {
    ids.push('acsqhc-deterioration')
  }
  if (lab.id === 'troponin' || lab.id === 'bnp') {
    ids.push('heart-foundation')
  }
  if (lab.id === 'bgl' || lab.id === 'hba1c') {
    ids.push('ads-diabetes')
  }
  if (lab.linkedMedicationIds.length > 0) {
    ids.push('australian-prescriber')
  }
  return uniqueSources(ids)
}

export function getCaseSources(quizCase: LabQuizCase): AuthoritativeSource[] {
  const ids = ['rcpa-manual', 'acsqhc-deterioration', 'tga-artg']
  if (quizCase.setting === 'neuro') ids.push('stroke-foundation')
  if (quizCase.setting === 'acute-icu') ids.push('anzcor')
  if (quizCase.title.toLowerCase().includes('dka') || quizCase.title.toLowerCase().includes('hypo')) {
    ids.push('ads-diabetes')
  }
  return uniqueSources(ids)
}

export function getLessonSources(lesson: CurriculumLesson): AuthoritativeSource[] {
  if (lesson.id === 'lesson-1-3-acsqhc-abbreviations') {
    return uniqueSources(['acsqhc-abbr', 'acsqhc-apinch'])
  }
  if (lesson.moduleNumber === 1) {
    return uniqueSources(['acsqhc-apinch', 'tga-artg', 'acsqhc-abbr'])
  }
  if (lesson.moduleNumber === 2) {
    return uniqueSources(['tga-artg', 'australian-prescriber', 'heart-foundation', 'ads-diabetes'])
  }
  if (lesson.moduleNumber === 3) {
    return uniqueSources(['tga-artg', 'stroke-foundation', 'anzcor', 'australian-prescriber'])
  }
  if (lesson.moduleNumber === 4) {
    return uniqueSources(['rcpa-manual', 'acsqhc-deterioration', 'ads-diabetes'])
  }
  return uniqueSources(['acsqhc-deterioration', 'acsqhc-abbr', 'rcpa-manual'])
}

export function getAbbreviationSources(abbr?: MedicalAbbreviation): AuthoritativeSource[] {
  if (abbr?.isErrorProne) {
    return uniqueSources(['acsqhc-abbr', 'acsqhc-apinch'])
  }
  return uniqueSources(['acsqhc-abbr', 'acsqhc-deterioration'])
}
