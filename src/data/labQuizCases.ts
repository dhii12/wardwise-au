import type { LabQuizCase } from '../types/clinical'

export const LAB_QUIZ_CASES: LabQuizCase[] = [
  {
    id: 'case-hyperkalaemia-aki',
    title: 'Hyperkalaemia & AKI on ACE Inhibitor',
    setting: 'med-surg',
    difficulty: 'acute',
    patientSummary:
      'Mr R.T., 74M admitted to a general medical ward with 3 days of gastroenteritis and reduced urine output. Feels mildly nauseated and fatigued. Morning routine bloods have just been telephoned through by pathology.',
    vitals: [
      { label: 'BP', value: '104/62 mmHg' },
      { label: 'HR', value: '56 bpm (irregular)', abnormal: true },
      { label: 'RR', value: '18 /min' },
      { label: 'SpO2', value: '97% RA' },
      { label: 'Temp', value: '36.7 °C' },
    ],
    currentMeds: [
      'Ramipril 10 mg PO mane',
      'Spironolactone 25 mg PO mane',
      'Metformin 1 g PO BD',
      'Hartmann’s IV fluid 1000 mL @ 84 mL/hr',
    ],
    panelName: 'UEC / Renal Profile (SI Units)',
    labRows: [
      { labId: 'sodium', label: 'Sodium (Na+)', value: '134', unit: 'mmol/L', referenceRange: '135–145', flag: 'L' },
      { labId: 'potassium', label: 'Potassium (K+)', value: '6.5', unit: 'mmol/L', referenceRange: '3.5–5.2', flag: 'CRIT-H' },
      { labId: 'urea', label: 'Urea', value: '19.4', unit: 'mmol/L', referenceRange: '3.0–8.0', flag: 'H' },
      { labId: 'creatinine', label: 'Creatinine', value: '224', unit: 'µmol/L', referenceRange: '60–110', flag: 'H' },
      { labId: 'egfr', label: 'eGFR', value: '24', unit: 'mL/min/1.73m²', referenceRange: '> 90', flag: 'CRIT-L' },
      { labId: 'bicarbonate', label: 'Bicarbonate (HCO3-)', value: '18', unit: 'mmol/L', referenceRange: '22–32', flag: 'L' },
    ],
    linkedLabIds: ['potassium', 'creatinine', 'egfr', 'urea'],
    linkedMedicationIds: ['ramipril', 'metformin', 'potassium-chloride', 'insulin-glargine-aspart', 'salbutamol'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt:
          'What is the most immediate life-threatening risk shown in this panel, and what must you do at the bedside FIRST?',
        options: [
          {
            id: 'a',
            text: 'Critical hyperkalaemia (6.5 mmol/L) risking sudden cardiac arrest — apply continuous cardiac telemetry and obtain an urgent 12-lead ECG while escalating immediately.',
            explanation:
              'Correct. A K+ of 6.5 mmol/L with an irregular bradycardic pulse can deteriorate into VF or asystole within minutes. Immediate 12-lead ECG, telemetry, and urgent MO/MET escalation come first.',
          },
          {
            id: 'b',
            text: 'Mild hyponatraemia (134 mmol/L) — restrict oral fluids and repeat UEC tomorrow morning.',
            explanation:
              'Unsafe. Na+ of 134 is barely below normal and non-urgent, while K+ 6.5 mmol/L is immediately fatal if unaddressed.',
          },
          {
            id: 'c',
            text: 'Assume the blood tube is haemolysed and casually ask phlebotomy to redraw at the afternoon round.',
            explanation:
              'Dangerous. While haemolysis can falsely elevate K+, this patient has genuine AKI (Cr 224, eGFR 24) on Ramipril + Spironolactone AND an irregular pulse of 56 bpm — you must NEVER delay ECG and escalation.',
          },
          {
            id: 'd',
            text: 'Elevated urea (19.4 mmol/L) — encourage high-potassium oral rehydration juice.',
            explanation:
              'Harmful. Giving potassium-rich fluids would further elevate serum K+ and precipitate cardiac arrest.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Whenever K+ ≥ 6.0 mmol/L (or ≥ 5.5 with abnormal HR/AKI): continuous telemetry + immediate 12-lead ECG + urgent medical review.',
      },
      {
        id: 'q2',
        stageLabel: 'Medication & Safety Check',
        prompt: 'Looking at his morning medication chart and IV fluids, what should you withhold/question immediately?',
        options: [
          {
            id: 'a',
            text: 'Give Ramipril and Metformin as charted because his BP is stable, and only pause Spironolactone.',
            explanation:
              'Unsafe. Ramipril worsens both AKI and hyperkalaemia, and Metformin is strictly contraindicated when eGFR < 30 mL/min (lactic acidosis risk).',
          },
          {
            id: 'b',
            text: 'Hold Ramipril, Spironolactone, AND Metformin, and alert the doctor to switch Hartmann’s IV fluid (contains potassium) to 0.9% Sodium Chloride.',
            explanation:
              'Correct! Ramipril and Spironolactone raise K+ and worsen AKI; Metformin risks lactic acidosis at eGFR 24; and Hartmann’s contains 5 mmol/L of potassium.',
          },
          {
            id: 'c',
            text: 'Continue Hartmann’s fluid because it is a balanced crystalloid and hold only Metformin.',
            explanation:
              'Incomplete. Continuing Ramipril and Spironolactone directly drives serum potassium higher and impairs glomerular perfusion during dehydration.',
          },
        ],
        correctOptionId: 'b',
        clinicalTakeaway:
          'Audit the entire chart in AKI + hyperkalaemia: stop K+-retaining drugs (ACEi/ARB, spironolactone, NSAIDs, K+ fluids) and hold Metformin when eGFR < 30.',
      },
      {
        id: 'q3',
        stageLabel: 'Nursing Action & Escalation',
        prompt:
          'The 12-lead ECG reveals tall, peaked T waves and a slightly widened QRS. Which emergency medication should you anticipate administering FIRST to protect his heart?',
        options: [
          {
            id: 'a',
            text: 'IV Calcium Gluconate 10% (slowly via ECG monitoring) — stabilises the cardiac cell membrane immediately.',
            explanation:
              'Correct! IV Calcium Gluconate works within 1–3 minutes to protect the myocardium against lethal arrhythmias while insulin/dextrose and salbutamol are prepared to shift K+ intracellularly.',
          },
          {
            id: 'b',
            text: 'Oral Calcium Resonium (polystyrene sulfonate) — fastest way to protect the heart.',
            explanation:
              'Too slow! Oral potassium binders take hours to act and provide zero immediate myocardial protection when ECG changes are already present.',
          },
          {
            id: 'c',
            text: 'IV Actrapid insulin 10 units WITHOUT dextrose so his BGL stays normal.',
            explanation:
              'Dangerous! IV insulin without dextrose causes severe hypoglycaemia. Remember to monitor BGLs closely (e.g., 30, 60, 120, 180 min) even WITH dextrose, especially in AKI because insulin clears more slowly!',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'ECG changes in hyperkalaemia = IV Calcium Gluconate FIRST (protects heart, does not lower K+), then IV Insulin + Dextrose & nebulised Salbutamol (shifts K+ into cells).',
      },
    ],
  },
  {
    id: 'case-hypokalaemia-digoxin',
    title: 'Hypokalaemia & Digoxin Toxicity Risk',
    setting: 'med-surg',
    difficulty: 'intermediate',
    patientSummary:
      'Mrs E.M., 81F with congestive heart failure and chronic AF, receiving IV Furosemide 40 mg BD for fluid overload over the past 4 days. This morning she declines breakfast due to nausea and says the ward lights look "slightly yellow-green and blurry".',
    vitals: [
      { label: 'BP', value: '112/64 mmHg' },
      { label: 'HR (Apical)', value: '50 bpm', abnormal: true },
      { label: 'RR', value: '16 /min' },
      { label: 'SpO2', value: '95% RA' },
      { label: 'Temp', value: '36.4 °C' },
    ],
    currentMeds: [
      'Digoxin (Sigmaxin) 125 microgram PO mane',
      'Furosemide (Lasix) 40 mg IV BD',
      'Apixaban 2.5 mg PO BD',
      'Pantoprazole 40 mg PO mane',
    ],
    panelName: 'UEC & CMP Panel',
    labRows: [
      { labId: 'sodium', label: 'Sodium (Na+)', value: '136', unit: 'mmol/L', referenceRange: '135–145' },
      { labId: 'potassium', label: 'Potassium (K+)', value: '2.7', unit: 'mmol/L', referenceRange: '3.5–5.2', flag: 'CRIT-L' },
      { labId: 'magnesium', label: 'Magnesium (Mg2+)', value: '0.54', unit: 'mmol/L', referenceRange: '0.70–1.10', flag: 'L' },
      { labId: 'creatinine', label: 'Creatinine', value: '128', unit: 'µmol/L', referenceRange: '45–90', flag: 'H' },
      { labId: 'egfr', label: 'eGFR', value: '36', unit: 'mL/min/1.73m²', referenceRange: '> 90', flag: 'L' },
    ],
    linkedLabIds: ['potassium', 'magnesium', 'creatinine', 'egfr'],
    linkedMedicationIds: ['digoxin', 'furosemide', 'potassium-chloride', 'magnesium-sulfate', 'pantoprazole'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt:
          'How do her blood results explain her nausea, bradycardia (50 bpm), and yellow-green visual changes?',
        options: [
          {
            id: 'a',
            text: 'Loop diuretic-induced hypokalaemia (2.7) and hypomagnesaemia (0.54) plus renal decline have precipitated acute Digoxin Toxicity.',
            explanation:
              'Correct! Low K+ lets digoxin bind cardiac Na+/K+-ATPase far more tightly, triggering classic digoxin toxicity (nausea, anorexia, bradycardia, arrhythmias, xanthopsia/yellow-green halos) even if digoxin doses haven’t changed.',
          },
          {
            id: 'b',
            text: 'She has simple morning migraine and mild dehydration from Furosemide.',
            explanation:
              'Unsafe. Nausea + apical HR 50 + xanthopsia + K+ 2.7 in a patient on Digoxin is textbook Digoxin Toxicity until proven otherwise.',
          },
          {
            id: 'c',
            text: 'Apixaban is causing retinal bleeding and slowing her heart rate.',
            explanation:
              'Incorrect. Apixaban does not cause bradycardia or yellow-green halos.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Hypokalaemia + Hypomagnesaemia + AKI is the classic hospital recipe for Digoxin Toxicity — watch for subtle GI symptoms, bradycardia, and visual halos.',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt:
          'You hold her morning Digoxin and escalate urgently for an ECG and serum digoxin level. The doctor prescribes IV electrolyte replacement. Which clinical nursing principle is CRITICAL here?',
        options: [
          {
            id: 'a',
            text: 'Give a quick 20 mmol IV push of potassium chloride to protect her heart before starting magnesium.',
            explanation:
              'NEVER! Rapid IV push of potassium chloride causes instant fatal cardiac arrest (APINCH Never Event!).',
          },
          {
            id: 'b',
            text: 'Replace BOTH Magnesium and Potassium using premixed IV bags via volumetric smart pump (max 10 mmol KCl/hr peripherally) while monitoring ECG and urine output.',
            explanation:
              'Correct! Without replacing her low Magnesium (0.54 mmol/L — likely worsened by both Furosemide and long-term Pantoprazole!), her kidneys will keep wasting the IV potassium. Always use premixed bags via smart pump and confirm urine output.',
          },
          {
            id: 'c',
            text: 'Replace potassium orally only and continue IV Furosemide 40 mg BD as normal.',
            explanation:
              'Unsafe. With K+ 2.7, nausea, and active digoxin toxicity/bradycardia, continuing IV Furosemide will drive K+ even lower and oral tablets may not be tolerated.',
          },
        ],
        correctOptionId: 'b',
        clinicalTakeaway:
          'Always check and replace Magnesium alongside low Potassium; use premixed IV KCl via smart pump (≤ 10 mmol/hr peripherally) and NEVER push IV K+.',
      },
    ],
  },
  {
    id: 'case-warfarin-inr',
    title: 'Supratherapeutic INR on Warfarin + Antibiotic',
    setting: 'med-surg',
    difficulty: 'intermediate',
    patientSummary:
      'Mr D.K., 69M with a bioprosthetic valve and atrial fibrillation (target INR 2.0–3.0). Admitted 4 days ago with diverticulitis and commenced on IV Ceftriaxone + IV Metronidazole. He mentions slight oozing when brushing his teeth this morning and dark purple bruises on his forearms.',
    vitals: [
      { label: 'BP', value: '128/76 mmHg' },
      { label: 'HR', value: '78 bpm' },
      { label: 'RR', value: '16 /min' },
      { label: 'SpO2', value: '98% RA' },
      { label: 'Temp', value: '37.1 °C' },
    ],
    currentMeds: [
      'Warfarin (Coumadin) 4 mg PO nocte',
      'Metronidazole (Flagyl) 500 mg IV TDS',
      'Ceftriaxone 1 g IV daily',
      'Paracetamol 1 g PO QID',
    ],
    panelName: 'Coagulation & FBC',
    labRows: [
      { labId: 'inr', label: 'INR', value: '6.8', unit: 'ratio', referenceRange: '0.8–1.2 (Target 2.0–3.0)', flag: 'CRIT-H' },
      { labId: 'aptt', label: 'aPTT', value: '46', unit: 'seconds', referenceRange: '25–38', flag: 'H' },
      { labId: 'haemoglobin', label: 'Haemoglobin (Hb)', value: '124', unit: 'g/L', referenceRange: '130–180', flag: 'L' },
      { labId: 'platelets', label: 'Platelets', value: '245', unit: '×10⁹/L', referenceRange: '150–400' },
    ],
    linkedLabIds: ['inr', 'haemoglobin'],
    linkedMedicationIds: ['warfarin', 'metronidazole', 'ceftriaxone', 'paracetamol'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt: 'What is the most likely driver of his sudden INR jump from 2.4 on admission to 6.8 today?',
        options: [
          {
            id: 'a',
            text: 'Metronidazole strongly inhibits warfarin hepatic metabolism (CYP2C9), causing rapid accumulation and supratherapeutic INR (amplified by poor oral intake/regular paracetamol).',
            explanation:
              'Correct! Metronidazole (along with Bactrim, amiodarone, and fluconazole) is one of the highest-risk hospital interactions with Warfarin — INR can double or triple within 3–5 days.',
          },
          {
            id: 'b',
            text: 'His platelet count of 245 ×10⁹/L is too low to clot properly.',
            explanation: 'Incorrect. Platelets of 245 are completely normal (150–400).',
          },
          {
            id: 'c',
            text: 'Coumadin naturally spikes to 6–7 during minor infections and requires no adjustment.',
            explanation: 'Unsafe. An INR of 6.8 carries a high spontaneous bleeding risk, including intracranial haemorrhage.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Whenever a Warfarin patient starts Metronidazole, Bactrim, Amiodarone, or macrolides/azoles, anticipate rapid INR elevation and closer INR monitoring.',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt:
          'He has minor gum oozing and bruising, stable vitals, normal neuro obs, and no melaena/haematuria. What is the priority nursing plan?',
        options: [
          {
            id: 'a',
            text: 'Hold evening Warfarin, perform full head-to-toe bleeding & neuro screen, enforce falls/bleeding precautions, escalate urgently to MO, and anticipate low-dose oral Vitamin K (1–2 mg) + repeat INR within 24 h.',
            explanation:
              'Correct! Per Australian THANZ guidelines, INR 4.5–10 without major haemorrhage is managed by withholding warfarin and considering low-dose oral Vitamin K (1–2 mg), alongside falls/bleeding precautions and vigilant monitoring for occult bleeding.',
          },
          {
            id: 'b',
            text: 'Give half his usual Warfarin dose (2 mg) tonight so his INR does not drop too fast.',
            explanation: 'Unsafe! Never administer any Warfarin when INR is 6.8.',
          },
          {
            id: 'c',
            text: 'Immediately administer IV Prothrombinex-VF + 10 mg IV Vitamin K even without major bleeding.',
            explanation:
              'Excessive. Prothrombinex-VF + high-dose IV Vitamin K (5–10 mg) is reserved for MAJOR or life-threatening bleeding (or urgent surgery), as high-dose Vitamin K causes prolonged warfarin resistance and thrombotic risk.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'INR > 4.5 without major bleed → hold Warfarin, check for hidden bleeding/falls risk, and anticipate low-dose PO Vitamin K (1–2 mg). Major bleed → IV Vitamin K + Prothrombinex-VF immediately!',
      },
    ],
  },
  {
    id: 'case-sepsis-lactate',
    title: 'Sepsis, High Lactate & Metabolic Acidosis',
    setting: 'acute-icu',
    difficulty: 'acute',
    patientSummary:
      'Mrs S.P., 66F with Type 2 Diabetes admitted overnight with right-sided pyelonephritis (UTI). During 06:00 obs she is newly drowsy, shivering with rigors, and has mottled knees. Urine output has been only 15 mL over the past 2 hours.',
    vitals: [
      { label: 'BP', value: '88/52 mmHg (MAP 64)', abnormal: true },
      { label: 'HR', value: '122 bpm', abnormal: true },
      { label: 'RR', value: '26 /min', abnormal: true },
      { label: 'SpO2', value: '93% RA', abnormal: true },
      { label: 'Temp', value: '39.1 °C', abnormal: true },
    ],
    currentMeds: [
      'Metformin 1 g PO BD',
      'Ramipril 5 mg PO mane',
      'Cephalexin 500 mg PO QID (oral only charted in ED prior to deterioration)',
    ],
    panelName: 'VBG, FBC & Inflammatory Markers',
    labRows: [
      { labId: 'ph', label: 'Venous pH', value: '7.28', unit: 'pH', referenceRange: '7.32–7.42', flag: 'L' },
      { labId: 'lactate', label: 'Lactate', value: '4.6', unit: 'mmol/L', referenceRange: '0.5–2.0', flag: 'CRIT-H' },
      { labId: 'bicarbonate', label: 'HCO3-', value: '16', unit: 'mmol/L', referenceRange: '22–32', flag: 'L' },
      { labId: 'wcc', label: 'White Cell Count', value: '19.4', unit: '×10⁹/L', referenceRange: '4.0–11.0', flag: 'H' },
      { labId: 'crp', label: 'CRP', value: '218', unit: 'mg/L', referenceRange: '< 5', flag: 'CRIT-H' },
      { labId: 'creatinine', label: 'Creatinine', value: '176', unit: 'µmol/L', referenceRange: '45–90', flag: 'H' },
    ],
    linkedLabIds: ['lactate', 'ph', 'bicarbonate', 'wcc', 'crp', 'creatinine'],
    linkedMedicationIds: ['piperacillin-tazobactam', 'gentamicin', 'noradrenaline', 'metformin', 'ramipril'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt: 'What does her Lactate of 4.6 mmol/L combined with pH 7.28 and HCO3- 16 mmol/L tell you physiologically?',
        options: [
          {
            id: 'a',
            text: 'Severe tissue hypoperfusion / septic shock with lactic metabolic acidosis (compounded by AKI & Metformin) — organs are starved of oxygen and perfusion.',
            explanation:
              'Correct! Lactate ≥ 4.0 mmol/L with hypotension, oliguria, mottled peripheries, and low pH/HCO3- indicates septic shock with high mortality unless treated urgently.',
          },
          {
            id: 'b',
            text: 'A benign metabolic side effect of shivering that does not require rapid fluid or antibiotic escalation.',
            explanation:
              'Dangerous! Never blame a lactate of 4.6 mmol/L on mild shivering in a febrile, hypotensive, oliguric, drowsy patient.',
          },
          {
            id: 'c',
            text: 'Pure respiratory acidosis because her respiratory rate is 26/min.',
            explanation:
              'Incorrect. Her tachypnoea (RR 26) is her lungs desperately blowing off CO2 to compensate for metabolic lactic acidosis!',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Lactate ≥ 2.0 mmol/L is a sepsis red flag; ≥ 4.0 mmol/L signals severe hypoperfusion/shock requiring immediate MET/Sepsis Pathway activation.',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt: 'You activate a MET / Sepsis Call immediately. Which sequence best reflects Australian Sepsis Bundle priorities?',
        options: [
          {
            id: 'a',
            text: 'Give oral Cephalexin and Metformin, then wait for her urine culture result tomorrow before changing to IV antibiotics.',
            explanation:
              'Fatal delay! Every hour of delayed appropriate IV antibiotics in septic shock increases mortality dramatically, and Metformin must be HELD immediately.',
          },
          {
            id: 'b',
            text: 'Insert 2 large-bore IVCs, take 2 sets of blood cultures, administer charted broad-spectrum IV antibiotics (e.g., Tazocin/Gentamicin or Ceftriaxone) within 60 min, start rapid IV crystalloid resuscitation, apply O2, hold Metformin/Ramipril, and repeat lactate in 2–4 h.',
            explanation:
              'Spot on! Blood cultures → IV broad-spectrum antibiotics within 1 hour → IV fluid resuscitation → strict hourly urine output + repeat lactate to track clearance (and escalate to ICU/Noradrenaline if MAP remains < 65 despite fluids).',
          },
          {
            id: 'c',
            text: 'Give IV Furosemide first to boost her low urine output of 15 mL/2 hrs.',
            explanation:
              'Harmful! Her oliguria is from hypoperfusion/hypotension — diuretics will worsen shock and kidney injury.',
          },
        ],
        correctOptionId: 'b',
        clinicalTakeaway:
          'Sepsis Six / Bundle: Escalate MET → O2 → 2x Blood Cultures → IV Antibiotics < 60 min → IV Fluids → Hourly Urine Output & Repeat Lactate (and hold Metformin/ACEi!).',
      },
    ],
  },
  {
    id: 'case-triple-whammy-aki',
    title: 'The "Triple Whammy" AKI & Metformin Hold',
    setting: 'med-surg',
    difficulty: 'foundational',
    patientSummary:
      'Mr G.H., 72M admitted for knee osteoarthritis flare and mild dehydration. Last month his baseline Creatinine was 72 µmol/L (eGFR 88). Over the past 3 days on the ward he has received regular Ibuprofen alongside his usual home medications.',
    vitals: [
      { label: 'BP', value: '116/68 mmHg' },
      { label: 'HR', value: '88 bpm' },
      { label: 'RR', value: '16 /min' },
      { label: 'SpO2', value: '97% RA' },
      { label: 'Temp', value: '36.6 °C' },
    ],
    currentMeds: [
      'Ramipril 5 mg PO mane',
      'Furosemide 40 mg PO mane',
      'Ibuprofen 400 mg PO TDS',
      'Metformin 850 mg PO BD',
      'Enoxaparin 40 mg Subcut daily',
    ],
    panelName: 'UEC Comparison (Baseline vs Today)',
    labRows: [
      { labId: 'creatinine', label: 'Creatinine (Baseline 72)', value: '164', unit: 'µmol/L', referenceRange: '60–110', flag: 'H' },
      { labId: 'egfr', label: 'eGFR (Baseline 88)', value: '34', unit: 'mL/min/1.73m²', referenceRange: '> 90', flag: 'L' },
      { labId: 'urea', label: 'Urea', value: '14.8', unit: 'mmol/L', referenceRange: '3.0–8.0', flag: 'H' },
      { labId: 'potassium', label: 'Potassium (K+)', value: '5.3', unit: 'mmol/L', referenceRange: '3.5–5.2', flag: 'H' },
      { labId: 'sodium', label: 'Sodium (Na+)', value: '138', unit: 'mmol/L', referenceRange: '135–145' },
    ],
    linkedLabIds: ['creatinine', 'egfr', 'urea', 'potassium'],
    linkedMedicationIds: ['ibuprofen', 'ramipril', 'furosemide', 'metformin', 'enoxaparin'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt: 'His Creatinine has more than doubled (72 → 164 µmol/L). Why did this happen?',
        options: [
          {
            id: 'a',
            text: 'The "Triple Whammy" (Ramipril + Furosemide + Ibuprofen) combined with dehydration severely cut glomerular filtration pressure, causing Stage 2 Acute Kidney Injury.',
            explanation:
              'Correct! Furosemide depletes volume, Ibuprofen constricts the incoming (afferent) kidney arteriole, and Ramipril dilates the outgoing (efferent) arteriole — collapsing filtration pressure.',
          },
          {
            id: 'b',
            text: 'Enoxaparin 40 mg daily directly damages renal tubules.',
            explanation:
              'Incorrect. Enoxaparin does not cause AKI, though it ACCUMULATES dangerously if CrCl falls below 30 mL/min.',
          },
          {
            id: 'c',
            text: 'An eGFR of 34 is normal for a 72-year-old man so no action is needed.',
            explanation:
              'Dangerous misconception! Always compare against the patient’s personal baseline (88 → 34 in 3 days is acute kidney injury!).',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Never overlook the "Triple Whammy" (ACEi/ARB + Diuretic + NSAID) — always compare Creatinine against the patient’s baseline!',
      },
      {
        id: 'q2',
        stageLabel: 'Medication & Safety Check',
        prompt: 'What immediate nursing actions and medication reviews should you initiate?',
        options: [
          {
            id: 'a',
            text: 'Flag and hold Ibuprofen, Ramipril, Furosemide, and Metformin pending MO review; start strict Fluid Balance Chart, perform a bladder scan to exclude urinary retention, and prepare IV/oral hydration.',
            explanation:
              'Correct! Stopping the nephrotoxic trio + holding Metformin (active AKI — true GFR is worse than reported eGFR 34!) + doing an early bladder scan and strict FBC is gold-standard ward nursing.',
          },
          {
            id: 'b',
            text: 'Give Ibuprofen with food and double his Furosemide to flush the kidneys.',
            explanation:
              'Harmful! Food protects the stomach, NOT the kidneys, and extra Furosemide worsens pre-renal dehydration.',
          },
          {
            id: 'c',
            text: 'Continue Metformin because his eGFR is 34 (above 30).',
            explanation:
              'Unsafe! Remember eGFR lags behind actual GFR during rapidly rising Acute Kidney Injury — Metformin MUST be held during AKI!',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'In evolving AKI, actual renal function is WORSE than reported eGFR: hold Metformin + nephrotoxins, do a bladder scan early, and monitor strict FBC.',
      },
    ],
  },
  {
    id: 'case-hyponatraemia-neuro',
    title: 'Severe Hyponatraemia (SIADH) in Stroke Ward',
    setting: 'neuro',
    difficulty: 'acute',
    patientSummary:
      'Mrs M.L., 78F on the neuro/stroke unit day 6 post left MCA ischaemic stroke. Started on Sertraline 2 weeks ago for post-stroke depression. Today she complains of a worsening headache, nausea, and appears newly drowsy and disoriented (GCS dropped from 15 to 13).',
    vitals: [
      { label: 'BP', value: '134/78 mmHg' },
      { label: 'HR', value: '74 bpm' },
      { label: 'RR', value: '16 /min' },
      { label: 'SpO2', value: '97% RA' },
      { label: 'GCS', value: '13 (E3 V4 M6)', abnormal: true },
    ],
    currentMeds: [
      'Sertraline 50 mg PO mane',
      'Clopidogrel 75 mg PO mane',
      'Atorvastatin 40 mg PO nocte',
      'IV 5% Glucose @ 84 mL/hr (charted for poor oral intake)',
    ],
    panelName: 'UEC & Osmolality',
    labRows: [
      { labId: 'sodium', label: 'Sodium (Na+)', value: '117', unit: 'mmol/L', referenceRange: '135–145', flag: 'CRIT-L' },
      { labId: 'potassium', label: 'Potassium (K+)', value: '4.0', unit: 'mmol/L', referenceRange: '3.5–5.2' },
      { labId: 'creatinine', label: 'Creatinine', value: '62', unit: 'µmol/L', referenceRange: '45–90' },
      { labId: 'bgl', label: 'Blood Glucose (BGL)', value: '6.1', unit: 'mmol/L', referenceRange: '4.0–7.8' },
      { label: 'Serum Osmolality', value: '246', unit: 'mOsm/kg', referenceRange: '275–295', flag: 'L' },
    ],
    linkedLabIds: ['sodium'],
    linkedMedicationIds: ['sertraline', 'clopidogrel'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt:
          'Her Na+ is critically low at 117 mmol/L with headache, nausea, and dropping GCS. What is happening in her brain right now?',
        options: [
          {
            id: 'a',
            text: 'Water is shifting osmotically into brain cells causing acute cerebral oedema (likely SIADH from stroke + Sertraline, worsened by hypotonic IV 5% Glucose!) — high risk of seizures and herniation.',
            explanation:
              'Correct! Stroke + SSRI (Sertraline) are textbook triggers of SIADH, and running IV 5% Glucose pumps free water straight into the bloodstream, crashing Na+ further.',
          },
          {
            id: 'b',
            text: 'Her kidneys are failing to clear salt due to acute kidney injury.',
            explanation: 'Incorrect — her Creatinine is completely normal (62 µmol/L).',
          },
          {
            id: 'c',
            text: 'Pseudohyponatraemia caused by severe hyperglycaemia.',
            explanation: 'Incorrect — her BGL is normal at 6.1 mmol/L, and her serum osmolality is genuinely low (246).',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Na+ < 120 mmol/L with headache, vomiting, or GCS drop = symptomatic cerebral oedema (medical emergency!). Always stop hypotonic fluids (5% Glucose) immediately.',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt:
          'You STOP the 5% Glucose infusion, escalate urgently (MET/senior MO), and put seizure/falls precautions in place. Why must her sodium be closely rechecked every 2–4 hours during treatment (e.g., 3% hypertonic saline or fluid restriction)?',
        options: [
          {
            id: 'a',
            text: 'To ensure Na+ rises by at least 20 mmol/L in the first 12 hours so she wakes up faster.',
            explanation:
              'CATASTROPHIC! Rapidly correcting chronic/subacute hyponatraemia shrinks brain myelin sheaths and causes irreversible Osmotic Demyelination Syndrome (ODS / locked-in paralysis!).',
          },
          {
            id: 'b',
            text: 'To prevent OVER-CORRECTION: Na+ must NOT rise faster than ~8 mmol/L in 24 hours (risk of devastating Osmotic Demyelination Syndrome), while targeting an initial safe 4–6 mmol/L bump to stop acute seizures/oedema.',
            explanation:
              'Correct! "Low to High, Your Pons Will Die" — strict 2–4 hourly Na+ checks and strict urine output tracking (sudden brisk dilute urine warns of runaway rapid over-correction!) protect the brainstem.',
          },
          {
            id: 'c',
            text: 'Because 3% hypertonic saline commonly causes hyperkalaemia.',
            explanation: 'Incorrect — the chief neurological hazard is osmotic over-correction (ODS).',
          },
        ],
        correctOptionId: 'b',
        clinicalTakeaway:
          'Symptomatic severe hyponatraemia: stop hypotonic fluids, seizure precautions, urgent escalation, and guard strictly against over-correction (> 8 mmol/L per 24 h → ODS!).',
      },
    ],
  },
  {
    id: 'case-postop-haemorrhage',
    title: 'Post-Op Haemoglobin Drop & Anticoagulation',
    setting: 'med-surg',
    difficulty: 'intermediate',
    patientSummary:
      'Mrs B.W., 76F on the surgical/ortho ward, Day 1 post Right Total Hip Replacement (#NOF). Pre-op Hb was 122 g/L. She feels lightheaded when trying to sit on the edge of the bed with physio. Her hip dressing has fresh oozing blood soaking through the edge.',
    vitals: [
      { label: 'BP', value: '94/58 mmHg (Baseline 138/78)', abnormal: true },
      { label: 'HR', value: '116 bpm', abnormal: true },
      { label: 'RR', value: '22 /min', abnormal: true },
      { label: 'SpO2', value: '96% RA' },
      { label: 'Temp', value: '36.5 °C' },
    ],
    currentMeds: [
      'Enoxaparin (Clexane) 40 mg Subcut daily (due at 20:00)',
      'Paracetamol 1 g PO QID',
      'Oxycodone (Endone) 5 mg PO PRN',
      'Metoprolol 25 mg PO BD',
    ],
    panelName: 'Post-Op Day 1 FBC & UEC',
    labRows: [
      { labId: 'haemoglobin', label: 'Haemoglobin (Pre-op 122)', value: '68', unit: 'g/L', referenceRange: '115–165', flag: 'CRIT-L' },
      { labId: 'platelets', label: 'Platelets', value: '188', unit: '×10⁹/L', referenceRange: '150–400' },
      { labId: 'wcc', label: 'White Cell Count', value: '10.6', unit: '×10⁹/L', referenceRange: '4.0–11.0' },
      { labId: 'urea', label: 'Urea', value: '9.8', unit: 'mmol/L', referenceRange: '3.0–8.0', flag: 'H' },
      { labId: 'creatinine', label: 'Creatinine', value: '86', unit: 'µmol/L', referenceRange: '45–90' },
    ],
    linkedLabIds: ['haemoglobin', 'urea'],
    linkedMedicationIds: ['enoxaparin', 'metoprolol', 'tranexamic-acid'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt: 'What does an acute Hb drop of 54 g/L (122 → 68) paired with HR 116 and BP 94/58 signify?',
        options: [
          {
            id: 'a',
            text: 'Significant acute post-operative blood loss with symptomatic hypovolaemia/haemorrhagic shock — urgent escalation and transfusion review required.',
            explanation:
              'Correct! Hb < 70 g/L with tachycardia, hypotension, dizziness, and an oozing surgical site signals active post-operative haemorrhage (and likely concealed thigh haematoma!).',
          },
          {
            id: 'b',
            text: 'Normal post-operative haemodilution — continue physiotherapy to prevent DVT.',
            explanation:
              'Unsafe! Mobilising a hypotensive, tachycardic patient with Hb 68 risks syncope, fall/dislocation, and myocardial ischaemia.',
          },
          {
            id: 'c',
            text: 'Chronic iron deficiency anaemia that can be treated with oral iron tablets next week.',
            explanation: 'Incorrect — pre-op Hb was 122 g/L yesterday; this is acute blood loss.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'An acute Hb drop ≥ 20 g/L (especially < 70 g/L) with tachycardia and hypotension is active bleeding until proven otherwise.',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt: 'Which combination of bedside actions is your immediate priority?',
        options: [
          {
            id: 'a',
            text: 'Lie patient flat/supine, escalate urgently to surgical team/MET, HOLD Enoxaparin & Metoprolol, inspect/mark surgical swelling & dressing, ensure patent 18G IV access, and verify valid Group & Hold / Crossmatch for PRBC transfusion.',
            explanation:
              'Correct! Laying flat protects cerebral perfusion, holding Enoxaparin stops worsening bleeding, holding Metoprolol prevents masking/worsening hypotension, and verifying Group & Hold speeds up safe blood transfusion.',
          },
          {
            id: 'b',
            text: 'Give Enoxaparin 40 mg on time because hip replacement patients must never miss VTE prophylaxis, and give Metoprolol to slow HR 116.',
            explanation:
              'Dangerous! Never give anticoagulants during active haemorrhage, and NEVER give a beta-blocker to blunt compensatory tachycardia in hypovolaemic shock — her HR 116 is keeping her BP alive!',
          },
          {
            id: 'c',
            text: 'Remove the entire sterile hip dressing completely to inspect the staples without notifying orthopaedics.',
            explanation:
              'Incorrect — reinforce/apply firm sterile pressure if oozing, outline strike-through with a pen/timestamp, and inspect limb neurovascular obs while escalating to the surgical team.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Active post-op bleed + Hb < 70: lie flat, escalate urgently, HOLD anticoagulants & antihypertensives, verify Group & Hold + patent IVC, monitor neurovascular obs & blood loss.',
      },
    ],
  },
  {
    id: 'case-febrile-neutropenia-clozapine',
    title: 'Febrile Neutropenia on Clozapine',
    setting: 'clinical-mh',
    difficulty: 'acute',
    patientSummary:
      'Mr J.C., 34M admitted for titration of Clozapine (Week 6 of therapy). Tonight he reports a sudden sore throat, aches, and feeling cold and clammy. Urgent evening FBC has just resulted.',
    vitals: [
      { label: 'Temp', value: '38.5 °C', abnormal: true },
      { label: 'HR', value: '118 bpm', abnormal: true },
      { label: 'BP', value: '102/64 mmHg' },
      { label: 'RR', value: '22 /min', abnormal: true },
      { label: 'SpO2', value: '97% RA' },
    ],
    currentMeds: [
      'Clozapine (Clozaril) 200 mg PO nocte',
      'Macrogol (Movicol) 1 sachet PO BD',
      'Paracetamol 1 g PO PRN',
    ],
    panelName: 'Urgent FBC & CRP',
    labRows: [
      { labId: 'wcc', label: 'White Cell Count', value: '1.4', unit: '×10⁹/L', referenceRange: '4.0–11.0', flag: 'CRIT-L' },
      { labId: 'neutrophils', label: 'Neutrophils (ANC)', value: '0.3', unit: '×10⁹/L', referenceRange: '2.0–7.5', flag: 'CRIT-L' },
      { labId: 'haemoglobin', label: 'Haemoglobin', value: '138', unit: 'g/L', referenceRange: '130–180' },
      { labId: 'platelets', label: 'Platelets', value: '212', unit: '×10⁹/L', referenceRange: '150–400' },
      { labId: 'crp', label: 'CRP', value: '88', unit: 'mg/L', referenceRange: '< 5', flag: 'H' },
    ],
    linkedLabIds: ['neutrophils', 'wcc', 'crp'],
    linkedMedicationIds: ['clozapine', 'piperacillin-tazobactam'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt: 'What emergency diagnosis do his blood results (ANC 0.3 ×10⁹/L) and fever (38.5°C) confirm?',
        options: [
          {
            id: 'a',
            text: 'Clozapine-induced Agranulocytosis with FEBRILE NEUTROPENIA — an immediate life-threatening medical emergency.',
            explanation:
              'Correct! Neutrophils < 0.5 ×10⁹/L ("Red" range in Australian Clozapine monitoring) + Temp ≥ 38.0°C = Febrile Neutropenia. Without neutrophils, minor throat/gut bacteria can cause fatal septic shock within hours.',
          },
          {
            id: 'b',
            text: 'A mild viral throat infection — give Paracetamol and monitor overnight.',
            explanation:
              'Potentially fatal! NEVER mask a neutropenic fever with Paracetamol alone or delay urgent IV broad-spectrum antibiotics.',
          },
          {
            id: 'c',
            text: 'Expected mild white cell drop on Clozapine — keep giving nocte Clozapine and repeat FBC next week.',
            explanation:
              'Strictly prohibited! Under Australian Clozapine monitoring (CPMS/ClopineCentral), WCC < 3.0 or Neutrophils < 1.5 is a mandatory RED ALERT requiring immediate cessation.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Any Clozapine patient (or chemo patient) with sore throat/fever MUST get an urgent FBC. ANC < 0.5 + Temp ≥ 38.0°C = Febrile Neutropenia emergency!',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt: 'What is your immediate bedside management plan?',
        options: [
          {
            id: 'a',
            text: 'STOP Clozapine immediately, escalate urgent medical/MET review & transfer for acute medical care, collect 2 sets of blood cultures, administer IV broad-spectrum antipseudomonal antibiotics (e.g., Tazocin) within 30–60 min, and enforce strict infection precautions (NO PR temps/meds!).',
            explanation:
              'Correct! Immediate Clozapine cessation, door-to-antibiotic time < 30–60 minutes (after rapid blood cultures), protective single-room hygiene, and strictly avoiding rectal procedures (which translocate gut bacteria into the bloodstream).',
          },
          {
            id: 'b',
            text: 'Check a rectal temperature for highest accuracy and wait for throat swab culture results before giving IV antibiotics.',
            explanation:
              'Unsafe on both counts! Never perform rectal procedures in neutropenia, and NEVER wait for cultures to begin empiric IV antibiotics.',
          },
          {
            id: 'c',
            text: 'Give half-dose Clozapine (100 mg) tonight so he does not relapse psychiatrically.',
            explanation:
              'Contraindicated! Clozapine MUST be stopped completely and immediately in agranulocytosis (and reported to the national Clozapine registry — permanent rechallenge restriction applies).',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Febrile Neutropenia: Stop causative drug (Clozapine) → Blood cultures → IV Tazocin/cefepime within 30–60 min → Protective isolation & strictly NO PR interventions.',
      },
    ],
  },
  {
    id: 'case-hit-heparin',
    title: 'Sudden Platelet Crash on Heparin (HIT)',
    setting: 'med-surg',
    difficulty: 'acute',
    patientSummary:
      'Mr A.N., 63M with severe CKD (eGFR 19) receiving an IV Unfractionated Heparin infusion for a right-leg DVT for the past 7 days. Admission platelets were 278 ×10⁹/L. This morning his LEFT calf is newly swollen, warm, and painful.',
    vitals: [
      { label: 'BP', value: '132/78 mmHg' },
      { label: 'HR', value: '96 bpm' },
      { label: 'RR', value: '20 /min' },
      { label: 'SpO2', value: '95% RA' },
      { label: 'Temp', value: '37.0 °C' },
    ],
    currentMeds: [
      'IV Unfractionated Heparin (UFH) continuous infusion @ 1,100 units/hr',
      'Atorvastatin 40 mg PO nocte',
      'Amlodipine 5 mg PO mane',
    ],
    panelName: 'Day 7 FBC & Coagulation',
    labRows: [
      { labId: 'platelets', label: 'Platelets (Day 0: 278)', value: '62', unit: '×10⁹/L', referenceRange: '150–400', flag: 'CRIT-L' },
      { labId: 'aptt', label: 'aPTT', value: '72', unit: 'seconds', referenceRange: '25–38 (UFH 60–85)', flag: 'H' },
      { labId: 'haemoglobin', label: 'Haemoglobin', value: '116', unit: 'g/L', referenceRange: '130–180', flag: 'L' },
      { labId: 'inr', label: 'INR', value: '1.1', unit: 'ratio', referenceRange: '0.8–1.2' },
    ],
    linkedLabIds: ['platelets', 'aptt'],
    linkedMedicationIds: ['heparin-ufh', 'enoxaparin', 'warfarin'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt:
          'Why has his platelet count plummeted > 75% (278 → 62) on Day 7 of Heparin WHILE he appears to have developed a NEW blood clot in the opposite leg?',
        options: [
          {
            id: 'a',
            text: 'Heparin-Induced Thrombocytopenia (HIT) — antibodies activate platelets, consuming them while paradoxically triggering aggressive venous and arterial blood clots!',
            explanation:
              'Correct! HIT classically strikes Days 5–10 after heparin exposure, dropping platelets > 50% and causing severe paradoxical thrombosis (DVT, PE, limb ischaemia, stroke) despite low platelets.',
          },
          {
            id: 'b',
            text: 'His aPTT of 72 seconds is too low, so he needs a bigger heparin bolus.',
            explanation:
              'Lethal mistake! Giving more heparin in HIT pours fuel on massive clotting. (His aPTT of 72 is actually right inside the therapeutic range.)',
          },
          {
            id: 'c',
            text: 'Expected benign platelet fluctuation from CKD.',
            explanation: 'Incorrect — a > 50% acute drop on Day 7 of UFH with a new swollen calf is high-probability HIT (4Ts score).',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Platelet drop > 50% on Days 5–10 of Heparin (UFH or Clexane) = THINK HIT! It causes life-threatening CLOTS, not just bleeding.',
      },
      {
        id: 'q2',
        stageLabel: 'Medication & Safety Check',
        prompt: 'What is the SINGLE most urgent nursing & medication safety step right now?',
        options: [
          {
            id: 'a',
            text: 'STOP the IV Heparin infusion immediately, remove ALL hidden heparin sources (heparin-saline flushes, heparin-coated lines, Clexane!), escalate urgently to MO/haematology for HIT antibody testing + switch to a non-heparin anticoagulant (e.g., bivalirudin/argatroban/danaparoid).',
            explanation:
              'Correct! Every trace of heparin (including line locks and LMWH/Clexane, which cross-reacts!) must be eliminated immediately, and a non-heparin anticoagulant started because clotting risk is sky-high. Also DO NOT give prophylactic platelet transfusions or start Warfarin early (causes venous limb gangrene!).',
          },
          {
            id: 'b',
            text: 'Switch immediately from IV Heparin to subcutaneous Enoxaparin (Clexane).',
            explanation:
              'Strictly contraindicated! Enoxaparin (LMWH) cross-reacts strongly with HIT antibodies and worsens thrombosis.',
          },
          {
            id: 'c',
            text: 'Request an urgent platelet transfusion to bring platelets back above 150.',
            explanation:
              'Contraindicated in HIT unless active life-threatening haemorrhage — transfused platelets get activated by HIT antibodies and trigger catastrophic thrombosis!',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Suspected HIT: STOP ALL HEPARIN (incl. flushes & Clexane!), document Heparin Allergy alert prominently, avoid platelet transfusion, and start non-heparin anticoagulation.',
      },
    ],
  },
  {
    id: 'case-dka-potassium',
    title: 'DKA & The Potassium Shift Trap',
    setting: 'acute-icu',
    difficulty: 'acute',
    patientSummary:
      'Ms K.B., 24F with Type 1 Diabetes brought to ED with 24 hours of vomiting, abdominal pain, and deep rapid breathing after running out of Lantus insulin over the weekend.',
    vitals: [
      { label: 'BP', value: '102/60 mmHg' },
      { label: 'HR', value: '124 bpm', abnormal: true },
      { label: 'RR', value: '28 /min (deep Kussmaul)', abnormal: true },
      { label: 'SpO2', value: '99% RA' },
      { label: 'Temp', value: '36.8 °C' },
    ],
    currentMeds: ['Usual home Lantus 22 units nocte (missed 2 days)', 'Usual home NovoRapid with meals'],
    panelName: 'Point-of-Care VBG, BGL & Ketones',
    labRows: [
      { labId: 'bgl', label: 'Blood Glucose (BGL)', value: '25.4', unit: 'mmol/L', referenceRange: '4.0–7.8', flag: 'CRIT-H' },
      { label: 'Blood Ketones', value: '5.2', unit: 'mmol/L', referenceRange: '< 0.6', flag: 'CRIT-H' },
      { labId: 'ph', label: 'Venous pH', value: '7.16', unit: 'pH', referenceRange: '7.32–7.42', flag: 'CRIT-L' },
      { labId: 'bicarbonate', label: 'HCO3-', value: '11', unit: 'mmol/L', referenceRange: '22–32', flag: 'CRIT-L' },
      { labId: 'potassium', label: 'Potassium (K+)', value: '3.3', unit: 'mmol/L', referenceRange: '3.5–5.2', flag: 'L' },
      { labId: 'sodium', label: 'Sodium (Na+)', value: '130', unit: 'mmol/L', referenceRange: '135–145', flag: 'L' },
    ],
    linkedLabIds: ['bgl', 'ph', 'bicarbonate', 'potassium'],
    linkedMedicationIds: ['insulin-glargine-aspart', 'potassium-chloride'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt:
          'She clearly has severe Diabetic Ketoacidosis (BGL 25.4, Ketones 5.2, pH 7.16). Look closely at her Potassium of 3.3 mmol/L — why is this specific number a CRITICAL safety red flag?',
        options: [
          {
            id: 'a',
            text: 'Acidosis normally pushes K+ OUT of cells — so having a LOW K+ (3.3) BEFORE insulin means her total body potassium stores are massively depleted. Starting IV insulin immediately without correcting K+ first will crash K+ below 2.5 and trigger fatal arrhythmias!',
            explanation:
              'Spot on! This is one of the most important bedside rules in nursing: in DKA, if initial K+ < 3.5 mmol/L, replace IV Potassium + IV 0.9% NaCl FIRST and hold starting the IV insulin infusion until K+ ≥ 3.5 mmol/L!',
          },
          {
            id: 'b',
            text: 'K+ 3.3 is nearly normal so start a high-dose IV insulin bolus immediately to drop BGL 25.4 quickly.',
            explanation:
              'Lethal trap! IV insulin drives K+ rapidly intracellularly, turning K+ 3.3 into K+ 2.1 within an hour → Torsades/VF arrest!',
          },
          {
            id: 'c',
            text: 'Give IV Sodium Bicarbonate immediately to fix pH 7.16 before fluids.',
            explanation:
              'Incorrect — routine bicarbonate is avoided in DKA (worsens hypokalaemia & cerebral oedema); fluids + K+ + controlled IV insulin fix the ketoacidosis.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'DKA Potassium Rule: NEVER start an IV insulin infusion if K+ < 3.5 mmol/L! Resuscitate with IV 0.9% NaCl + IV KCl first until K+ ≥ 3.5, with continuous cardiac monitoring.',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt: 'Once K+ is safely ≥ 3.5 and her IV Insulin infusion is running, what key ongoing monitoring keeps her safe?',
        options: [
          {
            id: 'a',
            text: 'Stop IV Insulin as soon as BGL reaches 14 mmol/L even if blood ketones are still 3.2 mmol/L.',
            explanation:
              'Classic DKA error! Insulin is required to clear KETONES, not just glucose. When BGL drops to ~14–15 mmol/L, ADD 5% or 10% Glucose IV fluids alongside ongoing IV insulin until acidosis & ketones resolve!',
          },
          {
            id: 'b',
            text: 'Hourly BGL & Blood Ketones, 2-hourly VBG/K+ monitoring, strict fluid balance, neuro obs (watch for headache/cerebral oedema), add IV Glucose when BGL reaches ~14–15 mmol/L, and continue basal Lantus to prevent rebound DKA!',
            explanation:
              'Perfect! Continuing basal insulin (Lantus) during DKA protocols and adding IV dextrose when BGL drops to ~14–15 ensures ketoacidosis fully resolves without hypoglycaemia or rebound DKA.',
          },
          {
            id: 'c',
            text: 'Check BGL every 6 hours and hold her evening Lantus completely while on the ward.',
            explanation:
              'Unsafe! Hourly BGLs are mandatory on IV insulin infusions, and withholding basal insulin causes immediate rebound DKA when the infusion stops.',
          },
        ],
        correctOptionId: 'b',
        clinicalTakeaway:
          'In DKA: Fluids first → Protect K+ (≥ 3.5 before insulin) → Keep IV insulin running to clear KETONES (add IV glucose once BGL ≤ 14–15) → Never omit basal insulin in T1DM!',
      },
    ],
  },
  {
    id: 'case-copd-type2-rf',
    title: 'COPD Type 2 Respiratory Failure & CO2 Narcosis',
    setting: 'med-surg',
    difficulty: 'acute',
    patientSummary:
      'Mr P.V., 71M with severe GOLD Stage 4 COPD (known chronic CO2 retainer) admitted for an infective exacerbation. A well-meaning handover left him on a Hudson mask at 8 L/min oxygen. He is now very drowsy, hard to rouse, warm and flushed, with a flapping tremor of his outstretched hands.',
    vitals: [
      { label: 'SpO2', value: '99% on 8 L/min Hudson mask', abnormal: true },
      { label: 'RR', value: '12 /min (shallow)', abnormal: true },
      { label: 'HR', value: '104 bpm', abnormal: true },
      { label: 'BP', value: '146/84 mmHg' },
      { label: 'GCS', value: '12 (E3 V3 M6)', abnormal: true },
    ],
    currentMeds: [
      'Salbutamol 5 mg Nebulised Q4H (currently driven by wall oxygen 8 L/min!)',
      'Prednisolone 30 mg PO mane',
      'Doxycycline 100 mg PO daily',
    ],
    panelName: 'Arterial Blood Gas (ABG)',
    labRows: [
      { labId: 'ph', label: 'Arterial pH', value: '7.25', unit: 'pH', referenceRange: '7.35–7.45', flag: 'CRIT-L' },
      { labId: 'paco2', label: 'PaCO2', value: '72', unit: 'mmHg', referenceRange: '35–45', flag: 'CRIT-H' },
      { labId: 'pao2', label: 'PaO2 (on 8 L O2)', value: '112', unit: 'mmHg', referenceRange: '80–100', flag: 'H' },
      { labId: 'bicarbonate', label: 'HCO3-', value: '32', unit: 'mmol/L', referenceRange: '22–32', flag: 'H' },
      { labId: 'lactate', label: 'Lactate', value: '1.4', unit: 'mmol/L', referenceRange: '0.5–2.0' },
    ],
    linkedLabIds: ['ph', 'paco2', 'pao2', 'bicarbonate'],
    linkedMedicationIds: ['salbutamol', 'prednisolone'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt: 'What acid-base disorder does his ABG show, and why did his SpO2 of 99% give a false sense of security?',
        options: [
          {
            id: 'a',
            text: 'Acute-on-chronic Respiratory Acidosis (Type 2 Respiratory Failure / CO2 narcosis) worsened by excessive high-flow oxygen (PaO2 112, SpO2 99%) causing V/Q mismatch & Haldane effect CO2 retention.',
            explanation:
              'Correct! High HCO3- (32) confirms he is a chronic CO2 retainer, and excessive oxygen (SpO2 99%) drove PaCO2 to 72 and crashed pH to 7.25. Pulse oximetry only measures oxygen — NEVER CO2 ventilation!',
          },
          {
            id: 'b',
            text: 'Metabolic acidosis from sepsis because his pH is 7.25.',
            explanation:
              'Incorrect — his HCO3- is HIGH (32) and Lactate is normal (1.4); the acid driver is his sky-high PaCO2 (72 mmHg).',
          },
          {
            id: 'c',
            text: 'His oxygen level is great (PaO2 112), so his drowsiness is purely from tiredness.',
            explanation:
              'Lethal error! Drowsiness + warm flushed skin + asterixis (flapping tremor) + pH 7.25/PaCO2 72 = life-threatening CO2 narcosis.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'SpO2 of 99% in a severe COPD patient is a RED FLAG, not a win! Always suspect CO2 narcosis if a COPD patient becomes drowsy on high-flow oxygen.',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt: 'What are your immediate bedside nursing actions?',
        options: [
          {
            id: 'a',
            text: 'Turn off his oxygen completely to room air and leave him to sleep it off.',
            explanation:
              'Dangerous! Abruptly stripping all oxygen causes severe rebound hypoxaemia — you must TITRATE down gently to target SpO2 88–92%!',
          },
          {
            id: 'b',
            text: 'Call a MET / urgent medical review, gently titrate oxygen DOWN (e.g., 24–28% Venturi mask or low-flow nasal prongs) targeting SpO2 88–92%, switch Salbutamol nebulisers to MEDICAL AIR drive, sit upright, and prepare urgently for Non-Invasive Ventilation (BiPAP / NIV)!',
            explanation:
              'Spot on! Controlled O2 target 88–92%, air-driven nebulisers (or spacer), and urgent BiPAP (NIV) for acute hypercapnic respiratory acidosis (pH < 7.35, PaCO2 > 45–50) save lives and avoid intubation!',
          },
          {
            id: 'c',
            text: 'Increase wall oxygen to 15 L/min Non-Rebreather mask to wake him up.',
            explanation:
              'Catastrophic — increasing FiO2 further worsens hypercapnia and accelerates respiratory arrest.',
          },
        ],
        correctOptionId: 'b',
        clinicalTakeaway:
          'COPD exacerbation with pH < 7.35 & high PaCO2: MET call → Titrate O2 to 88–92% (never abruptly zero) → Medical-air nebulisers → Prepare for BiPAP (NIV)!',
      },
    ],
  },
  {
    id: 'case-spinal-autonomic-dysreflexia',
    title: 'Spinal Cord Injury: Urosepsis & Autonomic Dysreflexia',
    setting: 'spinal',
    difficulty: 'acute',
    patientSummary:
      'Mr L.S., 41M with a T4 complete Spinal Cord Injury (normal baseline BP 98/60 mmHg) on the spinal rehab ward. Suddenly presses his call bell complaining of a pounding occipital headache, nasal congestion, and profuse sweating across his face and chest. Below his chest his skin is cool and goosebumped. His IDC bag has been empty for 3 hours.',
    vitals: [
      { label: 'BP', value: '196/108 mmHg (Baseline 98/60!)', abnormal: true },
      { label: 'HR', value: '48 bpm', abnormal: true },
      { label: 'RR', value: '20 /min' },
      { label: 'SpO2', value: '98% RA' },
      { label: 'Temp', value: '38.2 °C', abnormal: true },
    ],
    currentMeds: [
      'Baclofen 20 mg PO TDS',
      'Pregabalin 150 mg PO BD',
      'Oxybutynin 5 mg PO BD',
      'Enoxaparin 40 mg Subcut daily',
      'GTN 5 mg transdermal patch PRN (AD protocol)',
    ],
    panelName: 'Morning FBC, CRP & Urine MCS',
    labRows: [
      { labId: 'wcc', label: 'White Cell Count', value: '15.8', unit: '×10⁹/L', referenceRange: '4.0–11.0', flag: 'H' },
      { labId: 'neutrophils', label: 'Neutrophils', value: '12.9', unit: '×10⁹/L', referenceRange: '2.0–7.5', flag: 'H' },
      { labId: 'crp', label: 'CRP', value: '108', unit: 'mg/L', referenceRange: '< 5', flag: 'H' },
      { labId: 'creatinine', label: 'Creatinine', value: '98', unit: 'µmol/L', referenceRange: '60–110' },
      { label: 'Urine Dip / MCS', value: 'Leuk+++ Nitrite+ Cloudy', unit: 'urinalysis', referenceRange: 'Negative', flag: 'H' },
    ],
    linkedLabIds: ['wcc', 'neutrophils', 'crp', 'creatinine'],
    linkedMedicationIds: ['gtn', 'baclofen', 'oxybutynin', 'macrogol-bisacodyl'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt:
          'Why is his BP suddenly 196/108 mmHg with bradycardia (HR 48), pounding headache, and sweating above T4?',
        options: [
          {
            id: 'a',
            text: 'AUTONOMIC DYSREFLEXIA (AD) — a life-threatening hypertensive emergency in T6+ SCI triggered by a noxious stimulus below the injury (here: blocked IDC + bladder distension / UTI), risking haemorrhagic stroke!',
            explanation:
              'Correct! In SCI at or above T6, a blocked catheter/full bladder triggers unopposed sympathetic vasoconstriction below the lesion (skyrocketing BP) while the brain tries to compensate via the vagus nerve above the lesion (bradycardia, flushing, sweating).',
          },
          {
            id: 'b',
            text: 'Septic shock from his UTI (which typically causes severe hypertension).',
            explanation:
              'Incorrect — septic shock causes HYPOTENSION and tachycardia, whereas Autonomic Dysreflexia causes extreme HYPERTENSION (≥ 20–40 mmHg above baseline!) with reflex bradycardia.',
          },
          {
            id: 'c',
            text: 'Baclofen overdose causing blood pressure elevation.',
            explanation: 'Incorrect — Baclofen toxicity causes drowsiness and hypotension/bradycardia, not a BP spike to 196/108.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'In T6+ Spinal Cord Injury, a BP jump ≥ 20–40 mmHg above baseline + pounding headache + sweating above lesion = AUTONOMIC DYSREFLEXIA emergency!',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt: 'What is the EXACT priority bedside sequence to save him from a stroke?',
        options: [
          {
            id: 'a',
            text: 'Lay him flat immediately and hold his Baclofen.',
            explanation:
              'CATASTROPHIC! Laying an AD patient flat worsens severe hypertension and accelerates cerebral haemorrhage — AND never abruptly hold Baclofen!',
          },
          {
            id: 'b',
            text: 'SIT HIM UPRIGHT (90° legs dangling) immediately, loosen tight clothing/binders, CHECK & UNKINK/REPLACE HIS BLOCKED IDC FIRST (gentle bladder drainage!), monitor BP q2–5 min, escalate urgently, and apply charted GTN patch/paste (check NO sildenafil/Viagra!) if SBP remains ≥ 150 mmHg while treating the UTI.',
            explanation:
              'Textbook spinal nursing! Sitting upright drops BP via orthostasis; finding and relieving the trigger (85% of AD is BLADDER — kinked/blocked IDC; next is BOWEL impaction!) solves the root cause; GTN patch is ideal because you can peel it off immediately once the bladder drains so BP doesn’t crash!',
          },
          {
            id: 'c',
            text: 'Give sublingual GTN immediately WITHOUT asking about PDE-5 inhibitors or checking his IDC.',
            explanation:
              'Dangerous! Always ask about sildenafil/tadalafil (common in spinal rehab patients!) BEFORE GTN, and ALWAYS fix the blocked catheter first or BP will immediately rebound!',
          },
        ],
        correctOptionId: 'b',
        clinicalTakeaway:
          'AD Protocol: Sit UP immediately → Loosen constrictions → Check BLADDER (IDC/retention) then BOWEL → Check BP q2–5 min → GTN patch (verify NO PDE-5 inhibitors!) if BP stays high.',
      },
    ],
  },
  {
    id: 'case-paracetamol-liver',
    title: 'Staggered Paracetamol Overdose & Acute Liver Injury',
    setting: 'acute-icu',
    difficulty: 'intermediate',
    patientSummary:
      'Ms T.R., 39F (weight 54 kg) presents to ED with severe dental pain, nausea, right upper quadrant tenderness, and lethargy. Over the past 72 hours she took full-strength Panadol, Panadeine Forte, AND cold-and-flu tablets simultaneously (~10 g paracetamol/day).',
    vitals: [
      { label: 'BP', value: '108/66 mmHg' },
      { label: 'HR', value: '102 bpm', abnormal: true },
      { label: 'RR', value: '18 /min' },
      { label: 'SpO2', value: '99% RA' },
      { label: 'BGL', value: '3.8 mmol/L', abnormal: true },
    ],
    currentMeds: ['Multiple OTC/prescription paracetamol products over 72 h'],
    panelName: 'LFTs, Coags & Venous Blood Gas',
    labRows: [
      { labId: 'alt', label: 'ALT', value: '1,420', unit: 'U/L', referenceRange: '< 35', flag: 'CRIT-H' },
      { labId: 'ast', label: 'AST', value: '1,280', unit: 'U/L', referenceRange: '< 35', flag: 'CRIT-H' },
      { labId: 'bilirubin', label: 'Bilirubin (Total)', value: '44', unit: 'µmol/L', referenceRange: '< 20', flag: 'H' },
      { labId: 'inr', label: 'INR', value: '2.2', unit: 'ratio', referenceRange: '0.8–1.2', flag: 'CRIT-H' },
      { labId: 'lactate', label: 'Lactate', value: '3.4', unit: 'mmol/L', referenceRange: '0.5–2.0', flag: 'H' },
      { labId: 'bgl', label: 'BGL', value: '3.8', unit: 'mmol/L', referenceRange: '4.0–7.8', flag: 'L' },
    ],
    linkedLabIds: ['alt', 'ast', 'inr', 'bilirubin', 'lactate', 'bgl'],
    linkedMedicationIds: ['paracetamol', 'acetylcysteine'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt:
          'Beyond her ALT of 1,420 U/L, which two findings on this panel prove her liver’s SYNTHETIC and metabolic functions are actively failing?',
        options: [
          {
            id: 'a',
            text: 'Elevated INR (2.2 without warfarin!) and borderline hypoglycaemia (BGL 3.8) + rising Lactate (3.4) — warning of impending Acute Liver Failure.',
            explanation:
              'Correct! ALT tells you liver cells are injured, whereas a rising INR (> 1.5–2.0), falling BGL (lost hepatic glycogen stores), rising Lactate, and confusion/encephalopathy tell you the liver is actually FAILING!',
          },
          {
            id: 'b',
            text: 'Heart rate of 102 and SpO2 of 99%.',
            explanation: 'Incorrect — these do not reflect synthetic liver failure.',
          },
          {
            id: 'c',
            text: 'Bilirubin of 44 proves she simply has harmless gallstones.',
            explanation: 'Incorrect — ALT/AST > 1,000 + INR 2.2 after staggered paracetamol overdose is acute hepatotoxicity.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'ALT measures liver injury; INR, BGL, Lactate, and mental state (encephalopathy) measure true Acute Liver Failure!',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt: 'What is the priority antidote and nursing care plan?',
        options: [
          {
            id: 'a',
            text: 'Commence weight-based Australian 2-bag IV Acetylcysteine (NAC) infusion IMMEDIATELY (do NOT wait for a 4-hour paracetamol level in a staggered overdose!), treat low BGL (< 4.0) & monitor BGLs closely, perform frequent neuro obs for hepatic encephalopathy, and ensure ZERO paracetamol is charted for her dental pain!',
            explanation:
              'Spot on! In repeated supratherapeutic / staggered paracetamol toxicity with ALT > 50 or hepatotoxicity, IV NAC must start immediately (two-nurse weight calculation check!). Monitor closely for anaphylactoid flushing during Bag 1, BGL drops, and rising INR/confusion (early liver transplant unit consultation!).',
          },
          {
            id: 'b',
            text: 'Give IV Vitamin K to normalise INR 2.2 immediately so she looks better on repeat bloods.',
            explanation:
              'Avoid! Unless actively bleeding, doctors avoid giving routine Vitamin K/FFP in acute liver failure because INR is the #1 prognostic marker (King’s College Criteria) used to decide urgent liver transplantation!',
          },
          {
            id: 'c',
            text: 'Give 1 g IV Paracetamol for her dental pain since she is nauseated.',
            explanation: 'Strictly contraindicated — NEVER give any further paracetamol!',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Paracetamol hepatotoxicity: Immediate 2-bag IV Acetylcysteine (NAC), strict ZERO-paracetamol alert, frequent BGL & neuro (encephalopathy) obs, and track INR/ALT/Lactate.',
      },
    ],
  },
  {
    id: 'case-refeeding-phosphate',
    title: 'Refeeding Syndrome & Severe Hypophosphataemia',
    setting: 'med-surg',
    difficulty: 'intermediate',
    patientSummary:
      'Mr C.D., 58M with chronic alcohol misuse and severe malnutrition (BMI 16.5; minimal food for 2 weeks) admitted with pneumonia. Nasogastric enteral feeds were started aggressively 3 days ago. Today he has profound generalised muscle weakness, shallow laboured breathing, and palpitations.',
    vitals: [
      { label: 'BP', value: '106/64 mmHg' },
      { label: 'HR', value: '112 bpm (ectopic beats)', abnormal: true },
      { label: 'RR', value: '24 /min (shallow)', abnormal: true },
      { label: 'SpO2', value: '91% on 2 L NP', abnormal: true },
      { label: 'Temp', value: '36.8 °C' },
    ],
    currentMeds: [
      'Continuous NG Osmolite feed @ 75 mL/hr',
      'Ceftriaxone 1 g IV daily',
      'Diazepam PRN (alcohol withdrawal)',
    ],
    panelName: 'Day 3 CMP & UEC Panel',
    labRows: [
      { labId: 'phosphate', label: 'Phosphate (PO4)', value: '0.26', unit: 'mmol/L', referenceRange: '0.75–1.50', flag: 'CRIT-L' },
      { labId: 'magnesium', label: 'Magnesium (Mg2+)', value: '0.48', unit: 'mmol/L', referenceRange: '0.70–1.10', flag: 'CRIT-L' },
      { labId: 'potassium', label: 'Potassium (K+)', value: '2.9', unit: 'mmol/L', referenceRange: '3.5–5.2', flag: 'L' },
      { labId: 'calcium', label: 'Corrected Calcium', value: '2.14', unit: 'mmol/L', referenceRange: '2.10–2.60' },
      { labId: 'sodium', label: 'Sodium (Na+)', value: '133', unit: 'mmol/L', referenceRange: '135–145', flag: 'L' },
    ],
    linkedLabIds: ['phosphate', 'magnesium', 'potassium'],
    linkedMedicationIds: ['potassium-chloride', 'magnesium-sulfate'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt:
          'What explains his simultaneous cliff-drop in Phosphate (0.26), Magnesium (0.48), and Potassium (2.9) 3 days after restarting NG feeds?',
        options: [
          {
            id: 'a',
            text: 'REFEEDING SYNDROME — restarting carbohydrates triggered an insulin surge driving PO4, Mg2+, and K+ rapidly into starved cells, starving his diaphragm and heart of cellular ATP!',
            explanation:
              'Correct! Severe hypophosphataemia (< 0.30 mmol/L) is the hallmark of Refeeding Syndrome, causing acute respiratory muscle weakness, arrhythmias, cardiac failure, and haemolysis.',
          },
          {
            id: 'b',
            text: 'Ceftriaxone directly destroys serum phosphate.',
            explanation: 'Incorrect — the classic Day 2–5 post-feed triad (low PO4 + low Mg2+ + low K+) in a malnourished alcoholic patient is textbook Refeeding Syndrome.',
          },
          {
            id: 'c',
            text: 'Normal healthy adjustment to tube feeds — increase NG feed rate to supply more phosphate.',
            explanation:
              'Potentially fatal! Increasing carbohydrate feeds drives insulin higher and crashes PO4/K+/Mg2+ even deeper into cardiac/respiratory arrest!',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Refeeding Syndrome strikes Days 1–5 of restarting nutrition in starved/alcoholic/frail patients: hallmark triad is plummeting Phosphate, Magnesium, and Potassium.',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt: 'What is the priority nursing & interdisciplinary response?',
        options: [
          {
            id: 'a',
            text: 'Escalate urgently to MO & Dietitian (pause or halve NG feed rate!), place on continuous cardiac telemetry, verify IV Thiamine (Vitamin B1) is given to prevent Wernicke’s encephalopathy, and replace IV Phosphate, Magnesium, and Potassium slowly via smart pump with close respiratory & fluid overload monitoring.',
            explanation:
              'Spot on! Slowing/pausing feeds, IV Thiamine (mandatory in malnutrition/alcohol before carbs!), cardiac monitoring, slow IV electrolyte replacement (rapid IV phosphate crashes calcium!), and strict fluid balance save lives in Refeeding Syndrome.',
          },
          {
            id: 'b',
            text: 'Run IV Phosphate as a fast 15-minute bolus to restore his diaphragm strength quickly.',
            explanation:
              'Dangerous! Rapid IV phosphate binds serum calcium, triggering severe hypocalcaemia, tetany, arrhythmias, and acute kidney injury — always infuse slowly over hours per AIDH.',
          },
          {
            id: 'c',
            text: 'Give 5% IV Dextrose while pausing the NG feed.',
            explanation:
              'Counterproductive! IV Dextrose is pure carbohydrate and triggers the exact same insulin surge worsening refeeding shifts (and precipitates Wernicke’s if Thiamine wasn’t given!).',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Refeeding Syndrome: Slow/pause feeds → IV Thiamine → Cardiac telemetry → Slow IV PO4, Mg2+, K+ replacement → Daily CMP & watch closely for fluid overload/respiratory weakness.',
      },
    ],
  },
  {
    id: 'case-acs-troponin',
    title: 'Atypical Chest Discomfort & Dynamic Troponin Rise',
    setting: 'med-surg',
    difficulty: 'foundational',
    patientSummary:
      'Mrs H.K., 68F with Type 2 Diabetes and hypertension admitted with mild cellulitis. After lunch she reports "indigestion-like heaviness" in her upper stomach, sweating, and mild shortness of breath. Initial hs-Troponin I at 13:00 was 24 ng/L; her 2-hour repeat at 15:00 has just returned.',
    vitals: [
      { label: 'BP', value: '148/88 mmHg' },
      { label: 'HR', value: '96 bpm' },
      { label: 'RR', value: '20 /min' },
      { label: 'SpO2', value: '96% RA' },
      { label: 'Temp', value: '36.7 °C' },
    ],
    currentMeds: [
      'Metformin 1 g PO BD',
      'Amlodipine 5 mg PO mane',
      'Flucloxacillin 1 g IV Q6H',
    ],
    panelName: 'Serial Cardiac & Baseline Panel',
    labRows: [
      { labId: 'troponin', label: 'hs-Troponin I (0 h · 13:00)', value: '24', unit: 'ng/L', referenceRange: '< 16 (F)', flag: 'H' },
      { labId: 'troponin', label: 'hs-Troponin I (2 h · 15:00)', value: '186', unit: 'ng/L', referenceRange: '< 16 (F)', flag: 'CRIT-H' },
      { labId: 'haemoglobin', label: 'Haemoglobin', value: '128', unit: 'g/L', referenceRange: '115–165' },
      { labId: 'creatinine', label: 'Creatinine', value: '78', unit: 'µmol/L', referenceRange: '45–90' },
      { labId: 'potassium', label: 'Potassium (K+)', value: '4.1', unit: 'mmol/L', referenceRange: '3.5–5.2' },
    ],
    linkedLabIds: ['troponin', 'haemoglobin', 'potassium'],
    linkedMedicationIds: ['gtn', 'clopidogrel', 'enoxaparin', 'metoprolol', 'morphine'],
    questions: [
      {
        id: 'q1',
        stageLabel: 'Interpret Result',
        prompt:
          'Her hs-Troponin I surged from 24 to 186 ng/L over 2 hours alongside diaphoresis and epigastric heaviness. What does this confirm?',
        options: [
          {
            id: 'a',
            text: 'Acute Myocardial Infarction (ACS / likely NSTEMI or STEMI — needs urgent 12-lead ECG!) presenting atypically in a female diabetic patient.',
            explanation:
              'Correct! Women, older adults, and diabetic patients frequently present with epigastric discomfort ("indigestion"), sweating, or dyspnoea rather than classic crushing left chest pain. A dynamic rising troponin confirms active myocardial necrosis.',
          },
          {
            id: 'b',
            text: 'Simple reflux (GORD) — give Mylanta and recheck troponin tomorrow.',
            explanation:
              'Dangerous! Never blame a 7× acute troponin jump + diaphoresis on indigestion.',
          },
          {
            id: 'c',
            text: 'Baseline chronic elevation from normal renal function.',
            explanation:
              'Incorrect — her Creatinine is normal (78 µmol/L) and chronic elevations stay FLAT, whereas hers jumped steeply from 24 → 186 in 2 hours.',
          },
        ],
        correctOptionId: 'a',
        clinicalTakeaway:
          'Serial Troponin delta (dynamic rise/fall) + atypical symptoms (sweating, dyspnoea, epigastric heaviness) = Acute Coronary Syndrome until ECG & cardiology prove otherwise.',
      },
      {
        id: 'q2',
        stageLabel: 'Nursing Action & Escalation',
        prompt: 'What is your immediate bedside nursing management?',
        options: [
          {
            id: 'a',
            text: 'Apply 10 L/min high-flow oxygen immediately despite SpO2 96% to flood her heart with oxygen.',
            explanation:
              'Outdated & harmful! In ACS with normal SpO2 (≥ 94%), routine excess oxygen causes coronary vasoconstriction and increases infarct size. Give O2 ONLY if SpO2 < 92–94%!',
          },
          {
            id: 'b',
            text: 'Obtain an immediate 12-lead ECG (< 10 min!), escalate urgently to MO/MET & Cardiology, place on continuous cardiac telemetry, keep on bedrest, do NOT give unnecessary O2 at SpO2 96%, and anticipate ACS meds (chewed Aspirin 300 mg, SL GTN after BP/PDE-5 check, IV analgesia if pain persists, anticoagulation).',
            explanation:
              'Spot on! Immediate 12-lead ECG determines STEMI (straight to cath lab!) vs NSTEMI; telemetry catches sudden VF/VT; and withholding unnecessary supplemental oxygen at SpO2 96% follows modern Australian Heart Foundation ACS guidelines.',
          },
          {
            id: 'c',
            text: 'Walk her down to the radiology department for a chest X-ray first.',
            explanation:
              'Unsafe! Never ambulate a patient with active myocardial infarction — use portable ECG/CXR and keep on monitored bedrest.',
          },
        ],
        correctOptionId: 'b',
        clinicalTakeaway:
          'Acute Troponin rise: Immediate 12-lead ECG → Telemetry & Bedrest → Escalate ACS/Cardiology → O2 ONLY if SpO2 < 92–94% → Aspirin, GTN (check BP), analgesia & anticoagulation.',
      },
    ],
  },
]
