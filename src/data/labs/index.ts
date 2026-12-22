import type { BloodTest } from '../../types/clinical'
import { ACUTE_BLOOD_TESTS } from './acuteBloodTests'
import { CORE_BLOOD_TESTS } from './coreBloodTests'

export const BLOOD_TESTS: BloodTest[] = [...CORE_BLOOD_TESTS, ...ACUTE_BLOOD_TESTS]

export const BLOOD_TEST_BY_ID: Record<string, BloodTest> = Object.fromEntries(
  BLOOD_TESTS.map((t) => [t.id, t]),
)
