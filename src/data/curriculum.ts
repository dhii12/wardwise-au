import type { CurriculumLesson } from '../types/clinical'

export const CURRICULUM_LESSONS: CurriculumLesson[] = [
  // ================= MODULE 1: SAFETY FOUNDATIONS =================
  {
    id: 'lesson-1-1-au-med-charts',
    moduleNumber: 1,
    moduleTitle: 'Medication Safety Foundations',
    lessonNumber: '1.1',
    title: 'Australian Medication Charts, Brand Names & APINCH High-Alerts',
    estimatedMinutes: 5,
    summary:
      'Learn how Australian hospital charts (NIMC/eMM) pair generic Australian Approved Names with common commercial brands, what S2–S8 schedules mean, and which 6 APINCH drug groups carry the highest risk.',
    objectives: [
      'Distinguish Australian Approved Names (generics) from common Australian brand names and US terminology',
      'Recognise S4 vs S8 Controlled Drug checking obligations',
      'Recall the 6 ACSQHC APINCH High-Risk Medicine categories',
    ],
    sections: [
      {
        heading: 'Generic vs Common Australian Brand Names',
        body: 'In Australian hospitals, medications must always be prescribed by their Australian Approved Name (generic), yet patients, handovers, and ward stock routinely refer to familiar commercial brand names. Knowing both helps prevent accidental double-dosing (for example, recognising Panadol and Panadeine Forte both contain paracetamol, or Endone and Targin both contain oxycodone).',
        comparisonHeaders: ['Australian Generic', 'Common AU Brand(s)', 'Why It Matters on Shift'],
        comparisonRows: [
          { col1: 'Paracetamol', col2: 'Panadol, Panamax, Perfalgan', col3: 'Not "acetaminophen" (US); tally ALL sources to stay ≤ 4 g/24 h' },
          { col1: 'Adrenaline', col2: 'EpiPen, Anapen', col3: 'Not "epinephrine"; NEVER confuse 1:1,000 (IM) with 1:10,000 (IV)' },
          { col1: 'Furosemide', col2: 'Lasix, Urex', col3: 'Rapid K+ depletion & BP drop; check UEC before giving' },
          { col1: 'Enoxaparin', col2: 'Clexane', col3: 'Prophylactic (40 mg) vs therapeutic (1 mg/kg BD) — check eGFR!' },
          { col1: 'Levetiracetam', col2: 'Keppra', col3: '1:1 PO-to-IV switch if NBM; never miss seizure doses' },
        ],
      },
      {
        heading: 'The ACSQHC APINCH High-Risk Framework',
        body: 'Australia uses the APINCH acronym to flag the six medicine classes responsible for the highest rates of severe hospital harm and preventable deaths. Whenever you pick up an APINCH drug, slow down and perform an independent double-check.',
        bullets: [
          'A — Antimicrobials (Tazocin, Vancomycin, Gentamicin): allergies, blood cultures before first dose, renal TDM levels.',
          'P — Potassium & concentrated electrolytes (IV KCl, Magnesium): NEVER IV push; premixed bags only via volumetric smart pump.',
          'I — Insulin (NovoRapid, Lantus, Actrapid): dedicated insulin syringes, meal tray check, NEVER omit basal insulin in Type 1 Diabetes.',
          'N — Narcotics & other sedatives (Oxycodone, Morphine, Tapentadol, Midazolam): S8 register double-check, sedation score + RR BEFORE giving.',
          'C — Chemotherapeutic agents: strict protocol verification, myelosuppression / febrile neutropenia surveillance.',
          'H — Heparin & other anticoagulants (UFH, Enoxaparin, Warfarin, Apixaban): check INR/aPTT/Plt/eGFR and bleeding/epidural timing.',
        ],
        clinicalRule:
          'S8 Controlled Drugs (Oxycodone, Morphine, Tapentadol, Fentanyl) legally require locked double-storage, two-nurse independent checking, and exact register balance count on every dose.',
      },
    ],
    linkedMedIds: ['paracetamol', 'enoxaparin', 'oxycodone', 'insulin-glargine-aspart', 'potassium-chloride'],
    checkQuestions: [
      {
        id: 'c1-1-q1',
        prompt: 'Which combination of medicines BOTH belong to the Australian APINCH High-Risk framework?',
        options: [
          { id: 'a', text: 'Amlodipine and Pantoprazole', rationale: 'Neither is an APINCH high-alert class.' },
          { id: 'b', text: 'Enoxaparin (Clexane) and IV Potassium Chloride', rationale: 'Correct! Anticoagulants (H) and Potassium/electrolytes (P) are both core APINCH high-risk classes.' },
          { id: 'c', text: 'Paracetamol and Ondansetron', rationale: 'Important to dose safely, but neither is an APINCH class.' },
        ],
        correctOptionId: 'b',
      },
      {
        id: 'c1-1-q2',
        prompt: 'A patient’s chart shows Coumadin 4 mg nocte, and ward stock only has Marevan 3 mg & 1 mg tablets. What is the safe Australian rule?',
        options: [
          { id: 'a', text: 'Give Marevan 4 mg — all warfarin brands are identical', rationale: 'Unsafe! In Australia, Coumadin and Marevan are NOT bioequivalent and must not be swapped interchangeably without prescriber/pharmacist review.' },
          { id: 'b', text: 'Do NOT substitute brands — source Coumadin from pharmacy or notify the prescriber', rationale: 'Correct! Always maintain strict brand consistency between Coumadin and Marevan.' },
          { id: 'c', text: 'Withhold warfarin for 3 days until Coumadin returns to ward imprest', rationale: 'Unsafe — skipping doses risks thromboembolic stroke or valve thrombosis.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  {
    id: 'lesson-1-2-pre-admin-check',
    moduleNumber: 1,
    moduleTitle: 'Medication Safety Foundations',
    lessonNumber: '1.2',
    title: 'The 5-Point Pre-Administration Study Check & Reversal Agents',
    estimatedMinutes: 5,
    summary:
      'Go beyond the "Rights of Medication Administration": learn the key vital signs, blood results, formulation traps, and emergency antidotes nurses review before giving a medication.',
    objectives: [
      'Apply a fast 5-point safety scan before medication rounds',
      'Spot modified-release / enteric-coated crush traps immediately',
      'Match high-risk hospital drugs with their exact emergency reversal agents',
    ],
    sections: [
      {
        heading: 'The 5 Things Strong Ward Nurses Check BEFORE Giving',
        body: 'Before popping a blister pack or spiking a bag, run this 10-second mental checklist:',
        bullets: [
          '1. Observations: BP & HR for antihypertensives/beta-blockers/diuretics/GTN; Sedation Score & RR for opioids/benzos; Apical pulse 60 s for Digoxin; BGL for Insulin.',
          '2. Relevant Blood Results: UEC (K+, Na+, Cr/eGFR) before Furosemide, Ramipril, Metformin, Enoxaparin, Digoxin, Vancomycin, Baclofen, Lithium; INR before Warfarin; FBC (WCC/Neut) before Clozapine; Platelets before Heparin.',
          '3. Formulation & Route Traps: NEVER crush MR/CR/SR/EC tablets (OxyContin, Targin, Palexia SR, Toprol-XL, Pantoprazole, Epilim EC, Sinemet CR). Never draw oral Nimodipine into an IV syringe.',
          '4. Allergies & Interactions: Beta-lactam anaphylaxis history before Tazocin; PDE-5 inhibitors (Viagra/Cialis) before GTN; Triple Whammy (ACEi + Diuretic + NSAID).',
          '5. Timing & NBM Status: Time-critical meds (Parkinson’s Levodopa, Antiepileptics, T1DM Basal Insulin) must NEVER be casually skipped for NBM — escalate early for an alternative route!',
        ],
      },
      {
        heading: 'Must-Know Hospital Antidotes & Reversal Agents',
        body: 'Knowing the antidote before an emergency happens cuts response time dramatically:',
        comparisonHeaders: ['High-Risk Drug / Toxicity', 'Emergency Reversal Agent', 'Critical Safety Caveat'],
        comparisonRows: [
          { col1: 'Opioids (Morphine, Oxycodone)', col2: 'Naloxone (IV/IM/IN)', col3: 'Shorter half-life (30–60 min) than opioids — watch for re-sedation!' },
          { col1: 'Warfarin (Major Bleed)', col2: 'IV Vitamin K + Prothrombinex-VF', col3: 'INR 4.5–10 with NO bleed = hold + low-dose PO Vitamin K only' },
          { col1: 'Unfractionated Heparin (UFH)', col2: 'Protamine sulfate (IV slowly)', col3: 'Only partially (~60%) reverses Enoxaparin' },
          { col1: 'Paracetamol Overdose', col2: 'IV Acetylcysteine (2-bag NAC)', col3: 'Best < 8 h; watch Bag 1 anaphylactoid flushing (slow, do not abandon)' },
          { col1: 'IV Magnesium Toxicity', col2: 'IV Calcium Gluconate 10%', col3: 'Also protects heart in Hyperkalaemia (stabilises membrane first)' },
          { col1: 'Digoxin Toxicity', col2: 'DigiFab (antibody fragments)', col3: 'Also urgently correct low K+ and Mg2+' },
        ],
        clinicalRule:
          'Sedation ALWAYS precedes opioid respiratory depression. If a patient’s sedation score is ≥ 2 (frequently drowsy / hard to rouse), HOLD the opioid even if their SpO2 still reads 97%.',
      },
    ],
    linkedMedIds: ['naloxone', 'acetylcysteine', 'warfarin', 'morphine', 'levodopa-carbidopa'],
    checkQuestions: [
      {
        id: 'c1-2-q1',
        prompt: 'A surgical patient receives IV Naloxone for Morphine oversedation and wakes up alert with RR 16/min. What is your top monitoring priority over the next 2–4 hours?',
        options: [
          { id: 'a', text: 'Reduce obs to 4-hourly because the Morphine has been cleared', rationale: 'Unsafe! Naloxone wears off in 30–60 minutes while Morphine persists for hours.' },
          { id: 'b', text: 'Monitor RR and sedation frequently for re-narcotisation as Naloxone wears off faster than Morphine', rationale: 'Correct! Patients can slip back into respiratory arrest once the short-acting Naloxone clears.' },
          { id: 'c', text: 'Give an immediate extra dose of Oxycodone to prevent pain', rationale: 'Dangerous while acutely unstable from opioid toxicity.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  {
    id: 'lesson-1-3-acsqhc-abbreviations',
    moduleNumber: 1,
    moduleTitle: 'Medication Safety Foundations',
    lessonNumber: '1.3',
    title: 'ACSQHC Error-Prone Abbreviations ("Do Not Use")',
    estimatedMinutes: 4,
    summary:
      'Understand why specific abbreviations are officially banned on Australian medication charts and what plain-English alternatives keep patients safe.',
    objectives: [
      'Spot the highest-risk banned symbols on handwritten and electronic orders',
      'Explain how each error-prone abbreviation causes 10× or 1,000× dosing harm',
      'Use exact ACSQHC-approved written alternatives',
    ],
    sections: [
      {
        heading: 'Why Banned Shorthand Kills Patients',
        body: 'The Australian Commission on Safety and Quality in Health Care (ACSQHC) maintains a national list of error-prone terminology. Under shift fatigue or hurried handwriting, single letters turn safe doses into lethal overdoses:',
        comparisonHeaders: ['Banned / Error-Prone', 'How It Gets Misread', 'Write Instead (ACSQHC Safe)'],
        comparisonRows: [
          { col1: 'U / IU (e.g. 10U)', col2: 'Read as "100", "104", or "10 IV"', col3: '"units" in full (10 units)' },
          { col1: 'µg / mcg', col2: 'Read as "mg" → 1,000× overdose!', col3: '"microgram" in full' },
          { col1: 'QD / QOD / OD / o/d', col2: 'Read as "QID" (4×/day) or right eye', col3: '"daily", "mane", "nocte", "every second day"' },
          { col1: '5.0 mg (trailing zero)', col2: 'Dot missed → 50 mg (10× overdose)', col3: '"5 mg" (no trailing zero)' },
          { col1: '.5 mg (naked decimal)', col2: 'Dot missed → 5 mg (10× overdose)', col3: '"0.5 mg" (always leading zero)' },
          { col1: 'SC / SQ / MS / MSO4', col2: 'SL (sublingual); Morphine vs MgSO4', col3: '"subcut"; full generic drug name' },
        ],
        clinicalRule:
          'Never guess an ambiguous or banned abbreviation on a medication chart. Clarify with the prescriber and have the order rewritten safely before administering.',
      },
    ],
    linkedMedIds: ['insulin-glargine-aspart', 'heparin-ufh', 'digoxin', 'magnesium-sulfate'],
    checkQuestions: [
      {
        id: 'c1-3-q1',
        prompt: 'You see a handwritten order: "Digoxin 125 µg PO o/d". How many ACSQHC error-prone violations are in that single line?',
        options: [
          { id: 'a', text: 'Zero — standard ward shorthand', rationale: 'Incorrect — both µg and o/d are explicitly banned by ACSQHC.' },
          { id: 'b', text: 'Two — "µg" (must write "microgram") AND "o/d" (must write "daily" or "mane")', rationale: 'Correct! µg risks 1,000× overdose (mg) and o/d risks misreading as QID or 1.' },
          { id: 'c', text: 'One — "PO" is banned on Australian charts', rationale: 'Incorrect — PO is acceptable; µg and o/d are the two error-prone items.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },

  // ================= MODULE 2: CORE MED-SURG =================
  {
    id: 'lesson-2-1-cardiac-fluid',
    moduleNumber: 2,
    moduleTitle: 'Core Med-Surg Medications',
    lessonNumber: '2.1',
    title: 'Cardiac, Blood Pressure & Fluid Overload Medications',
    estimatedMinutes: 7,
    summary:
      'Master the everyday heart and fluid medications found on nearly every medical-surgical chart — plus high-risk rhythm drugs Digoxin and Amiodarone.',
    objectives: [
      'Differentiate what Furosemide, Metoprolol, Ramipril, Amlodipine, and GTN each do to BP, HR, and electrolytes',
      'Recognise classic safety holds (apical HR < 60, K+ shifts, angioedema, PDE-5 + GTN)',
      'Identify early warning signs of Digoxin toxicity and Amiodarone IV/organ risks',
    ],
    sections: [
      {
        heading: 'The 5 Everyday Ward Cardiac Drugs Compared',
        body: 'Nurses frequently administer 3–4 cardiac medications in a single morning round. Knowing WHICH parameter each drug affects keeps you from holding the wrong one (or giving a dangerous one):',
        comparisonHeaders: ['Medication (Common Brand)', 'Primary Clinical Effect', 'Key Safety Checks'],
        comparisonRows: [
          { col1: 'Furosemide (Lasix)', col2: 'Rapidly excretes salt & water (relieves fluid overload)', col3: 'BP, UEC (wastes K+ & Na+!), Cr/eGFR, daily weight' },
          { col1: 'Metoprolol (Betaloc)', col2: 'Slows HR & lowers cardiac workload (AF/IHD/HF)', col3: 'HR (< 50–60 hold), BP, IR tartrate vs CR succinate, masks hypo tremor' },
          { col1: 'Ramipril (Tritace)', col2: 'Dilates vessels & protects heart/kidneys (ACEi)', col3: 'BP, UEC (RAISES K+ & Cr!), angioedema history, hold in AKI/dehydration' },
          { col1: 'Amlodipine (Norvasc)', col2: 'Dilates peripheral arteries cleanly (no HR drop)', col3: 'BP (does NOT need holding for mild bradycardia; ankle oedema is normal vasodilatory)' },
          { col1: 'GTN (Nitrolingual)', col2: 'Rapidly dilates veins & coronaries (angina/APO/AD)', col3: 'BP (SBP > 90–100) AND NO sildenafil/tadalafil in last 24–48 h!' },
        ],
      },
      {
        heading: 'Less-Common High-Risk Rhythm Drugs: Digoxin & Amiodarone',
        body: 'Both require extra nursing vigilance because toxicity can be subtle or delayed:',
        bullets: [
          'Digoxin (Sigmaxin): Count APICAL pulse for 60 seconds (< 60 hold). Check K+ and Mg2+ — hypokalaemia precipitates toxicity even at normal blood levels! Watch for nausea, anorexia, confusion, and yellow-green visual halos.',
          'Amiodarone (Cordarone X): IV infusions MUST be diluted in 5% Glucose ONLY (precipitates in Normal Saline!), prefer central line (severe vesicant), and long-term patients need TSH, LFTs, and respiratory checks (pulmonary fibrosis).',
        ],
        clinicalRule:
          'Always remove an old GTN patch before applying a new one, wear gloves so you don’t absorb a nitrate headache, and enforce a 10–12 h overnight nitrate-free break to avoid tolerance.',
      },
    ],
    linkedMedIds: [
      'furosemide',
      'sacubitril-valsartan',
      'bisoprolol',
      'carvedilol',
      'spironolactone',
      'empagliflozin',
      'candesartan',
      'atorvastatin',
      'metoprolol',
      'ramipril',
      'amlodipine',
      'gtn',
      'digoxin',
      'amiodarone',
    ],
    linkedLabIds: ['potassium', 'magnesium', 'creatinine', 'tsh'],
    checkQuestions: [
      {
        id: 'c2-1-q1',
        prompt: 'A patient on Furosemide + Digoxin has K+ 2.8 mmol/L and refuses breakfast due to nausea. What is your top concern?',
        options: [
          { id: 'a', text: 'Routine morning reflux — give Digoxin with toast', rationale: 'Dangerous! Low K+ directly precipitates Digoxin toxicity.' },
          { id: 'b', text: 'Hypokalaemia-induced Digoxin toxicity — hold Digoxin, check apical pulse & ECG, and escalate', rationale: 'Correct! Low K+ increases Digoxin binding to heart muscle, causing nausea, bradycardia, and lethal arrhythmias.' },
          { id: 'c', text: 'Hold Amlodipine instead because it wastes potassium', rationale: 'Incorrect — Furosemide wastes K+, not Amlodipine.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  {
    id: 'lesson-2-2-anticoagulants',
    moduleNumber: 2,
    moduleTitle: 'Core Med-Surg Medications',
    lessonNumber: '2.2',
    title: 'Anticoagulants & Antiplatelets: Keeping Clots & Bleeds Balanced',
    estimatedMinutes: 6,
    summary:
      'Compare Enoxaparin (Clexane), Warfarin, Apixaban (Eliquis), IV Heparin (UFH), and Clopidogrel — which blood test monitors each one, and when to hold them.',
    objectives: [
      'Match each blood thinner to its correct monitoring lab (INR vs aPTT vs renal CrCl/FBC)',
      'Avoid the top ward traps: expelling Clexane air bubble, assuming normal INR clears Apixaban, missing HIT on Heparin',
      'Recognise when antiplatelets (recent coronary stent) must NOT be casually held',
    ],
    sections: [
      {
        heading: 'Comparing Hospital Blood Thinners at a Glance',
        body: 'Never assume all "blood thinners" share the same blood test or reversal strategy:',
        comparisonHeaders: ['Medication', 'Key Blood Test(s)', 'Essential Nursing Safety Rules'],
        comparisonRows: [
          { col1: 'Enoxaparin (Clexane)', col2: 'CrCl/eGFR & FBC (Hb, Plt)', col3: 'Keep air bubble in syringe; abdomen subcut; reduce/avoid if CrCl < 30 mL/min' },
          { col1: 'Warfarin (Coumadin / Marevan)', col2: 'INR (typically 2.0–3.0)', col3: 'Check INR before every dose; huge drug interactions (Metronidazole, Amiodarone); consistent leafy greens' },
          { col1: 'Apixaban (Eliquis)', col2: 'eGFR & FBC (INR is NOT reliable!)', col3: 'Normal INR does NOT rule out DOAC anticoagulation! Urgent CTB after any head strike' },
          { col1: 'Heparin IV (UFH)', col2: '6-hourly aPTT + Platelets', col3: 'Preferred in severe renal failure; watch > 50% Plt drop Days 5–10 (HIT = STOP ALL HEPARIN!)' },
          { col1: 'Clopidogrel (Plavix)', col2: 'Hb & Platelets', col3: 'NEVER hold casually with recent coronary stent; pair with Pantoprazole (avoid Omeprazole/Esomeprazole)' },
        ],
        clinicalRule:
          'Head strike + ANY anticoagulant (Warfarin, Apixaban, Enoxaparin, Heparin) = urgent medical review, baseline & serial neuro obs, and low threshold for CT Brain — even if the patient initially looks completely fine.',
      },
    ],
    linkedMedIds: ['enoxaparin', 'warfarin', 'apixaban', 'heparin-ufh', 'clopidogrel'],
    linkedLabIds: ['inr', 'aptt', 'platelets', 'haemoglobin', 'egfr'],
    checkQuestions: [
      {
        id: 'c2-2-q1',
        prompt: 'A patient taking Apixaban 5 mg BD hits their head in the bathroom. Their lab INR returns 1.0. Does this mean their blood is NOT thinned?',
        options: [
          { id: 'a', text: 'Yes — an INR of 1.0 confirms normal clotting', rationale: 'Dangerous myth! Standard INR does NOT accurately detect Factor Xa DOACs like Apixaban.' },
          { id: 'b', text: 'No — INR does NOT measure Apixaban; treat them as fully anticoagulated and escalate for urgent review/CTB', rationale: 'Correct! Always note exact time of last Apixaban dose and escalate head strikes urgently.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  {
    id: 'lesson-2-3-analgesia-opioids',
    moduleNumber: 2,
    moduleTitle: 'Core Med-Surg Medications',
    lessonNumber: '2.3',
    title: 'Analgesia, S8 Opioids & The NSAID "Triple Whammy"',
    estimatedMinutes: 6,
    summary:
      'Safely combine Paracetamol, NSAIDs, Oxycodone, Morphine, and Tapentadol while preventing liver toxicity, acute kidney injury, constipation, and respiratory arrest.',
    objectives: [
      'Calculate safe 24-hour Paracetamol ceilings (standard 4 g vs < 50 kg / frail / liver risk 2–3 g)',
      'Recognise the "Triple Whammy" nephrotoxic triad (ACEi/ARB + Diuretic + NSAID)',
      'Compare Morphine, Oxycodone, and Tapentadol safety in renal impairment and sedative stacking',
    ],
    sections: [
      {
        heading: 'Non-Opioid Analgesics: Simple Does Not Mean Risk-Free',
        body: 'Paracetamol and Ibuprofen form the foundation of multimodal analgesia, yet each has a signature hospital hazard:',
        bullets: [
          'Paracetamol (Panadol / Perfalgan IV): Tally EVERY source (regular PO, PRN, IV, Panadol Osteo 665 mg TDS, Panadeine Forte). Standard max is 4 g/24 h, dropping to 2–3 g/24 h (or 15 mg/kg IV) in patients < 50 kg, malnourished, chronic alcohol misuse, or cirrhosis.',
          'Ibuprofen (Nurofen / NSAIDs): Constricts the kidney’s afferent arteriole. Combining an NSAID + ACEi/ARB (Ramipril) + Diuretic (Furosemide) creates the "Triple Whammy" causing rapid Acute Kidney Injury! Also avoid in GI bleed risk, anticoagulation, and heart failure.',
        ],
      },
      {
        heading: 'Strong S8 Opioids: Oxycodone, Morphine & Tapentadol',
        body: 'Always distinguish Immediate Release (IR — PRN breakthrough) from Modified/Sustained Release (MR/SR — 12-hourly, NEVER crush!):',
        bullets: [
          'Morphine: Active metabolite M6G accumulates dangerously in renal failure (eGFR < 30) causing prolonged coma/myoclonus. Remember IV morphine is ~2–3× stronger than PO morphine.',
          'Oxycodone (Endone IR / OxyContin MR / Targin): High-alert S8; check sedation score & RR first; ensure regular aperients (Movicol / Coloxyl with Senna) are charted because patients never develop tolerance to opioid constipation.',
          'Tapentadol (Palexia IR/SR): Dual mu-opioid + noradrenaline reuptake inhibitor (helpful for mixed surgical/nerve pain with slightly less constipation), but STILL causes respiratory depression AND carries Serotonin Syndrome risk with SSRIs/SNRIs!',
        ],
        clinicalRule:
          'TGA Safety Warning: Combining opioids with Pregabalin/Gabapentin or Benzodiazepines multiplies the risk of fatal respiratory arrest — heighten sedation & RR monitoring!',
      },
    ],
    linkedMedIds: ['paracetamol', 'ibuprofen', 'oxycodone', 'morphine', 'tapentadol', 'amitriptyline', 'duloxetine', 'gabapentin', 'naloxone'],
    linkedLabIds: ['alt', 'creatinine', 'egfr', 'paco2'],
    checkQuestions: [
      {
        id: 'c2-3-q1',
        prompt: 'Which three medications together form the classic Australian "Triple Whammy" causing Acute Kidney Injury?',
        options: [
          { id: 'a', text: 'Paracetamol + Metoprolol + Pantoprazole', rationale: 'Incorrect — these do not collapse glomerular filtration pressure together.' },
          { id: 'b', text: 'ACE inhibitor/ARB (e.g. Ramipril) + Diuretic (e.g. Furosemide) + NSAID (e.g. Ibuprofen)', rationale: 'Correct! Volume depletion + afferent vasoconstriction + efferent dilation shuts down kidney filtration.' },
          { id: 'c', text: 'Enoxaparin + Apixaban + Aspirin', rationale: 'That causes severe haemorrhage, not the renal Triple Whammy.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  {
    id: 'lesson-2-4-endocrine-electrolytes-abx',
    moduleNumber: 2,
    moduleTitle: 'Core Med-Surg Medications',
    lessonNumber: '2.4',
    title: 'Endocrine, IV Electrolytes & Hospital Antimicrobials',
    estimatedMinutes: 7,
    summary:
      'Master hospital insulin & Metformin holds, APINCH potassium safety, steroid BGL spikes, and the big four IV antibiotics (Tazocin, Vancomycin, Gentamicin, Ceftriaxone).',
    objectives: [
      'Apply safe Insulin & Metformin rules (T1DM basal insulin, NBM, eGFR < 30, IV contrast)',
      'Follow strict IV Potassium & Vancomycin infusion rate rules',
      'Spot signature hospital antibiotic traps (Ceftriaxone + Hartmann’s precipitation, Vancomycin Infusion Reaction, Gentamicin 48-h cap)',
    ],
    sections: [
      {
        heading: 'Insulin, Metformin, Steroids & Potassium Chloride',
        body: 'Metabolic and electrolyte errors are among the most preventable ward incidents:',
        bullets: [
          'Insulin (NovoRapid / Lantus): Always double-check exact product & units using dedicated insulin syringes. NEVER give mealtime NovoRapid if NBM/no meal tray — and NEVER omit basal Lantus in Type 1 Diabetes (precipitates DKA!).',
          'Metformin (Diabex): HOLD if eGFR < 30 mL/min, during AKI, acute sepsis/hypoxia, or around IV contrast scans per protocol (prevents Metformin-Associated Lactic Acidosis).',
          'Prednisolone / Dexamethasone: Give in the morning (mane) with food, expect afternoon/evening BGL spikes (even in non-diabetics!), and remember steroids artificially raise WCC without bacterial infection.',
          'IV Potassium Chloride: NEVER push IV (instant fatal arrest!). Premixed bags only via smart pump, max 10 mmol/hr peripherally, confirm urine output ("no pee, no K"), and replace low Mg2+ too!',
        ],
      },
      {
        heading: 'Hospital IV Antibiotics: Key Safety Pearls',
        body: 'Always check allergies and collect blood cultures BEFORE the first IV dose (without delaying sepsis treatment > 60 min):',
        comparisonHeaders: ['Antibiotic', 'Signature Ward Hazard', 'Essential Nursing Action'],
        comparisonRows: [
          { col1: 'Tazocin (Pip-Taz)', col2: 'Penicillin anaphylaxis; C. diff; AKI with Vancomycin', col3: 'Observe first 15–30 min; swirl powder thoroughly; track daily Cr' },
          { col1: 'Vancomycin', col2: 'Infusion Reaction ("Red Man") & Nephrotoxicity', col3: 'Infuse ≤ 10 mg/min (≥ 60–90 min/g); NEVER miss pre-dose trough TDM; PO only treats C. diff!' },
          { col1: 'Gentamicin', col2: 'Irreversible vestibular/hearing loss & AKI', col3: '48-h empiric cap; record exact start/stop timestamps for AUC; ask daily about tinnitus/imbalance' },
          { col1: 'Ceftriaxone', col2: 'Fatal precipitation with Calcium IV fluids!', col3: 'NEVER Y-site with Hartmann’s/TPN/IV Calcium; flush line well with 0.9% NaCl' },
          { col1: 'Metronidazole (Flagyl)', col2: 'Massive Warfarin INR spike & alcohol reaction', col3: 'Alert prescriber if patient is on Warfarin; 100% PO bioavailability (early IV→PO switch)' },
        ],
      },
    ],
    linkedMedIds: [
      'insulin-glargine-aspart',
      'metformin',
      'prednisolone',
      'potassium-chloride',
      'piperacillin-tazobactam',
      'vancomycin',
      'gentamicin',
      'ceftriaxone',
      'metronidazole',
    ],
    linkedLabIds: ['bgl', 'potassium', 'egfr', 'wcc', 'crp'],
    checkQuestions: [
      {
        id: 'c2-4-q1',
        prompt: 'Ten minutes into a Vancomycin 1 g IV infusion, the patient develops intense flushing and itching across their neck and upper chest with stable BP and no wheeze. What should you do?',
        options: [
          { id: 'a', text: 'Speed up the pump to finish quickly', rationale: 'Wrong — fast infusion causes histamine-mediated Vancomycin Infusion Reaction.' },
          { id: 'b', text: 'Pause infusion, assess airway/obs, notify MO (antihistamine if needed), and restart at HALF the rate — it is usually rate-related, not true IgE allergy', rationale: 'Correct! Vancomycin Infusion Reaction ("Red Man") resolves with pausing and extending infusion duration.' },
          { id: 'c', text: 'Switch immediately to oral Vancomycin capsules for MRSA bacteraemia', rationale: 'Oral Vancomycin is NOT absorbed from the gut — it only treats local C. diff colitis!' },
        ],
        correctOptionId: 'b',
      },
    ],
  },

  // ================= MODULE 3: SPECIALTY WARDS =================
  {
    id: 'lesson-3-1-neuro-stroke',
    moduleNumber: 3,
    moduleTitle: 'Specialty Ward Medications',
    lessonNumber: '3.1',
    title: 'Neuro & Stroke Medications: Time-Critical & High-Alert Rules',
    estimatedMinutes: 7,
    summary:
      'Navigate the highest-stakes drugs on neurology and stroke wards: antiepileptics, time-critical Parkinson’s meds, raised ICP therapy, SAH Nimodipine, and stroke thrombolysis.',
    objectives: [
      'Protect Parkinson’s patients with strict "Get It On Time" Levodopa administration and avoiding dopamine blockers',
      'Prevent catastrophic errors with Nimodipine capsules, Phenytoin NG feeds/IV rates, and Mannitol crystals',
      'Monitor BP and neuro obs strictly before and after Tenecteplase/Alteplase thrombolysis',
    ],
    sections: [
      {
        heading: 'Seizures & Parkinson’s: Never Miss, Never Block Dopamine',
        body: 'Neurological patients deteriorate rapidly when medication timing or interactions are overlooked:',
        bullets: [
          'Levetiracetam (Keppra): Clean 1:1 PO-to-IV switch if NBM/dysphagic; monitor mood/irritability ("Keppra rage") and renal function.',
          'Sodium Valproate (Epilim): Check Platelets & LFTs; new unexplained drowsiness/confusion needs an urgent AMMONIA level (even with normal LFTs!). NEVER combine with Meropenem (crashes valproate levels → seizures!).',
          'Phenytoin (Dilantin): Narrow non-linear kinetics! Check Albumin alongside total levels; dilute IV ONLY in 0.9% NaCl (precipitates in glucose!) ≤ 50 mg/min with ECG; HOLD enteral NG feeds 1–2 h before & after doses!',
          'Levodopa + Carbidopa (Sinemet / Kinson): TIME-CRITICAL — give at exact home clock times! NEVER give metoclopramide (Maxolon), prochlorperazine (Stemetil), or haloperidol (they block dopamine and freeze the patient — use Ondansetron for nausea!).',
        ],
      },
      {
        heading: 'Acute Neuro Emergencies: Mannitol, Nimodipine & Thrombolysis',
        body: 'Three specialist neuro medicines carry famous hospital "Never-Event" traps:',
        bullets: [
          'Nimodipine (Nimotop — aneurysmal SAH q4h for 21 days): NEVER draw oral capsule liquid into an IV syringe — accidental IV injection causes FATAL cardiac arrest! Use oral/ENFit syringes only and watch BP closely.',
          'Mannitol 20% (Raised ICP): Inspect bag for crystals before hanging and ALWAYS use a 5-micron inline filter! Monitor Na+, osmolality (< 320), hourly urine output, and avoid hypotension.',
          'Tenecteplase / Alteplase (Stroke Thrombolysis): BP MUST be < 185/110 pre-lysis and < 180/105 for 24 h post-lysis. Zero anticoagulants/antiplatelets/IM/routine IDC for 24 h; sudden headache or GCS drop ≥ 2 = STOP & urgent CT Brain!',
        ],
        clinicalRule:
          'Never casually chart "NBM — withheld" for Levodopa or antiepileptics. Escalate immediately to switch to IV/NG or rotigotine patch.',
      },
    ],
    linkedMedIds: [
      'levetiracetam',
      'sodium-valproate',
      'phenytoin',
      'levodopa-carbidopa',
      'mannitol',
      'nimodipine',
      'dexamethasone',
      'alteplase-tenecteplase',
    ],
    linkedLabIds: ['sodium', 'albumin', 'platelets', 'inr'],
    checkQuestions: [
      {
        id: 'c3-1-q1',
        prompt: 'A patient with Parkinson’s disease (on Sinemet) feels nauseated after surgery. Which antiemetic is SAFE to give?',
        options: [
          { id: 'a', text: 'Metoclopramide (Maxolon)', rationale: 'Contraindicated! Blocks brain dopamine receptors and severely worsens Parkinsonism.' },
          { id: 'b', text: 'Prochlorperazine (Stemetil)', rationale: 'Contraindicated! Strong dopamine antagonist.' },
          { id: 'c', text: 'Ondansetron (Zofran)', rationale: 'Correct! Ondansetron blocks 5-HT3 receptors without blocking dopamine.' },
        ],
        correctOptionId: 'c',
      },
    ],
  },
  {
    id: 'lesson-3-2-spinal-acute-mh',
    moduleNumber: 3,
    moduleTitle: 'Specialty Ward Medications',
    lessonNumber: '3.2',
    title: 'Spinal Rehab, Acute/ICU Resuscitation & Mental Health High-Alerts',
    estimatedMinutes: 7,
    summary:
      'Learn the high-stakes safety rules across spinal units (Baclofen withdrawal & Autonomic Dysreflexia), acute resuscitation (Adrenaline & Noradrenaline), and mental health (Lithium, Clozapine & Haloperidol).',
    objectives: [
      'Prevent life-threatening Baclofen withdrawal and manage Autonomic Dysreflexia triggers before medications',
      'Distinguish Adrenaline 1:1,000 (IM anaphylaxis) from 1:10,000 (IV cardiac arrest) and safe Noradrenaline line care',
      'Apply mandatory Clozapine FBC/48-hour/constipation checks and Lithium hydration/sodium rules',
    ],
    sections: [
      {
        heading: 'Spinal & Rehab Essentials',
        body: 'Spinal cord injury (SCI) patients rely on tight medication, bladder, and bowel routines:',
        bullets: [
          'Baclofen (Lioresal): NEVER stop abruptly (missed doses or failed intrathecal pump trigger fatal Baclofen Withdrawal: severe rebound spasms, hyperthermia, delirium, rhabdomyolysis!). Check eGFR (> 70% renally cleared).',
          'Pregabalin (Lyrica): Renally cleared (adjust in CKD) and carries a boxed respiratory depression warning when combined with opioids.',
          'Oxybutynin (Ditropan) & Neurogenic Bowel (Movicol/Bisacodyl): Bladder retention and faecal impaction are the #1 and #2 triggers of Autonomic Dysreflexia (AD) in T6+ SCI! Sit upright & unblock IDC/bowel FIRST; use GTN patch (verify NO sildenafil/Viagra!) so it can be peeled off as soon as BP drops.',
          'Dantrolene (Dantrium): Oral for stubborn spasticity (monitor LFTs — hepatotoxicity!) and IV antidote for Malignant Hyperthermia.',
        ],
      },
      {
        heading: 'Acute/ICU & Mental Health Red-Alert Medicines',
        body: 'Memorise these five safety rules that routinely save lives across ED, ICU, and general/psych wards:',
        bullets: [
          'Adrenaline: 1:1,000 (0.5 mg = 0.5 mL) IM mid-outer thigh for Anaphylaxis vs 1:10,000 (1 mg/10 mL) IV for Cardiac Arrest. NEVER give undiluted 1:1,000 IV!',
          'Noradrenaline (Levophed): Dedicated CVC lumen, NEVER flush/piggyback other drugs into that lumen, and double-pump syringe changeovers (2-minute half-life = instant BP crash if interrupted!).',
          'Haloperidol & Olanzapine: Check QTc/K+/Mg2+ before Haloperidol (watch for EPS dystonia & NMS "FEVER"). NEVER give IM Olanzapine within 1–2 h of parenteral benzodiazepines (cardiorespiratory collapse!).',
          'Lithium (Lithicarb): Kidneys treat Lithium like Sodium — dehydration, gastro, NSAIDs, ACEi, or diuretics spike Lithium into toxicity (COARSE tremor, ataxia, slurred speech, vomiting!). Check 12-h trough levels.',
          'Clozapine (Clozaril / Clopine): 4 golden rules — (1) Check FBC WCC/Neutrophils ("Green") before giving, (2) 48-Hour Rule: NEVER restart full dose after ≥ 48 h missed (fatal collapse — must re-titrate from 12.5 mg!), (3) Constipation/ileus is a silent killer, (4) Fever + tachycardia + chest pain/high CRP in Weeks 1–6 = Clozapine Myocarditis!',
        ],
      },
    ],
    linkedMedIds: ['baclofen', 'pregabalin', 'amitriptyline', 'nortriptyline', 'venlafaxine', 'mirtazapine', 'oxybutynin', 'adrenaline', 'noradrenaline', 'haloperidol', 'olanzapine', 'lithium', 'clozapine'],
    linkedLabIds: ['neutrophils', 'troponin', 'sodium', 'creatinine'],
    checkQuestions: [
      {
        id: 'c3-2-q1',
        prompt: 'A patient taking Clozapine 300 mg daily is admitted after missing 3 full days of medication at home. What must happen before giving Clozapine?',
        options: [
          { id: 'a', text: 'Give their usual 300 mg tonight so psychiatric symptoms do not return', rationale: 'Potentially FATAL! Missing ≥ 48 hours loses tolerance to orthostatic hypotension/cardiac collapse.' },
          { id: 'b', text: 'HOLD usual dose and escalate to psychiatry/MO — after ≥ 48 hours missed, Clozapine MUST be re-titrated slowly from 12.5 mg alongside a current FBC', rationale: 'Correct! The 48-Hour Re-titration Rule is one of Australia’s strictest psychiatric medication safety checks.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },

  // ================= MODULE 4: BLOOD TESTS -> CARE CHANGES =================
  {
    id: 'lesson-4-1-uec-renal',
    moduleNumber: 4,
    moduleTitle: 'Mastering Australian Blood Tests (SI Units)',
    lessonNumber: '4.1',
    title: 'UEC & Renal Panel: How Electrolytes & Kidney Numbers Change Care',
    estimatedMinutes: 7,
    summary:
      'Translate K+, Na+, Creatinine, eGFR, Urea, and HCO3- concepts into priority nursing assessments and medication safety checks.',
    objectives: [
      'Execute the 3-step Hyperkalaemia response and spot haemolysed vs true K+ emergencies',
      'Prevent Osmotic Demyelination Syndrome (ODS) when correcting severe Hyponatraemia',
      'Use the eGFR < 30 mL/min red line and Creatinine baseline trends to audit medications early',
    ],
    sections: [
      {
        heading: 'UEC Study Summary (Illustrative AU SI Ranges → Nursing Priorities)',
        body: 'Memorise normal ranges AND the immediate care shift when a result crosses the line:',
        comparisonHeaders: ['Analyte (Normal SI)', 'If HIGH — How Care Changes', 'If LOW — How Care Changes'],
        comparisonRows: [
          { col1: 'Potassium (3.5–5.2 mmol/L)', col2: 'Telemetry + urgent 12-lead ECG! Hold K+/ACEi/Spironolactone. Anticipate IV Calcium Gluconate (protects heart) → IV Insulin/Dextrose + Neb Salbutamol.', col3: 'Hold Digoxin! Check & replace Magnesium too! Premixed IV KCl via pump (≤ 10 mmol/h peripherally, never push).' },
          { col1: 'Sodium (135–145 mmol/L)', col2: 'Free water deficit / DI: assess hydration, neuro obs, replace free water slowly (≤ 8–10 mmol/L per 24 h).', col3: 'Seizure & falls precautions (< 125)! Stop 5% Glucose! Fluid restrict in SIADH; NEVER raise > 8 mmol/L in 24 h (ODS paralysis!).' },
          { col1: 'Creatinine / eGFR (45–110 µmol/L · > 90)', col2: 'AKI (rise ≥ 26 or 1.5× baseline): BLADDER SCAN early! Audit & hold Metformin, NSAIDs, ACEi, Enoxaparin (< 30), Morphine, Lithium.', col3: 'Low Cr in frail/SCI patients hides poor renal reserve — watch automated eGFR over-estimation!' },
          { col1: 'Urea (3.0–8.0 mmol/L)', col2: 'High Urea with normal Cr = Dehydration OR Upper GI Bleed (check melaena & Hb!).', col3: 'Malnutrition, low protein, or severe liver synthetic failure.' },
          { col1: 'HCO3- (22–32 mmol/L)', col2: 'Clue to chronic COPD CO2 retainer (verify O2 target 88–92%!) or severe vomiting.', col3: 'Metabolic Acidosis (< 18): check VBG pH, Lactate (Sepsis), BGL & Ketones (DKA) immediately!' },
        ],
        clinicalRule:
          '"Low to High, Your Pons Will Die" — when correcting chronic Hyponatraemia (Na+ < 120), monitor Na+ every 2–4 hours and alert doctors immediately if it climbs > 8 mmol/L in 24 hours.',
      },
    ],
    linkedLabIds: ['potassium', 'sodium', 'creatinine', 'egfr', 'urea', 'bicarbonate'],
    linkedCaseIds: ['case-hyperkalaemia-aki', 'case-hyponatraemia-neuro', 'case-triple-whammy-aki'],
    checkQuestions: [
      {
        id: 'c4-1-q1',
        prompt: 'A patient’s Potassium is 6.5 mmol/L and their 12-lead ECG shows tall peaked T waves. Which IV medication protects the heart muscle FIRST within 1–3 minutes?',
        options: [
          { id: 'a', text: 'IV Calcium Gluconate 10%', rationale: 'Correct! Stabilises myocardial membrane excitability immediately (note: does not lower serum K+, so Insulin/Dextrose follows right behind).' },
          { id: 'b', text: 'Oral Calcium Resonium', rationale: 'Takes hours to remove K+ through the gut — zero immediate heart protection.' },
          { id: 'c', text: 'IV Furosemide alone', rationale: 'Too slow and ineffective if the patient is oliguric from AKI.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  {
    id: 'lesson-4-2-fbc-coags-acute',
    moduleNumber: 4,
    moduleTitle: 'Mastering Australian Blood Tests (SI Units)',
    lessonNumber: '4.2',
    title: 'FBC, Coags, LFTs, Sepsis, Refeeding & Blood Gases (ABG/VBG)',
    estimatedMinutes: 8,
    summary:
      'Connect the remaining six hospital panels — FBC, Coagulation, LFTs, Cardiac/Sepsis, CMP/BGL, and ABG/VBG — directly to urgent nursing escalation.',
    objectives: [
      'Spot Febrile Neutropenia (ANC < 0.5 + Temp ≥ 38°C) and HIT (> 50% Plt crash on Heparin)',
      'Distinguish liver injury (ALT) from liver failure (rising INR + low BGL + encephalopathy)',
      'Recognise Sepsis Lactate (≥ 2.0 / 4.0), DKA K+ shift trap, Refeeding PO4 crash, and COPD CO2 narcosis',
    ],
    sections: [
      {
        heading: 'FBC & Coagulation Emergencies',
        body: 'Four critical safety triggers every nursing student and ward nurse should recognise:',
        bullets: [
          'Haemoglobin (115–180 g/L): In acute bleeding, tachycardia & hypotension warn you HOURS before Hb drops! Acute drop ≥ 20 g/L or Hb < 70 g/L → lie flat, HOLD anticoagulants, verify Group & Hold, escalate for PRBCs.',
          'Neutrophils (2.0–7.5 ×10⁹/L): ANC < 0.5 + Temp ≥ 38.0°C = FEBRILE NEUTROPENIA! 2× blood cultures → IV Tazocin/cefepime within 30–60 min, and strictly NO PR temps/meds!',
          'Platelets (150–400 ×10⁹/L): < 50 = hold anticoagulants & bleeding precautions. Sudden > 50% drop Days 5–10 of Heparin/Clexane = HIT (causes clots! Stop ALL heparin including flushes!).',
          'INR & aPTT: Fill blue citrate tubes to the EXACT line. INR > 4.5 = hold Warfarin; NEVER draw aPTT from a heparinised line.',
        ],
      },
      {
        heading: 'LFTs, Cardiac/Sepsis, CMP/BGL & Blood Gases',
        body: 'Pattern recognition connects raw pathology numbers to priority nursing escalation:',
        bullets: [
          'LFTs + INR: ALT/AST show liver cell injury (Paracetamol, shock liver); RISING INR + low BGL + confusion show true Acute Liver Failure!',
          'hs-Troponin & Lactate: Dynamic rising Troponin = ACS (urgent 12-lead ECG < 10 min, telemetry, O2 only if SpO2 < 92–94%). Lactate ≥ 2.0 = sepsis red flag; ≥ 4.0 = shock (Sepsis Six + repeat lactate in 2–4 h!).',
          'CMP & BGL: Refeeding Syndrome (malnourished + restarting feeds) crashes Phosphate (< 0.30), Mg2+, and K+ → slow feeds, give Thiamine, replace slowly! Hypoglycaemia (< 4.0 mmol/L) → Rule of 15 if conscious, IV 10% Glucose/IM Glucagon if drowsy! BGL > 15 (or unwell SGLT2 user) → check BLOOD KETONES; in DKA NEVER start IV insulin if K+ < 3.5!',
          'ABG / VBG (ROME): Low pH + High PaCO2 = Respiratory Acidosis (opioid overdose → Naloxone; drowsy COPD on high O2 → titrate SpO2 to 88–92% + air nebs + prepare BiPAP/NIV!). Low pH + Low HCO3- = Metabolic Acidosis (check Lactate & Ketones!).',
        ],
      },
    ],
    linkedLabIds: ['haemoglobin', 'neutrophils', 'platelets', 'lactate', 'troponin', 'phosphate', 'bgl', 'ph', 'paco2'],
    linkedCaseIds: ['case-sepsis-lactate', 'case-dka-potassium', 'case-copd-type2-rf', 'case-refeeding-phosphate'],
    checkQuestions: [
      {
        id: 'c4-2-q1',
        prompt: 'A patient with Type 1 Diabetes in severe DKA has BGL 25.4 mmol/L, Ketones 5.2, pH 7.16, and Potassium 3.3 mmol/L. Why must IV Potassium & fluids run BEFORE starting the IV Insulin infusion?',
        options: [
          { id: 'a', text: 'Insulin drives Potassium rapidly into cells, so starting insulin at K+ 3.3 can crash K+ below 2.5 and trigger fatal arrhythmias', rationale: 'Correct! Always restore K+ ≥ 3.5 mmol/L with IV 0.9% NaCl + KCl first before commencing IV insulin in DKA.' },
          { id: 'b', text: 'Insulin does not work when Potassium is below 3.5 mmol/L', rationale: 'Incorrect — insulin works very effectively and drives K+ dangerously low.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },

  // ================= MODULE 5: WARD FLUENCY & SYNTHESIS =================
  {
    id: 'lesson-5-1-handover-fluency',
    moduleNumber: 5,
    moduleTitle: 'Ward Shorthand & Clinical Synthesis',
    lessonNumber: '5.1',
    title: 'Hospital Handover Fluency & Putting It All Together',
    estimatedMinutes: 5,
    summary:
      'Decode a realistic Australian hospital ISBAR handover packed with everyday abbreviations, observations, bloods, and medication flags — then test yourself in the interactive Case Quizzes and Hard Abbreviation Drill.',
    objectives: [
      'Translate dense Australian nursing handovers (BIBA, #NOF, Q-ADDS, GCS, NBM, TWOC, PVR, ARP, AD) effortlessly',
      'Connect medications, blood results, and patient observations into one unified clinical picture',
      'Transition smoothly into active recall with the 15 Lab Cases and Acronym-Matched Abbreviation Quiz',
    ],
    sections: [
      {
        heading: 'Decode a Real Ward ISBAR Handover',
        body: 'Read this typical morning handover sentence and check every single clinical cue hiding inside it:',
        clinicalRule:
          '"82F BIBA with L #NOF, PMHx AF on Apixaban & COPD (target SpO2 88–92%). NBM from midnight for theatre — valid G&H in blood bank, morning FBC shows Hb 84, UEC eGFR 36. Valid ARP: full ward care, not for CPR. BNO × 3 days; TWOC planned Day 2 post-op with PVR scan."',
        bullets: [
          'BIBA with L #NOF: Brought In By Ambulance with Left Fractured Neck of Femur → multimodal pain relief, delirium & falls prevention.',
          'AF on Apixaban + eGFR 36: Confirm exact last Apixaban dose time for surgical/anaesthetic clearance (INR will NOT measure Apixaban!) and monitor Hb 84 closely for bleeding.',
          'COPD target SpO2 88–92%: Chronic CO2 retention risk — never leave on unmonitored high-flow oxygen!',
          'Valid ARP (not for CPR): Continue full active ward treatment, analgesia, antibiotics, and escalation; only CPR/intubation is limited.',
          'TWOC + PVR scan + BNO × 3: Post-op bladder scan for Post-Void Residual and regular aperients alongside opioids.',
        ],
      },
      {
        heading: 'Your Next Step: Active Clinical Recall',
        body: 'Reading builds understanding, while testing builds shift-ready reflexes. Use the tabs across the top bar to test yourself in three ways:',
        bullets: [
          'Lab Quiz Tab: Work through all 15 realistic Australian pathology cases — then toggle "Challenge Mode (Hide H/L Flags)" so you spot abnormalities completely unassisted!',
          'Abbreviations Tab → Hard Quiz Drill: Every multiple-choice option matches the exact letters of the abbreviation so you cannot guess by initials.',
          'Quick Add Buttons: Whenever you encounter an unfamiliar drug or local hospital abbreviation on placement or shift, tap "+ Quick Add" right inside Medications or Abbreviations to grow your personal handbook.',
        ],
      },
    ],
    linkedCaseIds: ['case-postop-haemorrhage', 'case-spinal-autonomic-dysreflexia', 'case-acs-troponin'],
    checkQuestions: [
      {
        id: 'c5-1-q1',
        prompt: 'A handover notes: "Valid ARP — NFR." How should this change your ward nursing care if the patient develops a post-op wound infection and pain?',
        options: [
          { id: 'a', text: 'Withhold IV antibiotics and observations because the patient is NFR', rationale: 'Completely wrong! NFR/ARP limits CPR/resuscitation only — NEVER withhold active ward care, antibiotics, or analgesia unless explicitly documented as comfort-only.' },
          { id: 'b', text: 'Provide full active ward treatment, analgesia, antibiotics, and clinical escalation per the specific directives documented inside the ARP', rationale: 'Correct! Always read the exact ward-care goals written on the Acute Resuscitation Plan.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
]
