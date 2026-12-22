import type { BloodTest } from '../../types/clinical'

export const ACUTE_BLOOD_TESTS: BloodTest[] = [
  // ================= CARDIAC, SEPSIS & INFLAMMATORY =================
  {
    id: 'troponin',
    name: 'High-Sensitivity Troponin (I/T)',
    shortCode: 'hs-TnI',
    panel: 'cardiac-sepsis',
    unit: 'ng/L',
    normalRangeText: '< 16 (F) · < 26 (M) ng/L',
    rangeScale: { min: 0, low: 0, high: 26, criticalHigh: 100, max: 300 },
    criticalNote: 'Elevated with dynamic rise/fall + ischaemic symptoms or ECG changes = Acute Myocardial Infarction (ACS)',
    whatItMeasures:
      'A structural protein released exclusively when heart muscle cells are injured or dying — a rising/falling trend diagnoses Acute Coronary Syndrome (heart attack), while flat modest rises also signal severe heart strain from sepsis, PE, rapid AF, or myocarditis.',
    deeperPhysiology:
      'Modern high-sensitivity assays detect myocardial injury within 1–2 hours of chest pain onset. Type 1 MI is coronary plaque rupture; Type 2 MI is oxygen supply-demand mismatch (e.g., severe anaemia Hb 65, septic shock, rapid AF). Chronic kidney disease often causes a stable chronically elevated baseline — that is why SERIAL TRENDS (0 h + 2–3 h) matter!',
    high: {
      term: 'Elevated Troponin / Myocardial Injury',
      commonCauses: [
        'Acute Coronary Syndrome (STEMI / NSTEMI — plaque rupture)',
        'Demand ischaemia (Type 2 MI): severe sepsis, rapid AF, massive PE, acute haemorrhage/severe anaemia, hypertensive crisis',
        'Myocarditis (including CLOZAPINE MYOCARDITIS!), acute heart failure, Takotsubo cardiomyopathy, or baseline CKD',
      ],
      clinicalSigns: [
        'Chest pressure/tightness radiating to jaw/left arm/back, diaphoresis, nausea, dyspnoea',
        'ATYPICAL PRESENTATIONS (elderly, women, diabetics): unexplained dyspnoea, sudden epigastric pain, syncope, or acute confusion without classic chest pain!',
      ],
      careChanges: [
        'OBTAIN AN URGENT 12-LEAD ECG IMMEDIATELY (within 10 minutes!) and compare with previous ECGs; place patient on continuous cardiac telemetry.',
        'Assess pain score (PQRST), vitals, and apply oxygen ONLY if SpO2 < 92–94% (excess O2 can vasoconstrict coronaries!).',
        'Anticipate ACS protocol: Aspirin 300 mg chewed, sublingual GTN (check BP & PDE-5 inhibitors!), IV morphine if pain persists, anticoagulation (enoxaparin/heparin), cardiology review, and TIMED SERIAL TROPONIN bloods (usually 2–3 h later — never miss the exact draw time!).',
        'If patient is on Clozapine (first 6 weeks) with fever + tachycardia + high CRP/Troponin → escalate IMMEDIATELY for suspected Clozapine Myocarditis!',
      ],
      escalationTrigger: 'IMMEDIATE medical/MET escalation for any new elevated troponin, active chest pain, ST-segment changes on ECG, or haemodynamic instability.',
    },
    low: {
      term: 'Normal / Undetectable Troponin',
      commonCauses: ['No detectable acute myocardial necrosis at the time of blood draw.'],
      clinicalSigns: ['Reassuring ONLY if sufficient time has elapsed since pain onset (or serial 0 h & 2 h levels remain negative).'],
      careChanges: ['Do NOT dismiss active chest pain based on a single early normal troponin — complete serial ECGs and timed repeat troponin!'],
      escalationTrigger: 'Escalate immediately if ongoing chest pain or ischaemic ECG changes despite an initial normal troponin.',
    },
    specimenPearls: [
      'Record exact time of chest pain onset and exact time of blood draw — Australian ACS pathways rely on precise delta (change) between 0 h and 2–3 h samples.',
    ],
    linkedMedicationIds: ['gtn', 'clopidogrel', 'enoxaparin', 'metoprolol', 'clozapine', 'adrenaline'],
  },
  {
    id: 'crp',
    name: 'C-Reactive Protein',
    shortCode: 'CRP',
    panel: 'cardiac-sepsis',
    unit: 'mg/L',
    normalRangeText: '< 5 mg/L',
    rangeScale: { min: 0, low: 0, high: 5, criticalHigh: 100, max: 300 },
    whatItMeasures:
      'An acute-phase protein produced by the liver within 6–12 hours of infection, tissue injury, or autoimmune flare — one of the best markers to track whether antibiotics are actually working over 48–72 hours.',
    deeperPhysiology:
      'Unlike WCC (which spikes falsely with corticosteroids), CRP is NOT raised by prednisolone/dexamethasone — making CRP far more reliable for spotting infection in steroid-treated patients. Remember CRP peaks ~48 hours after an insult (including normal surgery!) and lags behind clinical improvement by 1–2 days.',
    high: {
      term: 'Elevated CRP (Acute Inflammation / Infection)',
      commonCauses: [
        'Bacterial infection / sepsis (commonly > 100–300 mg/L in pneumonia, pyelonephritis, cellulitis, abscess)',
        'Post-operative tissue trauma (normally rises days 1–3 post-op, then should fall steadily!)',
        'Autoimmune flares (rheumatoid arthritis, IBD, gout), malignancy, VTE, or Clozapine myocarditis',
      ],
      clinicalSigns: ['Fever, tachycardia, wound erythema/pus, respiratory/urinary symptoms, or joint swelling.'],
      careChanges: [
        'Track the TREND, not just one number: a CRP still climbing at day 4–5 post-op or 48–72 h after starting IV antibiotics signals treatment failure, resistant organism, or an undrained abscess/collection!',
        'Assess surgical wounds, IV cannula/PICC sites (line sepsis!), urine output/smell, and chest auscultation.',
        'If patient is starting Clozapine, a rising CRP (> 50–100) + tachycardia/fever warrants urgent troponin & echocardiogram for myocarditis.',
      ],
      escalationTrigger: 'Escalate CRP > 100 mg/L with new sepsis observations, failing-to-fall CRP after 48–72 h of antibiotics, or post-op day 4+ rebound rise.',
    },
    low: {
      term: 'Normal CRP (< 5 mg/L)',
      commonCauses: ['Minimal systemic inflammation — strong reassuring sign against severe established bacterial sepsis (though early infection < 6 h may still be low).'],
      clinicalSigns: ['Normal.'],
      careChanges: ['Never delay treating an acutely unstable/shocked patient just because an early CRP has not risen yet.'],
      escalationTrigger: 'None unless clinical observations indicate deterioration.',
    },
    specimenPearls: ['CRP has a ~19-hour half-life, so once an infection is controlled, expect CRP to roughly halve every 1–2 days.'],
    linkedMedicationIds: ['piperacillin-tazobactam', 'ceftriaxone', 'vancomycin', 'gentamicin', 'metronidazole', 'clozapine'],
  },
  {
    id: 'lactate',
    name: 'Lactate (Venous / Arterial)',
    shortCode: 'Lactate',
    panel: 'cardiac-sepsis',
    unit: 'mmol/L',
    normalRangeText: '0.5 – 2.0 mmol/L',
    rangeScale: { min: 0, low: 0.5, high: 2.0, criticalHigh: 4.0, max: 10.0 },
    criticalNote: '≥ 2.0 mmol/L = Sepsis red flag; ≥ 4.0 mmol/L = Severe tissue hypoperfusion / shock (MET call!)',
    whatItMeasures:
      'Measures anaerobic metabolism — when organs and tissues are starved of oxygen or blood flow (shock, sepsis, ischaemic gut), cells switch to emergency anaerobic fuel and dump lactic acid into the blood.',
    deeperPhysiology:
      'Type A lactic acidosis = tissue hypoxia/hypoperfusion (septic shock, haemorrhage, ischaemic bowel, cardiac arrest, post-seizure). Type B = non-hypoxic (metformin accumulation/MALA, severe liver failure, high-dose salbutamol/adrenaline beta-2 stimulation).',
    high: {
      term: 'Hyperlactataemia / Lactic Acidosis',
      commonCauses: [
        'SEPSIS / SEPTIC SHOCK (most critical ward cause — even with initially "normal" BP = cryptic shock!)',
        'Hypovolaemic/haemorrhagic/cardiogenic shock or acute mesenteric/limb ischaemia',
        'Recent generalised tonic-clonic seizure (transiently spikes > 8–10, then clears rapidly within 1–2 hours!)',
        'Metformin-Associated Lactic Acidosis (MALA in AKI), severe liver failure, or high-dose salbutamol/adrenaline',
      ],
      clinicalSigns: [
        'Tachycardia, tachypnoea (blowing off CO2 to buffer acid!), mottled cool peripheries, delayed cap refill (> 3 s)',
        'Hypotension (MAP < 65), oliguria (< 0.5 mL/kg/hr), new confusion/agitation',
      ],
      careChanges: [
        'ACTIVATE SEPSIS PATHWAY / ESCALATE IMMEDIATELY for Lactate ≥ 2.0 mmol/L (urgent senior MO / MET for ≥ 4.0 mmol/L)!',
        'Execute Sepsis Bundle rapidly: 2 sets of blood cultures, IV broad-spectrum antibiotics within 60 minutes, rapid IV crystalloid fluid resuscitation (e.g., 20–30 mL/kg Hartmann’s/NS as charted), oxygen to target SpO2, strict hourly urine output.',
        'HOLD METFORMIN IMMEDIATELY and check renal function & pH.',
        'REPEAT LACTATE IN 2–4 HOURS — lactate clearance (falling by ≥ 10–20%) proves resuscitation is working; a rising or static lactate means occult shock, ischaemic bowel, or need for ICU/noradrenaline!',
      ],
      escalationTrigger: 'Immediate senior escalation for Lactate ≥ 2.0 mmol/L with unwell obs; MET / ICU alert for Lactate ≥ 4.0 mmol/L.',
    },
    low: {
      term: 'Normal Lactate (< 2.0 mmol/L)',
      commonCauses: ['Adequate cellular oxygenation and hepatic clearance.'],
      clinicalSigns: ['Reassuring perfusion marker.'],
      careChanges: ['Continue routine monitoring; note early sepsis can still exist before lactate climbs.'],
      escalationTrigger: 'None.',
    },
    specimenPearls: [
      'Draw lactate cleanly WITHOUT prolonged tourniquet constriction or fist clenching (muscle ischaemia falsely raises venous lactate), and run on the point-of-care blood gas analyser immediately (or send on ice!).',
    ],
    linkedMedicationIds: ['noradrenaline', 'piperacillin-tazobactam', 'gentamicin', 'metformin', 'salbutamol', 'adrenaline'],
  },

  // ================= CMP, GLUCOSE & ENDOCRINE =================
  {
    id: 'calcium',
    name: 'Corrected Calcium',
    shortCode: 'Corr Ca2+',
    panel: 'bone-endocrine',
    unit: 'mmol/L',
    normalRangeText: '2.10 – 2.60 mmol/L',
    rangeScale: { min: 1.4, criticalLow: 1.8, low: 2.1, high: 2.6, criticalHigh: 3.0, max: 3.8 },
    criticalNote: '< 1.8 mmol/L (tetany/seizures/long QT) or > 3.0 mmol/L (severe hypercalcaemia/arrhythmia)',
    whatItMeasures:
      'Regulates nerve excitability, muscle contraction, heart rhythm, and blood clotting — always interpret CORRECTED Calcium (adjusted for albumin) or Ionised Calcium (on ABG/VBG) rather than raw total calcium!',
    deeperPhysiology:
      '~40% of blood calcium rides bound to albumin while ~50% is active "ionised" calcium. Acute respiratory alkalosis (hyperventilation) increases albumin binding, dropping ionised calcium and causing tingling fingers/lips even with normal total calcium!',
    high: {
      term: 'Hypercalcaemia',
      commonCauses: [
        'Malignancy (bone metastases, myeloma, PTHrP — most common in hospital inpatients!)',
        'Primary hyperparathyroidism (most common in outpatients)',
        'Prolonged immobility (notably acute Spinal Cord Injury bone resorption!), Lithium therapy, Vitamin D toxicity, thiazides',
      ],
      clinicalSigns: [
        'Classic mnemonic: "Stones (renal calculi), Bones (bone pain), Groans (constipation, abdominal pain, nausea, pancreatitis), Thrones (polyuria/dehydration), Psychiatric Overtones (lethargy, confusion, depression, stupor)"',
        'ECG: shortened QT interval, bradycardia, heart blocks',
      ],
      careChanges: [
        'Assess neuro status/confusion, bowel chart, hydration status, and ECG if Corr Ca2+ > 3.0 mmol/L.',
        'Anticipate vigorous IV 0.9% Sodium Chloride rehydration first (hypercalcaemia causes severe polyuria and dehydration!), followed by IV bisphosphonates (zoledronic acid — check eGFR first!) or denosumab/calcitonin.',
        'Hold thiazide diuretics, calcium/Vitamin D supplements, and alert MO if patient takes Digoxin (hypercalcaemia potentiates digoxin toxicity!).',
      ],
      escalationTrigger: 'Urgent medical review for Corrected Ca2+ > 3.0 mmol/L or symptomatic confusion/vomiting/dehydration.',
    },
    low: {
      term: 'Hypocalcaemia',
      commonCauses: [
        'Post-thyroidectomy / parathyroidectomy surgical injury (CRITICAL surgical ward check!)',
        'Vitamin D deficiency, CKD, acute pancreatitis, sepsis, or hypomagnesaemia',
        'Massive blood transfusion (citrate preservative in PRBCs binds ionised Ca2+!)',
      ],
      clinicalSigns: [
        'Numbness/tingling around lips and fingertips (perioral paraesthesia), muscle cramps, carpopedal spasm (tetany)',
        'Chvostek’s sign (facial twitch tapping facial nerve) & Trousseau’s sign (hand spasm when BP cuff inflated)',
        'CRITICAL: Laryngospasm (stridor/airway obstruction!), seizures, prolonged QT → Torsades de Pointes!',
      ],
      careChanges: [
        'POST-THYROIDECTOMY ALERT: Ask about lip/finger tingling every obs round — if severe cramps, stridor, or Corr Ca2+ < 1.9 mmol/L, place on telemetry, keep airway kit nearby, and administer IV Calcium Gluconate 10% (10 mL diluted, infused slowly over 10–20 min via pump — NEVER rapid bolus, risk of cardiac arrest & severe extravasation burn!).',
        'Check Magnesium (Mg2+)! Low Mg2+ impairs PTH release and blocks calcium recovery until magnesium is replaced.',
        'Monitor ionised Ca2+ on VBG during Massive Transfusion Protocols and replace proactively (clotting fails without calcium!).',
      ],
      escalationTrigger: 'Immediate emergency escalation for stridor/laryngospasm, carpopedal tetany, seizures, prolonged QT, or Corr Ca2+ < 1.9 mmol/L.',
    },
    specimenPearls: [
      'Always use Ionised Calcium (from ABG/VBG, normal ~1.15–1.32 mmol/L) in ICU, massive transfusion, or severe hypoalbuminaemia — it is the true physiologically active fraction.',
    ],
    linkedMedicationIds: ['digoxin', 'lithium', 'magnesium-sulfate'],
  },
  {
    id: 'magnesium',
    name: 'Magnesium',
    shortCode: 'Mg2+',
    panel: 'bone-endocrine',
    unit: 'mmol/L',
    normalRangeText: '0.70 – 1.10 mmol/L',
    rangeScale: { min: 0.2, criticalLow: 0.5, low: 0.7, high: 1.1, criticalHigh: 2.0, max: 3.0 },
    criticalNote: '< 0.50 mmol/L = High risk of Torsades de Pointes, seizures & refractory hypokalaemia',
    whatItMeasures:
      'The "quiet gatekeeper" electrolyte essential for cardiac electrical stability, neuromuscular control, and holding potassium inside cells — frequently missed because it is NOT on a standard UEC (must order CMP!).',
    deeperPhysiology:
      'Magnesium acts as an essential cofactor for Na+/K+-ATPase pumps and inhibits renal potassium-wasting channels (ROMK). Without normal Mg2+, IV potassium simply pours straight out in the urine!',
    high: {
      term: 'Hypermagnesaemia',
      commonCauses: [
        'Iatrogenic IV Magnesium Sulfate overdose (especially in renal impairment or obstetrics/eclampsia infusions)',
        'Excessive magnesium-containing antacids/laxatives (e.g., Mylanta, Epsom salts) in CKD Stage 4–5',
      ],
      clinicalSigns: [
        'Progressive toxicity ladder: flushing/nausea → LOSS OF DEEP TENDON REFLEXES (earliest bedside sign!) → drowsiness/slurred speech → hypotension/bradycardia → respiratory arrest & complete heart block!',
      ],
      careChanges: [
        'STOP all magnesium infusions/supplements immediately!',
        'Assess patellar reflexes, respiratory rate, sedation, BP, and ECG; escalate immediately if RR < 12 or absent reflexes.',
        'Anticipate IV Calcium Gluconate 10% (immediate physiological antidote!) + IV fluids/furosemide (or dialysis if anuric).',
      ],
      escalationTrigger: 'Immediate escalation for absent deep tendon reflexes, RR < 12, hypotension, or Mg2+ > 1.8–2.0 mmol/L.',
    },
    low: {
      term: 'Hypomagnesaemia',
      commonCauses: [
        'Chronic alcohol use / malnutrition / refeeding syndrome',
        'Loop/thiazide diuretics (furosemide) and LONG-TERM PPIs (pantoprazole, omeprazole)',
        'Chronic diarrhoea, high-output stoma, gentamicin, uncontrolled diabetes/DKA',
      ],
      clinicalSigns: [
        'Muscle cramps, tremor, hyperreflexia, agitation/confusion, seizures',
        'Arrhythmias: prolonged QTc, premature ventricular beats, TORSADES DE POINTES!',
        'Stubborn, refractory hypokalaemia and hypocalcaemia',
      ],
      careChanges: [
        'Check ECG / QTc (especially if on amiodarone, haloperidol, ondansetron, or digoxin!) and check paired K+ and Ca2+.',
        'Replace via IV Magnesium Sulfate (e.g., 10 mmol in 100 mL over 1–2 h; confirm renal function first and warn patient of expected warm flushing sensation!) or oral magnesium (note oral Mg2+ often causes diarrhoea).',
        'Review long-term PPI or diuretic necessity with medical team.',
      ],
      escalationTrigger: 'Urgent escalation for Mg2+ < 0.50 mmol/L, prolonged QTc, arrhythmias, or concurrent hypokalaemia/digoxin.',
    },
    specimenPearls: ['Always ask the doctor to add a CMP (Ca/Mg/PO4) whenever a patient has stubborn hypokalaemia, arrhythmia, alcohol withdrawal, or refeeding risk!'],
    linkedMedicationIds: ['magnesium-sulfate', 'furosemide', 'pantoprazole', 'digoxin', 'amiodarone', 'ondansetron', 'haloperidol'],
  },
  {
    id: 'phosphate',
    name: 'Phosphate',
    shortCode: 'PO4',
    panel: 'bone-endocrine',
    unit: 'mmol/L',
    normalRangeText: '0.75 – 1.50 mmol/L',
    rangeScale: { min: 0.1, criticalLow: 0.3, low: 0.75, high: 1.5, criticalHigh: 2.5, max: 3.5 },
    criticalNote: '< 0.30 mmol/L = Severe Refeeding Syndrome risk (respiratory muscle failure, heart failure, haemolysis!)',
    whatItMeasures:
      'Essential fuel for cellular ATP energy, respiratory muscle strength, and bone structure — a sudden cliff-drop in phosphate is the hallmark life-threatening sign of Refeeding Syndrome.',
    deeperPhysiology:
      'When malnourished patients (elderly, alcohol misuse, oncology, anorexia, prolonged NBM) restart carbohydrate nutrition or IV dextrose, surging insulin drives phosphate, potassium, and magnesium rapidly inside cells — crashing serum levels and starving heart/diaphragm muscles of ATP.',
    high: {
      term: 'Hyperphosphataemia',
      commonCauses: [
        'Chronic Kidney Disease / AKI (kidneys fail to excrete phosphate)',
        'Massive cell lysis: rhabdomyolysis, tumour lysis syndrome, severe ischaemia',
        'Excessive phosphate enemas (Fleet enema toxicity in elderly/CKD!)',
      ],
      clinicalSigns: ['Often silent acutely, but binds calcium causing acute HYPOCALCAEMIA (tetany/cramps) and long-term vascular calcification & pruritus.'],
      careChanges: [
        'Check Corrected Calcium and renal function; in CKD patients, ensure phosphate binders (calcium carbonate, sevelamer, lanthanum) are given WITH meals so they bind dietary phosphate in the gut!',
        'Avoid phosphate-containing Fleet enemas in frail elderly or renal impairment patients.',
      ],
      escalationTrigger: 'Escalate PO4 > 2.2–2.5 mmol/L (especially with AKI, tumour lysis, or low calcium).',
    },
    low: {
      term: 'Hypophosphataemia',
      commonCauses: [
        'REFEEDING SYNDROME (malnutrition + restarting food/NG feeds/TPN/IV dextrose!)',
        'DKA recovery (insulin drives PO4 intracellularly), alcohol withdrawal, severe sepsis/respiratory alkalosis',
      ],
      clinicalSigns: [
        'Severe (< 0.3–0.5): profound muscle weakness, diaphragm weakness/respiratory failure (cannot wean off oxygen/ventilator!), rhabdomyolysis, confusion/seizures, cardiac dysfunction',
      ],
      careChanges: [
        'THINK REFEEDING SYNDROME: check paired K+ and Mg2+, ensure IV/oral Thiamine (Vitamin B1) is given BEFORE carbohydrates/feeds, and confirm dietitian slow-start refeeding plan!',
        'Administer oral Phosphate Phebra (dissolved in water; watch for diarrhoea) or IV Sodium/Potassium Dihydrogen Phosphate SLOWLY via pump (infusing IV phosphate too fast precipitates calcium → acute hypocalcaemia, arrhythmias, and AKI!).',
        'Monitor respiratory effort, muscle strength, and daily CMP electrolytes during first 5 days of refeeding.',
      ],
      escalationTrigger: 'Urgent escalation for PO4 < 0.50 mmol/L (immediate if < 0.30 mmol/L or any muscle/respiratory weakness).',
    },
    specimenPearls: ['Check daily CMP (PO4, Mg2+, K+) for the first 3–5 days whenever restarting nutrition/NG feeds in any malnourished patient!'],
    linkedMedicationIds: ['insulin-glargine-aspart'],
  },
  {
    id: 'bgl',
    name: 'Blood Glucose Level',
    shortCode: 'BGL',
    panel: 'bone-endocrine',
    unit: 'mmol/L',
    normalRangeText: '4.0 – 7.8 (Hospital target 5.0–10.0) mmol/L',
    rangeScale: { min: 1.0, criticalLow: 4.0, low: 4.0, high: 10.0, criticalHigh: 15.0, max: 30.0 },
    criticalNote: '< 4.0 mmol/L = HYPOGLYCAEMIA (treat IMMEDIATELY!); > 15.0 mmol/L = Check BLOOD KETONES!',
    whatItMeasures:
      'Measures circulating blood sugar — acute hypoglycaemia starves the brain within minutes (immediate emergency), while sustained severe hyperglycaemia signals DKA, HHS, sepsis, or steroid effect.',
    deeperPhysiology:
      'In hospital inpatients, overly tight sugar control risks dangerous hypoglycaemia, so Australian Diabetes Society guidelines generally target 5.0–10.0 mmol/L. REMEMBER: SGLT2 inhibitors (empagliflozin/Jardiance, dapagliflozin/Forxiga) can trigger EUGLYCAEMIC DKA (dangerous ketoacidosis with a BGL of only 9–12 mmol/L!) — always check ketones in unwell SGLT2 users!',
    high: {
      term: 'Hyperglycaemia / DKA / HHS',
      commonCauses: [
        'Missed/insufficient insulin (especially Type 1 Diabetes!) or acute infection/sepsis (stress hormones spike BGL!)',
        'Corticosteroids (prednisolone, dexamethasone — classic afternoon/evening spike!)',
        'Enteral/TPN feeds or second-generation antipsychotics (olanzapine, clozapine)',
      ],
      clinicalSigns: [
        'Polyuria, polydipsia, dehydration, blurred vision, fatigue',
        'DKA RED FLAGS: nausea/vomiting, abdominal pain, acetone/fruity breath, fast deep Kussmaul breathing, drowsiness, blood ketones ≥ 1.5–3.0 mmol/L',
      ],
      careChanges: [
        'CHECK BLOOD KETONES IMMEDIATELY whenever BGL > 15.0 mmol/L (or at ANY BGL if patient has Type 1 Diabetes, takes an SGLT2 inhibitor, or is vomiting/unwell!).',
        'If Ketones ≥ 1.5 mmol/L (or ≥ 0.6 with unwell symptoms): obtain urgent VBG (pH/HCO3-/K+) & UEC, notify MO immediately — anticipate DKA protocol (IV 0.9% NaCl resuscitation FIRST, IV insulin infusion, and close hourly K+ replacement!).',
        'Check medication chart for charting of supplemental rapid-acting insulin (NovoRapid) and verify basal insulin (Lantus) has NOT been inadvertently omitted in Type 1 Diabetes!',
      ],
      escalationTrigger: 'Urgent escalation for BGL > 15 mmol/L with Ketones ≥ 1.5 mmol/L, vomiting, tachypnoea, altered mental state, or persistent BGL > 20 mmol/L.',
    },
    low: {
      term: 'Hypoglycaemia (< 4.0 mmol/L)',
      commonCauses: [
        'Insulin or sulfonylurea (gliclazide) excess, or giving mealtime insulin when patient is NBM / didn’t eat tray!',
        'Delayed hypoglycaemia 1–3 hours after IV insulin/dextrose given for hyperkalaemia',
        'Sepsis, severe liver failure, adrenal crisis, renal impairment (slower insulin clearance!), or alcohol',
      ],
      clinicalSigns: [
        'Autonomic: sweating (diaphoresis), tremor, palpitations, anxiety, hunger (NOTE: beta-blockers mask tremor & tachycardia — sweating remains!)',
        'Neuroglycopenic (brain starvation): confusion, irritability, slurred speech, focal weakness (STROKE MIMIC!), drowsiness, seizures, coma',
      ],
      careChanges: [
        'ACT IMMEDIATELY — NEVER leave a hypoglycaemic patient unattended!',
        'CONSCIOUS & SAFE SWALLOW (Rule of 15): Give 15 g fast-acting carbohydrate (e.g., 150 mL fruit juice/regular lemonade, 5–7 jellybeans, or 1 tube glucose gel). RECHECK BGL in 15 minutes; repeat until BGL ≥ 4.0 mmol/L, THEN give a slow-acting carb (e.g., slice of bread, crackers + cheese, or next meal) to prevent rebound drop!',
        'UNCONSCIOUS / DROWSY / NBM / UNSAFE SWALLOW: Call MET/urgent medical help, protect airway, give IV 10% Glucose (100–200 mL bolus per hospital protocol) OR IM Glucagon 1 mg if no IV access! Recheck BGL in 10–15 min.',
        'Audit WHY it happened (e.g., missed meal, renal decline, gliclazide accumulation — sulfonylurea hypos last 24+ hours and require prolonged monitoring!) and notify MO to review insulin/oral doses.',
      ],
      escalationTrigger: 'IMMEDIATE emergency/MET escalation for BGL < 4.0 mmol/L with drowsiness, confusion, seizures, or inability to swallow safely (or any BGL < 2.5 mmol/L).',
    },
    specimenPearls: [
      'Always wash patient’s finger before capillary prick — fruit juice or dextrose on skin causes wildly false high BGLs, while cold poorly perfused fingers can give falsely low readings.',
    ],
    linkedMedicationIds: ['insulin-glargine-aspart', 'metformin', 'prednisolone', 'dexamethasone', 'metoprolol', 'olanzapine', 'alteplase-tenecteplase'],
  },
  {
    id: 'hba1c',
    name: 'HbA1c (Glycated Haemoglobin)',
    shortCode: 'HbA1c',
    panel: 'bone-endocrine',
    unit: '% (mmol/mol)',
    normalRangeText: '< 6.0% (< 42 mmol/mol) · Diabetes target ≤ 7.0%',
    rangeScale: { min: 4.0, low: 4.5, high: 6.5, criticalHigh: 10.0, max: 14.0 },
    whatItMeasures:
      'Reflects average blood glucose control over the past 8–12 weeks (the lifespan of red blood cells) — distinguishes chronic poorly controlled diabetes from temporary stress/steroid hyperglycaemia in hospital.',
    deeperPhysiology:
      'Glucose binds irreversibly to haemoglobin A. Diagnosis of diabetes is HbA1c ≥ 6.5% (48 mmol/mol). Unreliable when red cell turnover is altered (recent blood transfusion, haemolysis, severe anaemia, ESRD/EPO therapy).',
    high: {
      term: 'Elevated HbA1c (Chronic Hyperglycaemia)',
      commonCauses: ['Suboptimally controlled Type 1 or Type 2 Diabetes', 'Undiagnosed diabetes discovered on hospital admission'],
      clinicalSigns: ['Higher long-term risk of neuropathy, retinopathy, nephropathy, slow wound healing, and hospital wound/foot infections.'],
      careChanges: [
        'Inspect feet/pressure areas daily (high neuropathy/ulcer risk!), monitor ward BGLs QID, and refer to inpatient Diabetes Educator (CDE) / Endocrinology prior to discharge for medication optimisation.',
      ],
      escalationTrigger: 'Non-urgent inpatient endocrine/CDE review unless paired with acute severe hyperglycaemia/ketones.',
    },
    low: {
      term: 'Low HbA1c (< 6.0% in insulin-treated older adult)',
      commonCauses: ['Over-treatment / frequent occult hypoglycaemia (dangerous in frail elderly!)', 'Recent PRBC transfusion or haemolytic anaemia (falsely low)'],
      clinicalSigns: ['Ask specifically about unrecognised night sweats, morning headaches, dizziness, or falls!'],
      careChanges: ['In frail older adults on insulin/gliclazide, an HbA1c < 6.5% often signals dangerous hypoglycaemia — flag for prescriber de-intensification!'],
      escalationTrigger: 'Prompt medication review if frail/elderly on insulin/sulfonylureas with frequent low BGLs.',
    },
    specimenPearls: ['A single admission HbA1c tells you immediately whether a patient’s BGL of 14 mmol/L is acute steroid/sepsis stress (normal HbA1c) vs months of unrecognised diabetes (HbA1c 11%).'],
    linkedMedicationIds: ['insulin-glargine-aspart', 'metformin', 'olanzapine'],
  },
  {
    id: 'tsh',
    name: 'TSH (Thyroid-Stimulating Hormone)',
    shortCode: 'TSH',
    panel: 'bone-endocrine',
    unit: 'mIU/L',
    normalRangeText: '0.40 – 4.00 mIU/L',
    rangeScale: { min: 0, criticalLow: 0.05, low: 0.4, high: 4.0, criticalHigh: 20.0, max: 30.0 },
    whatItMeasures:
      'Pituitary hormone that acts as the thermostat for the thyroid gland — moves in the OPPOSITE direction to thyroid hormone (HIGH TSH = underactive thyroid; LOW/suppressed TSH = overactive thyroid!).',
    deeperPhysiology:
      'When free T4 is low, the pituitary shouts louder (high TSH). Always interpret with Free T4 / Free T3, and remember acute critical hospital illness causes transient "Sick Euthyroid Syndrome" (non-thyroidal illness) without true thyroid disease.',
    high: {
      term: 'Hypothyroidism (Underactive Thyroid — High TSH)',
      commonCauses: ['Hashimoto’s thyroiditis', 'Medications: Lithium and Amiodarone!', 'Missed levothyroxine (Eutroxsig/Oroxine) doses or post-thyroidectomy'],
      clinicalSigns: [
        'Fatigue, cold intolerance, weight gain, constipation, bradycardia, dry skin, cognitive slowing',
        'Extreme emergency (Myxoedema Coma): hypothermia, severe bradycardia, hyponatraemia, hypoventilation, coma',
      ],
      careChanges: [
        'Check levothyroxine administration timing: MUST be given on an EMPTY STOMACH 30–60 min before breakfast, separated by 4 hours from iron, calcium, and PPIs/antacids!',
        'Monitor HR, temperature, Na+, and alertness; check Lithium/Amiodarone history.',
      ],
      escalationTrigger: 'Urgent escalation for suspected myxoedema coma (hypothermia, bradycardia, drowsy, hyponatraemia).',
    },
    low: {
      term: 'Hyperthyroidism / Thyrotoxicosis (Overactive — Low TSH)',
      commonCauses: ['Graves’ disease or toxic thyroid nodule', 'Amiodarone-induced thyrotoxicosis', 'Over-replacement with levothyroxine'],
      clinicalSigns: [
        'Tachycardia / NEW-ONSET ATRIAL FIBRILLATION, tremor, heat intolerance, sweating, anxiety, weight loss, diarrhoea',
        'Extreme emergency (Thyroid Storm): high fever, extreme tachycardia (> 140), agitation/delirium, heart failure/shock!',
      ],
      careChanges: [
        'Obtain 12-lead ECG (check for fast AF!), monitor HR/BP/temp closely, and anticipate beta-blocker (propranolol/metoprolol) + antithyroid meds (carbimazole — remember agranulocytosis warning: report any sore throat/fever!).',
      ],
      escalationTrigger: 'Immediate MET/emergency escalation for Thyroid Storm (fever + severe tachycardia + agitation/delirium) or unstable rapid AF.',
    },
    specimenPearls: ['Always remember the inverse rule: High TSH = Hypothyroid (slow); Low TSH = Hyperthyroid (fast)!'],
    linkedMedicationIds: ['amiodarone', 'lithium'],
  },

  // ================= ABG / VBG BLOOD GASES =================
  {
    id: 'ph',
    name: 'Blood pH (ABG / VBG)',
    shortCode: 'pH',
    panel: 'blood-gas',
    unit: 'pH units',
    normalRangeText: '7.35 – 7.45 (VBG ~0.03 lower)',
    rangeScale: { min: 6.9, criticalLow: 7.2, low: 7.35, high: 7.45, criticalHigh: 7.6, max: 7.75 },
    criticalNote: '< 7.25 or > 7.55 = Severe acid-base derangement — immediate MET / ICU escalation!',
    whatItMeasures:
      'The ultimate measure of life-sustaining acid-base balance — enzymes, cardiac contractility, and vasopressors fail rapidly when blood becomes severely acidic (< 7.20) or severely alkaline (> 7.55).',
    deeperPhysiology:
      'Use the ROME step approach alongside PaCO2 and HCO3-: Respiratory Opposite (high CO2 → low pH = respiratory acidosis; low CO2 → high pH = respiratory alkalosis), Metabolic Equal (low HCO3- → low pH = metabolic acidosis; high HCO3- → high pH = metabolic alkalosis).',
    high: {
      term: 'Alkalaemia (pH > 7.45)',
      commonCauses: [
        'Respiratory alkalosis (low PaCO2): hyperventilation from pain, anxiety, hypoxia/PE, early sepsis, fever',
        'Metabolic alkalosis (high HCO3-): severe vomiting/NG suction, loop diuretics, severe hypokalaemia',
      ],
      clinicalSigns: ['Paraesthesia (tingling lips/fingers — low ionised Ca2+!), muscle cramps/tetany, lightheadedness, arrhythmias.'],
      careChanges: [
        'If respiratory alkalosis: NEVER assume "just anxiety" until you check SpO2 and rule out PE, hypoxia, pain, or early sepsis!',
        'If metabolic alkalosis: check K+, Cl-, ionised Ca2+, and replace fluids/electrolytes as ordered.',
      ],
      escalationTrigger: 'Escalate pH > 7.55, unexplained tachypnoea/hypoxia, or tetany/arrhythmias.',
    },
    low: {
      term: 'Acidaemia (pH < 7.35)',
      commonCauses: [
        'Respiratory acidosis (HIGH PaCO2): COPD exacerbation, OPIOID/SEDATIVE OVERDOSE (morphine/oxycodone/midazolam!), respiratory fatigue, high cervical SCI weakness',
        'Metabolic acidosis (LOW HCO3-): Lactic acidosis (sepsis/shock), DKA (ketones), renal failure, metformin toxicity, severe diarrhoea',
      ],
      clinicalSigns: [
        'Respiratory acidosis: drowsiness, shallow slow breathing (opioids) or exhausted tachypnoea (COPD), warm flushed skin, asterixis (CO2 flap)',
        'Metabolic acidosis: fast deep Kussmaul breathing, tachycardia, hypotension, confusion',
      ],
      careChanges: [
        'CHECK PaCO2 AND HCO3- IMMEDIATELY to find the driver!',
        'If RESPIRATORY (high PaCO2): check sedation score & pupil size (opioid overdose → airway support + IV Naloxone!), check oxygen flow in COPD (target 88–92%!), and prepare urgently for Non-Invasive Ventilation (BiPAP/NIV) or intubation if pH < 7.25–7.30!',
        'If METABOLIC (low HCO3-): check Lactate, BGL, Blood Ketones, and UEC immediately — treat underlying sepsis/DKA/shock urgently and monitor Potassium closely!',
      ],
      escalationTrigger: 'Immediate senior MO / MET / ICU escalation for pH < 7.30 (critical < 7.20) or rising drowsiness.',
    },
    specimenPearls: [
      'A VBG is usually adequate to screen pH (within ~0.03 of ABG), HCO3-, Lactate, and K+ — only arterial ABGs accurately measure PaO2 (oxygenation)!',
    ],
    linkedMedicationIds: ['oxycodone', 'morphine', 'midazolam', 'naloxone', 'insulin-glargine-aspart', 'metformin', 'noradrenaline'],
  },
  {
    id: 'paco2',
    name: 'PaCO2 (Carbon Dioxide)',
    shortCode: 'PaCO2',
    panel: 'blood-gas',
    unit: 'mmHg',
    normalRangeText: '35 – 45 mmHg',
    rangeScale: { min: 15, criticalLow: 22, low: 35, high: 45, criticalHigh: 60, max: 90 },
    criticalNote: 'Rising PaCO2 with falling pH (< 7.35) + drowsiness = Type 2 Respiratory Failure / CO2 Narcosis!',
    whatItMeasures:
      'Measures VENTILATION (how effectively the lungs are blowing off carbon dioxide) — remember pulse oximetry (SpO2) can look "100%" on oxygen even while a patient is dangerously retaining CO2 and stopping breathing!',
    deeperPhysiology:
      'CO2 dissolves in blood as carbonic acid. High PaCO2 directly dilates cerebral vessels (causing headache/confusion/coma) and drops blood pH. Acute hypoventilation drops pH fast; chronic COPD retainers have high HCO3- buffering their pH back near 7.35–7.40.',
    high: {
      term: 'Hypercapnia (CO2 Retention / Hypoventilation)',
      commonCauses: [
        'Opioid or benzodiazepine oversedation (morphine, oxycodone, fentanyl, midazolam!)',
        'Acute COPD exacerbation (especially worsened by excessive high-flow oxygen!)',
        'Respiratory muscle fatigue: severe asthma ("normalising" CO2 in severe asthma is an impending arrest red flag!), high cervical Spinal Cord Injury (C3–C5 diaphragm/intercostal weakness), Guillain-Barré, obesity hypoventilation',
      ],
      clinicalSigns: [
        'Drowsiness, confusion, morning headache, slurred speech → coma (CO2 narcosis)',
        'Warm flushed skin, bounding pulse, flapping tremor (asterixis), shallow/slow breaths or exhausted laboured breathing',
      ],
      careChanges: [
        'ASSESS AIRWAY, RESPIRATORY RATE & SEDATION IMMEDIATELY — never be falsely reassured by a normal SpO2 on supplemental oxygen!',
        'If opioid-related (RR < 10, pinpoint pupils, sedated): hold all opioids/sedatives, support breathing, escalate MET, and titrate IV Naloxone.',
        'If COPD: immediately titrate oxygen strictly to 88–92% (Venturi mask or air-driven nebulisers!), sit patient upright, administer bronchodilators, and prepare for NIV (BiPAP) if pH < 7.35!',
        'In acute severe asthma or high SCI: a rising PaCO2 (even climbing from 32 → 44 mmHg!) signals imminent respiratory arrest — call ICU/MET immediately!',
      ],
      escalationTrigger: 'IMMEDIATE MET / ICU escalation for PaCO2 > 50–55 mmHg with pH < 7.35, drowsy patient, or rising PaCO2 in acute asthma/SCI.',
    },
    low: {
      term: 'Hypocapnia (Hyperventilation)',
      commonCauses: [
        'Compensating for severe metabolic acidosis (DKA, septic lactic acidosis!)',
        'Hypoxia, pulmonary embolism, pneumonia, severe pain, fever, anxiety, or acute salicylate toxicity',
      ],
      clinicalSigns: ['Rapid deep breathing, dizziness, tingling lips/fingers (alkalosis drops ionised calcium).'],
      careChanges: [
        'ALWAYS check pH, HCO3-, Lactate, BGL, and SpO2 — rapid breathing blowing down CO2 may be keeping a DKA or septic patient alive!',
        'Treat underlying pain, hypoxia, or fever rather than coaching someone to "breathe into a bag" (dangerous & outdated!).',
      ],
      escalationTrigger: 'Escalate if PaCO2 < 25 mmHg or accompanied by metabolic acidosis (low pH/HCO3-), hypoxia, or tachycardia.',
    },
    specimenPearls: [
      'A VBG PvCO2 is typically ~4–6 mmHg higher than arterial PaCO2; a NORMAL VBG PvCO2 (< 45 mmHg) reliably rules out significant arterial hypercapnia!',
    ],
    linkedMedicationIds: ['oxycodone', 'morphine', 'midazolam', 'naloxone', 'salbutamol', 'tapentadol'],
  },
  {
    id: 'pao2',
    name: 'PaO2 (Arterial Oxygen)',
    shortCode: 'PaO2',
    panel: 'blood-gas',
    unit: 'mmHg',
    normalRangeText: '80 – 100 mmHg (on room air)',
    rangeScale: { min: 30, criticalLow: 60, low: 80, high: 100, max: 160 },
    criticalNote: '< 60 mmHg (SpO2 < 90%) = Type 1 Respiratory Failure / Hypoxaemia',
    whatItMeasures:
      'Measures actual dissolved oxygen in ARTERIAL blood (ABG only — cannot be read from a VBG!) and always must be interpreted against how much oxygen (FiO2) the patient is currently breathing.',
    deeperPhysiology:
      'A PaO2 of 75 mmHg on room air (21% O2) is mild hypoxaemia, whereas a PaO2 of 75 mmHg on 60% O2 represents catastrophic lung failure (severe shunt/ARDS/PE)! Calculate P/F ratio (PaO2 ÷ FiO2; normal > 400).',
    high: {
      term: 'Hyperoxaemia (Excessive Supplemental O2)',
      commonCauses: ['Over-oxygenation (unnecessary high-flow oxygen driving PaO2 > 120–150 mmHg).'],
      clinicalSigns: ['Silent tissue injury: worsens CO2 retention in COPD, induces coronary/cerebral vasoconstriction in ACS/stroke, and causes absorptive atelectasis.'],
      careChanges: ['Wean oxygen proactively to prescribed target SpO2 (92–96% standard; 88–92% in chronic COPD/hypercapnic risk) — oxygen is a drug!'],
      escalationTrigger: 'Titrate down per prescribed SpO2 target and escalate if COPD patient becomes drowsy.',
    },
    low: {
      term: 'Hypoxaemia / Type 1 Respiratory Failure (< 60 mmHg)',
      commonCauses: [
        'Pneumonia, acute pulmonary oedema (CCF), pulmonary embolism (PE), severe asthma/COPD flare',
        'Atelectasis (post-op pain splinting!), pneumothorax, ARDS, or airway obstruction',
      ],
      clinicalSigns: [
        'AGITATION / NEW CONFUSION / RESTLESSNESS (classic early brain hypoxia warning — check SpO2 BEFORE giving sedatives!)',
        'Tachypnoea, accessory muscle use, nasal flaring, tachycardia, diaphoresis, central cyanosis (late pre-arrest sign!)',
      ],
      careChanges: [
        'Sit patient upright (high Fowler’s), clear airway, and escalate oxygen delivery immediately (nasal prongs → Hudson mask → High-Flow Nasal Prongs / Non-Rebreather) to restore target SpO2!',
        'ALWAYS check SpO2 and auscultate chest whenever an inpatient becomes suddenly agitated or confused — never sedate hypoxia!',
        'Prepare for urgent CXR, repeat ABG, diuretics (if pulmonary oedema), bronchodilators, anticoagulation (if PE), or ICU/HFNP/NIV escalation.',
      ],
      escalationTrigger: 'IMMEDIATE MET / senior MO escalation for PaO2 < 60 mmHg, SpO2 < 90%, rapidly escalating O2 requirements, or exhaustion/confusion.',
    },
    specimenPearls: [
      'ALWAYS record the patient’s exact oxygen flow/FiO2 on the pathology request and blood gas machine — a PaO2 without FiO2 is impossible to interpret safely!',
    ],
    linkedMedicationIds: ['salbutamol', 'furosemide', 'enoxaparin'],
  },
]
