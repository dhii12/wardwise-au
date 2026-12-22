import type {
  AbbreviationCategory,
  AppSection,
  ClinicalSetting,
  LabPanelCategory,
} from '../types/clinical'

export interface SectionTone {
  navActive: string
  mobileActive: string
  iconBg: string
  topBorder: string
  text: string
  buttonBg: string
  softBand: string
  badge: string
}

export const SECTION_TONES: Record<AppSection, SectionTone> = {
  home: {
    navActive:
      'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900',
    mobileActive: 'text-teal-700 dark:text-teal-400',
    iconBg: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
    topBorder: 'border-t-teal-600',
    text: 'text-teal-700 dark:text-teal-400',
    buttonBg: 'bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-500 dark:text-slate-950',
    softBand: 'bg-teal-50/70 border-teal-200/80 dark:bg-teal-950/30 dark:border-teal-800/60',
    badge: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
  },
  learn: {
    navActive:
      'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
    mobileActive: 'text-indigo-700 dark:text-indigo-400',
    iconBg: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
    topBorder: 'border-t-indigo-600 dark:border-t-indigo-400',
    text: 'text-indigo-700 dark:text-indigo-400',
    buttonBg:
      'bg-indigo-600 hover:bg-indigo-700 text-white dark:bg-indigo-400 dark:hover:bg-indigo-300 dark:text-slate-950',
    softBand:
      'bg-indigo-50/70 border-indigo-200/80 dark:bg-indigo-950/30 dark:border-indigo-800/60',
    badge:
      'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  },
  medications: {
    navActive:
      'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300',
    mobileActive: 'text-teal-700 dark:text-teal-400',
    iconBg: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300',
    topBorder: 'border-t-teal-600 dark:border-t-teal-400',
    text: 'text-teal-700 dark:text-teal-400',
    buttonBg:
      'bg-teal-700 hover:bg-teal-800 text-white dark:bg-teal-400 dark:hover:bg-teal-300 dark:text-slate-950',
    softBand: 'bg-teal-50/70 border-teal-200/80 dark:bg-teal-950/30 dark:border-teal-800/60',
    badge:
      'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
  },
  labs: {
    navActive:
      'bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
    mobileActive: 'text-rose-700 dark:text-rose-400',
    iconBg: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300',
    topBorder: 'border-t-rose-600 dark:border-t-rose-400',
    text: 'text-rose-700 dark:text-rose-400',
    buttonBg:
      'bg-rose-700 hover:bg-rose-800 text-white dark:bg-rose-400 dark:hover:bg-rose-300 dark:text-slate-950',
    softBand: 'bg-rose-50/70 border-rose-200/80 dark:bg-rose-950/30 dark:border-rose-800/60',
    badge:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  },
  quiz: {
    navActive:
      'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    mobileActive: 'text-amber-700 dark:text-amber-400',
    iconBg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    topBorder: 'border-t-amber-600 dark:border-t-amber-400',
    text: 'text-amber-700 dark:text-amber-400',
    buttonBg:
      'bg-amber-600 hover:bg-amber-700 text-white dark:bg-amber-400 dark:hover:bg-amber-300 dark:text-slate-950',
    softBand: 'bg-amber-50/70 border-amber-200/80 dark:bg-amber-950/30 dark:border-amber-800/60',
    badge:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
  abbreviations: {
    navActive:
      'bg-violet-50 text-violet-800 dark:bg-violet-950/60 dark:text-violet-300',
    mobileActive: 'text-violet-700 dark:text-violet-400',
    iconBg: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
    topBorder: 'border-t-violet-600 dark:border-t-violet-400',
    text: 'text-violet-700 dark:text-violet-400',
    buttonBg:
      'bg-violet-700 hover:bg-violet-800 text-white dark:bg-violet-400 dark:hover:bg-violet-300 dark:text-slate-950',
    softBand:
      'bg-violet-50/70 border-violet-200/80 dark:bg-violet-950/30 dark:border-violet-800/60',
    badge:
      'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
  },
  'study-hub': {
    navActive:
      'bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
    mobileActive: 'text-sky-700 dark:text-sky-400',
    iconBg: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    topBorder: 'border-t-sky-600 dark:border-t-sky-400',
    text: 'text-sky-700 dark:text-sky-400',
    buttonBg:
      'bg-sky-700 hover:bg-sky-800 text-white dark:bg-sky-400 dark:hover:bg-sky-300 dark:text-slate-950',
    softBand: 'bg-sky-50/70 border-sky-200/80 dark:bg-sky-950/30 dark:border-sky-800/60',
    badge:
      'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  },
}

export const SETTING_BADGE_CLASSES: Record<ClinicalSetting, string> = {
  'med-surg':
    'border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300',
  neuro:
    'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300',
  spinal:
    'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300',
  'acute-icu':
    'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300',
  'clinical-mh':
    'border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300',
}

export const SETTING_ACTIVE_TAB_CLASSES: Record<ClinicalSetting, string> = {
  'med-surg': 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950',
  neuro: 'bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950',
  spinal: 'bg-sky-700 text-white dark:bg-sky-400 dark:text-slate-950',
  'acute-icu': 'bg-rose-700 text-white dark:bg-rose-400 dark:text-slate-950',
  'clinical-mh': 'bg-violet-700 text-white dark:bg-violet-400 dark:text-slate-950',
}

export const PANEL_BADGE_CLASSES: Record<LabPanelCategory, string> = {
  uec: 'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300',
  fbc: 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300',
  lfts: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
  coags:
    'border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300',
  'cardiac-sepsis':
    'border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-800 dark:bg-orange-950/50 dark:text-orange-300',
  'bone-endocrine':
    'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
  'blood-gas':
    'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300',
}

export const PANEL_ACTIVE_TAB_CLASSES: Record<LabPanelCategory, string> = {
  uec: 'bg-sky-700 text-white dark:bg-sky-400 dark:text-slate-950',
  fbc: 'bg-rose-700 text-white dark:bg-rose-400 dark:text-slate-950',
  lfts: 'bg-amber-600 text-white dark:bg-amber-400 dark:text-slate-950',
  coags: 'bg-violet-700 text-white dark:bg-violet-400 dark:text-slate-950',
  'cardiac-sepsis': 'bg-orange-600 text-white dark:bg-orange-400 dark:text-slate-950',
  'bone-endocrine': 'bg-emerald-700 text-white dark:bg-emerald-400 dark:text-slate-950',
  'blood-gas': 'bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950',
}

export const ABBR_CAT_BADGE_CLASSES: Record<AbbreviationCategory, string> = {
  'error-prone':
    'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300',
  'med-orders':
    'border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300',
  'charting-obs':
    'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300',
  diagnoses:
    'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-300',
  'pathology-imaging':
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
}

export const ABBR_CAT_ACTIVE_CLASSES: Record<AbbreviationCategory, string> = {
  'error-prone': 'bg-rose-700 text-white dark:bg-rose-400 dark:text-slate-950',
  'med-orders': 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950',
  'charting-obs': 'bg-sky-700 text-white dark:bg-sky-400 dark:text-slate-950',
  diagnoses: 'bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950',
  'pathology-imaging': 'bg-amber-600 text-white dark:bg-amber-400 dark:text-slate-950',
}
