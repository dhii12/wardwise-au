import type { Medication } from '../../types/clinical'

export const MED_SURG_MEDICATIONS: Medication[] = [
  {
    id: 'furosemide',
    genericName: 'Furosemide',
    brandNamesAU: ['Lasix', 'Urex'],
    drugClass: 'Loop Diuretic',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['PO', 'IV'],
    plainEnglishSummary:
      'A potent "water tablet" that pushes the kidneys to excrete excess sodium and water quickly, relieving fluid overload in heart failure, pulmonary oedema, or peripheral oedema.',
    indications: [
      'Acute pulmonary oedema and congestive cardiac failure (CCF)',
      'Fluid overload in renal impairment or cirrhosis',
      'Refractory hypertension (adjunct)',
    ],
    preAdminChecks: [
      'Check blood pressure — hold and notify medical team if hypotensive (typically SBP < 90–100 mmHg or symptomatic).',
      'Check latest UEC: look specifically at Potassium (K+), Sodium (Na+), Creatinine, and eGFR.',
      'Review strict fluid balance chart (FBC) and daily weight trend.',
      'Check timing: avoid giving late afternoon/evening doses if possible to prevent nocturia and falls.',
    ],
    nursingConsiderations: [
      'Monitor hourly urine output in acute IV therapy and weigh patient daily at the same time.',
      'Potassium-wasting: patients often require oral K+ supplements (e.g., Span-K) or a K+-sparing diuretic.',
      'Assess for postural hypotension and dizziness — enforce falls precautions, especially in older adults.',
      'Watch for gout flares (reduces uric acid excretion) and mild increases in blood glucose.',
    ],
    redFlagAdverseEffects: [
      'Severe hypokalaemia (arrhythmias, muscle cramps, digoxin toxicity if co-prescribed)',
      'Pre-renal acute kidney injury (rising creatinine/urea from over-diuresis)',
      'Ototoxicity (tinnitus or hearing loss) — especially with rapid high-dose IV boluses or concurrent aminoglycosides',
    ],
    linkedLabIds: ['potassium', 'sodium', 'creatinine', 'egfr', 'urea', 'magnesium'],
    deepDive: {
      mechanismOfAction:
        'Inhibits the Na+-K+-2Cl- cotransporter in the thick ascending limb of the loop of Henle, preventing sodium, chloride, potassium, calcium, and magnesium reabsorption and promoting rapid osmotic diuresis.',
      pharmacokinetics:
        'IV onset within 5 minutes (peak 30 min); PO onset 30–60 minutes (duration ~6 hours). Bioavailability varies widely (10–90%) and decreases when gut wall oedema is present in decompensated heart failure.',
      keyInteractions: [
        'Digoxin: furosemide-induced hypokalaemia and hypomagnesaemia markedly increase risk of digoxin toxicity.',
        'NSAIDs (ibuprofen, ketorolac): blunt diuretic response and precipitate AKI ("Triple Whammy" with ACEi/ARB).',
        'Aminoglycosides (gentamicin) & vancomycin: additive ototoxicity and nephrotoxicity.',
        'Lithium: reduces renal clearance of lithium, risking lithium toxicity.',
      ],
      administrationPearls: [
        'Administer IV doses slowly (max 4 mg/min for large doses per AIDH guidance) to reduce ototoxicity risk.',
        'Protect infusion bags from light if running continuous infusions; check line compatibility (acidic solutions precipitate furosemide).',
      ],
    },
  },
  {
    id: 'metoprolol',
    genericName: 'Metoprolol',
    brandNamesAU: ['Betaloc', 'Minax', 'Toprol-XL'],
    drugClass: 'Cardioselective Beta-1 Blocker',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['PO (IR tartrate / CR succinate)', 'IV'],
    plainEnglishSummary:
      'Slows the heart rate and reduces the force of contraction, lowering myocardial oxygen demand, controlling fast rhythms like AF, and reducing blood pressure.',
    indications: [
      'Atrial fibrillation (rate control) and supraventricular tachyarrhythmias',
      'Ischaemic heart disease / post-myocardial infarction secondary prevention',
      'Chronic heart failure (controlled-release succinate formulation)',
      'Hypertension and migraine prophylaxis',
    ],
    preAdminChecks: [
      'Measure apical/radial heart rate and blood pressure immediately before administration — hold and escalate if HR < 50–60 bpm or SBP < 90–100 mmHg (follow charted parameters).',
      'Verify exact formulation: Metoprolol tartrate (IR, usually BD) is NOT interchangeable dose-for-dose with Metoprolol succinate (CR, usually once daily).',
      'Check for acute decompensated heart failure (new bibasal crackles, worsening dyspnoea) or severe asthma/bronchospasm.',
    ],
    nursingConsiderations: [
      'In diabetic patients, beta-blockers mask classic sympathetic signs of hypoglycaemia (tachycardia, tremor); sweating usually persists — monitor BGLs proactively.',
      'Never abruptly cease long-term beta-blockers (risk of rebound tachycardia, angina, or MI).',
      'Educate patients about fatigue, cold extremities, and rising slowly from bed to avoid orthostatic dizziness.',
    ],
    redFlagAdverseEffects: [
      'Symptomatic bradycardia, high-grade AV heart block, or profound hypotension',
      'Worsening acute pulmonary oedema or cardiogenic shock',
      'Bronchospasm in patients with reactive airways (selectivity is lost at higher doses)',
    ],
    reversalAgent: 'Atropine (bradycardia); IV Glucagon or high-dose insulin euglycaemic therapy for severe beta-blocker toxicity',
    linkedLabIds: ['bgl', 'potassium'],
    deepDive: {
      mechanismOfAction:
        'Competitively blocks beta-1 adrenergic receptors on cardiac myocytes and the SA/AV nodes, decreasing cAMP, slowing AV nodal conduction, and lowering heart rate, contractility, and renin release.',
      pharmacokinetics:
        'Hepatically metabolised predominantly via CYP2D6 (genetic polymorphism causes variable response). Tartrate half-life ~3–4 hours; succinate provides steady 24-hour release.',
      keyInteractions: [
        'Non-dihydropyridine CCBs (verapamil, diltiazem) or digoxin: additive AV nodal block and severe bradycardia.',
        'Clonidine: abrupt clonidine withdrawal while on beta-blockers causes severe rebound hypertension.',
        'Amiodarone: increased risk of sinus bradycardia and AV conduction delay.',
      ],
      administrationPearls: [
        'Give immediate-release tartrate consistently with food to improve absorption stability.',
        'Controlled-release succinate (Toprol-XL) may be halved along the score line but must NOT be crushed or chewed.',
      ],
    },
  },
  {
    id: 'ramipril',
    genericName: 'Ramipril',
    brandNamesAU: ['Tritace', 'Ramace'],
    drugClass: 'ACE Inhibitor',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'clinical-mh'],
    routes: ['PO'],
    plainEnglishSummary:
      'Relaxes blood vessels and eases workload on the heart and kidneys by blocking the renin-angiotensin system; cornerstone therapy for hypertension, heart failure, and diabetic kidney protection.',
    indications: [
      'Hypertension',
      'Heart failure with reduced ejection fraction (HFrEF) and post-MI remodelling',
      'Diabetic nephropathy / proteinuria reduction',
    ],
    preAdminChecks: [
      'Check blood pressure — hold if hypotensive or if patient is acutely volume depleted (sepsis, severe vomiting/diarrhoea).',
      'Review UEC: check Potassium (K+) and Creatinine/eGFR trend (especially 1–2 weeks after initiation or dose increase).',
      'Verify pregnancy status in patients of childbearing potential (teratogenic — strictly contraindicated in pregnancy).',
      'Check allergy history for prior ACE inhibitor-induced angioedema.',
    ],
    nursingConsiderations: [
      'Teach "Sick Day Rules" for community/discharge: temporarily hold ACEi during severe gastroenteritis or dehydration to prevent AKI.',
      'First-dose hypotension is common — consider administering the first dose at night or monitor BP closely afterwards.',
      'Persistent dry, tickly cough is a classic harmless but annoying side effect (often switched to an ARB like candesartan or irbesartan).',
    ],
    redFlagAdverseEffects: [
      'Angioedema (swelling of lips, tongue, face, or airway) — medical emergency, can occur even after years of therapy!',
      'Hyperkalaemia (K+ > 5.5 mmol/L)',
      'Acute kidney injury (creatinine rise > 30% from baseline, especially with bilateral renal artery stenosis)',
    ],
    linkedLabIds: ['potassium', 'creatinine', 'egfr', 'sodium'],
    deepDive: {
      mechanismOfAction:
        'Inhibits angiotensin-converting enzyme (ACE), reducing angiotensin II formation (vasodilation, lower aldosterone) and decreasing bradykinin breakdown (contributes to vasodilation, cough, and angioedema).',
      pharmacokinetics:
        'Prodrug converted in the liver to active ramiprilat; renally excreted with long terminal half-life allowing once-daily dosing.',
      keyInteractions: [
        'The "Triple Whammy": ACEi/ARB + Diuretic + NSAID severely drops glomerular filtration pressure and triggers AKI.',
        'Potassium supplements, spironolactone, or trimethoprim: high risk of severe hyperkalaemia.',
        'Sacubitril/valsartan (Entresto): MUST observe a strict 36-hour washout window due to life-threatening angioedema risk.',
      ],
      administrationPearls: [
        'Capsules can be opened and sprinkled onto a small amount of apple sauce or water if swallowing difficulties exist (confirm local swallowing protocol).',
      ],
    },
  },
  {
    id: 'amlodipine',
    genericName: 'Amlodipine',
    brandNamesAU: ['Norvasc', 'Amlo'],
    drugClass: 'Dihydropyridine Calcium Channel Blocker (CCB)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'clinical-mh'],
    routes: ['PO'],
    plainEnglishSummary:
      'Relaxes smooth muscle in peripheral arteries to smoothly lower blood pressure and improve coronary blood flow without significantly slowing the heart rate.',
    indications: ['Hypertension', 'Chronic stable angina and vasospastic angina'],
    preAdminChecks: [
      'Check blood pressure prior to administration and review charted systolic hold parameters.',
      'Assess ankles/shins for peripheral oedema (distinguish CCB-induced vasodilatory oedema from true fluid overload/CCF).',
    ],
    nursingConsiderations: [
      'Does NOT require holding for mild bradycardia (unlike diltiazem/verapamil or beta-blockers) because it acts mainly on blood vessels rather than the AV node.',
      'Ankle swelling is dose-dependent and does NOT respond well to loop diuretics — notify prescriber rather than chasing with extra diuretics.',
      'Warn patients about flushing, mild headache, or dizziness when starting therapy.',
    ],
    redFlagAdverseEffects: [
      'Severe hypotension with reflex tachycardia (in overdose or severe aortic stenosis)',
      'Marked peripheral oedema or gingival hyperplasia (rare, chronic use)',
    ],
    linkedLabIds: ['creatinine'],
    deepDive: {
      mechanismOfAction:
        'Selectively blocks L-type voltage-gated calcium channels in vascular smooth muscle, causing peripheral arterial vasodilation and reduced systemic vascular resistance.',
      pharmacokinetics:
        'Slow absorption (peak 6–12 h) and very long half-life (35–50 h), giving smooth 24-hour BP control and meaning dose changes take 1–2 weeks to show full effect.',
      keyInteractions: [
        'Simvastatin: amlodipine inhibits CYP3A4 — simvastatin dose should be capped at 20 mg daily to prevent myopathy/rhabdomyolysis.',
        'Other antihypertensives / nitrates: additive hypotension.',
      ],
      administrationPearls: ['Can be taken with or without food, at the same time each day.'],
    },
  },
  {
    id: 'digoxin',
    genericName: 'Digoxin',
    brandNamesAU: ['Sigmaxin', 'Lanoxin'],
    drugClass: 'Cardiac Glycoside',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['PO', 'IV'],
    plainEnglishSummary:
      'Slows ventricular heart rate in atrial fibrillation and modestly strengthens cardiac contraction; has a very narrow therapeutic window where toxicity can develop silently.',
    indications: [
      'Rate control in atrial fibrillation (especially sedentary patients or alongside heart failure)',
      'Refractory symptomatic heart failure (HFrEF)',
    ],
    preAdminChecks: [
      'Count APICAL pulse for a full 60 seconds — hold and escalate if < 60 bpm (or per order) or if new irregular pauses appear.',
      'Check UEC immediately: Hypokalaemia (K+ < 3.5) and Hypomagnesaemia precipitate toxicity even at normal serum digoxin levels!',
      'Check renal function (eGFR/Creatinine) — digoxin is renally cleared and accumulates rapidly in AKI.',
      'Ask patient specifically about nausea, anorexia, confusion, or visual changes (blurred/yellow-green halos).',
    ],
    nursingConsiderations: [
      'Watch elderly patients closely — early digoxin toxicity often presents subtly as confusion, loss of appetite, or nausea before arrhythmias appear.',
      'If checking serum digoxin level, draw blood at least 6–8 hours post-dose (ideally trough just before next dose) to avoid a falsely high distribution peak.',
      'Double-check strengths carefully: Sigmaxin comes in 62.5 microgram (PG) and 250 microgram tablets!',
    ],
    redFlagAdverseEffects: [
      'Digoxin toxicity: severe bradycardia, AV blocks, bidirectional VT, premature ventricular contractions',
      'Nausea, vomiting, diarrhoea, delirium, and xanthopsia (yellow-green visual halos)',
    ],
    reversalAgent: 'Digoxin-specific antibody fragments (DigiFab)',
    linkedLabIds: ['potassium', 'magnesium', 'calcium', 'creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Inhibits the Na+/K+-ATPase pump on cardiac myocytes (increasing intracellular Ca2+ for positive inotropy) and enhances vagal tone to slow AV node conduction.',
      pharmacokinetics:
        'Renally excreted (60–80% unchanged); half-life 36–48 hours in normal renal function, extending to 4–6 days in severe renal impairment. Target AF/HF trough typically 0.5–0.9 ng/mL (0.6–1.2 nmol/L) in modern practice.',
      keyInteractions: [
        'Loop/thiazide diuretics (furosemide, hydrochlorothiazide): K+ depletion competes less with digoxin binding → toxicity!',
        'Amiodarone, verapamil, clarithromycin, erythromycin: inhibit P-glycoprotein and can double digoxin levels (usually halve digoxin dose).',
      ],
      administrationPearls: [
        'Do not confuse 62.5 microgram tablets with 250 microgram tablets (4× difference). Always write "microgram" in full (ACSQHC rule).',
      ],
    },
  },
  {
    id: 'amiodarone',
    genericName: 'Amiodarone',
    brandNamesAU: ['Cordarone X', 'Aratac'],
    drugClass: 'Class III Antiarrhythmic',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['IV (loading/infusion)', 'PO'],
    plainEnglishSummary:
      'A powerful broad-spectrum rhythm stabiliser used for serious ventricular and atrial arrhythmias when other drugs fail or cardiac function is poor.',
    indications: [
      'Life-threatening ventricular tachycardia (VT) / VF resuscitation',
      'Atrial fibrillation rhythm or rate control (especially in structural heart disease)',
    ],
    preAdminChecks: [
      'Check 12-lead ECG / telemetry for baseline HR, PR interval, and QTc prolongation.',
      'Check Potassium (K+) and Magnesium (Mg2+) — correct electrolytes to minimise arrhythmia risk.',
      'For IV infusions: verify dedicated central venous access (preferred for concentrations > 2 mg/mL) and confirm dilution ONLY in 5% Glucose (precipitates in normal saline!).',
    ],
    nursingConsiderations: [
      'Monitor continuous ECG and frequent BP during IV loading — IV solvent can cause hypotension and bradycardia.',
      'Inspect peripheral IV site frequently if no CVC available — amiodarone is a severe vesicant causing chemical phlebitis/extravasation injury.',
      'Long-term oral therapy requires baseline and periodic LFTs, TFTs (TSH), chest X-ray/respiratory review, and eye checks; counsel strict sun protection (photosensitivity / blue-grey skin discolouration).',
    ],
    redFlagAdverseEffects: [
      'Pulmonary fibrosis / interstitial pneumonitis (new dry cough, progressive dyspnoea — potentially fatal)',
      'Hypo- or hyperthyroidism (high iodine content) and hepatotoxicity',
      'Severe bradycardia, AV block, and severe extravasation tissue necrosis',
    ],
    linkedLabIds: ['tsh', 'alt', 'ast', 'potassium', 'magnesium', 'inr'],
    deepDive: {
      mechanismOfAction:
        'Blocks potassium channels (prolonging action potential duration and refractory period) alongside sodium, calcium, and beta-adrenergic blockade.',
      pharmacokinetics:
        'Extremely lipophilic with massive volume of distribution and terminal half-life of 25–100 days — side effects and drug interactions persist for months after stopping.',
      keyInteractions: [
        'Warfarin: strongly inhibits CYP2C9 — doubles INR; warfarin dose typically needs 30–50% reduction.',
        'Digoxin & simvastatin: markedly raises plasma levels.',
        'QT-prolonging drugs (haloperidol, ondansetron, macrolides): additive QTc prolongation.',
      ],
      administrationPearls: [
        'Dilute IV amiodarone in 5% glucose ONLY and use an inline 0.22-micron filter where required by hospital protocol.',
      ],
    },
  },
  {
    id: 'gtn',
    genericName: 'Glyceryl Trinitrate (GTN)',
    brandNamesAU: ['Nitrolingual', 'Anginine', 'Transiderm-Nitro', 'Nitro-Dur'],
    drugClass: 'Organic Nitrate (Vasodilator)',
    schedule: 'S3',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu', 'spinal'],
    routes: ['SL Spray/Tablet', 'Transdermal Patch', 'IV Infusion'],
    plainEnglishSummary:
      'Rapidly widens veins and coronary arteries to relieve chest pain (angina), offload pulmonary oedema, or rapidly lower severe acute blood pressure spikes (such as autonomic dysreflexia in spinal patients).',
    indications: [
      'Acute angina pectoris and acute coronary syndromes (ACS)',
      'Acute pulmonary oedema / hypertensive emergencies',
      'Acute hypertension during Autonomic Dysreflexia in spinal cord injury (patch/paste)',
    ],
    preAdminChecks: [
      'Check blood pressure BEFORE every dose — hold if SBP < 90–100 mmHg or suspected right ventricular MI.',
      'CRITICAL SAFETY CHECK: Ask whether the patient has taken PDE-5 inhibitors (sildenafil/Viagra, tadalafil/Cialis, vardenafil) in the last 24–48 hours — strictly contraindicated due to fatal hypotension!',
      'Ensure the patient is sitting or lying down before sublingual spray/tablet.',
    ],
    nursingConsiderations: [
      'For transdermal patches: ALWAYS remove the old patch before applying a new one, rotate sites, and enforce a 10–12 hour nitrate-free period overnight to prevent nitrate tolerance.',
      'Wear gloves when handling GTN patches or ointment to avoid absorbing a throbbing "nitrate headache" yourself.',
      'In Autonomic Dysreflexia (spinal injury), GTN patch/ointment is preferred over long-acting oral meds because it can be wiped/peeled off immediately once the trigger (e.g. blocked catheter) resolves and BP drops.',
    ],
    redFlagAdverseEffects: [
      'Profound hypotension, syncope, and reflex tachycardia',
      'Severe throbbing headache (common vasodilatory effect; can give paracetamol)',
      'Methemoglobinemia (rare, high-dose prolonged IV infusions)',
    ],
    linkedLabIds: ['troponin'],
    deepDive: {
      mechanismOfAction:
        'Converted to nitric oxide (NO) in vascular smooth muscle, activating guanylyl cyclase → increased cGMP → relaxation of venous capacitance vessels (reducing preload) and coronary arteries.',
      pharmacokinetics:
        'Sublingual onset 1–3 minutes, duration 20–30 minutes. Undergoes extensive first-pass hepatic metabolism (hence never swallowed).',
      keyInteractions: [
        'PDE-5 inhibitors (sildenafil, tadalafil): catastrophic synergistic vasodilation and cardiovascular collapse.',
        'Antihypertensives & alcohol: enhanced orthostatic hypotension.',
      ],
      administrationPearls: [
        'Anginine sublingual tablets degrade rapidly once opened (discard 3 months after opening bottle); Nitrolingual spray is far more stable.',
        'Remove aluminium-backed patches before MRI or defibrillation (burn/arcing hazard).',
      ],
    },
  },
  {
    id: 'enoxaparin',
    genericName: 'Enoxaparin',
    brandNamesAU: ['Clexane'],
    drugClass: 'Low Molecular Weight Heparin (LMWH)',
    schedule: 'S4',
    apinch: 'Heparin & Anticoagulants',
    highAlert: true,
    commonality: 'common',
    settings: ['med-surg', 'spinal', 'neuro', 'acute-icu'],
    routes: ['Subcut'],
    plainEnglishSummary:
      'A pre-filled subcutaneous blood thinner used daily in hospital either at low dose to prevent DVTs/PEs or at weight-based higher doses to treat active blood clots and acute coronary syndromes.',
    indications: [
      'Venous thromboembolism (VTE) prophylaxis in medical, surgical, and spinal rehab patients',
      'Treatment of acute DVT, pulmonary embolism (PE), and NSTEMI/ACS',
    ],
    preAdminChecks: [
      'Verify indication & dose carefully: prophylactic (typically 40 mg daily) vs therapeutic (1 mg/kg BD or 1.5 mg/kg daily) — check patient’s actual weight!',
      'Check renal function (CrCl / eGFR): if CrCl < 30 mL/min, enoxaparin accumulates dangerously and dose MUST be reduced or switched to unfractionated heparin.',
      'Check FBC (Haemoglobin & Platelets — hold & escalate if Plt < 50 ×10⁹/L or sudden > 50% drop suggesting HIT).',
      'Check for active bleeding, upcoming surgery/lumbar puncture, or an in-situ epidural catheter (strict timing rules around epidural insertion/removal!).',
    ],
    nursingConsiderations: [
      'DO NOT expel the small air bubble in pre-filled Clexane syringes (it ensures the full dose clears the needle and seals the subcut track to reduce bruising).',
      'Inject into the anterolateral or posterolateral abdomen (at least 5 cm from umbilicus), alternating left and right sides; do NOT rub or massage the site afterwards.',
      'Monitor for overt or hidden bleeding: bruising, haematuria, melaena, epistaxis, unexplained Hb drop, or retroperitoneal/abdominal wall haematoma.',
    ],
    redFlagAdverseEffects: [
      'Major haemorrhage (GI, intracranial, or retroperitoneal haematoma)',
      'Spinal/epidural haematoma causing paralysis if timed unsafely with neuraxial anaesthesia',
      'Heparin-induced thrombocytopenia (HIT) — rarer than UFH but still requires platelet monitoring',
    ],
    reversalAgent: 'Protamine sulfate (only partially reverses enoxaparin ~60%)',
    linkedLabIds: ['platelets', 'haemoglobin', 'creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Binds antithrombin III to preferentially inhibit Factor Xa (and to a lesser extent Factor IIa/thrombin), preventing fibrin clot formation.',
      pharmacokinetics:
        'Peak anti-Xa activity 3–5 hours post-subcut injection; predominantly renally eliminated (half-life ~4.5 hours, markedly prolonged in renal impairment). Routine aPTT/INR monitoring is NOT used (anti-Xa assay used in pregnancy, obesity, or severe renal impairment).',
      keyInteractions: [
        'Other anticoagulants, antiplatelets (aspirin, clopidogrel), and NSAIDs: substantially increased bleeding risk.',
      ],
      administrationPearls: [
        'Inject at 90 degrees into a pinched skin fold; activate safety needle shield immediately after withdrawal.',
      ],
    },
  },
  {
    id: 'warfarin',
    genericName: 'Warfarin',
    brandNamesAU: ['Coumadin', 'Marevan'],
    drugClass: 'Vitamin K Antagonist (Oral Anticoagulant)',
    schedule: 'S4',
    apinch: 'Heparin & Anticoagulants',
    highAlert: true,
    commonality: 'common',
    settings: ['med-surg', 'neuro', 'clinical-mh'],
    routes: ['PO'],
    plainEnglishSummary:
      'An oral blood thinner requiring regular INR blood testing to keep clotting thin enough to stop strokes/clots (especially with mechanical heart valves) without causing dangerous bleeding.',
    indications: [
      'Mechanical heart valves (DOACs are contraindicated here!)',
      'Atrial fibrillation stroke prevention (including severe renal impairment)',
      'Treatment and secondary prevention of DVT/PE',
    ],
    preAdminChecks: [
      'Check the MOST RECENT INR and confirm target INR range (typically 2.0–3.0, or 2.5–3.5 for mechanical mitral valves) BEFORE giving.',
      'Confirm brand consistency: Coumadin and Marevan are NOT bioequivalent/interchangeable in Australia — check which brand is charted!',
      'Check dose carefully (often varies daily based on INR and is charted as a separate daily order for 16:00–18:00).',
      'Inspect for signs of active bleeding, new bruising, haematuria, dark tarry stools, or recent head strike/fall.',
    ],
    nursingConsiderations: [
      'Tablet colours differ between brands (e.g., Coumadin 1 mg tan, 2 mg lavender, 5 mg green; Marevan 1 mg brown, 3 mg blue, 5 mg pink) — always read the milligram label, never rely on colour alone.',
      'Educate patients to keep dietary Vitamin K intake CONSISTENT (leafy greens like spinach, kale, broccoli) rather than cutting them out completely.',
      'Any newly started antibiotic (especially metronidazole, trimethoprim/sulfamethoxazole, fluconazole, macrolides) can spike the INR rapidly — expect closer INR monitoring.',
    ],
    redFlagAdverseEffects: [
      'Supratherapeutic INR and major haemorrhage (intracranial haemorrhage after even minor head bumps!)',
      'Warfarin-induced skin necrosis (rare early complication when initiating without bridging in protein C/S deficiency)',
    ],
    reversalAgent: 'Vitamin K (phytomenadione) PO/IV ± Prothrombinex-VF (4-factor PCC) & FFP for active major bleeding',
    linkedLabIds: ['inr', 'haemoglobin', 'platelets'],
    deepDive: {
      mechanismOfAction:
        'Inhibits vitamin K epoxide reductase (VKORC1), blocking hepatic gamma-carboxylation of clotting factors II, VII, IX, X as well as natural anticoagulants Protein C and S.',
      pharmacokinetics:
        'Takes 3–5 days to achieve full antithrombotic effect (Factor II has ~60h half-life); early INR rise reflects Factor VII depletion while Protein C drops first (transient hypercoagulable window). Metabolised via CYP2C9.',
      keyInteractions: [
        'Huge interaction profile: amiodarone, metronidazole, Bactrim, azole antifungals, cranberry juice, and acute alcohol binge dramatically raise INR.',
        'Rifampicin, carbamazepine, St John’s wort, and high Vitamin K meals lower INR (clotting risk).',
        'NSAIDs and antiplatelets increase GI bleeding risk without necessarily elevating INR.',
      ],
      administrationPearls: [
        'Give at the same time daily (typically late afternoon/evening in hospital) so morning INR results can guide that day’s dose.',
      ],
    },
  },
  {
    id: 'apixaban',
    genericName: 'Apixaban',
    brandNamesAU: ['Eliquis'],
    drugClass: 'Direct Oral Anticoagulant (DOAC — Factor Xa Inhibitor)',
    schedule: 'S4',
    apinch: 'Heparin & Anticoagulants',
    highAlert: true,
    commonality: 'common',
    settings: ['med-surg', 'neuro', 'clinical-mh'],
    routes: ['PO'],
    plainEnglishSummary:
      'A modern twice-daily oral blood thinner that prevents strokes in atrial fibrillation and treats blood clots without requiring routine INR testing.',
    indications: [
      'Stroke prevention in non-valvular atrial fibrillation',
      'Treatment and prevention of DVT/PE',
      'Post-operative VTE prophylaxis after hip/knee arthroplasty',
    ],
    preAdminChecks: [
      'Verify dose accuracy (standard AF is 5 mg BD; reduced to 2.5 mg BD if patient meets ≥ 2 of: Age ≥ 80 yrs, Weight ≤ 60 kg, Serum Creatinine ≥ 133 µmol/L).',
      'Check renal function (CrCl), FBC (Hb/Plt), and check for active bleeding or planned invasive procedures.',
      'Ensure patient is NOT also receiving therapeutic enoxaparin, heparin, or warfarin simultaneously!',
    ],
    nursingConsiderations: [
      'Routine INR/aPTT tests do NOT accurately measure apixaban anticoagulation level — a normal INR does NOT mean the patient is un-anticoagulated!',
      'Strict adherence is vital: missed doses quickly leave the patient unprotected due to its short ~12-hour half-life.',
      'Escalate any head strike or fall immediately — DOAC patients require urgent medical review and low threshold for CT brain.',
    ],
    redFlagAdverseEffects: [
      'Major GI or intracranial bleeding',
      'Rebound thrombotic stroke if abruptly ceased without medical advice',
    ],
    reversalAgent: 'Andexanet alfa (where stocked) or 4-factor PCC (Prothrombinex-VF) + supportive haemostasis per hospital massive bleeding protocol',
    linkedLabIds: ['creatinine', 'egfr', 'haemoglobin', 'platelets'],
    deepDive: {
      mechanismOfAction:
        'Reversibly and directly inhibits both free and clot-bound Factor Xa, blocking thrombin generation and fibrin clot formation.',
      pharmacokinetics:
        'Rapid onset (peak 3–4 h), ~27% renal excretion (lowest renal clearance among DOACs, often preferred over dabigatran/rivaroxaban in moderate CKD).',
      keyInteractions: [
        'Strong dual CYP3A4 + P-gp inhibitors (ketoconazole, ritonavir) or inducers (carbamazepine, phenytoin, rifampicin, St John’s wort).',
        'Concurrent antiplatelets/NSAIDs/SSRIs increase bleeding risk.',
      ],
      administrationPearls: [
        'Unlike rivaroxaban 15–20 mg (which MUST be taken with food), apixaban can be taken with or without food and tablets may be crushed in water/juice for NG administration.',
      ],
    },
  },
  {
    id: 'heparin-ufh',
    genericName: 'Heparin Sodium (Unfractionated Heparin)',
    brandNamesAU: ['Pfizer Heparin', 'DBl Heparin'],
    drugClass: 'Unfractionated Heparin (Anticoagulant)',
    schedule: 'S4',
    apinch: 'Heparin & Anticoagulants',
    highAlert: true,
    commonality: 'less-common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['IV Infusion', 'Subcut'],
    plainEnglishSummary:
      'A fast-acting, short-lived injectable anticoagulant preferred when patients have severe kidney failure or may need rapid reversal before emergency surgery.',
    indications: [
      'Therapeutic anticoagulation in severe renal impairment (CrCl < 30 mL/min)',
      'Acute PE, ACS, arterial occlusion, or peri-procedural bridging',
      'VTE prophylaxis (subcut 5,000 units BD/TDS) in severe renal failure',
    ],
    preAdminChecks: [
      'Perform mandatory independent double-check (two nurses) of infusion concentration, smart-pump rate, patient weight, and latest aPTT nomogram.',
      'Check baseline and serial aPTT (typically every 6 hours after dose change until two consecutive therapeutic levels).',
      'Check baseline and regular Platelets (days 4–14 especially) to detect Heparin-Induced Thrombocytopenia (HIT).',
    ],
    nursingConsiderations: [
      'NEVER write "U" for units — always read and document "units" in full (ACSQHC high-risk rule).',
      'Keep infusion on a dedicated line where possible; never flush a heparinised IV cannula with incompatible meds.',
      'Check for bleeding gums, oozing puncture sites, haematuria, or unexplained tachycardia/hypotension.',
    ],
    redFlagAdverseEffects: [
      'Major haemorrhage (especially if aPTT spikes above therapeutic range)',
      'Heparin-Induced Thrombocytopenia (HIT): > 50% platelet drop with paradoxical arterial/venous thrombosis — STOP ALL HEPARIN (including flushes!) immediately.',
      'Hyperkalaemia (suppresses aldosterone secretion with prolonged use)',
    ],
    reversalAgent: 'Protamine sulfate (IV slowly — 1 mg neutralises ~100 units of recent UFH)',
    linkedLabIds: ['aptt', 'platelets', 'haemoglobin', 'potassium'],
    deepDive: {
      mechanismOfAction:
        'Binds antithrombin III, accelerating inactivation of thrombin (Factor IIa) and Factor Xa by ~1,000-fold.',
      pharmacokinetics:
        'Immediate IV onset; short half-life (60–90 minutes, dose-dependent), cleared via reticuloendothelial system — safe in end-stage renal disease.',
      keyInteractions: [
        'Antiplatelets, thrombolytics, and NSAIDs heighten haemorrhage risk.',
      ],
      administrationPearls: [
        'Do not draw blood for aPTT from the same arm/line infusing heparin — sample contamination yields falsely sky-high aPTTs.',
      ],
    },
  },
  {
    id: 'paracetamol',
    genericName: 'Paracetamol',
    brandNamesAU: ['Panadol', 'Panamax', 'Panadol Osteo', 'Perfalgan (IV)'],
    drugClass: 'Non-Opioid Analgesic & Antipyretic',
    schedule: 'S2',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'neuro', 'spinal', 'acute-icu', 'clinical-mh'],
    routes: ['PO', 'IV', 'PR'],
    plainEnglishSummary:
      'First-line pain reliever and fever reducer across all hospital wards; safe on the stomach and kidneys, but narrow margin for liver toxicity if cumulative daily doses are exceeded.',
    indications: [
      'Mild-to-moderate acute or chronic pain (and multimodal opioid-sparing analgesia)',
      'Fever reduction (pyrexia)',
    ],
    preAdminChecks: [
      'TALLY TOTAL 24-HOUR DOSE across ALL routes (regular PO, PRN, IV, and combination tablets like Panadeine Forte!) — standard adult max is 4 g/24 h.',
      'Check patient weight and liver risk factors: reduce maximum to 2–3 g/24 h (or 15 mg/kg/dose) in adults < 50 kg, severe malnutrition, chronic alcohol use, or cirrhosis.',
      'Check baseline LFTs (ALT/AST) in patients with known liver disease.',
    ],
    nursingConsiderations: [
      'Be vigilant with modified-release Panadol Osteo (665 mg tablets: 2 tablets TDS = 3,990 mg/day) — never combine with extra PRN paracetamol!',
      'Watch minimum interval: at least 4–6 hours between immediate-release doses (6–8 hours for MR Osteo).',
      'IV paracetamol (1 g/100 mL) must be infused over 15 minutes — verify weight < 50 kg dosing (15 mg/kg) so frail elderly patients are not accidentally overdosed.',
    ],
    redFlagAdverseEffects: [
      'Acute hepatotoxicity / fulminant liver failure in overdose or unintentional supratherapeutic dosing (rising ALT/AST, INR, RUQ pain, nausea)',
    ],
    reversalAgent: 'Acetylcysteine (IV NAC infusion — guided by paracetamol nomogram & LFTs)',
    linkedLabIds: ['alt', 'ast', 'inr', 'bilirubin'],
    deepDive: {
      mechanismOfAction:
        'Acts centrally to inhibit prostaglandin synthesis (COX pathways) and modulate descending serotonergic pain pathways and the hypothalamic thermoregulatory centre; minimal peripheral anti-inflammatory action.',
      pharmacokinetics:
        'Hepatically conjugated via glucuronidation and sulfation; a small fraction is metabolised by CYP2E1 into toxic NAPQI, detoxified by glutathione. In overdose or glutathione depletion (malnutrition/alcohol), NAPQI causes centrilobular hepatic necrosis.',
      keyInteractions: [
        'Regular high-dose paracetamol (> 2 g/day for several days) can modestly elevate INR in patients on warfarin.',
        'CYP inducers (carbamazepine, phenytoin, rifampicin) increase NAPQI production risk.',
      ],
      administrationPearls: [
        'Always educate discharge patients to check cold/flu remedies and prescription painkillers for hidden paracetamol.',
      ],
    },
  },
  {
    id: 'oxycodone',
    genericName: 'Oxycodone',
    brandNamesAU: ['Endone (IR)', 'OxyNorm (IR)', 'OxyContin (MR)', 'Targin (with Naloxone)'],
    drugClass: 'Strong Opioid Analgesic (S8 Controlled Drug)',
    schedule: 'S8',
    apinch: 'Narcotics & Sedatives',
    highAlert: true,
    commonality: 'common',
    settings: ['med-surg', 'spinal', 'acute-icu'],
    routes: ['PO (IR / MR)', 'Subcut', 'IV'],
    plainEnglishSummary:
      'A strong Schedule 8 opioid used for moderate-to-severe acute or post-surgical pain; carries high risks of sedation, respiratory depression, constipation, and dependence.',
    indications: [
      'Moderate-to-severe acute pain (post-operative, trauma, fracture)',
      'Severe cancer or palliative pain',
    ],
    preAdminChecks: [
      'Assess SEDATION SCORE (0–3) and RESPIRATORY RATE first — sedation ALWAYS precedes respiratory depression! Hold and escalate if sedation score ≥ 2 or RR < 10/min.',
      'Perform mandatory S8 controlled drug double-check & register sign-out with a second nurse.',
      'Distinguish Immediate Release (Endone/OxyNorm — PRN breakthrough) from Modified Release (OxyContin/Targin — regular 12-hourly, NEVER crush!).',
      'Check renal/hepatic function and concurrent sedatives (benzodiazepines, pregabalin, sedating antihistamines).',
    ],
    nursingConsiderations: [
      'Always check that a regular aperient/laxative (e.g., Coloxyl with Senna or Macrogol) is charted — tolerance does NOT develop to opioid-induced constipation!',
      'Reassess pain score, sedation score, and RR 30–60 minutes after administration.',
      'Targin contains naloxone to reduce constipation — in severe liver failure, naloxone escapes first-pass metabolism and can reverse analgesia or trigger withdrawal.',
    ],
    redFlagAdverseEffects: [
      'Respiratory depression (RR < 8–10, shallow breathing, pinpoint pupils, rising sedation, falling SpO2)',
      'Hypotension, delirium (especially older adults), urinary retention, severe constipation/faecal impaction',
    ],
    reversalAgent: 'Naloxone (IV/IM/IN — titrate small aliquots 40–100 microgram IV in opioid-dependent patients to restore breathing without precipitating violent withdrawal/pain)',
    linkedLabIds: ['paco2', 'ph', 'creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Full agonist at mu-opioid receptors (and kappa receptors) in the CNS and spinal cord, inhibiting ascending nociceptive neurotransmission and altering pain perception.',
      pharmacokinetics:
        'PO IR onset ~20–30 min, peak 1 h, duration 4–6 h. Metabolised hepatically (CYP3A4 & CYP2D6) to active oxymorphone; active metabolites accumulate in renal impairment.',
      keyInteractions: [
        'Benzodiazepines, alcohol, gabapentinoids (pregabalin/gabapentin): synergistic CNS and respiratory depression.',
      ],
      administrationPearls: [
        'Never crush OxyContin or Targin tablets (causes rapid dose dumping and fatal overdose).',
      ],
    },
  },
  {
    id: 'morphine',
    genericName: 'Morphine',
    brandNamesAU: ['Ordine (PO liquid)', 'MS Contin (MR)', 'Kapanol', 'DBL Morphine'],
    drugClass: 'Strong Opioid Analgesic (S8 Controlled Drug)',
    schedule: 'S8',
    apinch: 'Narcotics & Sedatives',
    highAlert: true,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['IV', 'Subcut', 'PO (IR/MR)'],
    plainEnglishSummary:
      'The gold-standard strong opioid for severe acute pain, acute coronary syndrome pain, dyspnoea in palliative care, and PCA pumps — requires caution in kidney impairment.',
    indications: [
      'Severe acute pain (trauma, post-operative, myocardial infarction)',
      'Palliative management of severe pain and refractory dyspnoea',
    ],
    preAdminChecks: [
      'Check sedation score, respiratory rate, and BP before every bolus or dose.',
      'Check renal function (eGFR/Creatinine): active metabolite M6G accumulates in renal impairment (eGFR < 30) causing prolonged narcosis — notify prescriber (fentanyl or hydromorphone/oxycodone often preferred in CKD).',
      'Perform mandatory S8 controlled drug double-check & PCA/syringe driver programming check.',
    ],
    nursingConsiderations: [
      'Remember oral-to-parenteral conversion: IV/Subcut morphine is roughly 2–3× more potent than oral morphine — never confuse PO and IV doses!',
      'Monitor for itching (histamine release — not necessarily true allergy), nausea/vomiting, urinary retention, and constipation.',
      'In PCA therapy, educate patient and family strictly: ONLY the patient presses the PCA button ("PCA by proxy" causes fatal respiratory arrest).',
    ],
    redFlagAdverseEffects: [
      'Oversedation and life-threatening respiratory depression (hypercapnia, hypoxia)',
      'Neurotoxicity / myoclonus / hallucinations in renal impairment (M3G/M6G accumulation)',
      'Hypotension (vasodilation & histamine release)',
    ],
    reversalAgent: 'Naloxone (IV/IM/IN — remember naloxone has a shorter half-life than morphine, so observe closely for re-sedation!)',
    linkedLabIds: ['creatinine', 'egfr', 'paco2', 'ph'],
    deepDive: {
      mechanismOfAction:
        'Binds mu-opioid receptors in brain, brainstem, and dorsal horn of the spinal cord to suppress pain signalling and diminish emotional distress and air hunger.',
      pharmacokinetics:
        'IV peak ~15–20 min; Subcut peak ~30–45 min. Hepatically glucuronidated to morphine-6-glucuronide (potent active analgesic/sedative) and morphine-3-glucuronide (neuroexcitatory), both renally cleared.',
      keyInteractions: [
        'Other CNS depressants (benzodiazepines, pregabalin, antipsychotics, alcohol): severe sedation/respiratory depression.',
      ],
      administrationPearls: [
        'Titrate IV morphine slowly in small aliquots (e.g., 1–2.5 mg every 5 minutes per protocol) while observing respiratory effort and sedation.',
      ],
    },
  },
  {
    id: 'ibuprofen',
    genericName: 'Ibuprofen',
    brandNamesAU: ['Nurofen', 'Brufen', 'Advil'],
    drugClass: 'NSAID (Non-Steroidal Anti-Inflammatory Drug)',
    schedule: 'S2',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'clinical-mh'],
    routes: ['PO', 'IV (select hospital settings)'],
    plainEnglishSummary:
      'Reduces inflammation, swelling, and musculoskeletal/post-op pain, but can harm the kidneys, stomach lining, and cardiovascular system in vulnerable hospital patients.',
    indications: [
      'Acute musculoskeletal or inflammatory pain, dysmenorrhoea, gout',
      'Short-term multimodal post-operative analgesia (if low renal/bleeding risk)',
    ],
    preAdminChecks: [
      'Check renal function (Creatinine/eGFR) and hydration status — avoid in AKI, CKD (eGFR < 60), dehydration, or heart failure.',
      'Check for the "Triple Whammy": is the patient taking an ACEi/ARB AND a diuretic? Question the order!',
      'Check for active anticoagulants (warfarin, DOACs, enoxaparin), history of GI ulcer/bleed, or NSAID-sensitive asthma.',
    ],
    nursingConsiderations: [
      'Always administer with food or milk to minimise gastric irritation; check if PPI gastroprotection (e.g., pantoprazole) is appropriate for older patients.',
      'Monitor for epigastric pain, dark tarry stools (melaena), fluid retention, or rising blood pressure.',
    ],
    redFlagAdverseEffects: [
      'Acute kidney injury (afferent arteriolar vasoconstriction)',
      'Upper GI ulceration and severe gastrointestinal haemorrhage',
      'Decompensated heart failure, hypertension, and bronchospasm in aspirin-exacerbated respiratory disease',
    ],
    linkedLabIds: ['creatinine', 'egfr', 'potassium', 'haemoglobin'],
    deepDive: {
      mechanismOfAction:
        'Non-selectively inhibits COX-1 and COX-2 enzymes, reducing inflammatory prostaglandins (pain/swelling) while also depleting protective gastric mucosal prostaglandins and vasodilatory renal prostaglandins.',
      pharmacokinetics:
        'Rapid PO absorption, high protein binding, hepatic metabolism (CYP2C9) and renal excretion of inactive metabolites; half-life ~2 hours.',
      keyInteractions: [
        'Anticoagulants & SSRIs: substantially elevates GI bleeding risk.',
        'ACEi/ARBs + diuretics: precipitates acute renal failure.',
        'Lithium & methotrexate: reduces renal clearance, causing serious toxicity.',
      ],
      administrationPearls: [
        'Use the lowest effective dose for the shortest duration; avoid combining multiple NSAIDs (e.g., oral ibuprofen + topical diclofenac/ketorolac).',
      ],
    },
  },
  {
    id: 'insulin-glargine-aspart',
    genericName: 'Insulin (Aspart / Glargine)',
    brandNamesAU: ['NovoRapid (Rapid)', 'Lantus / Optisulin (Basal)', 'Humalog'],
    drugClass: 'Antidiabetic Hormone (Rapid & Long-Acting Insulins)',
    schedule: 'S4',
    apinch: 'Insulin',
    highAlert: true,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu', 'clinical-mh'],
    routes: ['Subcut', 'IV (short/rapid acting only in DKA/hyperkalaemia)'],
    plainEnglishSummary:
      'Moves glucose from the bloodstream into cells to lower blood sugar — basal insulin (glargine) covers background 24-hour needs, while rapid-acting (aspart) covers meals and acute high BGL spikes.',
    indications: [
      'Type 1 Diabetes Mellitus (life-sustaining — NEVER omit basal insulin completely!)',
      'Type 2 Diabetes Mellitus, steroid-induced hyperglycaemia, hospital stress hyperglycaemia',
      'IV Actrapid/NovoRapid with dextrose for acute hyperkalaemia or DKA infusions',
    ],
    preAdminChecks: [
      'Check current BGL immediately before administering and review 24-hour BGL trend on the National Subcutaneous Insulin Chart.',
      'MANDATORY INDEPENDENT DOUBLE-CHECK: verify exact insulin product name (NovoRapid vs NovoMix vs Lantus!), dose in UNITS (never "U"), and route.',
      'For rapid-acting (NovoRapid): confirm meal tray has arrived and patient is actually able to eat — do NOT give mealtime insulin if NBM!',
      'For Type 1 Diabetes: even if NBM or low intake, basal insulin (Lantus) MUST NOT be withheld without urgent medical plan (risk of DKA!).',
    ],
    nursingConsiderations: [
      'Only ever draw up insulin using a dedicated insulin syringe (100 units/mL) — NEVER use an ordinary 1 mL syringe!',
      'Rotate subcutaneous injection sites (abdomen, thighs) to prevent lipohypertrophy, which causes erratic absorption.',
      'Know the Hypoglycaemia Protocol (BGL < 4.0 mmol/L): if conscious, give 15 g fast-acting carb (e.g., 150 mL juice/lemonade or glucose gel), recheck BGL in 15 min, then follow with slow-acting carb.',
    ],
    redFlagAdverseEffects: [
      'Severe hypoglycaemia (BGL < 4.0 mmol/L: diaphoresis, tremor, confusion, slurred speech, seizures, coma)',
      'Hypokalaemia (during IV insulin infusions — insulin drives K+ intracellularly)',
    ],
    reversalAgent: 'Oral fast-acting glucose (if conscious & safe swallow), IV 10% Glucose, or IM Glucagon 1 mg (if unconscious/no IV access)',
    linkedLabIds: ['bgl', 'hba1c', 'potassium', 'ph'],
    deepDive: {
      mechanismOfAction:
        'Binds cellular insulin receptors to trigger GLUT-4 translocation (glucose uptake into muscle/adipose), suppress hepatic gluconeogenesis/ketogenesis, and stimulate Na+/K+-ATPase (driving potassium into cells).',
      pharmacokinetics:
        'Insulin Aspart (NovoRapid): onset 10–15 min, peak 1–2 h, duration 3–5 h. Insulin Glargine (Lantus/Optisulin): onset 1–2 h, flat peakless profile, duration ~24 h (forms microprecipitates in subcut tissue).',
      keyInteractions: [
        'Corticosteroids (prednisolone, dexamethasone): induce marked afternoon/evening hyperglycaemia requiring supplemental insulin.',
        'Beta-blockers: mask warning signs of hypoglycaemia.',
      ],
      administrationPearls: [
        'Never draw up insulin from a patient’s pen cartridge with a syringe (air/concentration errors); each pen is strictly single-patient use.',
      ],
    },
  },
  {
    id: 'metformin',
    genericName: 'Metformin',
    brandNamesAU: ['Diabex', 'Diaformin', 'Diabex XR'],
    drugClass: 'Biguanide (Oral Antihyperglycaemic)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'clinical-mh'],
    routes: ['PO (IR / XR)'],
    plainEnglishSummary:
      'First-line tablet for Type 2 Diabetes that reduces liver glucose output and improves insulin sensitivity without causing weight gain or hypoglycaemia on its own.',
    indications: ['Type 2 Diabetes Mellitus', 'Polycystic ovary syndrome (PCOS) / insulin resistance'],
    preAdminChecks: [
      'Check renal function (eGFR/Creatinine): MUST be withheld if eGFR < 30 mL/min or during Acute Kidney Injury!',
      'Check for acute illness risking hypoxia or poor perfusion (sepsis, severe heart failure, acute MI, shock) — HOLD and alert medical team.',
      'Check upcoming IV iodinated contrast scans (CT with contrast, angiogram) or major surgery — follow hospital hold protocol (often hold day of & 48 h post-contrast if eGFR < 45–60 until renal function rechecked).',
    ],
    nursingConsiderations: [
      'Administer with or immediately after meals to minimise common GI upset (nausea, metallic taste, loose stools); XR tablets MUST be swallowed whole.',
      'Rarely causes hypoglycaemia alone, so do not hold simply for a normal BGL (e.g., 5.5 mmol/L) unless patient is NBM or acutely unwell.',
      'Long-term therapy can cause Vitamin B12 deficiency (monitor if peripheral neuropathy or macrocytic anaemia develops).',
    ],
    redFlagAdverseEffects: [
      'Metformin-Associated Lactic Acidosis (MALA) — rare but life-threatening (high lactate, severe metabolic acidosis, malaise, abdominal pain, tachypnoea, hypotension)',
    ],
    linkedLabIds: ['egfr', 'creatinine', 'lactate', 'ph', 'bgl', 'hba1c'],
    deepDive: {
      mechanismOfAction:
        'Activates AMPK in hepatocytes, suppressing hepatic gluconeogenesis and glycogenolysis while improving peripheral insulin-mediated glucose uptake.',
      pharmacokinetics:
        'Not metabolised; excreted 100% unchanged by the kidneys via tubular secretion — hence renal failure causes direct drug accumulation and MALA risk.',
      keyInteractions: [
        'Iodinated contrast media (risk of contrast-induced AKI leading to metformin accumulation).',
        'Excessive alcohol intake (potentiates lactic acidosis risk).',
      ],
      administrationPearls: [
        'Patients on Diabex XR may notice a harmless intact "ghost" tablet shell in stool — reassure them the active medicine was absorbed.',
      ],
    },
  },
  {
    id: 'potassium-chloride',
    genericName: 'Potassium Chloride (IV & Oral)',
    brandNamesAU: ['Span-K', 'Slow-K', 'Chlorvescent', 'Baxter Premixed KCl'],
    drugClass: 'Electrolyte Replacement',
    schedule: 'S4',
    apinch: 'Potassium & Electrolytes',
    highAlert: true,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['PO', 'IV (Premixed bags ONLY on general wards)'],
    plainEnglishSummary:
      'Replaces low blood potassium to protect cardiac rhythm stability and neuromuscular function — concentrated IV potassium is one of the highest-risk medicines in hospitals.',
    indications: ['Treatment and prevention of hypokalaemia (e.g., diuretic therapy, GI losses, DKA)'],
    preAdminChecks: [
      'Check latest Serum Potassium (K+), renal function (eGFR/Creatinine), and confirm adequate URINE OUTPUT ("no pee, no K!" — check with doctor if oliguric).',
      'Check Magnesium (Mg2+): hypokalaemia will NOT resolve effectively until concurrent hypomagnesaemia is corrected!',
      'IV SAFETY (APINCH): NEVER administer IV potassium as a push/bolus (causes immediate fatal cardiac arrest!). Only use commercially premixed bags on general wards and infuse via a smart volumetric pump.',
      'Double-check peripheral IV infusion rate limits (typically max 10 mmol/hour peripherally; rates > 10 mmol/h require central venous access + continuous ECG telemetry).',
    ],
    nursingConsiderations: [
      'Inspect peripheral IV site regularly — IV potassium is intensely irritating to veins (burning/phlebitis); slow rate or switch to a larger proximal vein if painful.',
      'Give oral Slow-K/Span-K with a full glass of water while sitting upright (do not crush) to prevent oesophageal/gastric ulceration.',
      'Recheck serum K+ post-replacement (typically 1–4 hours after IV infusion completion).',
    ],
    redFlagAdverseEffects: [
      'Iatrogenic hyperkalaemia → peaked T waves, widened QRS, ventricular fibrillation, asystole',
      'Severe peripheral vein phlebitis / extravasation necrosis',
      'GI ulceration or bleeding with slow-release tablets in patients with delayed GI transit',
    ],
    reversalAgent: 'For severe hyperkalaemia: IV Calcium Gluconate (cardioprotection) + IV Insulin/Dextrose & nebulised Salbutamol',
    linkedLabIds: ['potassium', 'magnesium', 'creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Restores the primary intracellular cation essential for resting membrane potential and cardiac action potential repolarisation.',
      pharmacokinetics:
        'Oral absorption is rapid and safer when tolerated (1 Span-K 600 mg tablet = 8 mmol K+). Approximately 90% is renally excreted under aldosterone control.',
      keyInteractions: [
        'ACE inhibitors, ARBs, spironolactone, amiloride, NSAIDs, and trimethoprim: risk of severe hyperkalaemia.',
      ],
      administrationPearls: [
        'High-strength potassium ampoules are restricted from general ward imprest cupboards under Australian National Medication Safety Standards.',
      ],
    },
  },
  {
    id: 'prednisolone',
    genericName: 'Prednisolone',
    brandNamesAU: ['Panafcortelone', 'Solone', 'Redipred (liquid)'],
    drugClass: 'Systemic Corticosteroid',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'clinical-mh'],
    routes: ['PO'],
    plainEnglishSummary:
      'A powerful anti-inflammatory and immune-suppressing steroid commonly prescribed for COPD/asthma flares, autoimmune conditions, and severe allergic reactions.',
    indications: [
      'Acute exacerbations of COPD and asthma',
      'Autoimmune/inflammatory flares (RA, IBD, temporal arteritis, polymyalgia rheumatica)',
      'Severe allergic reactions and transplant/oncology regimens',
    ],
    preAdminChecks: [
      'Check blood glucose (BGL) — monitor afternoon/evening BGLs in diabetic AND non-diabetic patients on high-dose steroids!',
      'Check if duration exceeds 2–3 weeks: long-term steroids must NEVER be stopped abruptly (risk of life-threatening adrenal crisis).',
      'Check for signs of masked infection, gastric ulceration, or severe agitation/steroid psychosis.',
    ],
    nursingConsiderations: [
      'Give in the MORNING (mane) with food — mimics natural diurnal cortisol rhythm, minimises insomnia, and reduces gastric irritation.',
      'Expect afternoon/evening BGL spikes (commonly highest between 14:00 and 20:00) even when fasting morning BGL looks normal.',
      'Be aware that corticosteroids commonly cause mild reactive neutrophilia (elevated WCC) even without bacterial infection — interpret WCC alongside CRP and clinical picture!',
    ],
    redFlagAdverseEffects: [
      'Steroid-induced hyperglycaemia / hyperosmolar hyperglycaemic state (HHS)',
      'Acute neuropsychiatric effects (agitation, insomnia, delirium, steroid-induced psychosis)',
      'GI bleeding (especially with NSAIDs), opportunistic infections, fluid retention, osteoporosis/adrenal suppression (long-term)',
    ],
    linkedLabIds: ['bgl', 'wcc', 'neutrophils', 'potassium', 'sodium'],
    deepDive: {
      mechanismOfAction:
        'Binds intracellular glucocorticoid receptors to downregulate pro-inflammatory cytokines, prostaglandins, and leukocyte migration while stimulating hepatic gluconeogenesis.',
      pharmacokinetics:
        'Active metabolite of prednisone; rapid PO absorption, hepatic metabolism, biological half-life 12–36 hours.',
      keyInteractions: [
        'NSAIDs & anticoagulants: heightened GI ulceration and bleeding risk.',
        'Insulin & oral hypoglycaemics: antagonises glucose-lowering effect.',
        'Loop diuretics: additive hypokalaemia.',
      ],
      administrationPearls: [
        'For patients on chronic steroids (> 5–7.5 mg/day for > 3 weeks) who become acutely unwell/septic or go to surgery, alert doctors — they often need "stress-dose" IV hydrocortisone.',
      ],
    },
  },
  {
    id: 'piperacillin-tazobactam',
    genericName: 'Piperacillin + Tazobactam',
    brandNamesAU: ['Tazocin', 'PipTaz'],
    drugClass: 'Broad-Spectrum Antipseudomonal Penicillin + Beta-Lactamase Inhibitor',
    schedule: 'S4',
    apinch: 'Antimicrobial',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['IV'],
    plainEnglishSummary:
      'A heavy-hitting hospital IV antibiotic covering a wide range of Gram-positive, Gram-negative (including Pseudomonas), and anaerobic bacteria in severe infections and sepsis.',
    indications: [
      'Hospital-acquired pneumonia (HAP) and severe intra-abdominal sepsis',
      'Febrile neutropenia (first-line empiric therapy in Australia)',
      'Complicated skin/soft tissue infections and urosepsis',
    ],
    preAdminChecks: [
      'VERIFY PENICILLIN / BETA-LACTAM ALLERGY STATUS thoroughly (ask exact reaction: anaphylaxis/hives vs mild childhood rash).',
      'Ensure blood cultures (and relevant swabs/urine MCS) are collected BEFORE the first IV dose (without delaying sepsis treatment beyond 1 hour).',
      'Check renal function (eGFR/CrCl — dosing interval extends in severe renal failure) and check if concurrent Vancomycin is charted (heightened AKI risk!).',
    ],
    nursingConsiderations: [
      'Observe closely during the first 15–30 minutes of the initial infusion for signs of anaphylaxis (rash, wheeze, throat tightness, hypotension).',
      'Monitor bowel chart for loose watery stools — broad-spectrum therapy strongly predisposes to Clostridioides difficile (C. diff) diarrhoea.',
      'Reconstitution note: Tazocin powder can take several minutes of gentle swirling to dissolve fully — ensure clear solution with no undissolved particles before hanging.',
    ],
    redFlagAdverseEffects: [
      'Anaphylaxis / severe cutaneous adverse reactions (DRESS, SJS/TEN)',
      'C. difficile colitis (profuse foul diarrhoea, abdominal pain, rising WCC)',
      'Acute kidney injury (especially when combined with vancomycin) and neurotoxicity/seizures if unadjusted in severe renal failure',
    ],
    linkedLabIds: ['wcc', 'neutrophils', 'crp', 'lactate', 'creatinine', 'egfr', 'sodium'],
    deepDive: {
      mechanismOfAction:
        'Piperacillin inhibits bacterial cell-wall peptidoglycan cross-linking (bactericidal); tazobactam irreversibly inhibits bacterial beta-lactamase enzymes so piperacillin stays intact.',
      pharmacokinetics:
        'Time-dependent killing (some ICUs use extended 3–4 hour infusions to maximise time above MIC); renally excreted. Contains significant sodium (~9.4 mmol Na+ per 4.5 g vial).',
      keyInteractions: [
        'Vancomycin: well-recognised synergistic risk of acute kidney injury — monitor daily creatinine closely.',
        'Aminoglycosides (gentamicin): physically incompatible in the same IV line (inactivates gentamicin — flush line thoroughly!).',
      ],
      administrationPearls: [
        'Standard intermittent infusion runs over 30 minutes (or extended infusion per ICU protocol). Always review antimicrobial stewardship 48–72h de-escalation.',
      ],
    },
  },
  {
    id: 'vancomycin',
    genericName: 'Vancomycin',
    brandNamesAU: ['Vancocin', 'DBL Vancomycin'],
    drugClass: 'Glycopeptide Antibiotic',
    schedule: 'S4',
    apinch: 'Antimicrobial',
    highAlert: true,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu', 'neuro'],
    routes: ['IV', 'PO (ONLY for C. diff colitis — not absorbed systemically)'],
    plainEnglishSummary:
      'The go-to IV antibiotic for MRSA and serious Gram-positive hospital infections — requires strict infusion speed control and timed blood levels to avoid kidney damage.',
    indications: [
      'MRSA bacteraemia, cellulitis, osteomyelitis, prosthetic joint or line infections',
      'Empiric meningitis or severe sepsis with MRSA risk',
      'Oral formulation: Clostridioides difficile infection (acts locally in the gut)',
    ],
    preAdminChecks: [
      'Check if a TROUGH vancomycin level (or AUC-guided level) is due IMMEDIATELY BEFORE this dose (typically before the 4th dose) — never miss the pre-dose blood draw!',
      'Check latest Creatinine / eGFR and urine output — nephrotoxicity can creep up silently.',
      'Verify infusion rate: NEVER infuse faster than 10 mg/min (e.g., 1 g over at least 60–90 min; 1.5 g over 120 min; 2 g over 150–180 min per AIDH).',
    ],
    nursingConsiderations: [
      'Watch for Vancomycin Infusion Reaction (formerly "Red Man Syndrome"): intense flushing, itching, red rash across upper torso/neck caused by mast-cell histamine release from too-fast infusion. It is NOT a true IgE allergy — pause infusion, notify MO, consider antihistamine, and restart at HALF the rate!',
      'Inspect peripheral IV site carefully — acidic solution causes painful thrombophlebitis (central/PICC access preferred for multi-day courses).',
      'Remember: Oral vancomycin is NOT absorbed from the gut — it only treats gut C. diff and will NEVER treat a blood/skin MRSA infection.',
    ],
    redFlagAdverseEffects: [
      'Nephrotoxicity / Acute Kidney Injury (markedly amplified when paired with Tazocin or gentamicin)',
      'Vancomycin Infusion Reaction (flushing, pruritus, hypotension if infused too rapidly)',
      'Ototoxicity (tinnitus, hearing loss) and rare severe neutropenia/DRESS with prolonged therapy',
    ],
    linkedLabIds: ['creatinine', 'egfr', 'wcc', 'crp', 'neutrophils'],
    deepDive: {
      mechanismOfAction:
        'Binds the D-alanyl-D-alanine terminus of cell wall precursors in Gram-positive bacteria, blocking cell wall polymerisation.',
      pharmacokinetics:
        'Excreted > 80% unchanged via glomerular filtration; therapeutic drug monitoring (AUC/MIC 400–600 or trough 15–20 mg/L in severe infections) guides safe dosing.',
      keyInteractions: [
        'Piperacillin-tazobactam (Tazocin), gentamicin, NSAIDs, IV contrast: additive nephrotoxicity.',
      ],
      administrationPearls: [
        'Dilute to ≤ 5 mg/mL for peripheral IV administration (e.g., 1 g in at least 250 mL NS or 5% glucose) to protect veins.',
      ],
    },
  },
  {
    id: 'gentamicin',
    genericName: 'Gentamicin',
    brandNamesAU: ['DBL Gentamicin'],
    drugClass: 'Aminoglycoside Antibiotic',
    schedule: 'S4',
    apinch: 'Antimicrobial',
    highAlert: true,
    commonality: 'less-common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['IV'],
    plainEnglishSummary:
      'A potent, fast-killing IV antibiotic for severe Gram-negative sepsis (such as urosepsis or intra-abdominal sepsis), strictly time-limited because it can permanently damage hearing/balance and kidneys.',
    indications: [
      'Empiric therapy in severe sepsis, urosepsis, pyelonephritis, and intra-abdominal infections',
      'Synergistic adjunct in infective endocarditis',
    ],
    preAdminChecks: [
      'Confirm patient weight (lean/adjusted body weight often used in obesity) and baseline Creatinine / eGFR.',
      'Check Therapeutic Guidelines limit: empiric gentamicin in Australia is generally restricted to 48 hours maximum unless specifically approved by ID/microbiology with AUC therapeutic drug monitoring.',
      'Ask about baseline hearing loss, tinnitus, vertigo, or myasthenia gravis (contraindicated in myasthenia gravis — worsens neuromuscular blockade!).',
    ],
    nursingConsiderations: [
      'Record exact infusion start and completion times accurately — pharmacy/medical team relies on exact timestamps to calculate AUC blood levels.',
      'Monitor daily renal function, urine output, and ask patient daily about ear ringing (tinnitus), muffled hearing, or dizziness/oscillopsia (vestibular toxicity can be IRREVERSIBLE!).',
      'Never run in the same IV line simultaneously with penicillins (like Tazocin or benzylpenicillin) — flush thoroughly between infusions.',
    ],
    redFlagAdverseEffects: [
      'Irreversible vestibular toxicity (imbalance, bobbing vision) and cochlear ototoxicity (hearing loss)',
      'Acute tubular necrosis / nephrotoxicity (usually reversible if caught early)',
      'Neuromuscular blockade worsening in myasthenia gravis',
    ],
    linkedLabIds: ['creatinine', 'egfr', 'wcc', 'crp', 'lactate'],
    deepDive: {
      mechanismOfAction:
        'Irreversibly binds the bacterial 30S ribosomal subunit, disrupting protein synthesis and exerting rapid concentration-dependent bactericidal killing with a prolonged post-antibiotic effect.',
      pharmacokinetics:
        'Water-soluble, distributes into extracellular fluid; 100% renally cleared by glomerular filtration. High-peak once-daily dosing maximises killing while allowing trough clearance to protect kidneys/ears.',
      keyInteractions: [
        'Vancomycin, furosemide, NSAIDs, cisplatin, IV contrast: additive nephrotoxicity and/or ototoxicity.',
      ],
      administrationPearls: [
        'Infuse standard once-daily dose over 30 minutes in 50–100 mL sodium chloride 0.9% or glucose 5%.',
      ],
    },
  },
  {
    id: 'ceftriaxone',
    genericName: 'Ceftriaxone',
    brandNamesAU: ['Rocephin', 'DBL Ceftriaxone'],
    drugClass: 'Third-Generation Cephalosporin Antibiotic',
    schedule: 'S4',
    apinch: 'Antimicrobial',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'neuro', 'acute-icu'],
    routes: ['IV', 'IM'],
    plainEnglishSummary:
      'A convenient once-daily hospital IV antibiotic that penetrates well into lungs, urine, and brain fluid (CSF), widely used for community-acquired pneumonia, pyelonephritis, and meningitis.',
    indications: [
      'Moderate-to-severe community-acquired pneumonia (CAP)',
      'Bacterial meningitis (high dose 2 g BD — crosses inflamed blood-brain barrier)',
      'Pyelonephritis, intra-abdominal infections, and severe gonococcal infections',
    ],
    preAdminChecks: [
      'Check cephalosporin AND severe penicillin allergy history (note: cross-reactivity between penicillins and ceftriaxone is very low ~1% due to distinct side chains, unless severe delayed reaction like SJS/DRESS — confirm with prescriber).',
      'CRITICAL IV COMPATIBILITY CHECK: NEVER co-administer with Calcium-containing IV fluids (Hartmann’s / Compound Sodium Lactate, TPN, IV calcium gluconate) in the same line — forms fatal insoluble precipitates!',
      'Ensure blood/urine cultures collected prior to initial dose.',
    ],
    nursingConsiderations: [
      'Dual renal and biliary excretion means it generally does NOT need dose reduction in renal impairment (major advantage in AKI patients!).',
      'Monitor for C. difficile diarrhoea and occasional biliary sludging/cholestasis with prolonged therapy.',
    ],
    redFlagAdverseEffects: [
      'Hypersensitivity / anaphylaxis',
      'Fatal calcium-ceftriaxone precipitation in lungs/kidneys (especially neonates, strictly avoid Y-site mixing with Hartmann’s in all ages)',
      'C. difficile colitis',
    ],
    linkedLabIds: ['wcc', 'crp', 'bilirubin', 'alp'],
    deepDive: {
      mechanismOfAction:
        'Binds penicillin-binding proteins (PBPs) to inhibit bacterial cell wall synthesis; strong Gram-negative coverage (excluding Pseudomonas and ESBLs) plus Streptococcus pneumoniae.',
      pharmacokinetics:
        'Long half-life (~8 hours) permitting once-daily dosing (BD in meningitis); 50–60% renal and 40–50% biliary excretion.',
      keyInteractions: [
        'Calcium-containing IV solutions (Hartmann’s/Ringer’s): strictly incompatible — flush line thoroughly with 0.9% NaCl before and after.',
        'Warfarin: may modestly enhance anticoagulation (INR rise) via gut flora Vitamin K reduction.',
      ],
      administrationPearls: [
        'For IM injection, reconstitute with 1% lignocaine (per AIDH) to reduce severe injection pain — NEVER give lignocaine-reconstituted ceftriaxone intravenously!',
      ],
    },
  },
  {
    id: 'pantoprazole',
    genericName: 'Pantoprazole',
    brandNamesAU: ['Somac', 'Ozpan'],
    drugClass: 'Proton Pump Inhibitor (PPI)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu', 'clinical-mh'],
    routes: ['PO', 'IV'],
    plainEnglishSummary:
      'Strongly shuts down stomach acid production to heal ulcers, protect the stomach during upper GI bleeding or high-risk medications, and manage reflux (GORD).',
    indications: [
      'Upper gastrointestinal haemorrhage (high-dose IV bolus + infusion or BD IV)',
      'GORD, peptic ulcer disease, and NSAID/dual-antiplatelet gastroprotection',
      'Stress ulcer prophylaxis in ventilated/high-risk ICU patients',
    ],
    preAdminChecks: [
      'Confirm swallowing ability — enteric-coated tablets MUST be swallowed whole (never crush or halve, as stomach acid destroys the active drug).',
      'Check if long-term therapy is still indicated (part of deprescribing review) and check Magnesium (Mg2+) if patient is on long-term PPIs.',
    ],
    nursingConsiderations: [
      'Give oral doses 30–60 minutes BEFORE breakfast (proton pumps are activated by eating, so pre-meal timing maximises acid suppression).',
      'In acute upper GI bleeding, remember IV PPI is an adjunct — priority remains haemodynamic resuscitation, Hb monitoring, and urgent endoscopy.',
      'Long-term PPI use increases risk of hypomagnesaemia, C. difficile infection, Vitamin B12 malabsorption, and fragility fractures.',
    ],
    redFlagAdverseEffects: [
      'Severe hypomagnesaemia (arrhythmias, tetany, refractory hypokalaemia) with prolonged therapy',
      'Increased risk of C. difficile colitis and acute interstitial nephritis (rare)',
    ],
    linkedLabIds: ['magnesium', 'haemoglobin', 'creatinine'],
    deepDive: {
      mechanismOfAction:
        'Irreversibly inhibits the gastric parietal cell H+/K+-ATPase ("proton pump"), blocking the final common step of acid secretion until new pumps are synthesised (~24–48 h).',
      pharmacokinetics:
        'Less CYP2C19 inhibition than omeprazole/esomeprazole — making pantoprazole the preferred PPI for patients taking clopidogrel!',
      keyInteractions: [
        'High-dose methotrexate: PPIs can delay methotrexate elimination.',
        'Drugs needing gastric acid for absorption (ketoconazole, some iron/thyroxine timings).',
      ],
      administrationPearls: [
        'Preferred over omeprazole/esomeprazole alongside clopidogrel because it has minimal interference with CYP2C19 activation of clopidogrel.',
      ],
    },
  },
  {
    id: 'ondansetron',
    genericName: 'Ondansetron',
    brandNamesAU: ['Zofran', 'Ondaz'],
    drugClass: '5-HT3 Receptor Antagonist (Antiemetic)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu', 'neuro'],
    routes: ['PO (Tablet / Wafer)', 'IV'],
    plainEnglishSummary:
      'A fast, non-sedating anti-nausea medication widely used post-operatively, in ED, and during chemotherapy without causing drowsiness or movement side effects.',
    indications: [
      'Post-operative nausea and vomiting (PONV)',
      'Chemotherapy- or radiotherapy-induced nausea and vomiting',
      'Acute undifferentiated nausea/vomiting in hospital wards',
    ],
    preAdminChecks: [
      'Check for QTc prolongation risk: review ECG (if available), electrolytes (K+ and Mg2+), and concurrent QT-prolonging drugs (amiodarone, haloperidol, macrolides).',
      'Check bowel chart: ondansetron causes significant constipation (especially combined with post-op opioids!).',
      'Avoid relying on it in suspected mechanical bowel obstruction (masks progressive vomiting without treating obstruction).',
    ],
    nursingConsiderations: [
      'Safe choice in Parkinson’s disease (unlike metoclopramide/Maxolon or prochlorperazine/Stemetil, which block dopamine and severely worsen Parkinsonism!).',
      'Orally disintegrating wafers (ODT) dissolve rapidly on the tongue without water — push gently through foil backing rather than punching out so the wafer doesn’t crumble.',
      'Reassess nausea 20–30 minutes post-dose; watch for mild headache.',
    ],
    redFlagAdverseEffects: [
      'QTc prolongation → Torsades de Pointes (dose-dependent; avoid single IV doses > 16 mg, lower caps in older adults)',
      'Serotonin syndrome (rare, when stacked with multiple serotonergic drugs)',
      'Severe constipation / ileus in post-operative patients',
    ],
    linkedLabIds: ['potassium', 'magnesium'],
    deepDive: {
      mechanismOfAction:
        'Selectively antagonises serotonin 5-HT3 receptors in the chemoreceptor trigger zone (CTZ) of the brainstem and vagal afferents in the GI tract.',
      pharmacokinetics:
        'IV onset within 5–10 minutes; hepatic metabolism (CYP3A4/2D6) — limit total daily dose to 8 mg in severe hepatic impairment.',
      keyInteractions: [
        'Apomorphine: strictly contraindicated (profound hypotension and loss of consciousness).',
        'Tramadol: ondansetron can blunt tramadol’s analgesic effect via 5-HT3 blockade.',
        'Other QT-prolonging medications.',
      ],
      administrationPearls: [
        'Administer IV bolus slowly over 2–5 minutes (fast push increases headache and QTc/visual disturbance risk).',
      ],
    },
  },
  {
    id: 'clopidogrel',
    genericName: 'Clopidogrel',
    brandNamesAU: ['Plavix', 'Iscover'],
    drugClass: 'Antiplatelet (P2Y12 Inhibitor)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'neuro', 'clinical-mh'],
    routes: ['PO'],
    plainEnglishSummary:
      'Stops platelets from clumping together to prevent heart attacks, ischaemic strokes, and life-threatening clotting inside newly placed coronary stents.',
    indications: [
      'Secondary prevention after ischaemic stroke or TIA',
      'Dual antiplatelet therapy (DAPT) with aspirin after ACS or coronary artery stenting',
      'Peripheral arterial disease (PAD)',
    ],
    preAdminChecks: [
      'NEVER hold antiplatelets casually without cardiology/medical sign-off if patient has a recent coronary stent (< 6–12 months) — premature cessation causes catastrophic stent thrombosis!',
      'Check for active bleeding, falling haemoglobin, thrombocytopenia, or scheduled surgery (typically held 5–7 days pre-op if safe).',
    ],
    nursingConsiderations: [
      'Watch for easy bruising, prolonged oozing after venepuncture (apply firm pressure longer!), epistaxis, or GI bleeding.',
      'Check which PPI the patient takes: pantoprazole is safe, whereas omeprazole/esomeprazole reduce clopidogrel activation.',
    ],
    redFlagAdverseEffects: [
      'Major GI or intracranial bleeding',
      'Thrombotic thrombocytopenic purpura (TTP — very rare emergency: fever, thrombocytopenia, haemolytic anaemia, neuro signs)',
    ],
    linkedLabIds: ['haemoglobin', 'platelets'],
    deepDive: {
      mechanismOfAction:
        'Prodrug irreversibly inhibiting the platelet ADP P2Y12 receptor for the entire 7–10 day lifespan of the platelet, preventing GPIIb/IIIa activation and platelet aggregation.',
      pharmacokinetics:
        'Requires two-step hepatic bioactivation mainly via CYP2C19; loading dose (300–600 mg) achieves rapid antiplatelet effect in acute coronary/stroke settings.',
      keyInteractions: [
        'Omeprazole / esomeprazole: inhibit CYP2C19 and blunt clopidogrel efficacy (use pantoprazole instead).',
        'Anticoagulants (warfarin, DOACs) & NSAIDs: markedly increased bleeding risk.',
      ],
      administrationPearls: ['Can be taken with or without food; consistent daily dosing is critical.'],
    },
  },
  {
    id: 'salbutamol',
    genericName: 'Salbutamol',
    brandNamesAU: ['Ventolin', 'Asmol'],
    drugClass: 'Short-Acting Beta-2 Agonist (SABA Bronchodilator)',
    schedule: 'S3',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu', 'clinical-mh'],
    routes: ['Inhaled (pMDI + Spacer)', 'Nebulised', 'IV (severe ICU asthma)'],
    plainEnglishSummary:
      'Relaxes tight airway muscles within minutes to relieve wheeze in asthma/COPD, and at high nebulised doses also helps shift dangerously high blood potassium into cells.',
    indications: [
      'Acute bronchospasm in asthma and COPD',
      'Adjunct emergency treatment of severe hyperkalaemia (high-dose nebulised 10–20 mg shifts K+ intracellularly)',
    ],
    preAdminChecks: [
      'Auscultate chest, measure respiratory rate, SpO2, work of breathing, and baseline heart rate.',
      'In COPD patients with chronic hypercapnia, drive nebulisers with MEDICAL AIR (not high-flow wall oxygen unless severely hypoxic) to prevent CO2 narcosis!',
      'Check Potassium (K+) if frequent back-to-back nebulisers are given (beta-2 stimulation drives K+ into cells and lowers serum K+!).',
    ],
    nursingConsiderations: [
      'In mild-to-moderate asthma/COPD, a pMDI + Spacer (4–12 puffs) delivers medication just as effectively as a nebuliser with fewer side effects and less aerosol spread.',
      'Reassure patients that mild hand tremor and faster heart rate are expected transient side effects.',
      'Watch for a "silent chest" (diminishing wheeze with rising effort/drowsiness) — indicates critical airway closure, NOT improvement! Call a MET immediately.',
    ],
    redFlagAdverseEffects: [
      'Severe tachycardia, palpitations, or arrhythmias (especially in ischaemic heart disease)',
      'Hypokalaemia and transient lactic acidosis (beta-2 adrenergic glycolysis) with repeated high doses',
    ],
    linkedLabIds: ['potassium', 'paco2', 'pao2', 'lactate'],
    deepDive: {
      mechanismOfAction:
        'Selectively stimulates beta-2 adrenergic receptors on bronchial smooth muscle (raising cAMP → bronchodilation) and activates Na+/K+-ATPase pumps on skeletal muscle (shifting K+ intracellularly).',
      pharmacokinetics:
        'Inhaled onset within 5 minutes, peak 30–60 min, duration 4–6 hours.',
      keyInteractions: [
        'Non-selective beta-blockers (propranolol, carvedilol): directly antagonise bronchodilation.',
        'Loop diuretics & steroids: additive hypokalaemia.',
      ],
      administrationPearls: [
        'Always verify oxygen target (88–92% in known CO2-retaining COPD vs 92–96% in acute asthma) when administering nebulisers.',
      ],
    },
  },
  {
    id: 'metronidazole',
    genericName: 'Metronidazole',
    brandNamesAU: ['Flagyl', 'Metrogyl'],
    drugClass: 'Nitroimidazole Antibiotic (Anaerobic & Protozoal)',
    schedule: 'S4',
    apinch: 'Antimicrobial',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['PO', 'IV'],
    plainEnglishSummary:
      'Targets anaerobic bacteria living in the gut, pelvis, deep wounds, and dental abscesses — famously interacts badly with Warfarin and alcohol.',
    indications: [
      'Intra-abdominal sepsis, diverticulitis, and surgical prophylaxis (often paired with ceftriaxone)',
      'Mild-to-moderate C. difficile infection (where oral vancomycin unavailable), bacterial vaginosis, and dental/pelvic abscesses',
    ],
    preAdminChecks: [
      'CRITICAL WARFARIN CHECK: Metronidazole strongly inhibits warfarin metabolism and can skyrocket INR within days — alert prescriber to reduce warfarin and monitor INR closely!',
      'Check if oral route is available: PO bioavailability is ~100% (same blood levels as IV!), so prompt IV-to-oral switch as soon as gut absorbs reliably.',
      'Counsel STRICT alcohol avoidance during therapy and for 48 hours after finishing.',
    ],
    nursingConsiderations: [
      'Warn patients about a metallic taste in the mouth, nausea (give PO with food), and harmless dark red-brown discolouration of urine.',
      'Monitor for peripheral neuropathy (tingling/numbness in feet/hands) or ataxia during prolonged courses (> 2–4 weeks).',
    ],
    redFlagAdverseEffects: [
      'Severe supratherapeutic INR / haemorrhage in warfarinised patients',
      'Disulfiram-like reaction with alcohol (severe flushing, vomiting, tachycardia, hypotension)',
      'Peripheral neuropathy or rare metronidazole encephalopathy with prolonged high cumulative doses',
    ],
    linkedLabIds: ['inr', 'wcc', 'crp'],
    deepDive: {
      mechanismOfAction:
        'Enters anaerobic organisms and is reduced into cytotoxic nitro-radicals that strand-break bacterial DNA.',
      pharmacokinetics:
        'Near 100% oral bioavailability; hepatic metabolism (reduce dose in severe cirrhosis).',
      keyInteractions: [
        'Warfarin: major CYP2C9 inhibition → severe bleeding risk.',
        'Alcohol (including alcohol-containing syrups): disulfiram reaction.',
        'Lithium: may elevate lithium levels.',
      ],
      administrationPearls: [
        'Ready-to-use IV minibags (500 mg/100 mL) infuse over 20–30 minutes; protect from prolonged direct light.',
      ],
    },
  },
  {
    id: 'midazolam',
    genericName: 'Midazolam',
    brandNamesAU: ['Hypnovel', 'Pfizer Midazolam'],
    drugClass: 'Short-Acting Benzodiazepine (S4D / S8 depending on state)',
    schedule: 'S4',
    apinch: 'Narcotics & Sedatives',
    highAlert: true,
    commonality: 'common',
    settings: ['acute-icu', 'neuro', 'med-surg'],
    routes: ['IV', 'IM', 'Intranasal (IN)', 'Buccal', 'Subcut (palliative)'],
    plainEnglishSummary:
      'A fast-acting calming and anti-seizure sedative used as first-line rescue for active seizures (status epilepticus), procedural sedation, severe agitation, and palliative distress.',
    indications: [
      'First-line emergency seizure termination (IM/IV/IN/buccal in status epilepticus)',
      'Procedural sedation and ICU sedation',
      'Palliative terminal restlessness, severe anxiety, and dyspnoea (subcut syringe driver)',
    ],
    preAdminChecks: [
      'Ensure airway equipment, pulse oximetry, and suction are IMMEDIATELY ready when giving IV/IM bolus doses!',
      'Check concurrent opioids or parenteral olanzapine (extreme risk of respiratory arrest/hypotension!).',
      'Verify concentration carefully: midazolam ampoules come in BOTH 5 mg/1 mL AND 5 mg/5 mL — catastrophic 5× dosing errors happen if ampoules are mixed up!',
    ],
    nursingConsiderations: [
      'Monitor continuous SpO2, respiratory rate, sedation score, and BP closely — peak respiratory depression occurs 2–5 min post-IV and 15–30 min post-IM.',
      'Be cautious in older adults: causes prolonged confusion, paradoxical agitation, and high falls risk.',
      'Note Australian scheduling: regulated as S4D (controlled accountability) or S8 depending on jurisdiction/hospital policy — always follow two-nurse controlled drug checks.',
    ],
    redFlagAdverseEffects: [
      'Apnoea, airway obstruction, and respiratory arrest (especially combined with opioids)',
      'Severe hypotension and prolonged sedation in renal/hepatic failure or elderly patients',
    ],
    reversalAgent: 'Flumazenil (IV — ONLY used selectively in non-benzodiazepine-dependent acute oversedation; AVOID in epilepsy/TCA overdose as it can trigger refractory seizures!)',
    linkedLabIds: ['paco2', 'ph'],
    deepDive: {
      mechanismOfAction:
        'Binds allosteric sites on GABA-A chloride channels, increasing frequency of channel opening and strongly enhancing inhibitory GABAergic tone in the CNS.',
      pharmacokinetics:
        'IV onset 1–3 min, IM onset 5–15 min; metabolised by CYP3A4 to active 1-hydroxymidazolam (renally excreted — accumulates during multi-day ICU infusions in AKI!).',
      keyInteractions: [
        'Opioids & parenteral olanzapine: synergistic fatal respiratory depression.',
        'CYP3A4 inhibitors (clarithromycin, azoles): markedly prolong sedation.',
      ],
      administrationPearls: [
        'For acute status epilepticus without IV access, IM (10 mg adult) or intranasal/buccal midazolam terminates seizures faster than waiting to establish a cannula.',
      ],
    },
  },
  {
    id: 'tapentadol',
    genericName: 'Tapentadol',
    brandNamesAU: ['Palexia IR', 'Palexia SR'],
    drugClass: 'Dual-Action Atypical Opioid Analgesic (S8 Controlled Drug)',
    schedule: 'S8',
    apinch: 'Narcotics & Sedatives',
    highAlert: true,
    commonality: 'common',
    settings: ['med-surg', 'spinal'],
    routes: ['PO (IR / SR)'],
    plainEnglishSummary:
      'A widely used Australian S8 pain medicine combining opioid pain relief with noradrenaline reuptake inhibition — helps both surgical and nerve pain with slightly less nausea/constipation than oxycodone.',
    indications: [
      'Moderate-to-severe acute post-operative or orthopaedic pain (Palexia IR)',
      'Severe chronic nociceptive or mixed neuropathic back/spinal pain (Palexia SR)',
    ],
    preAdminChecks: [
      'Check sedation score and respiratory rate; perform mandatory S8 controlled drug double-check.',
      'Distinguish Palexia IR (50 mg/75 mg — 4–6 hourly PRN) from Palexia SR (50–250 mg — strictly 12-hourly, NEVER crush!).',
      'Check chart for serotonergic drugs (SSRIs, SNRIs, MAOIs) and seizure history (lowers seizure threshold).',
    ],
    nursingConsiderations: [
      'Although better tolerated GI-wise than oxycodone, tapentadol STILL causes respiratory depression, sedation, falls, dependence, and constipation — monitor with the exact same S8 opioid vigilance!',
      'Watch for Serotonin Syndrome signs if combined with sertraline, venlafaxine, or duloxetine (agitation, sweating, clonus, tachycardia).',
      'Avoid in severe renal impairment (CrCl < 30 mL/min) or severe hepatic impairment.',
    ],
    redFlagAdverseEffects: [
      'Respiratory depression and oversedation (especially with benzodiazepines/pregabalin)',
      'Serotonin Syndrome and lowered seizure threshold',
      'Orthostatic hypotension and delirium in older adults',
    ],
    reversalAgent: 'Naloxone (reverses the mu-opioid respiratory depression component)',
    linkedLabIds: ['creatinine', 'egfr', 'paco2'],
    deepDive: {
      mechanismOfAction:
        'Dual mechanism: moderate mu-opioid receptor agonist + noradrenaline reuptake inhibitor (NRI) enhancing descending spinal pain inhibition (useful in mixed neuropathic pain). Unlike tramadol, requires no CYP2D6 bioactivation.',
      pharmacokinetics:
        'Conjugated primarily via glucuronidation (fewer CYP drug interactions than oxycodone/tramadol); excreted predominantly renally.',
      keyInteractions: [
        'MAOIs: strictly contraindicated within 14 days (hypertensive crisis / serotonin toxicity).',
        'SSRIs/SNRIs: monitor for serotonin toxicity.',
        'CNS depressants (benzodiazepines, pregabalin): additive respiratory depression.',
      ],
      administrationPearls: [
        'Palexia SR tablets are engineered to be crush-resistant; swallow whole with water.',
      ],
    },
  },
  {
    id: 'sacubitril-valsartan',
    genericName: 'Sacubitril + Valsartan',
    brandNamesAU: ['Entresto'],
    drugClass: 'ARNI (Angiotensin Receptor–Neprilysin Inhibitor)',
    laymanClass: 'Modern Heart-Failure Protector (Helps Heart Pump & Relaxes Vessels)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['PO'],
    plainEnglishSummary:
      'A cornerstone modern heart-failure tablet combining two actions in one pill: valsartan blocks blood-vessel tightening while sacubitril boosts natural heart-protecting peptides that help clear fluid and reduce strain on a weak heart.',
    indications: [
      'Heart failure with reduced ejection fraction (HFrEF — core pillar of guideline therapy)',
      'Chronic symptomatic heart failure under cardiology / physician management',
    ],
    preAdminChecks: [
      'CRITICAL 36-HOUR WASHOUT RULE: NEVER administer within 36 hours of an ACE inhibitor (e.g., Ramipril, Perindopril) — combining or overlapping them risks severe, life-threatening angioedema (airway/tongue swelling)!',
      'Check Blood Pressure (lying & standing) — Entresto lowers BP more strongly than ACEi/ARBs alone; question/escalate symptomatic hypotension!',
      'Check UEC (Potassium K+ & eGFR/Creatinine) — risk of hyperkalaemia and acute renal decline (especially alongside Spironolactone or NSAIDs).',
      'Verify NO duplicate ARB (e.g., Candesartan, Irbesartan) is still charted alongside Entresto!',
    ],
    nursingConsiderations: [
      'Dosed TWICE DAILY (BD); watch daily weights, ankle oedema, dyspnoea, and postural dizziness during up-titration.',
      'LAB PEARL: Sacubitril slows BNP breakdown, so serum BNP levels rise artificially on Entresto — Australian hospitals monitor NT-proBNP instead to track heart failure response!',
      'Avoid concurrent NSAIDs ("Triple Whammy" kidney injury) and avoid potassium-salt substitutes unless prescribed.',
      'Re-assess closely during intercurrent vomiting/diarrhoea or sepsis ("sick-day" hypotension/AKI risk — escalate to MO).',
    ],
    redFlagAdverseEffects: [
      'Angioedema (rapid swelling of lips, tongue, face, or throat — AIRWAY EMERGENCY; stop drug and escalate immediately!)',
      'Symptomatic hypotension / syncope & falls',
      'Hyperkalaemia (K+ > 5.5 mmol/L) and Acute Kidney Injury',
    ],
    linkedLabIds: ['potassium', 'creatinine', 'egfr', 'sodium'],
    deepDive: {
      mechanismOfAction:
        'Dual therapy: Sacubitril inhibits neprilysin (preserving endogenous natriuretic peptides that promote vasodilation and sodium/water excretion) while Valsartan blocks AT1 angiotensin II receptors (preventing vasoconstriction, aldosterone release, and cardiac remodelling).',
      pharmacokinetics:
        'Taken BD with or without food; sacubitril is converted to active sacubitrilat (renally cleared) while valsartan is predominantly biliary-cleared. Avoid in severe hepatic impairment or pregnancy (teratogenic!).',
      keyInteractions: [
        'ACE inhibitors (Ramipril, Perindopril, Enalapril): STRICTLY CONTRAINDICATED within 36 hours (angioedema!).',
        'Spironolactone, potassium supplements, trimethoprim: additive hyperkalaemia.',
        'NSAIDs & loop diuretics: additive AKI / hypotension risk.',
      ],
      administrationPearls: [
        'Available in Australia in three strengths (24/26 mg, 49/51 mg, 97/103 mg — often spoken as "Entresto 49/51 BD"); always confirm exact tablet strength on chart.',
      ],
    },
  },
  {
    id: 'bisoprolol',
    genericName: 'Bisoprolol',
    brandNamesAU: ['Bicor', 'Bispro'],
    drugClass: 'Highly Cardioselective Beta-1 Blocker',
    laymanClass: 'Heart-Failure & Heart-Rate Slowing Medicine (Gentle Beta-Blocker)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['PO'],
    plainEnglishSummary:
      'A once-daily, highly heart-selective beta-blocker widely prescribed in Australian heart-failure and AF wards to slow a racing heart, calm adrenaline strain, and help the heart fill more efficiently.',
    indications: [
      'Heart failure with reduced ejection fraction (HFrEF — key survival pillar)',
      'Atrial fibrillation rate control',
      'Ischaemic heart disease / angina & hypertension',
    ],
    preAdminChecks: [
      'Check Heart Rate and Blood Pressure BEFORE giving — verify local hold parameters (illustrative study check: question/hold if HR < 50–55 bpm, symptomatic bradycardia, or SBP < 90–100 mmHg).',
      'Assess for acute decompensated heart failure (new bibasal crackles, worsening orthopnoea, sudden weight gain) or severe wheeze/bronchospasm — escalate before up-titrating!',
      'Review ECG / cardiac history for 2nd- or 3rd-degree AV heart block.',
    ],
    nursingConsiderations: [
      'Started "low and slow" in heart failure (illustrative study example: 1.25 mg daily titrating gradually over weeks) — mild transient fatigue can occur early on.',
      'NEVER stop abruptly — sudden withdrawal triggers rebound tachycardia, worsening angina, or myocardial infarction!',
      'More beta-1 cardioselective than carvedilol/propranolol (better tolerated in mild COPD), though still monitor carefully in reactive asthma.',
      'In diabetic patients, beta-blockers can MASK warning signs of hypoglycaemia (tremor & palpitations — sweating usually remains!).',
    ],
    redFlagAdverseEffects: [
      'Symptomatic bradycardia, high-grade AV block, or cardiogenic shock',
      'Worsening acute pulmonary oedema / decompensated heart failure during rapid initiation',
      'Hypotension, dizziness, or bronchospasm in severe asthma',
    ],
    linkedLabIds: ['potassium', 'bgl', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Highly selective competitive antagonist of cardiac beta-1 adrenergic receptors — reduces SA-node firing, slows AV-node conduction, decreases myocardial oxygen demand, and blunts chronic maladaptive sympathetic stimulation in heart failure.',
      pharmacokinetics:
        'Balanced 50% hepatic / 50% renal clearance; long half-life (~10–12 h) supporting once-daily morning dosing.',
      keyInteractions: [
        'Verapamil, diltiazem, digoxin, amiodarone: additive severe bradycardia and AV heart block.',
        'Insulin / sulfonylureas: masks tachycardia/tremor signs of hypoglycaemia.',
      ],
      administrationPearls: [
        'Usually taken in the morning with or without food; check daily weights and breathlessness trends on heart-failure wards.',
      ],
    },
  },
  {
    id: 'carvedilol',
    genericName: 'Carvedilol',
    brandNamesAU: ['Dilatrend', 'Kredex'],
    drugClass: 'Non-Selective Beta + Alpha-1 Blocker',
    laymanClass: 'Heart-Failure & Blood-Pressure Beta-Blocker (Also Relaxes Vessels)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg'],
    routes: ['PO'],
    plainEnglishSummary:
      'A classic heart-failure beta-blocker (sibling to bisoprolol and metoprolol) that slows the heart AND relaxes blood vessels via alpha-1 blockade — great for weak hearts, but requires giving WITH FOOD to cut postural dizziness.',
    indications: [
      'Heart failure with reduced ejection fraction (HFrEF)',
      'Left ventricular dysfunction post-myocardial infarction',
      'Hypertension & portal hypertension prophylaxis (varices)',
    ],
    preAdminChecks: [
      'Check Heart Rate AND lying/standing Blood Pressure — alpha-1 blockade causes stronger postural hypotension than bisoprolol/metoprolol!',
      'Check respiratory history: NON-SELECTIVE beta-2 blockade can precipitate severe bronchospasm — generally AVOID in asthma!',
      'Confirm meal timing: ALWAYS give WITH FOOD to slow peak absorption and minimise orthostatic dizziness.',
    ],
    nursingConsiderations: [
      'Dosed TWICE DAILY (BD) with meals; start low and titrate slowly under medical guidance.',
      'Monitor for fluid retention / weight gain during initiation, plus falls precautions when standing.',
      'Never cease abruptly (rebound ischaemia/tachycardia) and remember it masks hypoglycaemia tremor/tachycardia.',
    ],
    redFlagAdverseEffects: [
      'Severe bronchospasm / wheeze in patients with asthma or reactive airways',
      'Marked orthostatic hypotension, syncope & falls',
      'Symptomatic bradycardia, AV heart block, or worsening acute heart failure',
    ],
    linkedLabIds: ['bgl', 'potassium', 'alt'],
    deepDive: {
      mechanismOfAction:
        'Blocks beta-1 (slows HR & protects myocardium), beta-2 (airway caution), AND alpha-1 vascular receptors (arterial vasodilation lowering afterload).',
      pharmacokinetics:
        'Extensive hepatic metabolism (CYP2D6); food slows absorption rate without reducing total bioavailability, smoothing out orthostatic BP dips.',
      keyInteractions: [
        'Diltiazem, verapamil, digoxin, amiodarone: severe bradycardia / AV block.',
        'Beta-2 bronchodilators (salbutamol): antagonises bronchodilation.',
      ],
      administrationPearls: [
        'Contrast cleanly with Bisoprolol: Bisoprolol = OD & beta-1 selective; Carvedilol = BD with food & non-selective beta + alpha-1.',
      ],
    },
  },
  {
    id: 'spironolactone',
    genericName: 'Spironolactone',
    brandNamesAU: ['Aldactone', 'Spiractin'],
    drugClass: 'Potassium-Sparing Diuretic (Aldosterone Antagonist / MRA)',
    laymanClass: 'Heart-Protecting Water Pill (Holds Onto Potassium)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg'],
    routes: ['PO'],
    plainEnglishSummary:
      'A gentle water pill and core heart-failure & liver-ascites protector that blocks aldosterone — unlike furosemide, it HOLDS ONTO potassium, making high K+ its biggest ward danger.',
    indications: [
      'Heart failure with reduced ejection fraction (HFrEF — core survival pillar alongside Entresto & Bisoprolol)',
      'Cirrhosis with ascites / hepatic oedema',
      'Resistant hypertension & primary hyperaldosteronism',
    ],
    preAdminChecks: [
      'CHECK POTASSIUM (K+) AND eGFR / CREATININE BEFORE GIVING — high risk of life-threatening HYPERKALAEMIA (especially if K+ > 5.0 mmol/L or eGFR < 30 mL/min)!',
      'Audit chart for potassium-stacking medicines: Entresto, Ramipril/Candesartan, oral/IV K+ supplements, NSAIDs, or trimethoprim.',
      'Check Blood Pressure and daily weights / fluid balance.',
    ],
    nursingConsiderations: [
      'Give in the MORNING with food (improves absorption and reduces nocturia).',
      'Remember the classic pairing: Furosemide WASTES K+, while Spironolactone SAVES K+ — never assume all diuretics drop potassium!',
      'Watch for hyponatraemia (Na+) and endocrine side effects on long-term therapy (gynaecomastia/breast tenderness in men — eplerenone is a selective alternative).',
    ],
    redFlagAdverseEffects: [
      'Severe Hyperkalaemia (peaked T waves, bradycardia, lethal cardiac arrhythmias!)',
      'Acute Kidney Injury & metabolic acidosis',
      'Hyponatraemia and hypotension/dehydration',
    ],
    linkedLabIds: ['potassium', 'sodium', 'creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Competitively blocks mineralocorticoid (aldosterone) receptors in the renal collecting duct (excreting Na+/water while sparing K+) and inhibits aldosterone-driven myocardial fibrosis in heart failure.',
      pharmacokinetics:
        'Converted to long-acting active metabolites (canrenone); peak diuretic/anti-aldosterone effect develops over 2–3 days.',
      keyInteractions: [
        'ACEi (Ramipril), ARBs (Candesartan), ARNI (Entresto), K+ supplements, Trimethoprim: severe Hyperkalaemia.',
        'NSAIDs: blunt diuretic effect and precipitate AKI + hyperkalaemia.',
        'Lithium: reduces renal clearance, raising lithium toxicity risk.',
      ],
      administrationPearls: [
        'Advise patients to avoid salt substitutes (which are often potassium chloride!) while taking spironolactone.',
      ],
    },
  },
  {
    id: 'empagliflozin',
    genericName: 'Empagliflozin',
    brandNamesAU: ['Jardiance'],
    drugClass: 'SGLT2 Inhibitor (Cardiorenal & Antidiabetic Agent)',
    laymanClass: 'Heart, Kidney & Blood-Sugar Protector (Flushes Extra Sugar in Urine)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'acute-icu'],
    routes: ['PO'],
    plainEnglishSummary:
      'A modern heart-failure, kidney-protection, and Type 2 diabetes tablet that makes the kidneys flush excess glucose and sodium into urine — widely prescribed even to NON-diabetic heart failure patients, with a famous peri-op/sick-day ketoacidosis rule.',
    indications: [
      'Heart failure (both HFrEF and HFpEF — regardless of diabetes status!)',
      'Chronic kidney disease (slows progression of kidney failure)',
      'Type 2 diabetes mellitus (cardiovascular & glycaemic benefit)',
    ],
    preAdminChecks: [
      'CHECK FASTING / SURGERY / SICK-DAY STATUS: Per Australian peri-operative (ADS/ANZCA) guidance, SGLT2 inhibitors MUST usually be withheld for 3 days before surgery/colonoscopy or during acute severe illness/vomiting/NBM to prevent Euglycaemic DKA!',
      'Do NOT assume it is only for diabetes — if charted for Heart Failure or CKD with a normal BGL (e.g., 5.2 mmol/L), it rarely causes hypoglycaemia on its own; verify indication before holding!',
      'Check hydration status, BP (mild osmotic diuresis), and renal function.',
    ],
    nursingConsiderations: [
      'EUGLYCAEMIC DKA ALERT: If a patient on Jardiance (or sibling Dapagliflozin / Forxiga) develops nausea, vomiting, abdominal pain, fast breathing, or lethargy, CHECK BLOOD KETONES IMMEDIATELY even if their BGL is only 8–12 mmol/L!',
      'Monitor for postural dizziness (especially when combined with Furosemide or Entresto) and educate patients on genital hygiene (sugar in urine increases thrush/UTI risk).',
      'Note: Mild initial dip in eGFR on starting is often expected haemodynamic kidney offloading, but escalate sudden AKI or oliguria.',
    ],
    redFlagAdverseEffects: [
      'EUGLYCAEMIC DIABETIC KETOACIDOSIS (DKA with normal/near-normal BGL — high blood ketones + metabolic acidosis!)',
      'Volume depletion, orthostatic hypotension & AKI during intercurrent dehydration',
      'Genital mycotic infections, severe UTI, or rare Fournier’s gangrene (perineal pain/redness/swelling + fever = surgical emergency!)',
    ],
    linkedLabIds: ['bgl', 'bicarbonate', 'ph', 'egfr', 'creatinine'],
    deepDive: {
      mechanismOfAction:
        'Inhibits sodium–glucose co-transporter 2 (SGLT2) in the proximal renal tubule, increasing urinary excretion of glucose and sodium — reducing cardiac preload/afterload, intraglomerular pressure, and hospitalisations for heart failure.',
      pharmacokinetics:
        'Once-daily oral dosing (morning, with or without food); sibling SGLT2 inhibitor Dapagliflozin (Forxiga) shares the same cardiorenal benefits and exact same Euglycaemic DKA & 3-day pre-op hold rules.',
      keyInteractions: [
        'Loop diuretics (Furosemide) & Entresto: additive volume depletion / postural hypotension.',
        'Insulin / sulfonylureas: monitor BGL when combined in diabetic patients.',
      ],
      administrationPearls: [
        'Always flag SGLT2 inhibitors (Jardiance / Forxiga / Glyxambi / Jardiamet) prominently on pre-admission surgical checklists!',
      ],
    },
  },
  {
    id: 'candesartan',
    genericName: 'Candesartan',
    brandNamesAU: ['Atacand', 'Candesan'],
    drugClass: 'Angiotensin II Receptor Blocker (ARB)',
    laymanClass: 'Blood Pressure & Heart/Kidney Protector (Cough-Free ACEi Cousin)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg'],
    routes: ['PO'],
    plainEnglishSummary:
      'A widely used Australian blood-pressure and heart-failure medicine closely related to ACE inhibitors (like Ramipril) — delivers the same heart/kidney protection WITHOUT triggering the classic dry ACEi cough.',
    indications: [
      'Hypertension (high blood pressure)',
      'Heart failure with reduced ejection fraction (when ACEi is not tolerated or Entresto is unsuitable)',
      'Migraine prophylaxis (off-label specialist use in Australia)',
    ],
    preAdminChecks: [
      'Check Blood Pressure (lying & standing) before administering.',
      'Check UEC (Potassium K+, Creatinine & eGFR) — risk of hyperkalaemia and AKI, especially in dehydration or renal artery stenosis.',
      'Verify NO duplicate ACE inhibitor (Ramipril/Perindopril) or ARNI (Entresto) is co-charted, and verify NO concurrent NSAID ("Triple Whammy" with diuretic!).',
    ],
    nursingConsiderations: [
      'Often chosen when a patient develops a persistent dry tickly cough on Ramipril or Perindopril (ARBs do not raise bradykinin).',
      'Watch closely during acute illness/gastroenteritis/sepsis ("sick-day" AKI & hypotension risk — escalate to MO regarding temporary hold).',
      'Strictly contraindicated in pregnancy (foetal renal toxicity).',
    ],
    redFlagAdverseEffects: [
      'Hyperkalaemia (K+ > 5.5 mmol/L)',
      'Acute Kidney Injury (especially as part of Triple Whammy: ARB + Diuretic + NSAID)',
      'Symptomatic hypotension / syncope & rare angioedema',
    ],
    linkedLabIds: ['potassium', 'creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Selectively blocks angiotensin II type-1 (AT1) receptors on vascular smooth muscle and adrenal cortex — causing vasodilation and lowered aldosterone without blocking bradykinin breakdown (avoiding dry cough).',
      pharmacokinetics:
        'Prodrug (candesartan cilexetil) converted on absorption; long duration supporting once-daily dosing. Sibling Australian ARBs include Irbesartan (Avapro), Telmisartan (Micardis), and Valsartan.',
      keyInteractions: [
        'NSAIDs + Diuretics: "Triple Whammy" Acute Kidney Injury.',
        'Spironolactone, potassium supplements, trimethoprim: Hyperkalaemia.',
        'Lithium: reduces renal excretion → lithium toxicity.',
      ],
      administrationPearls: [
        'Never combine an ARB (Candesartan/Irbesartan) with an ACE inhibitor or Entresto — dual RAAS blockade increases AKI and hyperkalaemia without added benefit.',
      ],
    },
  },
  {
    id: 'atorvastatin',
    genericName: 'Atorvastatin',
    brandNamesAU: ['Lipitor', 'Trovas', 'Atorvachol'],
    drugClass: 'HMG-CoA Reductase Inhibitor (Statin)',
    laymanClass: 'Cholesterol-Lowering & Plaque-Stabilising Medicine',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['med-surg', 'neuro'],
    routes: ['PO'],
    plainEnglishSummary:
      'One of Australia’s most prescribed daily tablets after heart attacks, strokes, or for high cholesterol — lowers LDL ("bad") cholesterol and stabilises arterial plaques so they are less likely to rupture and clot.',
    indications: [
      'Secondary prevention post-MI, ACS, ischaemic stroke, or TIA (high-intensity therapy)',
      'Primary cardiovascular risk reduction & hypercholesterolaemia',
    ],
    preAdminChecks: [
      'Check baseline LFTs (ALT/AST) and assess for active liver disease.',
      'Ask about unexplained diffuse muscle aches, weakness, or dark tea-coloured urine (statin myopathy / rare rhabdomyolysis — check CK!).',
      'Review CYP3A4 drug interactions (clarithromycin, erythromycin, ciclosporin, high-dose grapefruit juice) which spike statin toxicity.',
    ],
    nursingConsiderations: [
      'Unlike older short-acting simvastatin (which must be taken at night), atorvastatin and sibling rosuvastatin (Crestor) have long half-lives and can be taken at ANY consistent time of day!',
      'Do NOT casually withhold long-term statins during hospital admission for ACS or stroke — continuity improves vascular outcomes.',
      'Educate patients that mild transient aches should be reported rather than silently stopping treatment without medical advice.',
    ],
    redFlagAdverseEffects: [
      'Rhabdomyolysis (rare but serious: severe diffuse muscle pain/weakness, dark brown myoglobinuria, markedly elevated CK & Acute Kidney Injury!)',
      'Drug-induced transaminitis / hepatotoxicity (markedly elevated ALT/AST > 3× ULN)',
    ],
    linkedLabIds: ['alt', 'ast', 'creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Competitively inhibits HMG-CoA reductase (the rate-limiting liver enzyme in cholesterol synthesis), upregulating hepatic LDL receptors to clear LDL cholesterol and exerting anti-inflammatory plaque-stabilising effects.',
      pharmacokinetics:
        'Metabolised predominantly by CYP3A4; long active half-life (~14–30 h). Sibling Rosuvastatin (Crestor) is less CYP3A4-dependent.',
      keyInteractions: [
        'Clarithromycin / erythromycin / itraconazole / ciclosporin: strong CYP3A4 inhibition markedly increases rhabdomyolysis risk (often pause statin during clarithromycin course!).',
        'Gemfibrozil / colchicine: additive myopathy risk.',
      ],
      administrationPearls: [
        'Check chart if a patient is newly prescribed Clarithromycin for community-acquired pneumonia — flag Atorvastatin/Simvastatin to the prescriber/pharmacist for temporary hold!',
      ],
    },
  },
]
