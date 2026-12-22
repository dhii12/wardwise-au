import type { Medication } from '../types/clinical'

const EXACT_LAYMAN_CLASS_MAP: Record<string, string> = {
  '5-HT3 Receptor Antagonist (Antiemetic)': 'Anti-Nausea & Anti-Vomiting Medicine',
  'ACE Inhibitor': 'Blood Pressure & Heart-Protecting Medicine',
  'Aminoglycoside Antibiotic': 'Strong IV Infection-Fighting Antibiotic',
  'Anticholinergic (Bladder Antispasmodic)': 'Overactive-Bladder Calmer (Reduces Spasms)',
  'Antidiabetic Hormone (Rapid & Long-Acting Insulins)': 'Blood-Sugar Lowering Hormone (Insulin)',
  'Antidote (Glutathione Precursor)': 'Paracetamol Overdose Liver-Rescue Antidote',
  'Angiotensin II Receptor Blocker (ARB)':
    'Blood Pressure & Heart/Kidney Protector (Cough-Free ACEi Cousin)',
  'ARNI (Angiotensin Receptor–Neprilysin Inhibitor)':
    'Modern Heart-Failure Protector (Helps Heart Pump & Relaxes Vessels)',
  'Highly Cardioselective Beta-1 Blocker':
    'Heart-Failure & Heart-Rate Slowing Medicine (Gentle Beta-Blocker)',
  'HMG-CoA Reductase Inhibitor (Statin)':
    'Cholesterol-Lowering & Plaque-Stabilising Medicine',
  'Non-Selective Beta + Alpha-1 Blocker':
    'Heart-Failure & Blood-Pressure Beta-Blocker (Also Relaxes Vessels)',
  'Potassium-Sparing Diuretic (Aldosterone Antagonist / MRA)':
    'Heart-Protecting Water Pill (Holds Onto Potassium)',
  'SGLT2 Inhibitor (Cardiorenal & Antidiabetic Agent)':
    'Heart, Kidney & Blood-Sugar Protector (Flushes Extra Sugar in Urine)',
  'Atypical Antidepressant (NaSSA — Noradrenergic & Specific Serotonergic)':
    'Sleep-Helping, Appetite-Boosting Mood Medicine',
  'Gabapentinoid (Neuropathic Pain & Seizure Modulator)':
    'Nerve-Pain & Seizure Calmer (Related to Pregabalin)',
  'SNRI (Serotonin & Noradrenaline Reuptake Inhibitor)':
    'Mood, Anxiety & Nerve-Pain Medicine (SNRI)',
  'Tricyclic Antidepressant (TCA)': 'Nerve-Pain Calmer, Sleep & Mood Medicine (Tricyclic)',
  'Tricyclic Antidepressant (TCA — Secondary Amine)':
    'Gentler Nerve-Pain & Mood Medicine (Active Form of Amitriptyline)',
  'Antiepileptic (Anticonvulsant)': 'Anti-Seizure Medicine',
  'Antiepileptic (Sodium Channel Blocker)': 'Anti-Seizure Medicine (Nerve Signal Calmer)',
  'Antifibrinolytic (Clot Stabiliser)': 'Bleeding Stopper (Helps Clots Hold Strong)',
  'Antiplatelet (P2Y12 Inhibitor)': 'Blood Thinner (Stops Platelets Clumping)',
  'Atypical Antipsychotic (Treatment-Resistant Schizophrenia)':
    'Specialist Antipsychotic (Strict Blood Monitoring)',
  'Biguanide (Oral Antihyperglycaemic)': 'First-Line Diabetes Tablet (Lowers Blood Sugar)',
  'Broad-Spectrum Antiepileptic & Mood Stabiliser': 'Anti-Seizure & Mood-Stabilising Medicine',
  'Broad-Spectrum Antipseudomonal Penicillin + Beta-Lactamase Inhibitor':
    'Heavy-Duty Broad-Spectrum IV Antibiotic',
  'Cardiac Glycoside': 'Heart-Rate Slowing & Stronger-Beat Medicine',
  'Cardioselective Beta-1 Blocker': 'Heart-Rate Slowing & Blood Pressure Medicine',
  'Centrally Acting Skeletal Muscle Relaxant (GABA-B Agonist)':
    'Muscle Spasm & Stiffness Relaxant',
  'Cerebral-Selective Calcium Channel Blocker':
    'Brain Blood-Vessel Relaxer (Prevents Spasm)',
  'Class III Antiarrhythmic': 'Heart-Rhythm Stabiliser',
  'Dihydropyridine Calcium Channel Blocker (CCB)': 'Blood-Vessel Relaxer (Lowers Blood Pressure)',
  'Direct Oral Anticoagulant (DOAC — Factor Xa Inhibitor)': 'Oral Blood Thinner (Clot Preventer)',
  'Direct-Acting Skeletal Muscle Relaxant': 'Emergency Muscle-Spasm & Heat-Crisis Relaxant',
  'Dopaminergic Antiparkinsonian': 'Parkinson’s Movement Medicine (Brain Dopamine)',
  'Dual-Action Atypical Opioid Analgesic (S8 Controlled Drug)':
    'Strong Controlled Painkiller (Body + Nerve Pain)',
  'Electrolyte & Smooth-Muscle / Neuronal Stabiliser':
    'Mineral Replacement & Muscle/Heart Calmer',
  'Electrolyte Replacement': 'Essential Body Salt / Mineral Replacement',
  'Fibrinolytic / Thrombolytic ("Clot Buster")': 'Emergency Clot Buster (Dissolves Clots)',
  'First-Generation (Typical) Antipsychotic': 'Acute Agitation & Psychosis Calmer',
  'Gabapentinoid (Neuropathic Pain Modulator)': 'Nerve-Pain Calmer',
  'Glycopeptide Antibiotic': 'Targeted IV Antibiotic (Covers MRSA)',
  'Loop Diuretic': 'Water Pill / Fluid Pill (Helps You Pee Out Extra Fluid)',
  'Low Molecular Weight Heparin (LMWH)': 'Injectable Blood Thinner (Clot Preventer)',
  'Mood Stabiliser': 'Mood-Balancing Medicine (Bipolar Care)',
  'Nitroimidazole Antibiotic (Anaerobic & Protozoal)': 'Gut & Anaerobic Infection Antibiotic',
  'Non-Opioid Analgesic & Antipyretic': 'Everyday Painkiller & Fever Reducer',
  'NSAID (Non-Steroidal Anti-Inflammatory Drug)': 'Anti-Inflammatory Painkiller',
  'Opioid Receptor Antagonist (Reversal Agent)': 'Opioid Overdose Rescue Antidote',
  'Organic Nitrate (Vasodilator)': 'Chest-Pain & Blood-Vessel Opener',
  'Osmotic & Stimulant Laxatives (Neurogenic Bowel Care)':
    'Stool Softener & Bowel-Moving Medicine',
  'Osmotic Diuretic (ICP Reduction)': 'Brain-Swelling Fluid Puller (Osmotic Water Pill)',
  'Potent Long-Acting Corticosteroid': 'Strong Anti-Swelling Steroid',
  'Proton Pump Inhibitor (PPI)': 'Stomach-Acid Blocker (Reflux & Ulcer Protector)',
  'Second-Generation (Atypical) Antipsychotic': 'Modern Antipsychotic & Mood Calmer',
  'Short-Acting Benzodiazepine (S4D / S8 depending on state)':
    'Fast-Acting Sedative / Anxiety & Seizure Calmer',
  'Short-Acting Beta-2 Agonist (SABA Bronchodilator)':
    'Quick-Relief Airway Opener (Reliever Inhaler)',
  'SSRI Antidepressant': 'Mood & Anxiety Medicine (Serotonin Booster)',
  'Strong Opioid Analgesic (S8 Controlled Drug)': 'Strong Controlled Painkiller (Opioid)',
  'Sympathomimetic Catecholamine (Alpha & Beta Agonist)':
    'Emergency Allergy & Heart-Rescue Hormone',
  'Systemic Corticosteroid': 'Anti-Inflammatory Steroid',
  'Third-Generation Cephalosporin Antibiotic': 'Broad-Spectrum Hospital IV Antibiotic',
  'Unfractionated Heparin (Anticoagulant)': 'Fast-Acting Hospital Blood Thinner',
  'Vasopressor Catecholamine': 'Emergency Blood-Pressure Raising Drip',
  'Vitamin K Antagonist (Oral Anticoagulant)': 'Oral Blood Thinner (Monitored by INR)',
}

