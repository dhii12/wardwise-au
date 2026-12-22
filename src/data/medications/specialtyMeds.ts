import type { Medication } from '../../types/clinical'

export const SPECIALTY_MEDICATIONS: Medication[] = [
  // ================= NEURO & STROKE =================
  {
    id: 'levetiracetam',
    genericName: 'Levetiracetam',
    brandNamesAU: ['Keppra', 'Kevtam'],
    drugClass: 'Antiepileptic (Anticonvulsant)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['neuro', 'med-surg', 'acute-icu'],
    routes: ['PO', 'IV'],
    plainEnglishSummary:
      'A widely used, clean anti-seizure medication favoured in hospital neuro and stroke units because it acts quickly, has an easy 1:1 PO-to-IV switch, and causes almost no drug interactions.',
    indications: [
      'Focal and generalised tonic-clonic seizures',
      'Second-line IV therapy for status epilepticus',
      'Seizure prophylaxis in selected neurosurgical / brain tumour patients',
    ],
    preAdminChecks: [
      'Check renal function (CrCl/eGFR): primarily renally excreted, so doses must be reduced in renal impairment.',
      'Check neuro observations, seizure chart, and assess mood/behavioural changes ("Keppra rage").',
      'Ensure doses are NEVER missed or delayed — if patient becomes NBM/dysphagic, request immediate switch to identical IV dose (1:1 bioequivalence!).',
    ],
    nursingConsiderations: [
      'Monitor for behavioural side effects: irritability, agitation, aggression, depression, or suicidal ideation — report early so prescribers can consider Vitamin B6 adjunct or alternative.',
      'Does NOT require routine serum drug level monitoring (unlike phenytoin or valproate).',
      'Avoid abrupt cessation — taper gradually unless switching under neurology supervision to prevent status epilepticus.',
    ],
    redFlagAdverseEffects: [
      'Severe behavioural/psychiatric changes (agitation, acute psychosis, suicidality)',
      'Somnolence/dizziness (falls risk) and rare severe skin reactions (SJS/TEN)',
    ],
    linkedLabIds: ['creatinine', 'egfr', 'sodium'],
    deepDive: {
      mechanismOfAction:
        'Binds synaptic vesicle protein 2A (SV2A) in presynaptic nerve terminals, modulating neurotransmitter release and dampening hypersynchronous epileptic firing.',
      pharmacokinetics:
        'Nearly 100% oral bioavailability (1:1 PO:IV conversion); minimal hepatic CYP metabolism, ~66% excreted unchanged in urine.',
      keyInteractions: [
        'Minimal CYP interactions — major clinical advantage over phenytoin/carbamazepine in polypharmacy patients.',
        'High-dose methotrexate: may reduce methotrexate clearance.',
      ],
      administrationPearls: [
        'Dilute IV dose in 100 mL compatible fluid (0.9% NaCl or 5% glucose) and infuse over 15 minutes (or per hospital status epilepticus protocol).',
      ],
    },
  },
  {
    id: 'sodium-valproate',
    genericName: 'Sodium Valproate',
    brandNamesAU: ['Epilim', 'Valpro'],
    drugClass: 'Broad-Spectrum Antiepileptic & Mood Stabiliser',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['neuro', 'clinical-mh', 'med-surg'],
    routes: ['PO (EC / Liquid)', 'IV'],
    plainEnglishSummary:
      'A broad-spectrum medication that calms abnormal brain electrical activity in epilepsy and stabilises mood in bipolar disorder — requires vigilance for liver, platelet, and ammonia toxicity.',
    indications: [
      'Generalised and focal epilepsy; status epilepticus (IV)',
      'Acute mania and maintenance therapy in Bipolar Affective Disorder',
      'Migraine prophylaxis',
    ],
    preAdminChecks: [
      'Check FBC (especially Platelets — valproate causes dose-dependent thrombocytopenia!) and baseline LFTs (ALT/AST).',
      'Confirm pregnancy prevention / status in patients of childbearing potential — HIGHLY TERATOGENIC (neural tube defects & neurodevelopmental harm).',
      'Check level of consciousness: new unexplained drowsiness, confusion, or vomiting requires an urgent AMMONIA level (even if LFTs are normal!).',
    ],
    nursingConsiderations: [
      'Enteric-coated (EC) tablets must NOT be crushed — use Epilim liquid or crushable tablets if patient has dysphagia or an NG tube.',
      'Monitor for tremor, weight gain, hair thinning, and signs of pancreatitis (severe epigastric pain radiating to back, vomiting).',
      'CRITICAL ANTIBIOTIC INTERACTION: Carbapenem antibiotics (meropenem, ertapenem) crash valproate blood levels by > 80% within 24 hours, triggering breakthrough seizures!',
    ],
    redFlagAdverseEffects: [
      'Hyperammonaemic encephalopathy (lethargy, confusion, ataxia, coma — can occur with completely normal LFTs!)',
      'Hepatotoxicity and acute pancreatitis',
      'Severe thrombocytopenia / coagulopathy',
    ],
    linkedLabIds: ['platelets', 'alt', 'ast', 'albumin'],
    deepDive: {
      mechanismOfAction:
        'Increases brain GABA concentrations, blocks voltage-gated sodium channels, and reduces T-type calcium currents.',
      pharmacokinetics:
        'Highly protein-bound (~90% to albumin); hepatically metabolised via glucuronidation and beta-oxidation. Low albumin increases free (active/toxic) valproate fraction.',
      keyInteractions: [
        'Meropenem / carbapenems: dramatic drop in valproate levels → breakthrough seizures (avoid combination!).',
        'Lamotrigine: valproate doubles lamotrigine levels and severely increases SJS/TEN rash risk.',
      ],
      administrationPearls: [
        'Administer with food to lessen GI upset; remember serum levels correlate poorly with efficacy and are mostly used to check adherence or suspected toxicity.',
      ],
    },
  },
  {
    id: 'phenytoin',
    genericName: 'Phenytoin',
    brandNamesAU: ['Dilantin'],
    drugClass: 'Antiepileptic (Sodium Channel Blocker)',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['neuro', 'acute-icu'],
    routes: ['PO', 'IV'],
    plainEnglishSummary:
      'An older but still encountered anti-seizure drug with tricky, non-linear kinetics where tiny dose changes can suddenly push patients into cerebellar toxicity.',
    indications: [
      'Status epilepticus (IV loading) and focal/generalised seizures',
      'Neurosurgical seizure prophylaxis (short-term)',
    ],
    preAdminChecks: [
      'Check serum Phenytoin level AND Albumin together — in hypoalbuminaemia, total phenytoin looks falsely low while active FREE phenytoin is toxic (calculate corrected phenytoin or order free level!).',
      'Check IV compatibility & rate strictly: ONLY dilute in 0.9% Sodium Chloride (precipitates instantly in glucose!), use a 0.22-micron inline filter, and NEVER exceed 50 mg/min (25 mg/min in elderly/cardiac patients) with continuous ECG & BP monitoring!',
      'Assess for cerebellar toxicity signs: nystagmus (flickering eyes), ataxia (unsteady gait), slurred speech, drowsiness.',
    ],
    nursingConsiderations: [
      'CRITICAL NG TUBE PEARL: Enteral tube feeds bind phenytoin and slash absorption by up to 75% — hold enteral feeds for 1–2 hours BEFORE and AFTER phenytoin doses and flush thoroughly with water!',
      'Inspect IV cannula closely — high pH (12!) causes catastrophic Purple Glove Syndrome / tissue necrosis if extravasated; flush with NS before and after.',
      'Check gingival health (gum hyperplasia) and maintain good oral hygiene in chronic users.',
    ],
    redFlagAdverseEffects: [
      'IV hypotension, bradycardia, and cardiac arrhythmias if infused too rapidly',
      'Purple Glove Syndrome (extravasation ischaemia/necrosis)',
      'Cerebellar toxicity (nystagmus, ataxia, dysarthria) and severe cutaneous reactions (SJS/TEN, DRESS)',
    ],
    linkedLabIds: ['albumin', 'alt', 'ast', 'sodium'],
    deepDive: {
      mechanismOfAction:
        'Prolongs the inactivated state of voltage-gated Na+ channels in neuronal membranes, preventing high-frequency repetitive seizure discharge.',
      pharmacokinetics:
        'Follows ZERO-ORDER (saturable) kinetics near the therapeutic range (40–80 µmol/L) — liver enzymes saturate, so a tiny dose bump causes a massive jump in plasma levels!',
      keyInteractions: [
        'Potent CYP450 inducer: slashes effectiveness of warfarin, DOACs, oral contraceptives, dexamethasone, and many antibiotics.',
        'Amiodarone & fluconazole inhibit phenytoin clearance → acute toxicity.',
      ],
      administrationPearls: [
        'Note phenytoin sodium capsules (100 mg) contain ~92% phenytoin base, whereas suspension/chewable tablets are 100% phenytoin base — check bioequivalence if switching formulations.',
      ],
    },
  },
  {
    id: 'levodopa-carbidopa',
    genericName: 'Levodopa + Carbidopa',
    brandNamesAU: ['Sinemet', 'Kinson', 'Sinemet CR'],
    drugClass: 'Dopaminergic Antiparkinsonian',
    schedule: 'S4',
    highAlert: true,
    commonality: 'common',
    settings: ['neuro', 'med-surg'],
    routes: ['PO'],
    plainEnglishSummary:
      'Replaces missing brain dopamine in Parkinson’s disease — one of the most TIME-CRITICAL medicines in hospital where even a 30-minute delay can leave a patient frozen or unable to swallow.',
    indications: ['Parkinson’s disease (symptomatic motor control)'],
    preAdminChecks: [
      'TIME-CRITICAL MEDICATION ("Get It On Time"): ALWAYS administer at the patient’s EXACT usual home clock times — NOT standard ward round times (08:00/12:00/18:00)!',
      'Check swallowing safety immediately: if NBM for surgery or acute dysphagia, escalate to medical team URGENTLY for NG administration or rotigotine transdermal patch conversion — NEVER simply chart "NBM — withheld"!',
      'Check blood pressure (standing/lying for orthostatic hypotension) and check chart for contraindicated dopamine blockers!',
    ],
    nursingConsiderations: [
      'NEVER give metoclopramide (Maxolon), prochlorperazine (Stemetil), or haloperidol to a Parkinson’s patient — they block dopamine and cause severe rigidity/akinesia (use ondansetron or domperidone instead!).',
      'High-protein meals compete with levodopa transport across the gut and blood-brain barrier — give 30–60 minutes before meals if motor fluctuations occur (unless nausea requires a small low-protein snack).',
      'Abruptly missing doses risks life-threatening Parkinsonism-Hyperpyrexia Syndrome (resembling NMS: severe rigidity, high fever, raised CK, autonomic instability).',
    ],
    redFlagAdverseEffects: [
      'Parkinsonism-Hyperpyrexia Syndrome from missed/abruptly stopped doses',
      'Severe orthostatic hypotension and falls',
      'Peak-dose dyskinesias (involuntary writhing), visual hallucinations, confusion, or impulse control disorders',
    ],
    linkedLabIds: ['sodium', 'creatinine'],
    deepDive: {
      mechanismOfAction:
        'Levodopa crosses the blood-brain barrier and converts to dopamine; carbidopa inhibits peripheral DOPA decarboxylase so levodopa is not broken down before reaching the brain (reducing nausea and maximising CNS delivery).',
      pharmacokinetics:
        'Short plasma half-life (~1.5 hours), leading to wearing-off motor fluctuations as disease progresses. Madopar (levodopa + benserazide) is the other common Australian formulation.',
      keyInteractions: [
        'Dopamine antagonists (metoclopramide, haloperidol, risperidone, prochlorperazine): directly antagonise levodopa.',
        'Iron supplements: chelate levodopa and drop absorption — separate by at least 2 hours.',
      ],
      administrationPearls: [
        'Sinemet CR must NOT be crushed; if switching to NG tube, prescriber must convert to immediate-release or dispersible Madopar Rapid.',
      ],
    },
  },
  {
    id: 'mannitol',
    genericName: 'Mannitol 20%',
    brandNamesAU: ['Osmitrol', 'Baxter Mannitol 20%'],
    drugClass: 'Osmotic Diuretic (ICP Reduction)',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['neuro', 'acute-icu'],
    routes: ['IV'],
    plainEnglishSummary:
      'A hypertonic sugar-alcohol IV solution used in neurosurgical emergencies to pull excess water out of swollen brain tissue into the bloodstream, rapidly lowering life-threatening intracranial pressure (ICP).',
    indications: [
      'Acute raised intracranial pressure (ICP) / impending cerebral herniation (TBI, large stroke, brain tumour)',
      'Acute angle-closure glaucoma (pre-op)',
    ],
    preAdminChecks: [
      'INSPECT BAG FOR CRYSTALS before hanging! Mannitol crystallises at cool temperatures — if crystals are seen, warm gently per protocol until completely dissolved, and ALWAYS infuse through a 5-micron inline filter!',
      'Check serum Sodium (Na+), serum osmolality (typically hold if osmolality > 320 mOsm/kg), Creatinine/eGFR, and baseline BP.',
      'Confirm IDC (urinary catheter) is in situ for strict hourly urine output monitoring.',
    ],
    nursingConsiderations: [
      'Perform frequent GCS, pupil size/reactivity, and neurological observations to track ICP response.',
      'Expect massive brisk diuresis within 15–30 minutes — monitor strictly for dehydration, hypotension (remember hypotension worsens brain perfusion!), and electrolyte shifts.',
      'Watch closely for initial transient intravascular volume expansion — can precipitate acute pulmonary oedema in patients with heart failure or anuria.',
    ],
    redFlagAdverseEffects: [
      'Severe hypernatraemia, hypovolaemia, and hypotension (reducing cerebral perfusion pressure!)',
      'Rebound raised ICP if blood-brain barrier is disrupted',
      'Acute pulmonary oedema and osmotic nephrosis / AKI',
    ],
    linkedLabIds: ['sodium', 'potassium', 'creatinine', 'egfr', 'urea'],
    deepDive: {
      mechanismOfAction:
        'Creates an osmotic gradient across an intact blood-brain barrier, drawing interstitial brain fluid into intravascular space (rapid effect within 15–30 min, lasting 2–6 hours), and decreases blood viscosity.',
      pharmacokinetics:
        'Not metabolised; freely filtered by glomeruli without reabsorption, pulling free water and electrolytes into urine.',
      keyInteractions: [
        'Nephrotoxic agents (gentamicin, vancomycin, IV contrast): additive kidney injury risk.',
      ],
      administrationPearls: [
        'Hypertonic saline (3% or 23.4% NaCl) is often used alternatively in hypotensive TBI patients because mannitol’s diuresis can lower BP.',
      ],
    },
  },
  {
    id: 'nimodipine',
    genericName: 'Nimodipine',
    brandNamesAU: ['Nimotop'],
    drugClass: 'Cerebral-Selective Calcium Channel Blocker',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['neuro', 'acute-icu'],
    routes: ['PO / NG (NEVER give capsule contents IV!)'],
    plainEnglishSummary:
      'A specialised brain-focused blood vessel relaxer given strictly every 4 hours for 21 days after an aneurysmal subarachnoid haemorrhage (SAH) to prevent delayed cerebral vasospasm and stroke.',
    indications: [
      'Prevention of delayed cerebral ischaemia (vasospasm) following aneurysmal subarachnoid haemorrhage (aSAH)',
    ],
    preAdminChecks: [
      'CRITICAL NEVER-EVENT SAFETY WARNING: NEVER draw nimodipine liquid from soft-gel capsules into an IV syringe — accidental IV injection of oral nimodipine causes FATAL cardiac arrest! Use ONLY labelled oral/enteral syringes (ENFit).',
      'Check blood pressure immediately before every 4-hourly dose — SAH patients require careful BP targets to maintain brain perfusion; notify neurosurgery if SBP drops below target (often split to 30 mg 2-hourly instead of 60 mg 4-hourly).',
      'Perform baseline neurological observations (GCS, limb power, speech) to spot new focal deficits of vasospasm early.',
    ],
    nursingConsiderations: [
      'Strict 4-hourly round-the-clock dosing (usually 60 mg q4h for 21 days) — do not skip overnight doses.',
      'Give at least 1 hour before or 2 hours after meals/enteral feeds if possible; avoid grapefruit juice completely.',
      'If patient develops hypotension after a 60 mg dose, escalate to MO — they typically adjust to 30 mg q2h or add vasopressor support rather than stopping nimodipine entirely.',
    ],
    redFlagAdverseEffects: [
      'Hypotension reducing cerebral perfusion pressure (worsening ischaemia)',
      'Fatal cardiovascular collapse if oral capsule contents are inadvertently injected intravenously',
    ],
    linkedLabIds: ['sodium', 'alt', 'ast'],
    deepDive: {
      mechanismOfAction:
        'Highly lipophilic dihydropyridine CCB that crosses the blood-brain barrier to preferentially inhibit Ca2+ influx in cerebral arterioles and provide neuroprotection.',
      pharmacokinetics:
        'Extensive hepatic first-pass metabolism (CYP3A4); half-life ~1–2 hours requiring strict q4h dosing.',
      keyInteractions: [
        'Strong CYP3A4 inducers (phenytoin, carbamazepine, rifampicin): slash nimodipine levels by > 70% — avoid!',
        'Other antihypertensives: additive hypotension.',
      ],
      administrationPearls: [
        'In Australian neuro ICUs, oral tablets (preferred over liquid-filled capsules where available) or dedicated oral enteral syringes prevent IV misconnection tragedies.',
      ],
    },
  },
  {
    id: 'dexamethasone',
    genericName: 'Dexamethasone',
    brandNamesAU: ['Dexmethsone', 'DBL Dexamethasone'],
    drugClass: 'Potent Long-Acting Corticosteroid',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['neuro', 'spinal', 'med-surg', 'acute-icu'],
    routes: ['PO', 'IV', 'Subcut'],
    plainEnglishSummary:
      'An ultra-potent steroid (~6–7× stronger than prednisolone) with minimal fluid retention, heavily used in neuro and spinal wards to shrink tumour swelling around the brain or spinal cord.',
    indications: [
      'Cerebral oedema secondary to brain tumours or metastases',
      'Malignant spinal cord compression (emergency neuro-oncology)',
      'Bacterial meningitis (given WITH or BEFORE first antibiotic dose to prevent hearing loss/neuro sequelae)',
      'Severe croup, refractory PONV, and severe COVID-19/palliative symptom control',
    ],
    preAdminChecks: [
      'Check BGL — dexamethasone triggers dramatic, persistent hyperglycaemia even in non-diabetics!',
      'Check dose timing: avoid dosing after 14:00 where clinically appropriate to prevent severe insomnia and night-time delirium.',
      'Check whether gastroprotection (PPI) is charted when high doses are used.',
    ],
    nursingConsiderations: [
      'Give IV boluses SLOWLY (over several minutes or diluted) — rapid IV push causes intense, distressing burning/itching in the perineal/groin area!',
      'Monitor neuro obs closely in brain tumour/spinal cord compression patients for improvement in headache, weakness, or sensory level.',
      'Never stop prolonged dexamethasone abruptly — requires structured medical weaning schedule.',
    ],
    redFlagAdverseEffects: [
      'Severe hyperglycaemia / steroid-induced diabetes',
      'Acute psychosis, agitation, severe insomnia, delirium',
      'Proximal myopathy (difficulty standing from chair), GI bleeding, opportunistic infections (oral thrush, PJP)',
    ],
    linkedLabIds: ['bgl', 'wcc', 'potassium'],
    deepDive: {
      mechanismOfAction:
        'High-affinity glucocorticoid agonist with virtually zero mineralocorticoid activity (hence ideal for cerebral/spinal oedema without causing sodium/water overload).',
      pharmacokinetics:
        'Long biological half-life (36–72 hours); 0.75 mg dexamethasone ≈ 5 mg prednisolone.',
      keyInteractions: [
        'Phenytoin & carbamazepine accelerate dexamethasone metabolism (reducing anti-oedema effect).',
        'NSAIDs & anticoagulants: GI haemorrhage risk.',
      ],
      administrationPearls: [
        'In suspected bacterial meningitis, ensure IV dexamethasone is administered immediately prior to or alongside the first ceftriaxone dose.',
      ],
    },
  },
  {
    id: 'alteplase-tenecteplase',
    genericName: 'Tenecteplase / Alteplase',
    brandNamesAU: ['Metalyse (Tenecteplase)', 'Actilyse (Alteplase)'],
    drugClass: 'Fibrinolytic / Thrombolytic ("Clot Buster")',
    schedule: 'S4',
    apinch: 'Heparin & Anticoagulants',
    highAlert: true,
    commonality: 'less-common',
    settings: ['neuro', 'acute-icu'],
    routes: ['IV'],
    plainEnglishSummary:
      'Emergency "clot-busting" medications given in acute ischaemic stroke (within 4.5 hours), massive PE, or STEMI to rapidly dissolve arterial clots and salvage dying brain or heart tissue.',
    indications: [
      'Acute ischaemic stroke within strict therapeutic window (typically ≤ 4.5 hours from last known well)',
      'Massive pulmonary embolism with haemodynamic collapse',
      'STEMI when primary PCI is unavailable within timeframe',
    ],
    preAdminChecks: [
      'Verify CT Brain has EXCLUDED intracranial haemorrhage and confirm exact "last known well" timestamp.',
      'CHECK BLOOD PRESSURE STRICTLY: in acute stroke, BP MUST be < 185/110 mmHg before administration and maintained < 180/105 mmHg for 24 hours post-lysis!',
      'Check INR (≤ 1.7), Platelets (≥ 100 ×10⁹/L), BGL (rule out hypoglycaemia stroke mimic!), and recent DOAC/anticoagulant use.',
      'Independent two-nurse weight-based dose verification (note: Tenecteplase stroke dose 0.25 mg/kg single IV bolus differs from STEMI dose!).',
    ],
    nursingConsiderations: [
      'Intensive post-thrombolysis neuro & BP obs (typically q15min × 2 h, q30min × 6 h, then q1h × 16 h) — report ANY sudden headache, vomiting, GCS drop ≥ 2, or BP spike immediately (halt Alteplase infusion & urgent CTB!).',
      'NO anticoagulants, antiplatelets, invasive arterial punctures, IM injections, or routine IDC/NGT insertion for 24 hours post-thrombolysis until repeat 24h CT Brain clears haemorrhage.',
      'Watch tongue/lips for orolingual angioedema (higher risk in patients taking ACE inhibitors).',
    ],
    redFlagAdverseEffects: [
      'Symptomatic intracranial haemorrhage (sudden neurological deterioration, severe headache, acute BP spike, vomiting)',
      'Major systemic or GI haemorrhage',
      'Orolingual angioedema (airway threat)',
    ],
    reversalAgent: 'Stop infusion immediately; urgent Cryoprecipitate (for fibrinogen) ± Tranexamic acid per hospital stroke haemorrhage protocol',
    linkedLabIds: ['inr', 'aptt', 'platelets', 'fibrinogen', 'bgl', 'haemoglobin'],
    deepDive: {
      mechanismOfAction:
        'Recombinant tissue plasminogen activators (tPA) that bind fibrin within clots and convert plasminogen to active plasmin, breaking down fibrin mesh.',
      pharmacokinetics:
        'Tenecteplase has greater fibrin specificity and longer half-life than alteplase, enabling a single 5–10 second IV bolus (replacing 1-hour alteplase infusions across many Australian stroke centres).',
      keyInteractions: [
        'Recent DOACs (< 48 h), therapeutic LMWH, or elevated INR are major contraindications.',
      ],
      administrationPearls: [
        'Insert two IV cannulas and take all baseline bloods BEFORE thrombolysis so no venepunctures are needed afterwards.',
      ],
    },
  },

  // ================= SPINAL & REHAB =================
  {
    id: 'baclofen',
    genericName: 'Baclofen',
    brandNamesAU: ['Lioresal', 'Clofen'],
    drugClass: 'Centrally Acting Skeletal Muscle Relaxant (GABA-B Agonist)',
    schedule: 'S4',
    highAlert: true,
    commonality: 'common',
    settings: ['spinal', 'neuro', 'med-surg'],
    routes: ['PO', 'Intrathecal (ITB pump — specialist)'],
    plainEnglishSummary:
      'Calms painful involuntary muscle spasms and spasticity in spinal cord injury, multiple sclerosis, and stroke — NEVER stop it suddenly, as withdrawal is a life-threatening emergency.',
    indications: [
      'Spasticity and flexor/extensor spasms in Spinal Cord Injury (SCI)',
      'Multiple sclerosis, cerebral palsy, and post-stroke spasticity',
    ],
    preAdminChecks: [
      'Check renal function (eGFR/Creatinine): > 70% renally excreted — severe toxicity (coma, respiratory arrest, encephalopathy) occurs rapidly in CKD/AKI!',
      'Check sedation level, baseline muscle tone/spasticity, and verify uninterrupted supply (especially if patient has an intrathecal baclofen pump!).',
      'Check if sudden increase in spasms is actually a warning sign of a noxious trigger (e.g. UTI, pressure injury, ingrown toenail, bowel impaction) rather than under-dosing!',
    ],
    nursingConsiderations: [
      'CRITICAL WARNING: Abrupt cessation (missed oral doses or failed/empty intrathecal pump) triggers BACLOFEN WITHDRAWAL SYNDROME — rebound severe spasticity, itching, high fever, hallucinations, seizures, rhabdomyolysis, and multi-organ failure!',
      'Watch functional mobility: over-relaxing leg spasticity can occasionally remove the "splinting" tone a spinal rehab patient relies on for safe transfers.',
      'Assess for drowsiness, dizziness, hypotonia, and falls risk, especially during upward dose titration.',
    ],
    redFlagAdverseEffects: [
      'Baclofen withdrawal syndrome (hyperthermia, severe rebound spasticity, tachycardia, delirium, rhabdomyolysis — emergency!)',
      'Baclofen toxicity in renal impairment (profound drowsiness, confusion, bradycardia, respiratory depression, coma)',
    ],
    linkedLabIds: ['creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Acts as a GABA-B receptor agonist in the dorsal horn of the spinal cord, inhibiting monosynaptic and polysynaptic spinal reflexes to reduce spasticity.',
      pharmacokinetics:
        'Rapid PO absorption, half-life ~3–4 hours (usually TDS dosing), ~70–85% excreted unchanged in urine.',
      keyInteractions: [
        'Opioids, benzodiazepines, pregabalin, alcohol: additive CNS depression and sedation.',
        'Antihypertensives: additive hypotension.',
      ],
      administrationPearls: [
        'If an intrathecal baclofen (ITB) pump patient arrives with sudden severe itching, fever, and worsening spasms, treat as an immediate emergency and contact neurology/rehab immediately.',
      ],
    },
  },
  {
    id: 'pregabalin',
    genericName: 'Pregabalin',
    brandNamesAU: ['Lyrica', 'Pregabalin Sandoz', 'Pregabalin APO'],
    drugClass: 'Gabapentinoid (Neuropathic Pain Modulator)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['spinal', 'neuro', 'med-surg', 'clinical-mh'],
    routes: ['PO'],
    plainEnglishSummary:
      'Calms hyperactive nerve firing responsible for burning, shooting, or pins-and-needles neuropathic pain in spinal cord injury, sciatica, and diabetic neuropathy.',
    indications: [
      'Central and peripheral neuropathic pain (spinal cord injury, diabetic neuropathy, post-herpetic neuralgia)',
      'Adjunctive therapy for focal seizures',
    ],
    preAdminChecks: [
      'Check renal function (CrCl/eGFR) — 98% renally excreted unchanged; requires major dose reduction in renal impairment!',
      'Check concurrent opioids or benzodiazepines — combining pregabalin + opioids significantly increases risk of oversedation and respiratory depression.',
      'Assess baseline alertness, balance, and falls risk (particularly in frail older adults).',
    ],
    nursingConsiderations: [
      'Start low and go slow (often initiated at night, e.g., 25–75 mg nocte) because dizziness and drowsiness peak in the first 1–2 weeks.',
      'Do NOT stop abruptly after prolonged therapy — taper over at least 1 week to avoid anxiety, insomnia, sweating, or rebound seizures.',
      'Monitor for peripheral oedema, weight gain, blurred vision, and mood changes/suicidal thoughts.',
    ],
    redFlagAdverseEffects: [
      'Profound CNS & respiratory depression when co-prescribed with opioids',
      'Severe dizziness/ataxia causing falls and fractures',
      'Misuse/dependence potential and withdrawal symptoms on abrupt cessation',
    ],
    linkedLabIds: ['creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Binds the alpha-2-delta subunit of presynaptic voltage-gated calcium channels in the CNS, reducing release of excitatory neurotransmitters (glutamate, substance P, noradrenaline).',
      pharmacokinetics:
        'Linear, rapid absorption (> 90% bioavailability — unlike gabapentin’s saturable absorption); zero hepatic metabolism; excreted unchanged by kidneys.',
      keyInteractions: [
        'Opioids (oxycodone, morphine, fentanyl) & benzodiazepines: TGA boxed safety warning for fatal respiratory depression.',
      ],
      administrationPearls: [
        'Unlike gabapentin (typically TDS), pregabalin is dosed BD and does not depend on meal fat for absorption.',
      ],
    },
  },
  {
    id: 'oxybutynin',
    genericName: 'Oxybutynin',
    brandNamesAU: ['Ditropan', 'Oxytrol (Patch)'],
    drugClass: 'Anticholinergic (Bladder Antispasmodic)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'less-common',
    settings: ['spinal', 'med-surg', 'clinical-mh'],
    routes: ['PO', 'Transdermal Patch'],
    plainEnglishSummary:
      'Relaxes overactive bladder muscle spasms to prevent incontinence and protect the kidneys from high bladder pressures in spinal cord injury (neurogenic bladder).',
    indications: [
      'Neurogenic detrusor overactivity in Spinal Cord Injury (often alongside intermittent self-catheterisation)',
      'Overactive bladder / urge incontinence',
    ],
    preAdminChecks: [
      'Check cognitive baseline and age — high anticholinergic burden causes acute DELIRIUM and confusion in older adults!',
      'Check bowel chart (worsens constipation — critical in spinal patients!) and post-void residual urine volume (can precipitate acute urinary retention).',
      'Check contraindications: narrow-angle glaucoma, severe GI obstruction/ileus, or myasthenia gravis.',
    ],
    nursingConsiderations: [
      'Classic anticholinergic side effects ("can’t see, can’t pee, can’t spit, can’t poo"): dry mouth, constipation, blurred vision, urinary retention, and reduced sweating (watch for overheating in spinal patients who already have impaired thermoregulation!).',
      'Transdermal Oxytrol patches (changed twice weekly) cause significantly less dry mouth and CNS confusion than oral Ditropan because they bypass first-pass liver metabolism.',
      'In spinal patients, ensure bladder drainage schedule (ISC or IDC) is reliable — relaxing the bladder without emptying it leads to retention and Autonomic Dysreflexia.',
    ],
    redFlagAdverseEffects: [
      'Acute urinary retention (triggering Autonomic Dysreflexia in T6+ SCI!)',
      'Anticholinergic delirium, hallucinations, and heat stroke (impaired sweating)',
      'Severe constipation / paralytic ileus',
    ],
    linkedLabIds: ['creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Competitively blocks M3 muscarinic acetylcholine receptors on the detrusor smooth muscle of the bladder, reducing involuntary bladder contractions and increasing functional capacity.',
      pharmacokinetics:
        'Oral oxybutynin undergoes extensive CYP3A4 first-pass metabolism to N-desethyloxybutynin (the main driver of dry mouth); transdermal patches bypass this.',
      keyInteractions: [
        'Other anticholinergics (tricyclics, antipsychotics, antihistamines): cumulative anticholinergic toxicity & delirium.',
        'Donepezil/cholinesterase inhibitors: directly counteracts dementia therapy.',
      ],
      administrationPearls: [
        'Mirabegron (Betmiga — beta-3 agonist) is an alternative with zero anticholinergic cognitive load, though monitor BP closely as it can raise blood pressure.',
      ],
    },
  },
  {
    id: 'macrogol-bisacodyl',
    genericName: 'Macrogol 3350 + Electrolytes / Bisacodyl',
    brandNamesAU: ['Movicol', 'Osmolax', 'Dulcolax'],
    drugClass: 'Osmotic & Stimulant Laxatives (Neurogenic Bowel Care)',
    schedule: 'Unscheduled',
    highAlert: false,
    commonality: 'common',
    settings: ['spinal', 'med-surg', 'neuro'],
    routes: ['PO (Macrogol/Bisacodyl)', 'PR Suppository/Enema (Bisacodyl)'],
    plainEnglishSummary:
      'Essential hospital bowel care medications: Macrogol draws water into stool to keep it soft without cramping, while Bisacodyl stimulates rhythmic bowel contraction for predictable emptying.',
    indications: [
      'Structured neurogenic bowel routines in Spinal Cord Injury (vital to prevent faecal impaction & Autonomic Dysreflexia!)',
      'Opioid-induced constipation and faecal impaction disimpaction',
      'Preventing straining in neuro/stroke/cardiac patients',
    ],
    preAdminChecks: [
      'Review Bristol Stool Chart (aim for Type 3–4 in most patients; firm-soft Type 3–4 is crucial in SCI bowel programs so stool can be evacuated cleanly without incontinence).',
      'Rule out mechanical bowel obstruction or perforation before administering stimulant laxatives or disimpaction regimens.',
      'Check fluid restriction limits before ordering multi-sachet Movicol disimpaction regimens in heart failure/ESRD patients.',
    ],
    nursingConsiderations: [
      'In T6+ Spinal Cord Injury, faecal impaction is the #2 trigger of Autonomic Dysreflexia — never treat bowel charts as a low-priority task!',
      'Dissolve each Movicol sachet fully in 125 mL water; for patients on thickened fluids, check speech pathology guidelines because macrogol can thin starch-based thickeners!',
      'Oral bisacodyl tablets are enteric-coated — do NOT crush or give within 1 hour of milk/antacids (causes severe stomach cramping).',
    ],
    redFlagAdverseEffects: [
      'Electrolyte imbalance or fluid overload during high-dose disimpaction (8 sachets/day) in frail cardiac/renal patients',
      'Autonomic Dysreflexia triggered during PR suppository insertion or digital rectal stimulation in T6+ SCI (use lignocaine lubricating gel and monitor BP!)',
    ],
    linkedLabIds: ['potassium', 'sodium'],
    deepDive: {
      mechanismOfAction:
        'Macrogol 3350 is an inert osmotic polymer that binds water molecules in the colonic lumen; bisacodyl directly stimulates the myenteric plexus of the colon to drive peristalsis.',
      pharmacokinetics:
        'Macrogol is virtually unabsorbed; bisacodyl PR acts in 15–60 minutes (ideal for timed morning spinal bowel routines), whereas PO bisacodyl takes 6–12 hours (give at night).',
      keyInteractions: [
        'Antacids / PPIs + oral enteric-coated bisacodyl: premature gastric dissolution causing severe cramping.',
      ],
      administrationPearls: [
        'Use 2% lignocaine gel 3–5 minutes before PR interventions in high-level SCI patients prone to Autonomic Dysreflexia.',
      ],
    },
  },
  {
    id: 'dantrolene',
    genericName: 'Dantrolene',
    brandNamesAU: ['Dantrium'],
    drugClass: 'Direct-Acting Skeletal Muscle Relaxant',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['spinal', 'acute-icu', 'neuro'],
    routes: ['PO (spasticity)', 'IV (Malignant Hyperthermia / NMS)'],
    plainEnglishSummary:
      'Relaxes skeletal muscle directly inside the muscle fibres — used orally for stubborn spinal/neuro spasticity and intravenously as the life-saving antidote for Malignant Hyperthermia.',
    indications: [
      'Refractory chronic spasticity (SCI, stroke, cerebral palsy, MS)',
      'Emergency IV antidote for Malignant Hyperthermia (anaesthetic emergency) and severe Neuroleptic Malignant Syndrome (NMS)',
    ],
    preAdminChecks: [
      'Check baseline and regular LFTs (ALT, AST, Bilirubin) — carries a serious risk of dose-related, potentially fatal hepatotoxicity!',
      'Assess baseline muscle strength and respiratory effort — causes generalised muscle weakness (dangerous if respiratory muscles are already weak in high cervical SCI!).',
    ],
    nursingConsiderations: [
      'Watch for dark urine, jaundice, right upper quadrant pain, or unexplained nausea/malaise (early liver toxicity — escalate promptly).',
      'Warn patients about drowsiness, weakness, diarrhoea, and photosensitivity.',
      'In Malignant Hyperthermia emergencies, IV Dantrium vials (20 mg each) require vigorous shaking with 60 mL sterile water for injection — assign dedicated nurses solely to mixing vials rapidly (or use newer Ryanodex if stocked).',
    ],
    redFlagAdverseEffects: [
      'Severe hepatotoxicity / fulminant hepatitis (higher risk > 400 mg/day, women > 35 yrs)',
      'Profound muscle weakness and respiratory compromise',
      'Severe tissue necrosis if IV dantrolene extravasates (high pH)',
    ],
    linkedLabIds: ['alt', 'ast', 'bilirubin'],
    deepDive: {
      mechanismOfAction:
        'Directly blocks ryanodine receptors (RyR1) on the sarcoplasmic reticulum of skeletal muscle, preventing calcium release required for excitation-contraction coupling (spares cardiac and smooth muscle).',
      pharmacokinetics:
        'Hepatically metabolised; slow oral titration over weeks to balance spasticity relief against functional weakness.',
      keyInteractions: [
        'IV Verapamil + IV Dantrolene: strictly avoid — causes severe hyperkalaemia and cardiovascular collapse!',
        'Other hepatotoxic drugs & CNS depressants.',
      ],
      administrationPearls: [
        'Each 20 mg IV vial also contains 3 g mannitol — keep track of total mannitol load and urine output during MH resuscitation.',
      ],
    },
  },

  // ================= ACUTE / ED / ICU =================
  {
    id: 'adrenaline',
    genericName: 'Adrenaline (Epinephrine)',
    brandNamesAU: ['EpiPen', 'Anapen', 'DBL Adrenaline 1:1000 / 1:10,000'],
    drugClass: 'Sympathomimetic Catecholamine (Alpha & Beta Agonist)',
    schedule: 'S3',
    highAlert: true,
    commonality: 'common',
    settings: ['acute-icu', 'med-surg'],
    routes: ['IM (Anaphylaxis 1:1000)', 'IV (Cardiac Arrest 1:10,000 / Infusion)', 'Nebulised (Croup)'],
    plainEnglishSummary:
      'Life-saving emergency hormone that reverses anaphylaxis immediately (opens airways and raises BP) and restores coronary/cerebral perfusion in cardiac arrest.',
    indications: [
      'Anaphylaxis (FIRST-LINE — IM into anterolateral mid-thigh!)',
      'Cardiac arrest (ALS protocol — IV 1 mg every 2nd cycle)',
      'Refractory septic or cardiogenic shock (continuous IV infusion in ICU)',
      'Severe croup / post-extubation stridor (nebulised)',
    ],
    preAdminChecks: [
      'CRITICAL CONCENTRATION CHECK: NEVER confuse 1:1,000 (1 mg/1 mL — used for IM anaphylaxis 0.5 mg = 0.5 mL) with 1:10,000 (1 mg/10 mL — used for IV cardiac arrest)! Giving undiluted 1:1,000 IV bolus causes catastrophic arrhythmia/stroke!',
      'In anaphylaxis, lay patient flat (or sit upright if breathing difficult — NEVER stand them up!) and give IM into the outer mid-thigh immediately; repeat every 5 minutes if symptoms persist.',
    ],
    nursingConsiderations: [
      'After IM adrenaline for anaphylaxis, observe patient for at least 4–6 hours (biphasic reactions can recur hours later) and prepare IV fluids + oxygen.',
      'For continuous ICU infusions: infuse via CVC with arterial line BP monitoring and continuous ECG; never abruptly flush the adrenaline lumen!',
      'Expected transient effects after IM dose: tremor, palpitations, anxiety, mild pallor, and elevated BGL/lactate.',
    ],
    redFlagAdverseEffects: [
      'Severe tachyarrhythmias (VT/VF), hypertensive crisis, myocardial ischaemia, or intracranial haemorrhage (especially with accidental IV dosing error)',
      'Tissue ischaemia/necrosis with peripheral IV extravasation',
    ],
    reversalAgent: 'For peripheral extravasation ischaemia: local subcutaneous Phentolamine infiltration per hospital protocol',
    linkedLabIds: ['lactate', 'bgl', 'potassium', 'troponin'],
    deepDive: {
      mechanismOfAction:
        'Non-selective agonist of alpha-1 (vasoconstriction, reverses mucosal oedema), beta-1 (increases HR and contractility), and beta-2 (bronchodilation and stabilises mast cells against further histamine release).',
      pharmacokinetics:
        'IV onset immediate, half-life ~2 minutes; IM anterolateral thigh produces far faster and higher plasma levels than subcutaneous or deltoid injection.',
      keyInteractions: [
        'Non-selective beta-blockers (propranolol): unopposed alpha vasoconstriction → severe hypertension and blunted anaphylaxis response (consider IV glucagon in refractory anaphylaxis!).',
      ],
      administrationPearls: [
        'Australian standard adult IM anaphylaxis dose: 0.5 mg (0.5 mL of 1:1,000) IM mid-outer thigh (EpiPen delivers 0.3 mg; Anapen available in 0.3 mg and 0.5 mg).',
      ],
    },
  },
  {
    id: 'noradrenaline',
    genericName: 'Noradrenaline (Norepinephrine)',
    brandNamesAU: ['Levophed', 'DBL Noradrenaline'],
    drugClass: 'Vasopressor Catecholamine',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['acute-icu'],
    routes: ['IV Continuous Infusion (CVC preferred)'],
    plainEnglishSummary:
      'First-line ICU vasopressor that squeezes dilated blood vessels in septic or neurogenic shock to restore Mean Arterial Pressure (MAP ≥ 65 mmHg) and keep vital organs perfused.',
    indications: [
      'Septic shock (first-line vasopressor after fluid resuscitation)',
      'Neurogenic shock in acute high Spinal Cord Injury (maintaining MAP 85–90 mmHg for spinal cord perfusion)',
      'Severe vasodilatory or cardiogenic shock',
    ],
    preAdminChecks: [
      'Perform mandatory two-nurse smart-pump check of concentration (e.g., 4 mg/50 mL or 8 mg/50 mL in 5% glucose), target MAP (usually ≥ 65 mmHg, or 85–90 mmHg in acute SCI), and dedicated CVC lumen.',
      'Ensure fluid hypovolaemia is addressed alongside vasopressor initiation — squeezing an "empty tank" causes severe end-organ ischaemia.',
      'Verify continuous invasive arterial line BP monitoring and continuous 5-lead ECG.',
    ],
    nursingConsiderations: [
      'NEVER bolus, flush, or piggyback other medicines into the dedicated noradrenaline lumen — even a 1 mL flush delivers a dangerous pressor surge!',
      'Prepare a second primed syringe ("double-pumping" / smooth changeover) BEFORE the active syringe runs empty because noradrenaline’s half-life is only 2 minutes — BP crashes in seconds if interrupted!',
      'Assess peripheral perfusion hourly (fingers, toes, capillary refill, urine output, lactate trend); if run temporarily via large proximal PIVC in an emergency, inspect site every 15 minutes for blanching/extravasation.',
    ],
    redFlagAdverseEffects: [
      'Extravasation tissue ischaemia and necrosis',
      'Digital/mesenteric ischaemia at high doses, reflex bradycardia or arrhythmias',
      'Abrupt cardiovascular collapse if line disconnects or syringe runs dry',
    ],
    reversalAgent: 'Phentolamine (local infiltration for extravasation)',
    linkedLabIds: ['lactate', 'creatinine', 'ph', 'troponin'],
    deepDive: {
      mechanismOfAction:
        'Potent alpha-1 adrenergic agonist (strong arterial & venous vasoconstriction raising SVR and MAP) with modest beta-1 activity (preserves cardiac output with less tachycardia than adrenaline).',
      pharmacokinetics:
        'Immediate IV onset, duration 1–2 minutes after stopping; inactivated by COMT and MAO.',
      keyInteractions: [
        'MAO inhibitors and tricyclic antidepressants: exaggerated hypertensive pressor response.',
      ],
      administrationPearls: [
        'Note Australian labelling expresses strength as noradrenaline BASE (1 mg base = 2 mg tartrate salt) — always double-check ampoule and chart units carefully!',
      ],
    },
  },
  {
    id: 'naloxone',
    genericName: 'Naloxone',
    brandNamesAU: ['Nyxoid (Nasal Spray)', 'Prenoxad', 'DBL Naloxone'],
    drugClass: 'Opioid Receptor Antagonist (Reversal Agent)',
    schedule: 'S3',
    highAlert: false,
    commonality: 'common',
    settings: ['acute-icu', 'med-surg', 'clinical-mh'],
    routes: ['IV', 'IM', 'Intranasal (IN)'],
    plainEnglishSummary:
      'Rapidly knocks opioids off brain receptors to reverse life-threatening respiratory depression and restore breathing within 1–2 minutes.',
    indications: [
      'Acute opioid-induced respiratory depression / oversedation (hospital or community overdose)',
    ],
    preAdminChecks: [
      'SUPPORT AIRWAY & BREATHING FIRST (bag-valve-mask ventilation / O2 + MET call) while drawing up naloxone!',
      'Choose dose based on context: for hospital patients on regular opioids for pain, TITRATE small IV aliquots (40–100 microgram every 2 minutes) to restore RR ≥ 10 without causing agonising rebound pain and acute withdrawal! (Full 400 microgram+ doses for undifferentiated arrest/overdose).',
    ],
    nursingConsiderations: [
      'CRITICAL MONITORING TRAP: Naloxone wears off in 30–60 minutes, whereas morphine, oxycodone, methadone, and fentanyl patches last HOURS — the patient can slip straight back into fatal respiratory arrest ("re-narcotisation")! Monitor RR & sedation continuously for at least 2–4 hours.',
      'Be ready for sudden agitation, vomiting (aspiration risk), tachycardia, and acute hypertension if reversed too rapidly.',
      'Take-Home Naloxone is free without a prescription in Australia for patients on high-dose opioids or at overdose risk — a vital discharge education point.',
    ],
    redFlagAdverseEffects: [
      'Re-sedation / recurrent respiratory arrest once naloxone wears off',
      'Precipitated acute opioid withdrawal (severe pain, agitation, vomiting, tachycardia, flash pulmonary oedema)',
    ],
    linkedLabIds: ['paco2', 'ph'],
    deepDive: {
      mechanismOfAction:
        'Pure competitive antagonist at mu, kappa, and delta opioid receptors with higher affinity than morphine/oxycodone/heroin; has no intrinsic effect if opioids are absent.',
      pharmacokinetics:
        'IV onset 1–2 minutes; IM/IN onset 2–5 minutes; duration of action only 20–60 minutes (shorter than virtually all opioids except remifentanil).',
      keyInteractions: ['Directly reverses all opioid agonists; higher doses may be needed for buprenorphine or massive synthetic opioid overdoses.'],
      administrationPearls: [
        'Dilute one 400 microgram/1 mL ampoule with 9 mL 0.9% NaCl (= 40 microgram/mL) for safe bedside titration in ward oversedation.',
      ],
    },
  },
  {
    id: 'acetylcysteine',
    genericName: 'Acetylcysteine (NAC)',
    brandNamesAU: ['Parvolex', 'DBL Acetylcysteine'],
    drugClass: 'Antidote (Glutathione Precursor)',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['acute-icu', 'med-surg'],
    routes: ['IV Infusion'],
    plainEnglishSummary:
      'The life-saving IV antidote for paracetamol overdose — replenishes liver glutathione stores so toxic paracetamol breakdown products are safely neutralised before destroying the liver.',
    indications: [
      'Acute or staggered paracetamol overdose (guided by 4-hour serum paracetamol level & Australian Poisons / Chiew 2-bag regimen)',
      'Paracetamol-induced acute liver injury',
    ],
    preAdminChecks: [
      'Verify exact weight-based Australian TWO-BAG regimen calculations (Bag 1: 200 mg/kg over 4 hours; Bag 2: 100 mg/kg over 16 hours — max weight cap 110 kg per Australian guidelines!).',
      'Check baseline serum Paracetamol level (at ≥ 4 h post-ingestion), LFTs (ALT/AST), INR, and venous lactate/pH.',
      'Ensure infusion starts within 8 hours of ingestion wherever possible (nearly 100% effective at preventing liver failure when started < 8 h!).',
    ],
    nursingConsiderations: [
      'Watch for anaphylactoid reactions (flushing, urticaria, itching, mild wheeze) during Bag 1 — usually non-IgE histamine release; pause infusion, treat with antihistamine/bronchodilator per MO, and resume at a slower rate (do NOT abandon NAC!).',
      'Recheck ALT, INR, and paracetamol level 2 hours before completing Bag 2 to confirm it is safe to stop or whether extended NAC is required.',
      'Remember NAC itself can slightly increase INR by ~0.1–0.3 even without severe liver injury — interpret INR alongside ALT trend.',
    ],
    redFlagAdverseEffects: [
      'Anaphylactoid infusion reactions (flushing, rash, bronchospasm, hypotension)',
      'Fluid overload / hyponatraemia if diluted incorrectly in small children or elderly (check fluid volume carefully!)',
    ],
    linkedLabIds: ['alt', 'ast', 'inr', 'bilirubin', 'lactate', 'sodium'],
    deepDive: {
      mechanismOfAction:
        'Donates sulfhydryl groups to replenish hepatic glutathione stores, directly detoxifying the hepatotoxic metabolite NAPQI into harmless mercapturic acid.',
      pharmacokinetics:
        'Australia pioneered the modern 2-bag IV regimen (replacing the older 3-bag Prescott regimen), cutting anaphylactoid reactions and dosing errors dramatically.',
      keyInteractions: ['Minimal significant interactions; compatible in 5% glucose or 0.9% NaCl.'],
      administrationPearls: [
        'Double-check dosing calculations using the official NSW/Australian Paracetamol Overdose Guidelines calculator — dosing errors with NAC infusions are a well-documented hospital hazard.',
      ],
    },
  },
  {
    id: 'magnesium-sulfate',
    genericName: 'Magnesium Sulfate',
    brandNamesAU: ['DBL Magnesium Sulfate 50%'],
    drugClass: 'Electrolyte & Smooth-Muscle / Neuronal Stabiliser',
    schedule: 'S4',
    apinch: 'Potassium & Electrolytes',
    highAlert: true,
    commonality: 'less-common',
    settings: ['acute-icu', 'med-surg'],
    routes: ['IV Infusion'],
    plainEnglishSummary:
      'Replaces low magnesium (essential before low potassium will budge!), treats Torsades de Pointes arrhythmia, prevents eclampsia seizures, and relaxes severe refractory asthma airways.',
    indications: [
      'Hypomagnesaemia (and refractory hypokalaemia / hypocalcaemia)',
      'Torsades de Pointes (polymorphic VT with prolonged QT)',
      'Severe life-threatening asthma (adjunct bronchodilator)',
      'Eclampsia seizure prophylaxis and treatment in severe pre-eclampsia',
    ],
    preAdminChecks: [
      'Check renal function (eGFR/Creatinine) and urine output — excreted 100% renally; accumulates rapidly in oliguria/AKI!',
      'Confirm units carefully (Australia uses MILLIMOLES — e.g., 10 mmol = ~2.47 g MgSO4·7H2O — NEVER confuse grams and mmol!).',
      'Check baseline deep tendon reflexes (patellar/knee jerk), RR, and BP when giving high-dose infusions (e.g., obstetrics/eclampsia).',
    ],
    nursingConsiderations: [
      'Warn the patient BEFORE starting IV magnesium: they will feel a sudden warm flush across their body and warmth up the IV arm — completely expected, slow infusion if distressing.',
      'During high-dose infusions, monitor for early magnesium toxicity sequence: loss of deep tendon reflexes → slurred speech/drowsiness → respiratory depression (< 12/min) → heart block/cardiac arrest.',
      'Keep IV Calcium Gluconate immediately available on the ward whenever running high-dose magnesium infusions!',
    ],
    redFlagAdverseEffects: [
      'Hypermagnesaemia toxicity: absent patellar reflexes, respiratory arrest, hypotension, complete heart block',
    ],
    reversalAgent:
      'IV Calcium Gluconate 10% (slow IV administration per local toxicity/cardiac protocol — verify exact rate & dilution in AIDH)',
    linkedLabIds: ['magnesium', 'potassium', 'calcium', 'creatinine', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Essential cofactor for Na+/K+-ATPase (required to retain intracellular K+), blocks calcium channels in smooth muscle (bronchodilation/vasodilation), and blocks NMDA receptors in CNS (anticonvulsant in eclampsia).',
      pharmacokinetics:
        'IV infusion acts immediately; ~50% of a rapid IV dose is lost straight into urine before cells absorb it, so slower infusions (e.g., 10 mmol over 1–2 hours) improve true cellular repletion in non-emergencies.',
      keyInteractions: [
        'Non-depolarising neuromuscular blockers & nifedipine: enhanced neuromuscular weakness or hypotension.',
      ],
      administrationPearls: [
        'For non-urgent ward repletion, infuse 10 mmol diluted in 100 mL compatible fluid over 1–2 hours via pump.',
      ],
    },
  },
  {
    id: 'tranexamic-acid',
    genericName: 'Tranexamic Acid (TXA)',
    brandNamesAU: ['Cyklokapron'],
    drugClass: 'Antifibrinolytic (Clot Stabiliser)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'less-common',
    settings: ['acute-icu', 'med-surg'],
    routes: ['IV', 'PO', 'Topical (soaked gauze for epistaxis/dental bleed)'],
    plainEnglishSummary:
      'Stops established blood clots from breaking down prematurely — reduces death from major trauma or postpartum haemorrhage when given early (within 3 hours).',
    indications: [
      'Major trauma haemorrhage and postpartum haemorrhage (PPH) — MUST be given within 3 hours of bleeding onset!',
      'Surgical bleeding reduction (orthopaedics, cardiac surgery)',
      'Heavy menstrual bleeding (menorrhagia) or localised epistaxis/mucosal bleeding',
    ],
    preAdminChecks: [
      'Verify timing in trauma/PPH: maximum survival benefit within 1–3 hours; giving > 3 hours post-trauma can paradoxically increase harm.',
      'Check contraindications: active acute VTE/arterial thrombosis, severe macroscopic haematuria from upper urinary tract (clots can obstruct ureters!).',
      'Check renal function for repeated doses (renally cleared).',
    ],
    nursingConsiderations: [
      'Infuse IV 1 g slowly over 10 minutes (max 100 mg/min) — rapid IV push causes sudden hypotension and nausea.',
      'Monitor haemodynamics, estimated blood loss, Hb, and fibrinogen in acute haemorrhage.',
    ],
    redFlagAdverseEffects: [
      'Hypotension with overly rapid IV injection',
      'Seizures (rare, associated with very high doses or renal accumulation)',
      'Thromboembolism (DVT/PE) or ureteric clot obstruction in upper-tract haematuria',
    ],
    linkedLabIds: ['haemoglobin', 'fibrinogen', 'platelets', 'creatinine'],
    deepDive: {
      mechanismOfAction:
        'Competitively blocks lysine-binding sites on plasminogen, preventing its conversion to plasmin and halting fibrinolysis (clot breakdown).',
      pharmacokinetics:
        'Excreted > 90% unchanged in urine; standard trauma/PPH dosing is 1 g IV over 10 min followed by 1 g IV over 8 hours (CRASH-2 / WOMAN trials).',
      keyInteractions: ['Combined oral contraceptives / prothrombin complex concentrates: additive thrombotic risk.'],
      administrationPearls: [
        'NEVER administer intrathecally (looks similar to local anaesthetic ampoules — accidental spinal injection causes catastrophic refractory seizures/death!).',
      ],
    },
  },

  // ================= CLINICAL & MENTAL HEALTH =================
  {
    id: 'haloperidol',
    genericName: 'Haloperidol',
    brandNamesAU: ['Serenace', 'Haldol Decanoate (Depot)'],
    drugClass: 'First-Generation (Typical) Antipsychotic',
    schedule: 'S4',
    highAlert: true,
    commonality: 'common',
    settings: ['clinical-mh', 'med-surg', 'acute-icu'],
    routes: ['PO', 'IM', 'IV (select ICU/delirium protocols with ECG)'],
    plainEnglishSummary:
      'A potent dopamine blocker used for severe acute behavioural disturbance, hyperactive delirium with safety risk, or psychosis — carries high risks of muscle stiffness (EPS) and QTc prolongation.',
    indications: [
      'Severe hyperactive delirium (only when non-pharmacological de-escalation fails and safety is threatened)',
      'Acute psychosis / severe agitation',
      'Refractory palliative nausea/vomiting (low dose)',
    ],
    preAdminChecks: [
      'Check baseline ECG for QTc interval (> 450–470 ms is high risk) and verify Potassium (K+) & Magnesium (Mg2+) are normal!',
      'CONTRAINDICATED in Parkinson’s disease and Lewy Body Dementia (causes severe, prolonged rigidity and collapse!).',
      'Use low doses in frail older adults (e.g., 0.25–0.5 mg) and monitor sedation, BP, and airway post-IM administration.',
    ],
    nursingConsiderations: [
      'Watch closely for Extrapyramidal Side Effects (EPS): acute dystonia (locked jaw, eyes rolling upward/oculogyric crisis, twisted neck — treat rapidly with benztropine!), akathisia (unbearable restlessness often mistaken for worsening agitation!), and parkinsonism.',
      'Know Neuroleptic Malignant Syndrome (NMS — medical emergency!): "FEVER" — Fever, Encephalopathy (confusion), Vitals unstable, Elevated CK, Rigidity ("lead-pipe").',
    ],
    redFlagAdverseEffects: [
      'QTc prolongation → Torsades de Pointes',
      'Neuroleptic Malignant Syndrome (NMS — high fever, lead-pipe rigidity, autonomic instability, very high CK)',
      'Acute dystonic reaction (airway/laryngeal spasm possible) and severe falls',
    ],
    reversalAgent: 'Benztropine (IM/IV) for acute dystonia; supportive ICU cooling + Dantrolene/Bromocriptine for NMS',
    linkedLabIds: ['potassium', 'magnesium', 'wcc'],
    deepDive: {
      mechanismOfAction:
        'Strong antagonist at central postsynaptic dopamine D2 receptors (high potency D2 blockade explains low sedation/anticholinergic load compared with chlorpromazine, but high EPS rate).',
      pharmacokinetics:
        'Hepatically metabolised (CYP3A4/2D6); long oral/IM half-life (~18–24 h); depot decanoate lasts ~4 weeks.',
      keyInteractions: [
        'Other QT-prolonging drugs (amiodarone, ondansetron, citalopram, macrolides).',
        'Levodopa: mutually antagonistic.',
      ],
      administrationPearls: [
        'Always reassess whether escalating restlessness after haloperidol is actually akathisia rather than worsening agitation — giving more haloperidol makes akathisia far worse!',
      ],
    },
  },
  {
    id: 'olanzapine',
    genericName: 'Olanzapine',
    brandNamesAU: ['Zyprexa', 'Zyprexa Zydis (Wafer)'],
    drugClass: 'Second-Generation (Atypical) Antipsychotic',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['clinical-mh', 'acute-icu', 'med-surg'],
    routes: ['PO (Tablet / Wafer)', 'IM (Short-acting & Depot)'],
    plainEnglishSummary:
      'A calming antipsychotic widely used for acute agitation, bipolar mania, and schizophrenia, with fewer movement side effects than haloperidol but notable sedation and metabolic effects.',
    indications: [
      'Schizophrenia and acute bipolar mania',
      'Acute behavioural disturbance / severe agitation (wafer or short-acting IM)',
      'Adjunct antiemetic in high-risk chemotherapy',
    ],
    preAdminChecks: [
      'CRITICAL SAFETY RULE: NEVER give parenteral (IM) olanzapine within 1–2 hours of parenteral benzodiazepines (e.g., IM/IV lorazepam or midazolam) — risk of severe cardiorespiratory collapse and excessive sedation!',
      'Check BP (orthostatic hypotension), baseline metabolic profile (BGL, lipids, weight), and sedation score.',
    ],
    nursingConsiderations: [
      'After giving IM olanzapine, monitor vital signs, sedation, and airway closely (Australian sedation protocols require frequent obs for at least 1–2 hours).',
      'Zydis wafers dissolve quickly on the tongue without water — ideal in acute agitation, though remind patients they can also be swallowed with water.',
      'Long-term monitoring: weight/waist circumference, fasting BGL/HbA1c, and lipids (high risk of weight gain and Type 2 Diabetes). Note: smoking induces CYP1A2 — if a heavy smoker suddenly stops smoking on a smoke-free ward, olanzapine levels can rise sharply causing oversedation!',
    ],
    redFlagAdverseEffects: [
      'Severe cardiorespiratory depression when combined parenterally with benzodiazepines',
      'Post-injection delirium/sedation syndrome (with long-acting depot Relprevv — requires mandatory 2–3 hour post-injection clinical observation!)',
      'Diabetic ketoacidosis / severe hyperglycaemia, orthostatic hypotension, and NMS',
    ],
    linkedLabIds: ['bgl', 'hba1c', 'alt', 'wcc'],
    deepDive: {
      mechanismOfAction:
        'Antagonises dopamine D2 and serotonin 5-HT2A receptors, plus strong histamine H1 (sedation/weight gain), muscarinic M1, and alpha-1 adrenergic blockade.',
      pharmacokinetics:
        'Metabolised primarily via CYP1A2 and glucuronidation; tobacco smoke polycyclic hydrocarbons strongly induce CYP1A2.',
      keyInteractions: [
        'Parenteral benzodiazepines: synergistic hypotension and respiratory arrest.',
        'Smoking cessation or fluvoxamine (CYP1A2 inhibitor): markedly elevates olanzapine plasma levels.',
      ],
      administrationPearls: [
        'Always check a patient’s smoking status when admitted to a smoke-free hospital — nicotine replacement (NRT) does NOT maintain CYP1A2 induction, so monitor for unexpected sedation.',
      ],
    },
  },
  {
    id: 'lithium',
    genericName: 'Lithium Carbonate',
    brandNamesAU: ['Lithicarb', 'Quilonum SR'],
    drugClass: 'Mood Stabiliser',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['clinical-mh', 'med-surg'],
    routes: ['PO (IR / SR)'],
    plainEnglishSummary:
      'The gold-standard mood stabiliser for Bipolar Disorder that prevents mania and reduces suicide risk — has a razor-thin safety window tightly tied to hydration, sodium, and kidney function.',
    indications: ['Bipolar affective disorder (acute mania and long-term relapse prevention)', 'Treatment-resistant depression (augmentation)'],
    preAdminChecks: [
      'Check serum Lithium level (MUST be a 12-hour post-dose trough! Target typically 0.6–0.8 mmol/L maintenance; > 1.2–1.5 mmol/L is toxic!).',
      'Check UEC (Sodium, Creatinine/eGFR) and hydration status — dehydration, vomiting, diarrhoea, or low salt rapidly trigger lithium toxicity!',
      'Assess for toxicity signs BEFORE giving: coarse hand tremor (fine tremor is benign, COARSE tremor is toxic!), slurred speech, unsteady gait/ataxia, vomiting, diarrhoea, confusion.',
    ],
    nursingConsiderations: [
      'Because kidneys treat lithium just like sodium, whenever the body gets dehydrated or loses sodium (diuretics, gastroenteritis, heatwave, low-salt diet), the kidneys desperately reabsorb lithium → rapid toxicity!',
      'Check for interacting ward orders: NSAIDs (ibuprofen!), ACE inhibitors (ramipril), and thiazide/loop diuretics (furosemide) all spike lithium levels!',
      'Long-term monitoring: UEC (nephrogenic diabetes insipidus / CKD), TSH (hypothyroidism), and Corrected Calcium (hyperparathyroidism).',
    ],
    redFlagAdverseEffects: [
      'Lithium toxicity: coarse tremor, ataxia, dysarthria, hyperreflexia, diarrhoea/vomiting, seizures, coma, arrhythmias (may need haemodialysis!)',
      'Nephrogenic diabetes insipidus (polyuria & polydipsia) and hypothyroidism',
    ],
    linkedLabIds: ['sodium', 'creatinine', 'egfr', 'tsh', 'calcium'],
    deepDive: {
      mechanismOfAction:
        'Modulates intracellular second-messenger pathways (inositol monophosphatase & GSK-3β), stabilising neuronal excitability and promoting neuroplasticity.',
      pharmacokinetics:
        'Not protein-bound, not metabolised; 100% renally excreted via proximal tubules in direct competition with sodium.',
      keyInteractions: [
        'NSAIDs, ACE inhibitors, ARBs, thiazide & loop diuretics: reduce renal lithium excretion → acute toxicity.',
      ],
      administrationPearls: [
        'Always verify brand consistency (Lithicarb IR vs Quilonum SR) and remind patients to drink steady fluids (2–3 L/day unless restricted) and keep salt intake consistent.',
      ],
    },
  },
  {
    id: 'clozapine',
    genericName: 'Clozapine',
    brandNamesAU: ['Clozaril', 'Clopine'],
    drugClass: 'Atypical Antipsychotic (Treatment-Resistant Schizophrenia)',
    schedule: 'S4',
    highAlert: true,
    commonality: 'less-common',
    settings: ['clinical-mh', 'med-surg', 'acute-icu'],
    routes: ['PO'],
    plainEnglishSummary:
      'The most effective antipsychotic for treatment-resistant schizophrenia, strictly regulated in Australia due to rare but potentially fatal drops in white blood cells, heart inflammation, and severe bowel obstruction.',
    indications: ['Treatment-resistant schizophrenia', 'Psychosis in Parkinson’s disease (very low dose)'],
    preAdminChecks: [
      'MANDATORY FBC CHECK: Verify current WCC (≥ 3.5 ×10⁹/L) and Neutrophils (≥ 2.0 ×10⁹/L) ("Green" traffic-light result) before dispensing/administering!',
      'MISSED DOSE RULE (48-HOUR RULE): If the patient has missed ≥ 48 hours of clozapine, NEVER restart at their usual dose! They MUST be re-titrated from 12.5 mg due to risk of fatal hypotension/cardiac collapse!',
      'Check bowels (constipation can rapidly turn fatal!), heart rate (resting tachycardia), temperature, and chest pain (myocarditis risk, highest in first 4–6 weeks).',
    ],
    nursingConsiderations: [
      'Constipation kills MORE clozapine patients than agranulocytosis — monitor bowel chart daily, enforce prophylactic laxatives, and escalate immediately for abdominal pain, vomiting, or > 48 h without bowel movement!',
      'Escalate IMMEDIATELY for fever, sore throat, flu-like symptoms (agranulocytosis until proven otherwise — urgent FBC!), OR chest pain + tachycardia + fever + elevated CRP/Troponin (clozapine myocarditis!).',
      'Watch smoking status on admission: stopping smoking on a smoke-free ward can DOUBLE clozapine blood levels within days (CYP1A2 de-induction), triggering toxicity (sedation, hypersalivation, seizures, ileus)!',
    ],
    redFlagAdverseEffects: [
      'Agranulocytosis / severe neutropenia (life-threatening infection risk)',
      'Clozapine-induced myocarditis (first 4–6 weeks: fever, tachycardia, elevated CRP & Troponin) & cardiomyopathy',
      'Severe gastrointestinal hypomotility / paralytic ileus / bowel necrosis',
      'Seizures (dose-dependent) and severe orthostatic collapse if restarted after ≥ 48 h gap',
    ],
    linkedLabIds: ['neutrophils', 'wcc', 'troponin', 'crp', 'bgl'],
    deepDive: {
      mechanismOfAction:
        'Weak D2 antagonist with strong D4, 5-HT2A, alpha-1, H1, and M1–M5 muscarinic receptor antagonism (strong antimuscarinic effect drives severe gut slowing and paradoxically nocturnal hypersalivation via M4 agonism).',
      pharmacokinetics:
        'Metabolised predominantly by CYP1A2 (strongly induced by cigarette smoke and inhibited by caffeine/ciprofloxacin/fluvoxamine). Registered under Australian CPMS/ClopineCentral mandatory monitoring.',
      keyInteractions: [
        'Smoking cessation or acute infection (inflammation suppresses CYP1A2!): sudden dramatic spike in clozapine levels!',
        'Ciprofloxacin, fluvoxamine: potent CYP1A2 inhibitors → severe clozapine toxicity.',
        'Carbamazepine / cytotoxic meds: additive bone marrow suppression (contraindicated).',
      ],
      administrationPearls: [
        'Never abruptly stop clozapine without psychiatry input unless neutropenia, myocarditis, or severe ileus requires urgent cessation.',
      ],
    },
  },
  {
    id: 'sertraline',
    genericName: 'Sertraline',
    brandNamesAU: ['Zoloft', 'Eleva'],
    drugClass: 'SSRI Antidepressant',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['clinical-mh', 'med-surg'],
    routes: ['PO'],
    plainEnglishSummary:
      'A widely prescribed, well-tolerated antidepressant and anti-anxiety medication (preferred post-MI for cardiac safety) that boosts brain serotonin over 2–6 weeks.',
    indications: [
      'Major depressive disorder (including post-MI depression)',
      'Generalised anxiety disorder, OCD, panic disorder, PTSD',
    ],
    preAdminChecks: [
      'Check Sodium (Na+) in older adults — SSRIs are a common ward cause of SIADH hyponatraemia (confusion, lethargy, falls)!',
      'Review medication chart for serotonergic stacking (tramadol, fentanyl, tapentadol, linezolid, ondansetron, St John’s wort, MAOIs) to avoid Serotonin Syndrome.',
      'Check bleeding risk if combined with NSAIDs, aspirin, or anticoagulants (SSRIs deplete platelet serotonin).',
    ],
    nursingConsiderations: [
      'Usually given in the MORNING (can cause insomnia if taken at night; switch to evening only if it causes drowsiness).',
      'Monitor young adults (< 25 yrs) and newly initiated patients closely during the first 2–4 weeks for worsening agitation or suicidal thoughts.',
      'Do not cease abruptly — taper gradually to avoid discontinuation syndrome ("brain zaps", dizziness, flu-like nausea, irritability).',
    ],
    redFlagAdverseEffects: [
      'Serotonin Syndrome (triad: autonomic instability/fever/sweating, neuromuscular hyperreflexia/clonus/rigidity, altered mental state/agitation)',
      'SIADH Hyponatraemia (especially elderly patients on concurrent diuretics)',
      'Upper GI bleeding when combined with NSAIDs/anticoagulants',
    ],
    linkedLabIds: ['sodium', 'haemoglobin'],
    deepDive: {
      mechanismOfAction:
        'Selectively inhibits presynaptic serotonin (5-HT) reuptake transporter (SERT), increasing synaptic serotonin availability.',
      pharmacokinetics:
        'Half-life ~26 hours; less QTc prolongation than citalopram/escitalopram and fewer CYP interactions than fluoxetine/paroxetine.',
      keyInteractions: [
        'Tramadol, linezolid, MAOIs, lithium, triptans: risk of Serotonin Syndrome.',
        'NSAIDs / Warfarin / DOACs: increased GI bleeding risk.',
      ],
      administrationPearls: ['Can be taken with or without food; therapeutic mood effect takes 2–6 weeks.'],
    },
  },
  {
    id: 'amitriptyline',
    genericName: 'Amitriptyline',
    brandNamesAU: ['Endep', 'Entrip'],
    drugClass: 'Tricyclic Antidepressant (TCA)',
    laymanClass: 'Nerve-Pain Calmer, Sleep & Mood Medicine (Tricyclic)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['clinical-mh', 'neuro', 'spinal', 'med-surg'],
    routes: ['PO'],
    plainEnglishSummary:
      'An older-generation antidepressant now very commonly used in Australia at low night-time doses to calm burning/shooting nerve pain, prevent migraines, and ease chronic spinal pain — and at higher doses for depression.',
    indications: [
      'Neuropathic pain (post-herpetic neuralgia, diabetic neuropathy, spinal/sciatic nerve pain)',
      'Migraine and tension headache prophylaxis',
      'Major depressive disorder (second-line due to side-effect burden & overdose toxicity)',
    ],
    preAdminChecks: [
      'Check lying & standing BP and falls risk — strong alpha-1 blockade causes postural (orthostatic) hypotension and next-morning drowsiness, especially in older adults!',
      'Assess anticholinergic burden & contraindications: urinary retention/prostatism, closed-angle glaucoma, severe constipation/ileus, or acute delirium.',
      'Review ECG / cardiac history (recent MI, bundle branch block, prolonged QTc) and check concurrent serotonergic or QT-prolonging medicines.',
      'Verify dose purpose: low night-time doses (illustrative study example: 10–50 mg nocte) are typical for nerve pain/migraine, whereas depression doses are much higher — confirm indication on chart.',
    ],
    nursingConsiderations: [
      'Administer in the EVENING / NOCTE (1–2 hours before bed) to harness sedating effect and reduce daytime grogginess.',
      'Monitor bowel chart and bladder emptying actively — anticholinergic constipation and acute urinary retention are classic ward complications.',
      'Warn patients about dry mouth (suggest sugar-free lozenges/sips, regular dental care), blurred vision, and standing up slowly.',
      'Do NOT stop abruptly after prolonged/higher-dose use — taper gradually to avoid cholinergic rebound (nausea, sweating, vivid dreams, agitation).',
    ],
    redFlagAdverseEffects: [
      'LIFE-THREATENING OVERDOSE CARDIOTOXICITY: sodium-channel blockade causing QRS widening (> 100 ms), VT/VF arrhythmias, severe hypotension, coma & seizures!',
      'Anticholinergic delirium (acute confusion, hot flushed dry skin, dilated pupils, tachycardia, urinary retention)',
      'Serotonin Syndrome (when combined with SSRIs, SNRIs, tramadol, MAOIs, or linezolid)',
      'SIADH hyponatraemia (older adults)',
    ],
    reversalAgent:
      'IV Sodium Bicarbonate 8.4% (for TCA overdose with QRS widening/arrhythmias — alkalinises serum and overcomes cardiac sodium-channel blockade; follow Toxicology/local resuscitation protocol)',
    linkedLabIds: ['sodium', 'potassium', 'alt'],
    deepDive: {
      mechanismOfAction:
        'Inhibits presynaptic reuptake of both serotonin (5-HT) and noradrenaline (enhancing descending spinal pain-inhibition pathways), while also blocking H1 histamine (sedation), muscarinic M1 (anticholinergic effects), alpha-1 adrenergic (postural hypotension), and cardiac fast sodium channels (overdose toxicity).',
      pharmacokinetics:
        'Metabolised in the liver (CYP2C19/CYP2D6) to its active metabolite nortriptyline; long half-life (~10–28 h) allowing once-daily evening dosing. Analgesic effect for nerve pain often starts within 1–2 weeks (faster than full antidepressant effect).',
      keyInteractions: [
        'SSRIs, SNRIs, Tramadol, MAOIs, Linezolid: Serotonin Syndrome risk (and fluoxetine/paroxetine raise TCA levels via CYP2D6 inhibition).',
        'Other anticholinergics (oxybutynin, benztropine, antipsychotics): additive urinary retention, ileus, and acute delirium.',
        'Opioids, benzodiazepines, pregabalin, alcohol: additive CNS sedation and falls risk.',
        'Amiodarone, sotalol, haloperidol, ondansetron: additive QTc prolongation.',
      ],
      administrationPearls: [
        'Give at night with or without food; avoid cutting non-scored tablets unnecessarily.',
        'In patients with depression and high suicide risk, prescribers limit dispensed quantities because TCA overdose has a narrow safety margin.',
      ],
    },
  },
  {
    id: 'nortriptyline',
    genericName: 'Nortriptyline',
    brandNamesAU: ['Allegron'],
    drugClass: 'Tricyclic Antidepressant (TCA — Secondary Amine)',
    laymanClass: 'Gentler Nerve-Pain & Mood Medicine (Active Form of Amitriptyline)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'less-common',
    settings: ['clinical-mh', 'neuro', 'spinal'],
    routes: ['PO'],
    plainEnglishSummary:
      'The active metabolite of amitriptyline — often chosen in older adults or pain clinics because it treats nerve pain and depression with less drowsiness, less dizziness, and slightly lighter dry-mouth/anticholinergic side effects.',
    indications: [
      'Neuropathic pain when amitriptyline causes excessive daytime sedation or postural drops',
      'Major depressive disorder (especially when an older adult needs a TCA)',
      'Smoking cessation (off-label second-line in Australia)',
    ],
    preAdminChecks: [
      'Check baseline lying & standing BP and falls risk — gentler than amitriptyline, yet still causes postural hypotension in older/frail patients.',
      'Review ECG / cardiac history (conduction blocks, recent MI, prolonged QTc) and screen for urinary retention, constipation, or closed-angle glaucoma.',
      'Check concurrent serotonergic medications (SSRIs, SNRIs, tramadol, MAOIs) for interaction risk.',
    ],
    nursingConsiderations: [
      'Usually dosed at night (or divided doses if higher) — monitor next-day alertness and mobility.',
      'Track bowel chart and bladder output, especially in spinal rehab or elderly wards.',
      'Taper slowly when discontinuing rather than stopping abruptly.',
    ],
    redFlagAdverseEffects: [
      'Lethal TCA overdose cardiotoxicity (QRS prolongation, ventricular arrhythmias, hypotension, seizures — same core toxicity risk as amitriptyline!)',
      'Anticholinergic confusion/delirium and acute urinary retention',
      'Serotonin Syndrome with interacting medicines',
    ],
    reversalAgent:
      'IV Sodium Bicarbonate 8.4% (for TCA overdose QRS widening / ventricular arrhythmias per Toxicology & local emergency protocol)',
    linkedLabIds: ['sodium', 'potassium'],
    deepDive: {
      mechanismOfAction:
        'Secondary-amine TCA with stronger selectivity for noradrenaline reuptake inhibition than serotonin, and lower affinity for H1 histamine, M1 muscarinic, and alpha-1 receptors compared with amitriptyline.',
      pharmacokinetics:
        'Metabolised predominantly via CYP2D6; half-life ~18–44 hours. Exhibits a classic therapeutic window for depression.',
      keyInteractions: [
        'CYP2D6 inhibitors (fluoxetine, paroxetine, terbinafine, bupropion): markedly raise nortriptyline plasma levels.',
        'MAOIs, SSRIs, tramadol: serotonin toxicity risk.',
        'QT-prolonging antiarrhythmics/antipsychotics: additive arrhythmia risk.',
      ],
      administrationPearls: [
        'Remember the study link: Amitriptyline breaks down into Nortriptyline in the liver — never co-prescribe both together.',
      ],
    },
  },
  {
    id: 'duloxetine',
    genericName: 'Duloxetine',
    brandNamesAU: ['Cymbalta', 'Dytrex'],
    drugClass: 'SNRI (Serotonin & Noradrenaline Reuptake Inhibitor)',
    laymanClass: 'Mood, Anxiety & Nerve-Pain Medicine (SNRI)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['clinical-mh', 'neuro', 'spinal', 'med-surg'],
    routes: ['PO'],
    plainEnglishSummary:
      'A modern dual-action antidepressant widely used as a first-line, less-sedating alternative to amitriptyline for diabetic nerve pain, chronic spinal/musculoskeletal pain, depression, and anxiety.',
    indications: [
      'Diabetic peripheral neuropathic pain & chronic neuropathic/musculoskeletal pain',
      'Major depressive disorder & generalised anxiety disorder (GAD)',
      'Fibromyalgia (off-label / specialist pain clinic use)',
    ],
    preAdminChecks: [
      'Check LFTs (ALT/AST) and alcohol history — duloxetine carries hepatotoxicity risk and is generally avoided in significant liver disease or heavy alcohol use.',
      'Check renal function (eGFR/CrCl) — avoid in severe renal impairment (illustrative cut-off CrCl < 30 mL/min).',
      'Check Blood Pressure (noradrenaline boost can elevate BP) and Sodium (Na+) in older adults (SIADH hyponatraemia risk).',
      'NEVER crush, chew, or open capsules to mix in alkaline fluids — contains enteric-coated pellets destroyed by stomach acid!',
    ],
    nursingConsiderations: [
      'Give in the MORNING with food if nausea occurs (nausea is common in the first 1–2 weeks and usually settles).',
      'Monitor BP trends, especially during dose increases or in hypertensive patients.',
      'Never stop abruptly — taper gradually to avoid SNRI discontinuation syndrome (dizziness, "brain zaps", nausea, irritability, vivid dreams).',
      'Watch for increased bruising/bleeding when combined with NSAIDs, aspirin, or anticoagulants.',
    ],
    redFlagAdverseEffects: [
      'Serotonin Syndrome (agitation, clonus, hyperreflexia, diaphoresis, hyperthermia)',
      'Drug-induced liver injury / hepatitis (jaundice, dark urine, right upper quadrant pain, rising ALT)',
      'SIADH Hyponatraemia (confusion, lethargy, falls in elderly patients)',
      'Hypertension / orthostatic dizziness or GI bleeding with NSAIDs',
    ],
    linkedLabIds: ['sodium', 'alt', 'egfr'],
    deepDive: {
      mechanismOfAction:
        'Balanced potent inhibitor of both serotonin (5-HT) and noradrenaline (NA) reuptake transporters, strengthening descending spinal pain-modulating pathways without the heavy anticholinergic/histamine blockade of TCAs.',
      pharmacokinetics:
        'Acid-labile (formulated as enteric-coated pellets inside capsules); metabolised via CYP1A2 and CYP2D6; half-life ~12 hours. Smoking induces CYP1A2 and can cut duloxetine levels by ~30–50%!',
      keyInteractions: [
        'Ciprofloxacin & fluvoxamine (strong CYP1A2 inhibitors): markedly spike duloxetine concentrations — avoid combination!',
        'Tramadol, tapentadol, linezolid, MAOIs, SSRIs, triptans: Serotonin Syndrome risk.',
        'NSAIDs / Warfarin / DOACs: additive bleeding risk.',
      ],
      administrationPearls: [
        'Swallow enteric-coated capsules whole — do NOT crush for PEG/NG tubes (discuss alternative agent with pharmacist/MO).',
        'Heavy tobacco smoking lowers duloxetine levels; sudden smoking cessation in hospital can unexpectedly increase side effects!',
      ],
    },
  },
  {
    id: 'venlafaxine',
    genericName: 'Venlafaxine',
    brandNamesAU: ['Efexor-XR', 'Enlafax-XR'],
    drugClass: 'SNRI (Serotonin & Noradrenaline Reuptake Inhibitor)',
    laymanClass: 'Mood & Anxiety Medicine (SNRI — Serotonin & Noradrenaline)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['clinical-mh', 'med-surg'],
    routes: ['PO (Modified-Release XR)'],
    plainEnglishSummary:
      'One of Australia’s most prescribed antidepressants for depression and severe anxiety — acts like an SSRI at lower doses and adds a noradrenaline boost at higher doses, requiring close BP checks and strict dose continuity.',
    indications: [
      'Major depressive disorder',
      'Generalised anxiety disorder, social anxiety disorder, panic disorder',
      'Neuropathic pain & migraine prophylaxis (second-line / specialist use)',
    ],
    preAdminChecks: [
      'Check Blood Pressure BEFORE giving — higher doses reliably increase systolic/diastolic BP via noradrenaline!',
      'NEVER skip casually (e.g., if NBM) without alerting the doctor — venlafaxine has a very short half-life and even ONE missed dose can trigger unpleasant withdrawal symptoms.',
      'NEVER crush or chew modified-release (XR) capsules/tablets!',
      'Check Sodium (Na+) in older adults (SIADH hyponatraemia) and screen for serotonergic drug stacking.',
    ],
    nursingConsiderations: [
      'Give WITH FOOD (usually morning) at roughly the same time daily to reduce nausea and prevent inter-dose withdrawal.',
      'Monitor for excessive sweating (diaphoresis), insomnia, jitteriness, and rising blood pressure on routine observations.',
      'Requires slow, supervised tapering when ceasing — abrupt cessation causes intense dizziness, electric-shock sensations ("brain zaps"), nausea, and rebound anxiety.',
    ],
    redFlagAdverseEffects: [
      'Severe overdose toxicity compared to SSRIs: seizures, Serotonin Syndrome, QRS/QTc prolongation & ventricular arrhythmias',
      'Sustained hypertension (especially at higher daily doses)',
      'Serotonin Syndrome (when combined with tramadol, MAOIs, linezolid, SSRIs, lithium)',
      'SIADH Hyponatraemia & GI bleeding risk with NSAIDs/anticoagulants',
    ],
    linkedLabIds: ['sodium', 'potassium'],
    deepDive: {
      mechanismOfAction:
        'Dose-dependent dual reuptake inhibitor: primarily inhibits serotonin reuptake at lower doses, recruiting clinically significant noradrenaline reuptake inhibition at higher doses (e.g., ≥ 150 mg/day).',
      pharmacokinetics:
        'Short half-life (~5 h for parent drug, ~11 h for active metabolite desvenlafaxine) — explains why XR formulation is standard and missed doses trigger rapid withdrawal.',
      keyInteractions: [
        'MAOIs, linezolid, tramadol, fentanyl, St John’s wort, SSRIs: severe Serotonin Syndrome risk.',
        'NSAIDs, aspirin, warfarin, DOACs: increased bleeding risk.',
      ],
      administrationPearls: [
        'Take XR capsules whole with a meal; if a patient reports sudden dizziness or flu-like nausea on the ward, check the medication chart for a missed venlafaxine dose!',
      ],
    },
  },
  {
    id: 'mirtazapine',
    genericName: 'Mirtazapine',
    brandNamesAU: ['Avanza', 'Avanza SolTab', 'Axit', 'Mirtazon'],
    drugClass: 'Atypical Antidepressant (NaSSA — Noradrenergic & Specific Serotonergic)',
    laymanClass: 'Sleep-Helping, Appetite-Boosting Mood Medicine',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['clinical-mh', 'med-surg'],
    routes: ['PO', 'Orally Disintegrating Tablet (SolTab)'],
    plainEnglishSummary:
      'A widely used evening antidepressant on Australian medical, aged-care, and mental health wards that helps sleep and boosts appetite with minimal nausea — famous for being MORE sedating at lower doses than higher doses.',
    indications: [
      'Major depressive disorder (especially with insomnia, poor appetite, or weight loss)',
      'Depression in older adults or oncology/palliative patients where appetite stimulation and sleep aid are beneficial',
    ],
    preAdminChecks: [
      'Assess falls risk and daytime sedation — particularly when starting or using lower night-time doses (illustrative study example: 15 mg nocte).',
      'Verify formulation on chart: standard film-coated tablet vs Avanza SolTab (orally disintegrating tablet — handle gently with dry hands!).',
      'Check FBC (WCC/Neutrophils) urgently if patient develops unexplained fever, sore throat, or mouth ulcers (rare agranulocytosis warning).',
    ],
    nursingConsiderations: [
      'Administer at NIGHT (nocte) to align histamine-mediated drowsiness with bedtime.',
      'Remember the classic paradoxical pharmacology pearl: lower doses (e.g., 15 mg) are typically MORE sedating than higher doses (30–45 mg), where rising noradrenaline offsets sedation.',
      'Monitor weight, appetite, lipid/glucose trends over long-term therapy, and Sodium (Na+) in older adults.',
    ],
    redFlagAdverseEffects: [
      'Rare agranulocytosis / severe neutropenia (fever, sore throat, stomatitis — check urgent FBC and alert MO!)',
      'Falls & excessive next-morning sedation (especially when combined with opioids/benzos/alcohol)',
      'Serotonin Syndrome (uncommon alone, higher risk when stacked with MAOIs/linezolid/other serotonergics)',
    ],
    linkedLabIds: ['wcc', 'neutrophils', 'sodium'],
    deepDive: {
      mechanismOfAction:
        'Antagonises central presynaptic alpha-2 autoreceptors and heteroreceptors (increasing both noradrenaline and serotonin release), blocks 5-HT2/5-HT3 receptors (preventing nausea and sexual side effects), and potently blocks H1 histamine receptors (causing sedation and increased appetite).',
      pharmacokinetics:
        'Long half-life (~20–40 hours) permitting once-daily nocte dosing; metabolised hepatically (CYP2D6, CYP1A2, CYP3A4).',
      keyInteractions: [
        'Benzodiazepines, opioids, alcohol, TCAs: additive sedation and falls risk.',
        'MAOIs / linezolid: avoid combination (serotonin toxicity risk).',
      ],
      administrationPearls: [
        'Avanza SolTab disintegrates quickly on the tongue without water (handy for dysphagia) — peel foil backing gently instead of pushing through blister.',
      ],
    },
  },
  {
    id: 'gabapentin',
    genericName: 'Gabapentin',
    brandNamesAU: ['Neurontin', 'Pendine'],
    drugClass: 'Gabapentinoid (Neuropathic Pain & Seizure Modulator)',
    laymanClass: 'Nerve-Pain & Seizure Calmer (Related to Pregabalin)',
    schedule: 'S4',
    highAlert: false,
    commonality: 'common',
    settings: ['neuro', 'spinal', 'med-surg'],
    routes: ['PO'],
    plainEnglishSummary:
      'The older cousin of pregabalin that calms hyper-excitable nerves to treat burning/tingling neuropathic pain and focal seizures — relies 100% on the kidneys for clearance.',
    indications: [
      'Neuropathic pain (post-herpetic neuralgia, diabetic neuropathy, spinal cord injury pain)',
      'Adjunctive therapy for focal (partial-onset) seizures',
    ],
    preAdminChecks: [
      'Check renal function (eGFR / Creatinine) — gabapentin is excreted 100% unchanged by the kidneys and rapidly accumulates to toxicity in AKI or CKD!',
      'Assess sedation score, balance, and concurrent opioids or benzodiazepines — TGA warns of additive CNS and respiratory depression!',
      'Check timing against aluminium/magnesium antacids (e.g., Mylanta/Gaviscon) — separate by at least 2 hours or antacids block absorption.',
    ],
    nursingConsiderations: [
      'Usually dosed THREE TIMES DAILY (TDS) due to saturable gut absorption (unlike pregabalin which is usually BD).',
      'Watch closely for dizziness, ataxia (wobbly gait), peripheral oedema, and sudden myoclonic jerks (a classic sign of renal accumulation!).',
      'NEVER stop abruptly — taper gradually over at least 1 week to prevent rebound seizures, anxiety, insomnia, and sweating.',
    ],
    redFlagAdverseEffects: [
      'Severe CNS & respiratory depression (especially combined with opioids, benzodiazepines, or in acute kidney injury)',
      'Renal toxicity accumulation (myoclonus, confusion, severe drowsiness, falls)',
      'Abrupt withdrawal seizures or mood changes / suicidal ideation',
    ],
    linkedLabIds: ['egfr', 'creatinine'],
    deepDive: {
      mechanismOfAction:
        'Binds the alpha-2-delta subunit of presynaptic voltage-gated calcium channels in the CNS, reducing release of excitatory neurotransmitters (glutamate, substance P) involved in neuropathic pain and seizure firing.',
      pharmacokinetics:
        'Zero hepatic metabolism — excreted 100% unchanged in urine. Bioavailability decreases as single doses rise (saturable active L-amino acid transport in the gut), requiring divided daily dosing.',
      keyInteractions: [
        'Opioids & benzodiazepines: dangerous additive sedation and respiratory arrest risk (TGA boxed-style warning).',
        'Aluminium/magnesium-containing antacids: reduce gabapentin absorption by ~20% — space doses ≥ 2 hours apart.',
      ],
      administrationPearls: [
        'If a patient with AKI suddenly develops twitching (myoclonus) and excessive drowsiness on gabapentin, check their eGFR immediately and notify the medical team for renal dose reduction!',
      ],
    },
  },
]
