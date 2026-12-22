import type { BloodTest } from '../../types/clinical'

export const CORE_BLOOD_TESTS: BloodTest[] = [
  // ================= UEC / ELECTROLYTES & RENAL =================
  {
    id: 'potassium',
    name: 'Potassium',
    shortCode: 'K+',
    panel: 'uec',
    unit: 'mmol/L',
    normalRangeText: '3.5 – 5.2 mmol/L',
    rangeScale: { min: 1.5, criticalLow: 2.5, low: 3.5, high: 5.2, criticalHigh: 6.5, max: 8.0 },
    criticalNote: '< 2.5 or > 6.5 mmol/L (or any ECG change) = Immediate emergency escalation',
    whatItMeasures:
      'Potassium is the body’s primary intracellular electrolyte controlling electrical firing of the heart muscle and skeletal nerves — even small shifts outside 3.5–5.2 mmol/L can trigger sudden fatal arrhythmias.',
    deeperPhysiology:
      'Over 98% of total body potassium sits inside cells maintained by Na+/K+-ATPase pumps; kidneys excrete ~90% under aldosterone control. Acidosis pushes K+ out of cells into blood (raising serum K+), while insulin, beta-2 agonists (salbutamol), and alkalosis push K+ into cells (lowering serum K+).',
    high: {
      term: 'Hyperkalaemia',
      commonCauses: [
        'Acute Kidney Injury (AKI) or Chronic Kidney Disease (reduced excretion)',
        'Medications: ACE inhibitors (ramipril), ARBs, spironolactone, NSAIDs, potassium supplements, trimethoprim',
        'Severe tissue breakdown (rhabdomyolysis, tumour lysis, massive burns) or metabolic acidosis / DKA',
        'Pseudohyperkalaemia: HAEMOLYSED blood tube (very common — check haemolysis index!)',
      ],
      clinicalSigns: [
        'Often completely asymptomatic until sudden cardiac arrest!',
        'ECG progression: tall tented/peaked T waves → prolonged PR → flattened/absent P waves → widened QRS → sine wave → VF/asystole',
        'Muscle weakness, paraesthesia, flaccid paralysis, nausea',
      ],
      careChanges: [
        'Place patient on continuous cardiac telemetry immediately and obtain an URGENT 12-lead ECG (for any K+ ≥ 5.5–6.0).',
        'Check haemolysis flag on lab report — if haemolysed and patient is well with normal ECG, alert doctor and redraw gently (avoid prolonged tourniquet/fist clenching); NEVER delay treatment if true ECG changes exist!',
        'HOLD all potassium-containing IV fluids, K+ supplements, ACEi/ARBs, spironolactone, and NSAIDs immediately and notify MO.',
        'Anticipate emergency 3-step treatment: (1) IV Calcium Gluconate 10% (stabilises cardiac membrane immediately — does NOT lower K+!), (2) IV Actrapid Insulin + 50% or 10% Dextrose + nebulised Salbutamol 10–20 mg (shifts K+ into cells; monitor BGLs q30–60 min for delayed hypoglycaemia!), (3) Removal via Calcium Resonium / Lokelma, furosemide, or urgent dialysis.',
      ],
      escalationTrigger: 'Escalate immediately for any K+ > 5.5 mmol/L; MET / urgent doctor at bedside for K+ ≥ 6.0 mmol/L or ANY ECG abnormality.',
    },
    low: {
      term: 'Hypokalaemia',
      commonCauses: [
        'Loop or thiazide diuretics (furosemide, hydrochlorothiazide)',
        'GI losses: vomiting, NG suction, profuse diarrhoea, high-output stoma',
        'Intracellular shift: IV insulin infusions (DKA), high-dose nebulised salbutamol, refeeding syndrome',
        'Concurrent hypomagnesaemia (causes ongoing renal K+ wasting!)',
      ],
      clinicalSigns: [
        'Muscle weakness, leg cramps, fatigue, constipation / paralytic ileus',
        'Palpitations, ectopic beats, ECG changes: flattened T waves, ST depression, prominent U waves, prolonged QT → Torsades de Pointes',
        'Precipitates DIGOXIN TOXICITY even when serum digoxin looks normal!',
      ],
      careChanges: [
        'Check medication chart: question/hold Digoxin (high toxicity risk!) and clarify holding diuretics until K+ is corrected.',
        'Check Magnesium (Mg2+)! Hypokalaemia is notoriously refractory until low magnesium is replaced alongside potassium.',
        'Obtain 12-lead ECG / telemetry if K+ < 3.0 mmol/L or symptomatic.',
        'Administer oral K+ (Span-K/Chlorvescent) if mild & gut working, or premixed IV KCl via smart pump (NEVER IV push; max 10 mmol/h peripherally; confirm urine output first!). Recheck K+ after replacement.',
      ],
      escalationTrigger: 'Escalate urgently for K+ < 3.0 mmol/L, any ECG changes/palpitations, or concurrent digoxin therapy.',
    },
    specimenPearls: [
      'Avoid tight prolonged tourniquets, fist pumping, or drawing through narrow cannulas with hard syringe suction — all rupture red cells (haemolysis) and cause false hyperkalaemia.',
      'Drawing downstream of an active IV KCl infusion causes terrifyingly false readings (e.g., K+ 9.5 mmol/L) — always draw from the opposite arm!',
    ],
    linkedMedicationIds: ['furosemide', 'ramipril', 'digoxin', 'potassium-chloride', 'insulin-glargine-aspart', 'salbutamol'],
  },
  {
    id: 'sodium',
    name: 'Sodium',
    shortCode: 'Na+',
    panel: 'uec',
    unit: 'mmol/L',
    normalRangeText: '135 – 145 mmol/L',
    rangeScale: { min: 110, criticalLow: 120, low: 135, high: 145, criticalHigh: 160, max: 175 },
    criticalNote: '< 120 or > 160 mmol/L (or acute neuro signs) = High risk of cerebral oedema / seizures',
    whatItMeasures:
      'Sodium primarily reflects the body’s WATER balance rather than salt intake — low sodium means excess water relative to salt (swelling brain cells), while high sodium means water deficit (shrinking brain cells).',
    deeperPhysiology:
      'Sodium is the dominant extracellular osmolyte regulated by thirst and Antidiuretic Hormone (ADH/vasopressin). Brain cells adapt slowly over 48 hours to osmotic changes — correcting chronic Na+ abnormalities too quickly causes catastrophic brain injury (Osmotic Demyelination Syndrome or cerebral oedema).',
    high: {
      term: 'Hypernatraemia',
      commonCauses: [
        'Free water loss / dehydration: poor oral intake in elderly/dementia/dysphagia, fever, profuse sweating, diarrhoea',
        'Osmotic diuresis (mannitol, uncontrolled hyperglycaemia/HHS)',
        'Diabetes insipidus (neurosurgery/pituitary injury, or nephrogenic from lithium)',
        'Excess hypertonic IV fluids (3% NaCl, sodium bicarbonate) or high-sodium IV drugs (e.g., Tazocin load)',
      ],
      clinicalSigns: [
        'Intense thirst (if alert), dry mucous membranes, lethargy, irritability, confusion',
        'Severe (> 155–160): hyperreflexia, muscle twitching, seizures, intracranial bleed, coma',
      ],
      careChanges: [
        'Assess hydration status, mucous membranes, neuro obs (GCS), and review strict fluid balance chart (watch for massive dilute polyuria > 3 L/day suggesting Diabetes Insipidus!).',
        'Encourage oral free water if safe swallow, or administer enteral water flushes (via NGT/PEG) / hypotonic IV fluids (e.g., 5% glucose or 0.45% NaCl) as charted.',
        'SAFE CORRECTION RATE: Monitor repeat UECs every 4–6 hours — chronic hypernatraemia must NOT drop faster than 8–10 mmol/L per 24 hours (fast drops pull water into brain cells → cerebral oedema!).',
      ],
      escalationTrigger: 'Escalate for Na+ > 150 mmol/L, acute confusion/drowsiness, or sudden polyuria in neuro/lithium patients.',
    },
    low: {
      term: 'Hyponatraemia',
      commonCauses: [
        'SIADH (inappropriate ADH): neuro injury/stroke/SAH, pneumonia, malignancy, pain/nausea, SSRIs (sertraline), carbamazepine',
        'Fluid overload (dilutional): congestive heart failure, cirrhosis, renal failure',
        'Volume depletion / salt loss: thiazide diuretics, vomiting/diarrhoea, cerebral salt wasting (neuro!), adrenal insufficiency',
        'Tea-and-toast diet / beer potomania or psychogenic polydipsia',
      ],
      clinicalSigns: [
        'Mild (130–134): often subtle fatigue, mild gait instability (major hidden FALLS risk in older patients!)',
        'Moderate (125–129): nausea, headache, confusion, lethargy',
        'Severe (< 120 or rapid drop): vomiting, severe agitation/delirium, SEIZURES, coma, respiratory arrest (cerebral oedema)',
      ],
      careChanges: [
        'Perform neurological obs immediately and institute SEIZURE & FALLS PRECAUTIONS if Na+ < 125 mmol/L.',
        'Help doctors determine fluid status (dry vs euvolaemic vs oedematous) and collect paired serum + urine osmolality & urine sodium BEFORE giving fluids/diuretics if possible!',
        'Enforce FLUID RESTRICTION strictly (e.g., 800–1000 mL/24 h) if SIADH/overload is diagnosed — remove extra water jugs from bedside and chart every sip/IV flush!',
        'CRITICAL RATE LIMIT: Monitor Na+ q2–4h during active correction (especially if 3% hypertonic saline is used) — Na+ MUST NOT rise > 8 mmol/L in 24 hours (over-correction causes devastating Osmotic Demyelination Syndrome / locked-in paralysis!).',
      ],
      escalationTrigger: 'Immediate medical/MET escalation for Na+ < 125 mmol/L or ANY headache, vomiting, confusion, or seizure activity.',
    },
    specimenPearls: [
      'Severe hyperglycaemia pulls water out of cells and falsely lowers measured Na+ (pseudohyponatraemia) — always check BGL alongside low Na+!',
    ],
    linkedMedicationIds: ['furosemide', 'sertraline', 'mannitol', 'lithium', 'ramipril', 'piperacillin-tazobactam'],
  },
  {
    id: 'creatinine',
    name: 'Creatinine',
    shortCode: 'Cr',
    panel: 'uec',
    unit: 'µmol/L',
    normalRangeText: '45–90 (F) · 60–110 (M) µmol/L',
    rangeScale: { min: 20, low: 45, high: 110, criticalHigh: 300, max: 500 },
    criticalNote: 'Rise ≥ 26 µmol/L in 48 h or ≥ 1.5× baseline = Acute Kidney Injury (AKI)!',
    whatItMeasures:
      'A muscle waste product filtered steadily by the kidneys — when creatinine rises above a patient’s personal baseline, the kidneys are failing to filter waste and renally cleared medications are actively accumulating.',
    deeperPhysiology:
      'Creatinine rises only AFTER roughly 50% of glomerular filtration is already lost and lags 24–48 hours behind the actual kidney insult. Very frail/malnourished/amputee/spinal patients have low muscle mass, so even a "normal-looking" creatinine of 95 µmol/L can represent severe renal failure for them!',
    high: {
      term: 'Elevated Creatinine / Acute Kidney Injury (AKI) or CKD',
      commonCauses: [
        'Pre-renal (most common on wards!): dehydration, sepsis, haemorrhage, hypotension, decompensated heart failure',
        'Nephrotoxic meds: "Triple Whammy" (NSAID + ACEi/ARB + Diuretic), vancomycin + Tazocin, gentamicin, IV CT contrast',
        'Post-renal obstruction: urinary retention (enlarged prostate, blocked IDC!), kidney stones, pelvic mass',
      ],
      clinicalSigns: [
        'Decreased urine output (oliguria < 0.5 mL/kg/hr or < 30 mL/hr) or dark concentrated urine',
        'Fluid overload (oedema, crackles, dyspnoea), rising BP',
        'Severe uraemia/AKI: nausea, metallic taste, itch, asterixis (flapping tremor), confusion, hyperkalaemia',
      ],
      careChanges: [
        'ALWAYS compare today’s creatinine against the patient’s BASELINE trend (a jump from 55 → 105 is Stage 2 AKI even though 105 looks barely above normal!).',
        'DO A BLADDER SCAN EARLY (or check IDC patency!) — relieving urinary retention instantly reverses post-renal AKI!',
        'MEDICATION SAFETY AUDIT IMMEDIATELY: Flag and clarify holding/adjusting Metformin, NSAIDs, ACEi/ARBs, diuretics, Enoxaparin, Digoxin, Vancomycin, Gentamicin, Baclofen, Pregabalin, Morphine, and Lithium!',
        'Commence strict Fluid Balance Chart (FBC), daily weights, check Potassium & Bicarbonate (hyperkalaemia/acidosis), and verify IV fluid hydration vs restriction orders.',
      ],
      escalationTrigger: 'Escalate promptly for creatinine rise ≥ 26 µmol/L (or ≥ 1.5× baseline), urine output < 0.5 mL/kg/hr for > 4–6 h, or concurrent hyperkalaemia.',
    },
    low: {
      term: 'Low Creatinine',
      commonCauses: [
        'Low skeletal muscle mass (frail elderly, cachexia, prolonged bedrest, Spinal Cord Injury muscle atrophy, amputations)',
        'Pregnancy (increased GFR)',
      ],
      clinicalSigns: ['Usually no direct symptoms — clinical trap is OVER-ESTIMATING kidney function!'],
      careChanges: [
        'Recognise that automated eGFR can look falsely reassuring in frail, sarcopenic, or spinal cord injury patients — remind team/pharmacist to use cautious weight-adjusted CrCl dosing for drugs like vancomycin, gentamicin, DOACs, and enoxaparin.',
      ],
      escalationTrigger: 'No acute escalation needed; flag during medication dosing reviews.',
    },
    specimenPearls: [
      'Compare trends rather than isolated numbers; check urea-to-creatinine ratio (disproportionately high urea suggests dehydration or upper GI bleed).',
    ],
    linkedMedicationIds: ['metformin', 'enoxaparin', 'ibuprofen', 'ramipril', 'furosemide', 'vancomycin', 'gentamicin', 'digoxin', 'baclofen', 'pregabalin', 'morphine', 'lithium'],
  },
  {
    id: 'egfr',
    name: 'Estimated GFR',
    shortCode: 'eGFR',
    panel: 'uec',
    unit: 'mL/min/1.73m²',
    normalRangeText: '> 90 mL/min/1.73m²',
    rangeScale: { min: 0, criticalLow: 15, low: 60, high: 120, max: 120 },
    criticalNote: '< 30 mL/min = Major drug cut-off (HOLD Metformin, adjust/avoid Enoxaparin, NSAIDs, Morphine)',
    whatItMeasures:
      'Estimates how many millilitres of blood the kidneys filter per minute — the headline number clinicians and pharmacists use to stage Chronic Kidney Disease (CKD) and adjust safe medication doses.',
    deeperPhysiology:
      'Calculated from serum creatinine, age, and sex (CKD-EPI). CRITICAL LIMITATION: eGFR is ONLY accurate in steady-state kidney function — during rapidly evolving Acute Kidney Injury, eGFR lags dangerously behind reality!',
    high: {
      term: 'Normal / Hyperfiltration (> 90)',
      commonCauses: ['Healthy renal function', 'Early diabetic hyperfiltration or pregnancy', 'Artificially high in severe muscle wasting (SCI / frailty)'],
      clinicalSigns: ['Normal urine output and waste clearance.'],
      careChanges: ['Standard medication dosing usually applies (still verify weight/muscle mass if frail or spinal cord injured).'],
      escalationTrigger: 'No escalation required.',
    },
    low: {
      term: 'Impaired Renal Function (CKD Stages 3–5 or AKI)',
      commonCauses: [
        'Chronic Kidney Disease (diabetes, hypertension, glomerulonephritis)',
        'Acute Kidney Injury (dehydration, sepsis, nephrotoxins, urinary obstruction)',
      ],
      clinicalSigns: [
        'Often silent until eGFR < 30: fatigue, ankle swelling, hypertension, nocturia',
        'eGFR < 15 (Stage 5 / kidney failure): fluid overload, pulmonary oedema, pruritus, uraemic nausea, hyperkalaemia, metabolic acidosis',
      ],
      careChanges: [
        'Memorise the eGFR < 30 mL/min RED LINE: question/hold Metformin (lactic acidosis!), Enoxaparin (bleeding accumulation — often switched to UFH!), NSAIDs, Morphine (M6G narcosis), Baclofen, and full-dose Pregabalin/Digoxin/DOACs.',
        'Check upcoming CT Contrast scans — patients with eGFR < 30–45 require medical risk-benefit check & IV hydration protocols.',
        'Protect future vascular access in CKD Stage 4–5 (eGFR < 30): avoid unnecessary venepuncture/cannulation in the non-dominant forearm veins (preserve for potential dialysis fistula!) — use dorsum of hand where feasible.',
      ],
      escalationTrigger: 'Escalate any sudden drop in eGFR > 15–20%, any new eGFR < 30 mL/min, or oliguria/fluid overload.',
    },
    specimenPearls: [
      'In acute kidney injury where creatinine is actively climbing each day, assume actual GFR is MUCH lower than the reported eGFR!',
    ],
    linkedMedicationIds: ['metformin', 'enoxaparin', 'apixaban', 'vancomycin', 'gentamicin', 'ibuprofen', 'baclofen', 'pregabalin', 'morphine', 'digoxin'],
  },
  {
    id: 'urea',
    name: 'Urea',
    shortCode: 'Urea',
    panel: 'uec',
    unit: 'mmol/L',
    normalRangeText: '3.0 – 8.0 mmol/L',
    rangeScale: { min: 0, low: 3.0, high: 8.0, criticalHigh: 30, max: 45 },
    whatItMeasures:
      'A nitrogen waste product produced by the liver when breaking down protein and cleared by the kidneys — rises sharply with dehydration, kidney failure, and UPPER GI bleeding (digested blood is a huge protein load!).',
    deeperPhysiology:
      'Unlike creatinine, urea is passively reabsorbed alongside water in the kidney tubules during hypovolaemia. Therefore, a disproportionately elevated Urea compared with normal/mildly raised Creatinine strongly points to dehydration or an upper GI bleed.',
    high: {
      term: 'Elevated Urea / Uraemia',
      commonCauses: [
        'Dehydration / hypovolaemia (often rises faster than creatinine)',
        'Upper gastrointestinal bleeding (stomach digests blood into massive urea load!)',
        'Acute or Chronic Kidney Injury',
        'High-dose corticosteroids, severe sepsis/catabolism, or high-protein feeds',
      ],
      clinicalSigns: [
        'Dehydration: dry tongue, concentrated urine, postural hypotension, tachycardia',
        'Severe uraemia (> 30 mmol/L): nausea, anorexia, confusion/encephalopathy, asterixis, uraemic itch, pericardial rub, bleeding tendency (platelet dysfunction)',
      ],
      careChanges: [
        'Check hydration status AND ask specifically about dark tarry stools (melaena) or coffee-ground vomit — a high urea with normal creatinine + falling Hb screams upper GI bleed!',
        'Monitor strict fluid balance, lying/standing BP, and neurological/confusion status.',
        'Anticipate IV fluid rehydration (if pre-renal) or nephrology/dialysis review if severe symptomatic uraemia (> 30–35 mmol/L).',
      ],
      escalationTrigger: 'Escalate urea > 20–30 mmol/L, rising urea with dropping Hb/melaena, or new uraemic confusion/asterixis.',
    },
    low: {
      term: 'Low Urea',
      commonCauses: ['Severe malnutrition / low protein intake', 'Severe liver failure (liver cannot synthesise urea)', 'Overhydration / SIADH or pregnancy'],
      clinicalSigns: ['Reflects underlying malnutrition or hepatic dysfunction rather than causing direct symptoms.'],
      careChanges: ['Review nutrition/dietitian referral and check LFTs/Albumin if liver disease is suspected.'],
      escalationTrigger: 'Routine review unless accompanied by hepatic encephalopathy or severe hyponatraemia.',
    },
    specimenPearls: ['Always read Urea and Creatinine side by side — the ratio tells you whether it is mainly dehydration/GI bleed vs intrinsic kidney injury.'],
    linkedMedicationIds: ['furosemide', 'mannitol', 'prednisolone', 'ibuprofen'],
  },
  {
    id: 'bicarbonate',
    name: 'Bicarbonate',
    shortCode: 'HCO3-',
    panel: 'uec',
    unit: 'mmol/L',
    normalRangeText: '22 – 32 mmol/L',
    rangeScale: { min: 6, criticalLow: 15, low: 22, high: 32, criticalHigh: 40, max: 46 },
    criticalNote: '< 15 mmol/L = Significant metabolic acidosis (think DKA, Sepsis/Lactate, Renal failure)',
    whatItMeasures:
      'The bloodstream’s primary chemical buffer against acid — low bicarbonate warns that dangerous acids (lactate, ketones, uraemic toxins) are building up or alkali is being lost.',
    deeperPhysiology:
      'Part of the carbonic acid–bicarbonate buffer system regulated by the kidneys over days (complementing fast respiratory CO2 regulation by the lungs).',
    high: {
      term: 'Elevated Bicarbonate (Metabolic Alkalosis or Chronic CO2 Compensation)',
      commonCauses: [
        'Chronic Type 2 respiratory failure (COPD CO2 retainers — kidneys hold HCO3- to buffer chronically high PaCO2!)',
        'Severe vomiting or high-volume NG suction (loss of stomach HCl acid)',
        'Loop/thiazide diuretic contraction alkalosis or severe hypokalaemia',
      ],
      clinicalSigns: [
        'In COPD: signals the patient is a chronic CO2 retainer (crucial for O2 target 88–92%!)',
        'In severe metabolic alkalosis: hypoventilation, confusion, muscle cramps/tetany (low ionised Ca2+)',
      ],
      careChanges: [
        'Check COPD history! A chronically high HCO3- (e.g., 34 mmol/L) is a huge ward clue that the patient retains CO2 — strictly verify oxygen target (88–92%) and avoid unmonitored high-flow oxygen.',
        'If caused by vomiting/NG losses or diuretics, check K+ and Cl- and anticipate 0.9% NaCl + KCl replacement.',
      ],
      escalationTrigger: 'Escalate HCO3- > 38–40 mmol/L or if paired with drowsy hypoventilation (check VBG/ABG!).',
    },
    low: {
      term: 'Low Bicarbonate (Metabolic Acidosis)',
      commonCauses: [
        'Lactic acidosis (sepsis, shock, bowel ischaemia, metformin toxicity)',
        'Diabetic Ketoacidosis (DKA) or alcoholic/starvation ketoacidosis',
        'Acute/chronic renal failure (kidneys fail to excrete acid)',
        'Severe profuse diarrhoea or high-output ileostomy (direct loss of alkaline GI fluid)',
      ],
      clinicalSigns: [
        'Fast, deep laboured breathing (Kussmaul respirations — lungs blowing off CO2 to compensate!)',
        'Malaise, nausea, confusion, tachycardia, hypotension if severe',
      ],
      careChanges: [
        'NEVER ignore a sudden drop in HCO3-! Immediately check VBG/ABG (pH & Lactate), BGL, and Blood Ketones, and perform full sepsis/vital sign observations.',
        'Watch respiratory rate closely — rapid deep breathing is a critical compensatory sign of severe metabolic acidosis, NOT just "anxiety"!',
        'Hold Metformin immediately if lactic acidosis/AKI is suspected.',
      ],
      escalationTrigger: 'Urgent medical review for HCO3- < 18 mmol/L; immediate MET/escalation if < 15 mmol/L or Kussmaul tachypnoea.',
    },
    specimenPearls: ['Venous HCO3- on a UEC closely mirrors VBG bicarbonate and is often the first ward clue to occult sepsis or DKA.'],
    linkedMedicationIds: ['metformin', 'insulin-glargine-aspart', 'furosemide'],
  },

  // ================= FBC / FULL BLOOD COUNT =================
  {
    id: 'haemoglobin',
    name: 'Haemoglobin',
    shortCode: 'Hb',
    panel: 'fbc',
    unit: 'g/L',
    normalRangeText: '115–165 (F) · 130–180 (M) g/L',
    rangeScale: { min: 40, criticalLow: 70, low: 115, high: 180, criticalHigh: 200, max: 220 },
    criticalNote: '< 70 g/L (or < 80 g/L in ACS/active bleed) = Urgent transfusion review',
    whatItMeasures:
      'The oxygen-carrying protein inside red blood cells — tells you both whether a patient has enough oxygen-delivery capacity and whether they are actively bleeding.',
    deeperPhysiology:
      'In acute massive haemorrhage, Hb can initially look deceptively NORMAL for hours because whole blood (cells + plasma) is lost equally — Hb only drops once interstitial fluid or IV crystalloids dilute the remaining red cells!',
    high: {
      term: 'Polycythaemia / Elevated Haemoglobin',
      commonCauses: [
        'Severe dehydration / haemoconcentration',
        'Chronic hypoxia (severe COPD, heavy smoking, obstructive sleep apnoea)',
        'Polycythaemia vera (bone marrow myeloproliferative disorder)',
      ],
      clinicalSigns: ['Ruddy/plethoric face, headache, dizziness, blurred vision, itch after hot showers, heightened clot risk (DVT/PE/stroke).'],
      careChanges: [
        'Assess hydration status and verify VTE prophylaxis; monitor for thrombotic signs (unilateral leg swelling, chest pain, neuro deficits).',
      ],
      escalationTrigger: 'Escalate Hb > 190–200 g/L (hyperviscosity/stroke risk).',
    },
    low: {
      term: 'Anaemia / Acute Blood Loss',
      commonCauses: [
        'Acute bleeding: post-operative haemorrhage, GI bleed (melaena/haematemesis), trauma, anticoagulation bleed',
        'Nutritional deficiencies: iron deficiency (low MCV), Vitamin B12 or folate deficiency (high MCV)',
        'Anaemia of chronic disease, CKD (low erythropoietin), or bone marrow suppression/haemolysis',
      ],
      clinicalSigns: [
        'Pallor (conjunctiva, palms), fatigue, exertional dyspnoea, dizziness, orthostatic hypotension',
        'Compensatory TACHYCARDIA (often the earliest vital-sign warning of acute blood loss!), chest pain in CAD patients',
      ],
      careChanges: [
        'Assess for ACTIVE BLEEDING FIRST: check surgical drains/wounds, abdominal tenderness/distension, stool colour (melaena), urine (haematuria), and vital signs (tachycardia + falling BP)!',
        'HOLD ANTICOAGULANTS (enoxaparin, warfarin, apixaban, heparin) and antiplatelets immediately if acute bleed or sudden Hb drop ≥ 15–20 g/L — alert MO!',
        'Verify valid Group & Hold / Crossmatch sample, ensure patent large-bore IV access (18G+), enforce strict falls/bedrest precautions, and anticipate packed red blood cell (PRBC) transfusion (standard restrictive threshold < 70 g/L, or < 80 g/L in ischaemic heart disease) or IV iron (ferric carboxymaltose) for chronic iron deficiency.',
      ],
      escalationTrigger: 'Immediate escalation for Hb < 70 g/L, any acute drop ≥ 20 g/L, chest pain, or haemodynamic instability (tachycardia/hypotension).',
    },
    specimenPearls: [
      'A normal Hb does NOT rule out acute haemorrhage — always trust tachycardia, hypotension, and clinical bleeding over an early Hb!',
    ],
    linkedMedicationIds: ['enoxaparin', 'warfarin', 'apixaban', 'heparin-ufh', 'ibuprofen', 'clopidogrel', 'tranexamic-acid'],
  },
  {
    id: 'wcc',
    name: 'White Cell Count',
    shortCode: 'WCC',
    panel: 'fbc',
    unit: '×10⁹/L',
    normalRangeText: '4.0 – 11.0 ×10⁹/L',
    rangeScale: { min: 0, criticalLow: 2.0, low: 4.0, high: 11.0, criticalHigh: 30.0, max: 40.0 },
    criticalNote: '< 2.0 or > 30.0 ×10⁹/L (always check Neutrophils!) = Urgent sepsis/haematology review',
    whatItMeasures:
      'Total circulating immune defence cells (neutrophils, lymphocytes, monocytes, eosinophils, basophils) — a key indicator of infection, physiological stress, inflammation, or bone marrow suppression.',
    deeperPhysiology:
      'Always read WCC alongside the differential (especially Neutrophils) and CRP. Remember: severe overwhelming sepsis can actually cause a LOW WCC (< 4.0) as cells are consumed rapidly, and corticosteroids artificially push WCC up to 15–20 by demarginating neutrophils off vessel walls!',
    high: {
      term: 'Leukocytosis',
      commonCauses: [
        'Bacterial infection / sepsis (neutrophil predominant)',
        'Corticosteroid therapy (prednisolone, dexamethasone — demargination effect without infection!)',
        'Acute stress/inflammation: trauma, surgery, MI, burns, smoking',
        'Haematological malignancy (leukaemia — markedly elevated > 30–50+)',
      ],
      clinicalSigns: [
        'If infectious: fever/rigors, tachycardia, tachypnoea, localised pain/redness, new confusion in elderly, foul urine',
        'Note: frail older adults may have severe sepsis with normal temperature and only mild delirium!',
      ],
      careChanges: [
        'Screen using your hospital’s Sepsis Pathway (temp, HR, RR, BP, SpO2, mental state, Lactate, CRP).',
        'Check medication chart for corticosteroids before assuming bacterial infection, while NEVER dismissing clinical sepsis signs.',
        'Anticipate septic screen (blood cultures ×2 sets, urine MCS, sputum/wound swab, CXR) BEFORE starting prescribed IV antibiotics.',
      ],
      escalationTrigger: 'Escalate rapidly rising WCC with sepsis vital signs (SIRS/qSOFA/Q-ADDS), or extreme WCC > 30 ×10⁹/L without clear cause.',
    },
    low: {
      term: 'Leukopenia',
      commonCauses: [
        'Chemotherapy / radiotherapy or bone marrow failure',
        'High-risk drugs: Clozapine (mandatory monitoring!), carbimazole, methotrexate, vancomycin (prolonged), valproate',
        'Overwhelming sepsis (consumption) or viral infections (COVID-19, influenza, HIV)',
      ],
      clinicalSigns: ['Often silent until sudden life-threatening infection — even a mild fever (≥ 38.0°C) or sore throat is an emergency!'],
      careChanges: [
        'IMMEDIATELY check the NEUTROPHIL count! If neutrophils < 1.0 (especially < 0.5) and temp ≥ 38.0°C → FEBRILE NEUTROPENIA EMERGENCY!',
        'HOLD Clozapine immediately if WCC < 3.5 or Neutrophils < 2.0 (Australian Clozapine Red/Amber alert rules) and escalate to psychiatry/MO.',
        'Implement strict hand hygiene/protective isolation measures, avoid rectal temps/PR meds/suppositories (mucosal translocation of bacteria!), and monitor temperature closely.',
      ],
      escalationTrigger: 'IMMEDIATE escalation for WCC < 2.0 ×10⁹/L, ANY Clozapine drop below threshold, or fever ≥ 38.0°C in a leukopenic patient.',
    },
    specimenPearls: ['Always inspect the Neutrophil sub-line — a normal total WCC can occasionally hide dangerous neutropenia if lymphocytes are elevated.'],
    linkedMedicationIds: ['piperacillin-tazobactam', 'vancomycin', 'ceftriaxone', 'gentamicin', 'prednisolone', 'dexamethasone', 'clozapine'],
  },
  {
    id: 'neutrophils',
    name: 'Neutrophils (ANC)',
    shortCode: 'Neut',
    panel: 'fbc',
    unit: '×10⁹/L',
    normalRangeText: '2.0 – 7.5 ×10⁹/L',
    rangeScale: { min: 0, criticalLow: 0.5, low: 2.0, high: 7.5, criticalHigh: 20.0, max: 25.0 },
    criticalNote: '< 0.5 ×10⁹/L + Temp ≥ 38.0°C = FEBRILE NEUTROPENIA (IV antibiotics within 30–60 min!)',
    whatItMeasures:
      'The frontline bacterial-killing white blood cells — if neutrophils plummet below 0.5–1.0, the body cannot mount pus or normal inflammation and minor bacteria can cause lethal septic shock within hours.',
    deeperPhysiology:
      'Neutrophils live only hours in circulation and depend on rapid daily bone marrow production. Cytotoxic chemotherapy causes a predictable nadir 7–14 days post-cycle.',
    high: {
      term: 'Neutrophilia',
      commonCauses: ['Acute bacterial infection / abscess / sepsis', 'Corticosteroids (prednisolone/dexamethasone)', 'Acute tissue injury (post-op, trauma, MI)'],
      clinicalSigns: ['Fever, tachycardia, localised infection signs (or asymptomatic if steroid-induced).'],
      careChanges: ['Assess for infection source, trend alongside CRP and clinical observations, and check if steroids explain an isolated rise.'],
      escalationTrigger: 'Escalate if paired with fever, rigors, hypotension, or sepsis screening flags.',
    },
    low: {
      term: 'Neutropenia / Agranulocytosis',
      commonCauses: [
        'Cancer chemotherapy (classic day 7–14 nadir)',
        'Drug-induced agranulocytosis: Clozapine, carbimazole, sulfasalazine, methotrexate, prolonged beta-lactams/vancomycin',
        'Bone marrow disorders (MDS, acute leukaemia, aplastic anaemia) or severe sepsis',
      ],
      clinicalSigns: [
        'FEVER (≥ 38.0°C once, or ≥ 37.5°C sustained) may be the ONLY sign of deadly sepsis — pus, redness, and classic chest X-ray infiltrates may be completely ABSENT!',
        'Sore throat, mouth ulcers, rigors, subtle tachycardia, malaise',
      ],
      careChanges: [
        'FEBRILE NEUTROPENIA PROTOCOL: If Neutrophils < 0.5 (or < 1.0 expected to fall) + Fever ≥ 38.0°C → MEDICAL EMERGENCY! Collect 2 sets of blood cultures (peripheral + central line/PICC if present) and administer empiric IV antipseudomonal antibiotics (e.g., Tazocin / cefepime) WITHIN 30–60 MINUTES!',
        'NO PR ANYTHING: strictly avoid rectal temperatures, suppositories, enemas, or PR exams (risk of Gram-negative bacteraemia!).',
        'Hold causative drugs immediately (especially Clozapine if Neut < 1.5–2.0 per protocol) and enforce meticulous hand hygiene, private room/protective precautions, and oral care.',
      ],
      escalationTrigger: 'IMMEDIATE urgent escalation for Neutrophils < 1.0 ×10⁹/L with ANY fever ≥ 38.0°C or unwell appearance; immediate hold/alert for Clozapine < 2.0.',
    },
    specimenPearls: ['Never wait for blood culture results or chest X-rays to start IV antibiotics in febrile neutropenia — every hour of delay increases mortality significantly!'],
    linkedMedicationIds: ['clozapine', 'piperacillin-tazobactam', 'vancomycin', 'prednisolone'],
  },
  {
    id: 'platelets',
    name: 'Platelets',
    shortCode: 'Plt',
    panel: 'fbc',
    unit: '×10⁹/L',
    normalRangeText: '150 – 400 ×10⁹/L',
    rangeScale: { min: 0, criticalLow: 50, low: 150, high: 400, criticalHigh: 1000, max: 1100 },
    criticalNote: '< 50 ×10⁹/L = High bleed risk (HOLD anticoagulants!); < 20 = Spontaneous haemorrhage risk',
    whatItMeasures:
      'Tiny cell fragments that form the primary haemostatic plug whenever a blood vessel is injured — essential to check before administering anticoagulants, performing procedures, or removing epidurals.',
    deeperPhysiology:
      'Produced by bone marrow megakaryocytes with a 7–10 day lifespan; ~1/3 are stored in the spleen. Beware Heparin-Induced Thrombocytopenia (HIT): antibodies activate platelets, causing platelet count to halve while paradoxically creating massive dangerous blood clots!',
    high: {
      term: 'Thrombocytosis',
      commonCauses: [
        'Reactive (most common): infection, inflammation, iron deficiency anaemia, post-surgery, post-splenectomy',
        'Primary myeloproliferative disorder (Essential Thrombocythaemia — often > 600–1000)',
      ],
      clinicalSigns: ['Usually asymptomatic; extreme levels (> 1000) cause both clotting AND paradoxical bleeding (acquired von Willebrand).'],
      careChanges: ['Ensure standard VTE prophylaxis is charted if immobile; reactive thrombocytosis resolves when underlying iron deficiency/infection is treated.'],
      escalationTrigger: 'Escalate if Plt > 800–1000 ×10⁹/L or new neurological/thrombotic symptoms.',
    },
    low: {
      term: 'Thrombocytopenia',
      commonCauses: [
        'Heparin-Induced Thrombocytopenia (HIT — typically 5–10 days after starting UFH or Clexane!)',
        'Severe sepsis / Disseminated Intravascular Coagulation (DIC)',
        'Medications: sodium valproate, chemotherapy, alcohol, linezolid, vancomycin',
        'Liver cirrhosis (splenic sequestration + low thrombopoietin) or immune thrombocytopenia (ITP)',
      ],
      clinicalSigns: [
        'Pinpoint red non-blanching skin spots (petechiae, especially shins), purpura, spontaneous bruising',
        'Bleeding gums, epistaxis, haematuria, oozing cannula sites',
        'CRITICAL: headache, visual changes, or GCS drop = suspected intracranial haemorrhage!',
      ],
      careChanges: [
        'HOLD ANTICOAGULANTS (enoxaparin, heparin, warfarin, DOACs) and NSAIDs if Plt < 50 ×10⁹/L (or sudden > 50% drop) and notify MO immediately!',
        'THINK HIT! If patient is on UFH or Clexane and platelets drop > 50% (even if still 110!), STOP ALL HEPARIN (including heparin saline flushes!) and alert medical team urgently for 4Ts score & HIT antibody test.',
        'BLEEDING PRECAUTIONS (< 50, strict < 20): soft toothbrush, electric razor, NO IM injections, NO rectal meds/temps, apply prolonged firm pressure (5–10 min) after venepuncture, prevent falls and constipation/straining.',
      ],
      escalationTrigger: 'Urgent escalation for Plt < 50 ×10⁹/L (immediate if < 20), ANY sudden > 50% drop on heparin, or ANY signs of bleeding/headache.',
    },
    specimenPearls: [
      'EDTA tube platelet clumping can occasionally cause false "pseudothrombocytopenia" — labs will flag "clumps seen" and request a citrate (blue-top) tube repeat.',
    ],
    linkedMedicationIds: ['heparin-ufh', 'enoxaparin', 'sodium-valproate', 'warfarin', 'apixaban', 'clopidogrel', 'alteplase-tenecteplase'],
  },

  // ================= LFTS / LIVER FUNCTION =================
  {
    id: 'alt',
    name: 'ALT (Alanine Aminotransferase)',
    shortCode: 'ALT',
    panel: 'lfts',
    unit: 'U/L',
    normalRangeText: '< 35 (F) · < 45 (M) U/L',
    rangeScale: { min: 0, low: 0, high: 45, criticalHigh: 500, max: 1200 },
    criticalNote: '> 500–1000 U/L = Acute hepatocellular necrosis (Paracetamol overdose, Ischaemic shock liver, Viral hepatitis)',
    whatItMeasures:
      'An enzyme concentrated almost exclusively inside liver cells — when liver cells are inflamed or destroyed, ALT leaks straight into the bloodstream, making it the most liver-specific injury marker.',
    deeperPhysiology:
      'ALT + AST reflect hepatocellular injury, whereas ALP + GGT reflect biliary obstruction/cholestasis. TRUE synthetic liver function (whether the liver is actually failing) is measured by INR (rising!) and Albumin (falling!).',
    high: {
      term: 'Hepatocellular Injury (Transaminitis)',
      commonCauses: [
        'Drug-induced liver injury (DILI): Paracetamol overdose, amiodarone, dantrolene, sodium valproate, statins, flucloxacillin/Augmentin',
        'Ischaemic hepatitis ("shock liver" — massive spike > 1000 after hypotension/cardiac arrest/sepsis)',
        'Viral hepatitis (Hep A/B/C), alcohol-related liver disease, or fatty liver (MASLD)',
      ],
      clinicalSigns: [
        'Often asymptomatic initially!',
        'Right upper quadrant pain/tenderness, nausea, anorexia, fatigue, dark tea-coloured urine, pale stools, jaundice',
        'Acute liver failure red flags: confusion/drowsiness (encephalopathy), asterixis (liver flap), bruising/bleeding, hypoglycaemia',
      ],
      careChanges: [
        'CHECK SYNTHETIC LIVER FUNCTION IMMEDIATELY: look at INR, Bilirubin, and BGL! Rising INR + high ALT = Acute Liver Failure (critical emergency!).',
        'AUDIT HEPATOTOXIC MEDICATIONS IMMEDIATELY: question/hold Paracetamol (check cumulative 24h dose!), statins, dantrolene, amiodarone, valproate, and notify prescriber.',
        'Monitor neuro obs closely for hepatic encephalopathy (new confusion, reversed sleep-wake cycle, liver flap) and monitor BGLs (failing liver cannot release glycogen!).',
      ],
      escalationTrigger: 'Urgent escalation for ALT > 3–5× upper limit with symptoms, any ALT > 500 U/L, or ANY ALT rise accompanied by rising INR or confusion.',
    },
    low: {
      term: 'Normal / Low ALT',
      commonCauses: ['Healthy liver cells (low ALT is clinically desirable; very low values can occasionally be seen in severe frailty/B6 deficiency).'],
      clinicalSigns: ['No acute clinical signs.'],
      careChanges: ['No intervention required — note that in end-stage cirrhosis ("burnt-out liver"), ALT can actually look normal despite failing liver (check INR, Albumin, Bilirubin!).'],
      escalationTrigger: 'None.',
    },
    specimenPearls: ['Always look at INR and Bilirubin alongside ALT — a patient with ALT 2000 and normal INR is in far less immediate danger than one with ALT 400 and INR 3.2!'],
    linkedMedicationIds: ['paracetamol', 'acetylcysteine', 'dantrolene', 'sodium-valproate', 'amiodarone'],
  },
  {
    id: 'ast',
    name: 'AST (Aspartate Aminotransferase)',
    shortCode: 'AST',
    panel: 'lfts',
    unit: 'U/L',
    normalRangeText: '< 35 (F) · < 40 (M) U/L',
    rangeScale: { min: 0, low: 0, high: 40, criticalHigh: 500, max: 1200 },
    whatItMeasures:
      'An enzyme found in liver cells AND skeletal muscle, heart muscle, and red blood cells — rises in liver injury (especially alcoholic hepatitis where AST is often > 2× ALT) as well as severe muscle breakdown (rhabdomyolysis).',
    deeperPhysiology:
      'An AST:ALT ratio > 2:1 (with elevated GGT) strongly suggests alcohol-related liver injury. Isolated high AST with normal ALT/GGT should trigger a Creatine Kinase (CK) check for muscle injury (e.g., long lie after a fall, seizures, NMS, or statin myopathy).',
    high: {
      term: 'Elevated AST',
      commonCauses: [
        'Alcohol-related hepatitis (classic AST > 2 × ALT)',
        'Paracetamol toxicity, ischaemic hepatitis, hepatotoxic drugs',
        'Non-liver sources: rhabdomyolysis (long lie after fall, severe spasticity/withdrawal, trauma), myocardial infarction, haemolysis',
      ],
      clinicalSigns: ['Depends on source: RUQ pain/jaundice (liver) vs muscle pain/weakness and dark Coca-Cola-coloured urine (rhabdomyolysis!).'],
      careChanges: [
        'Compare AST with ALT and GGT: if AST >> ALT with muscle tenderness or a recent fall/long lie, prompt MO to check CK and protect kidneys from rhabdomyolysis (IV fluids + urine output monitoring!).',
        'If hepatic: review hepatotoxic medications, check INR/Bilirubin, and assess alcohol withdrawal risk (CIWA-Ar / thiamine before glucose!).',
      ],
      escalationTrigger: 'Escalate AST > 5× normal, dark brown urine (rhabdomyolysis), or concurrent rising INR/encephalopathy.',
    },
    low: {
      term: 'Normal / Low AST',
      commonCauses: ['Healthy liver and muscle integrity.'],
      clinicalSigns: ['Normal.'],
      careChanges: ['No care change needed.'],
      escalationTrigger: 'None.',
    },
    specimenPearls: ['Haemolysis inside the blood tube falsely elevates AST because red blood cells contain AST.'],
    linkedMedicationIds: ['paracetamol', 'acetylcysteine', 'dantrolene', 'sodium-valproate', 'amiodarone'],
  },
  {
    id: 'alp',
    name: 'ALP (Alkaline Phosphatase)',
    shortCode: 'ALP',
    panel: 'lfts',
    unit: 'U/L',
    normalRangeText: '30 – 110 U/L',
    rangeScale: { min: 0, low: 30, high: 110, criticalHigh: 400, max: 600 },
    whatItMeasures:
      'An enzyme lining the bile ducts of the liver AND active bone cells — helps distinguish blocked bile flow (cholestasis) from bone turnover/fractures/metastases (check GGT to tell which one!).',
    deeperPhysiology:
      'If ALP and GGT are BOTH elevated → hepatobiliary (bile duct) source. If ALP is elevated with a NORMAL GGT → bone source (healing fracture, Paget’s disease, bone metastases, Vitamin D deficiency) or placenta in late pregnancy.',
    high: {
      term: 'Elevated ALP (Cholestasis or Bone Turnover)',
      commonCauses: [
        'Biliary obstruction (gallstones in common bile duct, pancreatic head mass, stricture) — high ALP + high GGT + high Bilirubin',
        'Cholestatic drug injury (flucloxacillin, amoxicillin-clavulanate/Augmentin, ceftriaxone sludging)',
        'Bone causes (normal GGT): healing fracture, bone metastases, osteomalacia/low Vitamin D, hyperparathyroidism',
      ],
      clinicalSigns: [
        'Cholestasis: jaundice, intense skin itching (pruritus), dark urine, pale chalky stools',
        'CHARCOT’S TRIAD (Ascending Cholangitis emergency!): Fever + RUQ pain + Jaundice!',
      ],
      careChanges: [
        'Assess immediately for ascending cholangitis (fever, rigors, RUQ pain, jaundice, hypotension/confusion = Reynolds’ Pentad) — requires urgent IV antibiotics and ERCP!',
        'Provide skin care and monitor for fat-soluble vitamin deficiencies (Vitamin K deficiency raises INR even without warfarin!).',
      ],
      escalationTrigger: 'Urgent sepsis escalation if high ALP/Bilirubin is accompanied by fever, rigors, or RUQ pain (cholangitis).',
    },
    low: {
      term: 'Low ALP',
      commonCauses: ['Severe malnutrition, zinc/magnesium deficiency, hypothyroidism, or rare hypophosphatasia.'],
      clinicalSigns: ['Reflects underlying nutritional/metabolic state.'],
      careChanges: ['Review nutrition screening and electrolytes (Mg2+/PO4).'],
      escalationTrigger: 'Routine medical review.',
    },
    specimenPearls: ['Always check GGT alongside ALP: high GGT confirms liver/bile duct origin; normal GGT points to bone.'],
    linkedMedicationIds: ['ceftriaxone', 'amiodarone'],
  },
  {
    id: 'bilirubin',
    name: 'Bilirubin (Total)',
    shortCode: 'Bili',
    panel: 'lfts',
    unit: 'µmol/L',
    normalRangeText: '< 20 µmol/L',
    rangeScale: { min: 0, low: 0, high: 20, criticalHigh: 100, max: 200 },
    whatItMeasures:
      'A yellow pigment created when old red blood cells break down and processed by the liver into bile — climbs when red cells rupture rapidly (haemolysis), the liver fails, or bile ducts are blocked.',
    deeperPhysiology:
      'Clinical jaundice (yellowing of sclera/eyes first, then skin) becomes visible once Total Bilirubin exceeds ~35–45 µmol/L. Unconjugated rise suggests haemolysis or harmless Gilbert’s syndrome; conjugated rise suggests liver cell failure or bile duct blockage.',
    high: {
      term: 'Hyperbilirubinaemia / Jaundice',
      commonCauses: [
        'Biliary obstruction (gallstones, malignancy, cholangitis)',
        'Hepatocellular failure / cirrhosis / acute hepatitis / DILI',
        'Haemolysis (red cell destruction, transfusion reaction!)',
        'Benign Gilbert’s syndrome (mild isolated rise ~25–50 during fasting/illness with normal ALT/ALP)',
      ],
      clinicalSigns: [
        'Yellow sclera (icterus) and skin, dark tea/cola-coloured urine, pale stools, intense generalised itching',
        'Fever + RUQ pain + jaundice = Cholangitis emergency!',
      ],
      careChanges: [
        'Check patient’s sclera, urine/stool colour, temperature, and recent blood transfusions (new post-transfusion jaundice + falling Hb = haemolytic transfusion reaction!).',
        'Assess for hepatic encephalopathy (confusion, drowsiness, flapping tremor) and check INR (bleeding risk!).',
        'Review hepatotoxic and renally/biliary-cleared meds (ceftriaxone, dantrolene, paracetamol) with prescriber.',
      ],
      escalationTrigger: 'Urgent escalation for new jaundice with fever/RUQ pain (cholangitis), confusion/encephalopathy, rising INR, or recent blood transfusion.',
    },
    low: {
      term: 'Normal Bilirubin',
      commonCauses: ['Healthy red cell turnover and bile clearance.'],
      clinicalSigns: ['None.'],
      careChanges: ['No action required.'],
      escalationTrigger: 'None.',
    },
    specimenPearls: ['Protect bilirubin specimens (especially neonatal samples) from bright light, which breaks bilirubin down and falsely lowers the result.'],
    linkedMedicationIds: ['paracetamol', 'acetylcysteine', 'dantrolene', 'ceftriaxone'],
  },
  {
    id: 'albumin',
    name: 'Albumin',
    shortCode: 'Alb',
    panel: 'lfts',
    unit: 'g/L',
    normalRangeText: '35 – 50 g/L',
    rangeScale: { min: 10, criticalLow: 20, low: 35, high: 50, max: 60 },
    whatItMeasures:
      'The major protein made by the liver that keeps fluid inside blood vessels (oncotic pressure) and carries highly protein-bound medications (like phenytoin, valproate, warfarin) and calcium.',
    deeperPhysiology:
      'Albumin has a long ~20-day half-life, so it drops slowly in chronic liver failure/malnutrition, OR drops rapidly during acute inflammation/sepsis (negative acute phase reactant — capillary leak lets albumin escape into tissues).',
    high: {
      term: 'Hyperalbuminaemia',
      commonCauses: ['Dehydration / haemoconcentration (virtually never caused by overproduction).'],
      clinicalSigns: ['Dry mucous membranes, concentrated urine, thirst, postural hypotension.'],
      careChanges: ['Assess hydration status and encourage oral fluids / review IV fluid chart.'],
      escalationTrigger: 'Escalate only if accompanied by haemodynamic instability or severe hypernatraemia/AKI.',
    },
    low: {
      term: 'Hypoalbuminaemia',
      commonCauses: [
        'Acute inflammation / sepsis / major surgery / burns (capillary leak)',
        'Chronic liver disease / cirrhosis (reduced hepatic synthesis)',
        'Nephrotic syndrome (heavy protein loss in urine) or severe malnutrition / frailty',
      ],
      clinicalSigns: [
        'Peripheral pitting oedema, ascites, pleural effusions (fluid leaks out of vessels due to low oncotic pressure!)',
        'Delayed wound healing and high pressure injury risk',
      ],
      careChanges: [
        'DRUG TOXICITY PEARL: Low albumin leaves MORE UNBOUND (ACTIVE/TOXIC) drug circulating for highly protein-bound drugs like Phenytoin, Sodium Valproate, and Warfarin — watch closely for toxicity even when total drug levels look "normal"!',
        'Use CORRECTED CALCIUM rather than raw total calcium whenever albumin is low!',
        'Prioritise pressure injury prevention (turn charts, pressure-relieving mattress), skin integrity monitoring for weeping oedema, and early dietitian/nutrition referral.',
      ],
      escalationTrigger: 'Escalate Albumin < 20 g/L with worsening anasarca/pleural effusion, wound dehiscence, or signs of phenytoin/valproate toxicity.',
    },
    specimenPearls: ['Always check Corrected Calcium when Albumin < 35 g/L, and request Free Phenytoin (or Winter-Tozer correction) in hypoalbuminaemic neuro patients.'],
    linkedMedicationIds: ['phenytoin', 'sodium-valproate', 'warfarin'],
  },

  // ================= COAGULATION PROFILE =================
  {
    id: 'inr',
    name: 'INR (International Normalised Ratio)',
    shortCode: 'INR',
    panel: 'coags',
    unit: 'ratio',
    normalRangeText: '0.8 – 1.2 (Warfarin target 2.0–3.0)',
    rangeScale: { min: 0.5, low: 0.8, high: 1.2, criticalHigh: 4.5, max: 8.0 },
    criticalNote: 'INR > 4.5 (or ANY active bleed with elevated INR) = Hold Warfarin & escalate urgently!',
    whatItMeasures:
      'Measures how long blood takes to clot via the extrinsic pathway (Prothrombin Time) — used both to dose Warfarin safely and to gauge whether a sick liver can still manufacture clotting factors.',
    deeperPhysiology:
      'Directly reflects Vitamin K-dependent Factors VII, X, II (plus V). Remember: INR does NOT reliably measure DOACs (apixaban, rivaroxaban, dabigatran) or enoxaparin — a normal INR does not rule out life-threatening DOAC bleeding!',
    high: {
      term: 'Supratherapeutic INR / Coagulopathy',
      commonCauses: [
        'Warfarin excess or drug interaction (newly started metronidazole, amiodarone, Bactrim, macrolides, fluconazole!)',
        'Acute or chronic liver failure (impaired synthesis of clotting factors)',
        'Vitamin K deficiency (malnutrition, biliary obstruction, prolonged NBM/broad-spectrum antibiotics)',
        'Disseminated Intravascular Coagulation (DIC) or massive transfusion dilution',
      ],
      clinicalSigns: [
        'Easy bruising, bleeding gums, epistaxis, haematuria, oozing IV sites, dark tarry stools (melaena)',
        'CRITICAL: headache, vomiting, confusion, or focal weakness after even a minor head knock = suspected intracranial haemorrhage!',
      ],
      careChanges: [
        'HOLD WARFARIN IMMEDIATELY if INR is above target (especially > 3.5–4.5) and notify MO — do NOT give evening dose until reviewed!',
        'Assess head-to-toe for occult/overt bleeding, check baseline Hb and vitals, enforce strict FALLS PRECAUTIONS, and avoid IM injections or unnecessary venepuncture.',
        'Anticipate reversal per Australian Thrombosis & Haemostasis (THANZ) guidelines: INR 4.5–10 with NO bleeding → hold warfarin ± low-dose oral Vitamin K (1–2 mg); MAJOR BLEEDING at any elevated INR → urgent IV Vitamin K (5–10 mg) + Prothrombinex-VF (4-factor PCC) ± FFP!',
        'If patient is NOT on warfarin: a rising INR signals acute liver failure or DIC — check LFTs, Platelets, Fibrinogen, and neuro status immediately!',
      ],
      escalationTrigger: 'Immediate escalation for INR > 4.5, ANY active bleeding/head strike while anticoagulated, or new INR > 1.5 in a patient NOT on warfarin.',
    },
    low: {
      term: 'Subtherapeutic INR (in Warfarinised Patients)',
      commonCauses: [
        'Missed warfarin doses or sudden high Vitamin K food intake (binge on leafy greens/supplements)',
        'Enzyme-inducing medications (phenytoin, carbamazepine, rifampicin)',
      ],
      clinicalSigns: ['Risk of blood clots: stroke signs (FAST), unilateral leg swelling/pain (DVT), sudden dyspnoea/chest pain (PE), or prosthetic valve thrombosis!'],
      careChanges: [
        'Notify medical team promptly (especially URGENT for patients with MECHANICAL HEART VALVES — they may require bridging enoxaparin/heparin until INR returns to therapeutic range!).',
        'Review adherence, diet consistency, and new medications.',
      ],
      escalationTrigger: 'Prompt escalation for INR < 2.0 in a patient with a mechanical heart valve or recent acute VTE.',
    },
    specimenPearls: [
      'Blue-top (citrate) tubes MUST be filled accurately to the exact fill line — underfilling leaves excess citrate anticoagulant and causes a falsely high INR!',
    ],
    linkedMedicationIds: ['warfarin', 'metronidazole', 'amiodarone', 'paracetamol', 'acetylcysteine', 'alteplase-tenecteplase'],
  },
  {
    id: 'aptt',
    name: 'aPTT (Activated Partial Thromboplastin Time)',
    shortCode: 'aPTT',
    panel: 'coags',
    unit: 'seconds',
    normalRangeText: '25 – 38 s (UFH target ~60–85 s)',
    rangeScale: { min: 15, low: 25, high: 38, criticalHigh: 100, max: 150 },
    criticalNote: 'aPTT > 100 s on IV Heparin = High haemorrhage risk (pause infusion per nomogram & notify MO)',
    whatItMeasures:
      'Measures clotting time via the intrinsic pathway — the primary blood test used every 6 hours to titrate IV Unfractionated Heparin (UFH) infusions safely.',
    deeperPhysiology:
      'Assesses Factors XII, XI, IX, VIII, X, V, II, and fibrinogen. Also prolonged in haemophilia A/B, DIC, severe liver failure, and Lupus Anticoagulant (which paradoxically causes clotting rather than bleeding!).',
    high: {
      term: 'Prolonged aPTT',
      commonCauses: [
        'IV Unfractionated Heparin (UFH) therapy (expected when therapeutic; dangerous if supratherapeutic!)',
        'HEPARIN SAMPLE CONTAMINATION (blood drawn from a heparin-locked central line or same arm as UFH infusion!)',
        'Severe liver disease, DIC, dabigatran (Pradaxa), haemophilia, or Lupus Anticoagulant',
      ],
      clinicalSigns: ['Oozing cannula/wound sites, bruising, haematuria, melaena, retroperitoneal flank pain, tachycardia/hypotension.'],
      careChanges: [
        'On IV UFH infusion: follow hospital Heparin Nomogram strictly (typically HOLD infusion for 30–60 min and reduce rate if supratherapeutic; notify MO urgently if > 100 s or any bleeding — anticipate IV Protamine sulfate!).',
        'If patient is NOT on heparin (or result is inexplicably > 150 s with no bleeding): check whether the blood was drawn from a heparinised CVC/arterial line — redraw via clean peripheral venepuncture!',
      ],
      escalationTrigger: 'Immediate escalation for aPTT > 100 s, ANY active bleeding on heparin, or unexplained prolonged aPTT prior to surgery/epidural.',
    },
    low: {
      term: 'Shortened / Subtherapeutic aPTT',
      commonCauses: ['Subtherapeutic IV heparin dose', 'Acute inflammatory/prothrombotic state (high Factor VIII)'],
      clinicalSigns: ['Ongoing risk of clot extension (DVT/PE/ACS) if on UFH infusion.'],
      careChanges: ['Follow hospital Heparin Nomogram (often involves a small re-bolus and rate increase verified by two nurses) and recheck aPTT in 6 hours.'],
      escalationTrigger: 'Prompt nomogram adjustment / MO review if repeatedly subtherapeutic.',
    },
    specimenPearls: [
      'NEVER draw aPTT from the same limb or lumen infusing heparin — even microscopic trace heparin ruins the result!',
    ],
    linkedMedicationIds: ['heparin-ufh', 'alteplase-tenecteplase'],
  },
  {
    id: 'fibrinogen',
    name: 'Fibrinogen',
    shortCode: 'Fib',
    panel: 'coags',
    unit: 'g/L',
    normalRangeText: '2.0 – 4.0 g/L',
    rangeScale: { min: 0, criticalLow: 1.0, low: 2.0, high: 4.0, max: 8.0 },
    criticalNote: '< 1.0–1.5 g/L in bleeding/trauma/PPH = Critical clot failure (anticipate Cryoprecipitate!)',
    whatItMeasures:
      'The soluble protein converted into fibrin strands that glue a blood clot together — the FIRST clotting factor to run out during massive haemorrhage, postpartum bleeding, or DIC.',
    deeperPhysiology:
      'Synthesised by the liver and acts as a positive acute-phase reactant (rises naturally during pregnancy to 4–6 g/L and in inflammation). Therefore, a "normal-looking" fibrinogen of 2.0 g/L in a bleeding pregnant/PPH patient is actually dangerously low!',
    high: {
      term: 'Elevated Fibrinogen',
      commonCauses: ['Normal late pregnancy', 'Acute infection, inflammation, trauma, malignancy, smoking'],
      clinicalSigns: ['Part of acute inflammatory response; contributes modestly to thrombotic risk.'],
      careChanges: ['Ensure standard VTE prophylaxis is maintained when clinically safe.'],
      escalationTrigger: 'No acute escalation required.',
    },
    low: {
      term: 'Hypofibrinogenaemia / Consumptive Coagulopathy',
      commonCauses: [
        'Massive haemorrhage (trauma, major surgery, postpartum haemorrhage — PPH!)',
        'Disseminated Intravascular Coagulation (DIC — severe sepsis, amniotic fluid embolism)',
        'Thrombolytic therapy (alteplase/tenecteplase) or severe end-stage liver failure',
      ],
      clinicalSigns: ['Diffuse microvascular oozing from IV cannulas, gums, wounds, catheters; non-clotting frank haemorrhage.'],
      careChanges: [
        'Activate / support Massive Transfusion Protocol (MTP) if actively bleeding!',
        'Anticipate CRYOPRECIPITATE or Fibrinogen Concentrate (Riastap) — standard FFP does NOT supply enough concentrated fibrinogen quickly when levels fall < 1.5–2.0 g/L!',
        'Keep patient WARM (hypothermia disables clotting enzymes!), check ionised Calcium (citrate in blood bags drops Ca2+!), and check Platelets/INR/Hb.',
      ],
      escalationTrigger: 'Immediate emergency escalation for Fibrinogen < 1.5 g/L (< 2.0 g/L in PPH) or diffuse oozing/DIC.',
    },
    specimenPearls: ['In obstetric bleeding (PPH), fibrinogen < 2.0 g/L is the strongest predictor of progression to catastrophic haemorrhage.'],
    linkedMedicationIds: ['alteplase-tenecteplase', 'tranexamic-acid'],
  },
  {
    id: 'ddimer',
    name: 'D-dimer',
    shortCode: 'D-dimer',
    panel: 'coags',
    unit: 'mg/L FEU',
    normalRangeText: '< 0.50 mg/L (or age × 0.01 if > 50 yrs)',
    rangeScale: { min: 0, low: 0, high: 0.5, criticalHigh: 4.0, max: 6.0 },
    whatItMeasures:
      'A breakdown fragment released whenever the body dissolves a fibrin blood clot — highly sensitive to RULE OUT DVT/PE in low-risk patients, but very non-specific when elevated.',
    deeperPhysiology:
      'Think of D-dimer as a "smoke detector": a NEGATIVE D-dimer in a low-probability patient (Wells score) safely rules out VTE, whereas a POSITIVE D-dimer does NOT prove a clot because surgery, infection, pregnancy, trauma, cancer, and old age all raise it!',
    high: {
      term: 'Elevated D-dimer',
      commonCauses: [
        'Venous Thromboembolism (DVT or Pulmonary Embolism — PE) or aortic dissection',
        'Non-clot causes (VERY common in hospital!): recent surgery/trauma, sepsis/infection, malignancy, pregnancy, DIC, older age',
      ],
      clinicalSigns: [
        'Assess for PE: sudden dyspnoea, pleuritic chest pain, tachycardia, hypoxia, haemoptysis, syncope',
        'Assess for DVT: unilateral calf/thigh swelling, warmth, redness, tenderness',
      ],
      careChanges: [
        'Perform focused cardiorespiratory & leg assessment immediately (SpO2, RR, HR, BP, calf circumference comparison).',
        'Prepare patient for definitive imaging (CT Pulmonary Angiogram [CTPA] — check eGFR & contrast allergy! — or lower limb Doppler ultrasound).',
        'If high clinical suspicion for PE with hypoxia/tachycardia, apply oxygen, escalate immediately, and anticipate empiric therapeutic anticoagulation (enoxaparin/UFH) even before imaging.',
      ],
      escalationTrigger: 'Immediate escalation if elevated D-dimer is accompanied by hypoxia, tachycardia, chest pain, syncope, or hypotension (suspected PE).',
    },
    low: {
      term: 'Negative / Normal D-dimer',
      commonCauses: ['Absence of active significant fibrin breakdown.'],
      clinicalSigns: ['Helps safely exclude DVT/PE when pre-test probability (Wells score) is low.'],
      careChanges: ['Reassuring in low-risk workups; note that high-probability PE patients bypass D-dimer and go straight to CTPA.'],
      escalationTrigger: 'None (unless clinical suspicion for PE remains high).',
    },
    specimenPearls: ['Remember age-adjusted cut-off for patients > 50 years: Age × 0.01 mg/L FEU (e.g., for an 80-year-old, < 0.80 mg/L is negative!).'],
    linkedMedicationIds: ['enoxaparin', 'apixaban', 'heparin-ufh', 'warfarin'],
  },
]