const KEYWORD_FALLBACKS: [RegExp, string][] = [
  [/diuretic/i, 'Water / Fluid Pill (Helps Remove Extra Fluid)'],
  [/opioid|analges/i, 'Painkiller'],
  [/nsaid|anti-?inflam/i, 'Anti-Inflammatory Painkiller'],
  [/anticoag|heparin|thrombin|factor xa|warfarin/i, 'Blood Thinner (Clot Preventer)'],
  [/antiplatelet/i, 'Blood Thinner (Anti-Clumping)'],
  [/thrombolytic|fibrinolytic/i, 'Clot Buster'],
  [/antibiotic|penicillin|cephalosporin|antimicrobial|macrolide/i, 'Infection-Fighting Antibiotic'],
  [/antiemetic/i, 'Anti-Nausea & Anti-Vomiting Medicine'],
  [/proton pump|\bppi\b|antacid/i, 'Stomach-Acid Blocker'],
  [/laxative|aperient/i, 'Bowel-Moving Medicine / Stool Softener'],
  [/beta-?blocker|ace inhibitor|arb|calcium channel|antihypertensive/i, 'Blood Pressure / Heart Medicine'],
  [/statin|lipid/i, 'Cholesterol-Lowering Medicine'],
  [/antiepileptic|anticonvulsant/i, 'Anti-Seizure Medicine'],
  [/bronchodilator|inhaler/i, 'Airway-Opening Breathing Medicine'],
  [/corticosteroid|steroid/i, 'Anti-Inflammatory Steroid'],
  [/antidepressant|ssri|snri/i, 'Mood & Anxiety Medicine'],
  [/antipsychotic/i, 'Psychosis & Agitation Calmer'],
  [/benzodiazepine|sedative/i, 'Sedative / Calming Medicine'],
  [/insulin|antidiabetic|antihyperglycaemic/i, 'Blood-Sugar Lowering Medicine'],
  [/reversal|antidote|antagonist/i, 'Emergency Rescue Antidote'],
  [/vasopressor/i, 'Blood-Pressure Raising Medicine'],
  [/muscle relaxant/i, 'Muscle-Spasm Relaxant'],
]

export function getLaymanDrugClass(med: Pick<Medication, 'drugClass' | 'laymanClass'>): string {
  if (med.laymanClass && med.laymanClass.trim()) {
    return med.laymanClass.trim()
  }
  const exact = EXACT_LAYMAN_CLASS_MAP[med.drugClass]
  if (exact) return exact

  for (const [pattern, label] of KEYWORD_FALLBACKS) {
    if (pattern.test(med.drugClass)) return label
  }
  return ''
}
