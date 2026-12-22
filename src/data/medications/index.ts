import type { Medication } from '../../types/clinical'
import { MED_SURG_MEDICATIONS } from './medSurgMeds'
import { SPECIALTY_MEDICATIONS } from './specialtyMeds'

export const MEDICATIONS: Medication[] = [
  ...MED_SURG_MEDICATIONS,
  ...SPECIALTY_MEDICATIONS,
]

export const MEDICATION_BY_ID: Record<string, Medication> = Object.fromEntries(
  MEDICATIONS.map((m) => [m.id, m]),
)
