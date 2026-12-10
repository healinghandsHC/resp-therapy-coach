// Bundled from the topics table. Refresh with pnpm --filter @workspace/rt-study run data:refresh.
export type OfflineTopic = { id: number; title: string; description: string; sortOrder: number; keyPoints: string[]; studyContent: string };
export const BUNDLED_TOPICS: OfflineTopic[] = [
  {
    "id": 1,
    "title": "Anatomy & Physiology of the Respiratory System",
    "description": "Foundational knowledge of the structures and functions of the respiratory tract, lungs, and breathing mechanics.",
    "sortOrder": 1,
    "keyPoints": [
      "Upper airway: nose, pharynx, larynx — warm, filter, and humidify air",
      "Lower airway: trachea, bronchi, bronchioles, alveoli",
      "Alveolar-capillary membrane: site of gas exchange via diffusion",
      "Respiratory muscles: diaphragm (primary), intercostals, accessory muscles",
      "Lung volumes: TLC, FRC, RV, TV, IRV, ERV, IC, VC",
      "Compliance = ΔV/ΔP; decreased in fibrosis, ARDS; increased in emphysema",
      "Surfactant produced by type II pneumocytes; reduces surface tension",
      "Ventilation/Perfusion (V/Q) ratio: normal ~0.8",
      "Dead space: anatomic (~150 mL) + alveolar dead space = physiologic dead space",
      "Hypoxic pulmonary vasoconstriction: diverts blood from poorly ventilated areas"
    ],
    "studyContent": "## Anatomy of the Respiratory System\n\n  ### Upper Airway\n  The upper airway includes the nose, nasal passages, pharynx, and larynx. Functions include warming, filtering, and humidifying inspired air. The epiglottis protects the airway during swallowing.\n\n  ### Lower Airway\n  - **Trachea**: Begins at the cricoid cartilage (C6), bifurcates at the carina (T4-T5)\n  - **Main bronchi**: Right is shorter, wider, and more vertical (aspiration risk)\n  - **Conducting zone**: Trachea through terminal bronchioles — no gas exchange\n  - **Respiratory zone**: Respiratory bronchioles through alveoli — gas exchange occurs here\n  - **Alveoli**: ~300 million; surface area ~70 m²; Type I cells for gas exchange, Type II cells produce surfactant\n\n  ### Mechanics of Breathing\n  **Inspiration** is active — diaphragm contracts, intrathoracic pressure decreases, air flows in.  \n  **Expiration** is passive at rest — elastic recoil of lungs drives airflow out.\n\n  ### Lung Volumes\n  | Volume | Normal Value | Description |\n  |--------|-------------|-------------|\n  | Tidal Volume (TV) | 500 mL | Normal breath |\n  | IRV | 3000 mL | Max inhalation above TV |\n  | ERV | 1200 mL | Max exhalation below TV |\n  | Residual Volume (RV) | 1200 mL | Air remaining after max exhale |\n  | TLC | 6000 mL | TV + IRV + ERV + RV |\n  | VC | 4800 mL | TLC - RV |\n  | FRC | 2400 mL | ERV + RV |\n\n  ### Gas Exchange\n  - Driven by **partial pressure gradients** (diffusion)\n  - PaO₂ (arterial): 80-100 mmHg; PAO₂ (alveolar): ~104 mmHg\n  - PaCO₂: 35-45 mmHg; PACO₂: ~40 mmHg\n  - **Fick's Law**: Diffusion rate ∝ (Surface area × Pressure gradient) / Membrane thickness\n\n  ### Compliance and Resistance\n  - **Compliance** (C = ΔV/ΔP): Normal ~200 mL/cmH₂O. Decreased in pulmonary fibrosis, ARDS, pneumonia. Increased in emphysema.\n  - **Airway resistance**: Normal ~1-2 cmH₂O/L/sec. Increased in asthma, COPD, secretions.\n\n  ### V/Q Relationships\n  - Normal V/Q ratio: 0.8\n  - **V/Q mismatch**: Main cause of hypoxemia in most lung diseases\n  - **Shunt** (V/Q = 0): Blood passes unventilated alveoli — hypoxemia unresponsive to O₂\n  - **Dead space** (V/Q = ∞): Ventilated but unperfused alveoli"
  },
  {
    "id": 2,
    "title": "Pulmonary Function Testing (PFT)",
    "description": "Spirometry, lung volumes, diffusion capacity, and interpretation of obstructive vs. restrictive patterns.",
    "sortOrder": 2,
    "keyPoints": [
      "FEV1/FVC ratio < 0.70 indicates obstruction",
      "Obstruction: decreased FEV1, decreased FEV1/FVC, normal or increased TLC",
      "Restriction: decreased TLC, decreased VC, normal FEV1/FVC ratio",
      "DLCO decreased in emphysema, pulmonary fibrosis, pulmonary hypertension",
      "DLCO increased in polycythemia, pulmonary hemorrhage, exercise",
      "FEF 25-75%: sensitive marker for small airway obstruction",
      "Bronchodilator response: ≥12% AND ≥200 mL increase in FEV1 or FVC",
      "Peak expiratory flow (PEF): effort-dependent; used to monitor asthma",
      "MVV (maximum voluntary ventilation): reflects overall ventilatory capacity",
      "Predicted values based on age, sex, height, and ethnicity"
    ],
    "studyContent": "## Pulmonary Function Testing\n\n  ### Spirometry\n  Spirometry measures volumes and flow rates during forced breathing maneuvers.\n\n  **Key Parameters:**\n  - **FVC** (Forced Vital Capacity): Maximum volume exhaled after maximum inspiration\n  - **FEV₁** (Forced Expiratory Volume in 1 sec): Volume exhaled in first second of forced expiration\n  - **FEV₁/FVC ratio**: The most important ratio for classification\n  - **PEF**: Peak expiratory flow — effort-dependent\n  - **FEF 25-75%**: Mid-expiratory flow; sensitive for small airway disease\n\n  ### Interpretation Algorithm\n  1. Is FEV₁/FVC < LLN (or < 0.70)? → **Obstruction**\n  2. If FEV₁/FVC normal, is FVC or TLC < LLN? → **Restriction**\n  3. If both: **Mixed pattern**\n\n  ### Obstructive Pattern\n  - FEV₁/FVC < 0.70\n  - FEV₁ decreased, FVC may be decreased\n  - TLC normal or increased (hyperinflation in emphysema)\n  - RV and FRC increased\n  - Causes: Asthma, COPD, bronchiectasis, cystic fibrosis\n\n  **COPD Severity (GOLD):**\n  | Stage | FEV₁ % Predicted |\n  |-------|-----------------|\n  | Mild | ≥80% |\n  | Moderate | 50-79% |\n  | Severe | 30-49% |\n  | Very Severe | <30% |\n\n  ### Restrictive Pattern\n  - FEV₁/FVC normal or elevated\n  - FVC decreased, TLC decreased\n  - Causes: Pulmonary fibrosis, obesity, neuromuscular disease, kyphoscoliosis, pleural effusion\n\n  ### Diffusion Capacity (DLCO)\n  Measures ability of lungs to transfer gas (CO used as surrogate for O₂).\n\n  - **Decreased DLCO**: Emphysema, pulmonary fibrosis, pulmonary hypertension, pulmonary embolism, anemia\n  - **Increased DLCO**: Polycythemia, pulmonary hemorrhage, left-to-right shunt, asthma (mild), exercise, obesity\n\n  ### Bronchodilator Response\n  Significant if post-bronchodilator improvement:\n  - FEV₁ increases ≥12% **AND** ≥200 mL, OR\n  - FVC increases ≥12% **AND** ≥200 mL"
  },
  {
    "id": 3,
    "title": "Arterial Blood Gas (ABG) Analysis",
    "description": "Systematic ABG interpretation including acid-base disorders, oxygenation status, and compensation.",
    "sortOrder": 3,
    "keyPoints": [
      "Normal values: pH 7.35-7.45, PaCO₂ 35-45 mmHg, HCO₃⁻ 22-26 mEq/L, PaO₂ 80-100 mmHg",
      "pH < 7.35 = acidosis; pH > 7.45 = alkalosis",
      "PaCO₂ drives respiratory component; HCO₃⁻ drives metabolic component",
      "Respiratory acidosis: pH↓, PaCO₂↑ — hypoventilation",
      "Respiratory alkalosis: pH↑, PaCO₂↓ — hyperventilation",
      "Metabolic acidosis: pH↓, HCO₃⁻↓ — DKA, renal failure, lactic acidosis",
      "Metabolic alkalosis: pH↑, HCO₃⁻↑ — vomiting, diuretics, NG suction",
      "Compensation: never overcorrects. Respiratory compensation is rapid (minutes-hours); metabolic compensation takes 24-48 hours",
      "Anion gap = Na - (Cl + HCO₃) — normal 8-12 mEq/L",
      "PaO₂/FiO₂ ratio (P/F ratio): Normal >400; ARDS <200"
    ],
    "studyContent": "## Arterial Blood Gas (ABG) Analysis\n\n  ### Normal Values\n  | Parameter | Normal Range |\n  |-----------|-------------|\n  | pH | 7.35 – 7.45 |\n  | PaCO₂ | 35 – 45 mmHg |\n  | HCO₃⁻ | 22 – 26 mEq/L |\n  | PaO₂ | 80 – 100 mmHg |\n  | SaO₂ | 95 – 100% |\n  | Base Excess | -2 to +2 |\n\n  ### Step-by-Step ABG Interpretation\n\n  **Step 1: Is the pH normal, acidotic, or alkalotic?**\n  - < 7.35 = Acidosis\n  - > 7.45 = Alkalosis\n\n  **Step 2: What is the primary disorder?**\n  - PaCO₂ elevated + acidosis → Respiratory Acidosis\n  - PaCO₂ low + alkalosis → Respiratory Alkalosis\n  - HCO₃⁻ low + acidosis → Metabolic Acidosis\n  - HCO₃⁻ high + alkalosis → Metabolic Alkalosis\n\n  **Step 3: Is compensation present?**\n\n  ### Compensation Rules\n  | Primary Disorder | Expected Compensation |\n  |-----------------|----------------------|\n  | Metabolic acidosis | PaCO₂ = 1.5(HCO₃) + 8 ± 2 (Winter's formula) |\n  | Metabolic alkalosis | PaCO₂ increases 0.7 mmHg per 1 mEq/L ↑ HCO₃ |\n  | Acute resp. acidosis | HCO₃ increases 1 mEq/L per 10 mmHg ↑ PaCO₂ |\n  | Chronic resp. acidosis | HCO₃ increases 3.5 mEq/L per 10 mmHg ↑ PaCO₂ |\n  | Acute resp. alkalosis | HCO₃ decreases 2 mEq/L per 10 mmHg ↓ PaCO₂ |\n  | Chronic resp. alkalosis | HCO₃ decreases 5 mEq/L per 10 mmHg ↓ PaCO₂ |\n\n  ### Causes\n\n  **Respiratory Acidosis (hypoventilation)**\n  COPD exacerbation, drug overdose, neuromuscular disease, obesity hypoventilation, severe asthma\n\n  **Respiratory Alkalosis (hyperventilation)**\n  Anxiety, pain, fever, liver failure, early PE, pregnancy, mechanical hyperventilation\n\n  **Metabolic Acidosis**\n  - High anion gap: MUDPILES (Methanol, Uremia, DKA, Propylene glycol, INH/Iron, Lactic acidosis, Ethylene glycol, Salicylates)\n  - Normal anion gap: Diarrhea, RTA, Addison's disease\n\n  **Metabolic Alkalosis**\n  Vomiting, NG suction, diuretics, hyperaldosteronism\n\n  ### Oxygenation Assessment\n  - **P/F ratio** = PaO₂ / FiO₂\n    - Normal: >400\n    - Mild ARDS: 200-300\n    - Moderate ARDS: 100-200\n    - Severe ARDS: <100\n\n  - **A-a gradient** = PAO₂ - PaO₂ (normal <15 mmHg in young adults, increases with age)\n    - Elevated in V/Q mismatch, shunt, diffusion impairment"
  },
  {
    "id": 4,
    "title": "Mechanical Ventilation",
    "description": "Modes, settings, weaning strategies, and ventilator management for critically ill patients.",
    "sortOrder": 4,
    "keyPoints": [
      "Volume control (VC): constant tidal volume delivered regardless of compliance/resistance",
      "Pressure control (PC): constant pressure; tidal volume varies with compliance",
      "SIMV: delivers set rate of mandatory breaths plus patient-triggered breaths",
      "Pressure Support (PSV): augments patient's spontaneous breaths; no mandatory rate",
      "Lung-protective ventilation: TV 6 mL/kg IBW, Plateau pressure <30 cmH₂O",
      "PEEP: prevents alveolar collapse, improves oxygenation, can cause barotrauma",
      "Auto-PEEP (air trapping): occurs with incomplete exhalation; treat by reducing RR or I:E ratio",
      "Weaning criteria: RR<30, TV>5 mL/kg, NIF < -20 cmH₂O, RSBI <105",
      "RSBI = RR/TV(L): <105 predicts successful extubation",
      "Common vent complications: VAP, barotrauma, volutrauma, hemodynamic compromise"
    ],
    "studyContent": "## Mechanical Ventilation\n\n  ### Indications for Mechanical Ventilation\n  - Acute respiratory failure (hypoxemic or hypercapnic)\n  - Airway protection (GCS <8, unable to protect airway)\n  - Excessive work of breathing\n  - Apnea\n\n  ### Basic Settings\n  | Setting | Typical Initial Value |\n  |---------|----------------------|\n  | Mode | A/C Volume Control or Pressure Control |\n  | Tidal Volume | 6-8 mL/kg IBW (lung-protective: 6 mL/kg) |\n  | Rate | 12-20 breaths/min |\n  | FiO₂ | Start at 1.0, wean to SpO₂ 92-98% |\n  | PEEP | 5 cmH₂O (titrate up as needed) |\n  | I:E ratio | 1:2 to 1:3 |\n  | Flow rate | 40-60 L/min (VC mode) |\n\n  ### Ventilator Modes\n  **Assist-Control (A/C)**\n  - Every breath (patient or machine triggered) gets full support\n  - Respiratory alkalosis risk if patient is tachypneic\n\n  **SIMV (Synchronized Intermittent Mandatory Ventilation)**\n  - Set mandatory rate + patient can breathe spontaneously between\n  - Useful for weaning\n\n  **Pressure Support Ventilation (PSV)**\n  - No mandatory rate; augments each patient-initiated breath\n  - Used during weaning trials\n\n  **PRVC (Pressure-Regulated Volume Control)**\n  - Delivers a set tidal volume using the lowest possible pressure\n\n  ### Lung-Protective Ventilation (ARDSNet Protocol)\n  1. **Tidal volume**: 6 mL/kg IBW (range 4-8 mL/kg)\n  2. **Plateau pressure**: ≤30 cmH₂O\n  3. **Driving pressure** (Plateau - PEEP): <15 cmH₂O\n  4. **pH target**: 7.30-7.45 (permissive hypercapnia acceptable)\n  5. **FiO₂/PEEP table**: Optimize PEEP to oxygenation\n\n  ### Ventilator-Associated Problems\n  - **Auto-PEEP**: Air trapping from incomplete exhalation; treat by ↓ RR, ↑ I:E ratio (longer expiratory time)\n  - **Barotrauma**: Pneumothorax from excessive pressure\n  - **Volutrauma**: Lung injury from excessive volume\n  - **VAP**: Ventilator-associated pneumonia; prevent with HOB ≥30°, oral care, SBT daily\n\n  ### Weaning Criteria (SBT Readiness)\n  - Underlying cause improving\n  - FiO₂ ≤0.40, PEEP ≤5-8 cmH₂O\n  - SpO₂ ≥90% on above settings\n  - Hemodynamically stable (minimal vasopressors)\n  - Able to initiate breaths\n  - NIF (Negative Inspiratory Force): ≤ -20 to -25 cmH₂O\n  - **RSBI** (Rapid Shallow Breathing Index) = f/TV(L): **<105** predicts successful extubation\n  - MIP > -20 cmH₂O\n\n  ### Spontaneous Breathing Trial (SBT)\n  - 30-120 minutes on T-piece, CPAP 5, or PS 5-8\n  - Fail criteria: RR >35, SpO₂ <90%, HR change >20%, BP change >20%, diaphoresis, agitation"
  },
  {
    "id": 5,
    "title": "Airway Management",
    "description": "Endotracheal intubation, tracheostomy, supraglottic airways, and difficult airway management.",
    "sortOrder": 5,
    "keyPoints": [
      "ETT placement confirmed by: waveform capnography (gold standard), bilateral breath sounds, CXR",
      "Normal ETT cuff pressure: 20-30 cmH₂O (25 mmHg); prevents VAP and tracheal necrosis",
      "Adult ETT sizes: women 7.0-7.5 mm, men 7.5-8.0 mm ID",
      "Depth of insertion: 21-23 cm at lips for women, 23-25 cm for men",
      "Tracheostomy advantages: less work of breathing, improved oral care, patient comfort, earlier discharge",
      "LMA (laryngeal mask airway): supraglottic; does not protect against aspiration",
      "RSI: rapid sequence intubation — sedation + neuromuscular blockade simultaneously",
      "Preoxygenation: 100% O₂ for 3-5 minutes before intubation",
      "BURP maneuver: Backward, Upward, Rightward Pressure on thyroid cartilage to improve view",
      "Cricothyrotomy: emergency surgical airway when other methods fail (can't intubate, can't oxygenate)"
    ],
    "studyContent": "## Airway Management\n\n  ### Endotracheal Intubation\n\n  **Indications**\n  - Respiratory failure requiring mechanical ventilation\n  - Airway protection (unconscious, GCS ≤8)\n  - Anticipated airway compromise (angioedema, burns, trauma)\n  - Cardiac arrest\n\n  **Equipment Preparation (SOAP-ME)**\n  - **S**uction — immediately available\n  - **O**xygen — 100% FiO₂ for preoxygenation\n  - **A**irway equipment — ETT, stylet, laryngoscope\n  - **P**harmacology — sedative + paralytic\n  - **M**onitors — SpO₂, EtCO₂, cardiac, BP\n  - **E**quipment — ventilator ready\n\n  **ETT Sizing**\n  - Adults: Women 7.0–7.5 mm ID; Men 7.5–8.0 mm ID\n  - Insertion depth: Women 21–23 cm; Men 23–25 cm at teeth\n\n  **Confirmation of Placement**\n  1. Waveform capnography — **gold standard** (EtCO₂ present for ≥6 breaths)\n  2. Bilateral breath sounds (note: absent over epigastrium)\n  3. Chest rise\n  4. Chest X-ray: tip 2-3 cm above carina\n  5. Colorimetric CO₂ detector (qualitative, not quantitative)\n\n  **Cuff Management**\n  - Maintain cuff pressure: **20-30 cmH₂O** (goal 25 cmH₂O)\n  - High pressure → tracheal ischemia/necrosis\n  - Low pressure → microaspiration, VAP risk\n\n  ### Rapid Sequence Intubation (RSI)\n  1. Preoxygenate (3-5 min at 100% FiO₂)\n  2. Sedative (etomidate 0.3 mg/kg, ketamine 1-2 mg/kg, or propofol)\n  3. Succinylcholine 1.5 mg/kg (or rocuronium 1.2 mg/kg)\n  4. Intubate at onset of paralysis (~60 seconds)\n\n  ### Supraglottic Airways\n  - **LMA (Laryngeal Mask Airway)**: Sits in hypopharynx; does NOT protect against aspiration; good for elective cases or difficult airway bridge\n  - **King LT / Combitube**: Blind insertion; can ventilate in either esophageal or tracheal position\n\n  ### Tracheostomy\n  **Advantages over prolonged ETT:**\n  - Reduced dead space and WOB\n  - Improved secretion management\n  - Patient can mouth words/eat\n  - Better oral hygiene\n  - Less laryngeal injury\n\n  **Timing**: Usually after 7-14 days of intubation if prolonged ventilation anticipated\n\n  **Trach tube sizes**: Inner diameter 6.0–8.0 mm typical for adults\n\n  ### Difficult Airway\n  **Predictors (LEMON):**\n  - **L**ook externally (beard, obesity, short neck)\n  - **E**valuate 3-3-2 (mouth open, hyoid-chin, thyroid-hyoid)\n  - **M**allampati score (I-IV)\n  - **O**bstruction/Obesity\n  - **N**eck mobility\n\n  **Surgical Airway (Cricothyrotomy)**\n  - Emergency only: \"can't intubate, can't oxygenate\"\n  - Landmark: between thyroid and cricoid cartilage"
  },
  {
    "id": 6,
    "title": "Oxygen Therapy & Delivery Devices",
    "description": "Oxygen delivery systems, FiO₂ calculations, indications, and hazards of oxygen therapy.",
    "sortOrder": 6,
    "keyPoints": [
      "Low-flow devices: nasal cannula (1-6 L/min = ~24-44% FiO₂), simple mask (5-10 L/min = ~35-60%)",
      "High-flow devices: Venturi mask (precise FiO₂ 24-50%), NRBM (60-90%), high-flow nasal cannula",
      "HFNC: 20-60 L/min flow, FiO₂ 21-100%, provides ~1 cmH₂O PEEP per 10 L/min",
      "Nasal cannula formula: FiO₂ ≈ 20% + (4% × flow rate in L/min)",
      "O₂ toxicity: >50% FiO₂ for >24-48 hours causes absorptive atelectasis and free radical damage",
      "CO₂ retention risk in COPD: Target SpO₂ 88-92%, not higher",
      "Non-rebreather mask: delivers highest FiO₂ without intubation (~70-90%)",
      "Hyperbaric O₂: treats CO poisoning, decompression sickness, necrotizing infections",
      "Pulse oximetry limitations: carboxyhemoglobin, methemoglobin, poor perfusion, dark nail polish",
      "CPAP: continuous positive airway pressure; improves oxygenation without ventilatory support"
    ],
    "studyContent": "## Oxygen Therapy & Delivery Devices\n\n  ### Indications for Supplemental Oxygen\n  - Hypoxemia: PaO₂ <60 mmHg or SpO₂ <90%\n  - Acute MI, CO poisoning, cluster headaches\n  - Post-anesthesia, trauma\n\n  ### Low-Flow Devices\n  Delivered FiO₂ depends on patient's flow rate and breathing pattern.\n\n  | Device | Flow (L/min) | Approximate FiO₂ |\n  |--------|-------------|-----------------|\n  | Nasal cannula | 1 | 24% |\n  | Nasal cannula | 2 | 28% |\n  | Nasal cannula | 3 | 32% |\n  | Nasal cannula | 4 | 36% |\n  | Nasal cannula | 5 | 40% |\n  | Nasal cannula | 6 | 44% |\n  | Simple face mask | 5-6 | 35-40% |\n  | Simple face mask | 7-8 | 45-50% |\n  | Simple face mask | 9-10 | 55-60% |\n  | Partial rebreather mask | 8-11 | 50-60% |\n  | Non-rebreather mask | 10-15 | 70-90% |\n\n  ### High-Flow Devices (Fixed Performance)\n  **Venturi Mask**\n  - Delivers precise, controlled FiO₂ (24%, 28%, 31%, 35%, 40%, 50%)\n  - Color-coded adapters\n  - Best for COPD patients needing controlled O₂\n\n  **High-Flow Nasal Cannula (HFNC)**\n  - Flow: 20-60 L/min; FiO₂: 21-100%\n  - Heats and humidifies gas to 37°C, 44 mg H₂O/L\n  - Provides ~0.5-1 cmH₂O PEEP per 10 L/min flow\n  - Reduces work of breathing, clears anatomic dead space\n  - Used in: hypoxemic respiratory failure, post-extubation, COVID-19\n\n  ### Hazards of Oxygen Therapy\n  - **Absorptive atelectasis**: High FiO₂ washes out N₂, alveoli collapse\n  - **O₂ toxicity**: >50% FiO₂ >24-48 hrs → free radical damage (tracheobronchitis → ARDS)\n  - **CO₂ retention (hypercapnic drive)**: COPD patients — target SpO₂ 88-92%\n  - **Retinopathy of prematurity (ROP)**: Neonates exposed to excessive O₂\n  - **Fire hazard**: O₂ supports combustion\n\n  ### Pulse Oximetry Limitations\n  - **Carboxyhemoglobin (COHb)**: SpO₂ reads falsely normal (CO poisoning)\n  - **Methemoglobin (MetHb)**: Reads ~85% regardless of true saturation\n  - **Poor perfusion**: Hypothermia, hypotension, severe vasoconstriction\n  - **Dark nail polish, ambient light, motion artifact**\n  - **Anemia**: SpO₂ can be normal even with low O₂ content\n\n  ### CPAP & BiPAP (Non-Invasive Ventilation)\n  **CPAP**: Constant positive pressure throughout respiratory cycle\n  - Treats: OSA, cardiogenic pulmonary edema, weaning support\n\n  **BiPAP**: Different pressures on inspiration (IPAP) and expiration (EPAP)\n  - IPAP - EPAP = pressure support\n  - Treats: COPD exacerbation, hypercapnic respiratory failure, OSA"
  },
  {
    "id": 7,
    "title": "Respiratory Medications & Pharmacology",
    "description": "Bronchodilators, corticosteroids, mucolytics, respiratory stimulants, and inhaled drug delivery.",
    "sortOrder": 7,
    "keyPoints": [
      "Short-acting beta-2 agonists (SABA): albuterol, levalbuterol — rescue inhalers",
      "Long-acting beta-2 agonists (LABA): salmeterol, formoterol — maintenance, not rescue",
      "Short-acting muscarinic antagonists (SAMA): ipratropium (Atrovent)",
      "Long-acting muscarinic antagonists (LAMA): tiotropium (Spiriva)",
      "Methylxanthines: theophylline — narrow therapeutic window (10-20 mcg/mL), bronchodilator",
      "Inhaled corticosteroids (ICS): fluticasone, budesonide — anti-inflammatory, not bronchodilators",
      "Mucolytics: N-acetylcysteine (Mucomyst), dornase alfa (Pulmozyme) for CF",
      "Epinephrine: alpha and beta agonist; used for anaphylaxis, croup (racemic epi)",
      "Heliox: helium-oxygen mixture; decreases turbulent flow; used for croup, severe asthma",
      "Nebulizer vs MDI: MDI with spacer as effective as nebulizer for most patients"
    ],
    "studyContent": "## Respiratory Medications & Pharmacology\n\n  ### Bronchodilators\n\n  #### Beta-2 Agonists\n  **Mechanism**: Stimulate β₂ receptors → smooth muscle relaxation → bronchodilation\n\n  **Short-Acting (SABA) — Rescue:**\n  - Albuterol (Proventil, Ventolin): onset 5 min, duration 4-6 hr\n  - Levalbuterol (Xopenex): R-isomer of albuterol; fewer cardiac side effects\n  - Side effects: Tachycardia, tremor, hypokalemia, hyperglycemia\n\n  **Long-Acting (LABA) — Maintenance:**\n  - Salmeterol (Serevent): NOT for acute rescue; onset 30 min, duration 12 hr\n  - Formoterol (Foradil): faster onset than salmeterol\n  - Indacaterol, vilanterol: once-daily dosing\n\n  #### Muscarinic Antagonists (Anticholinergics)\n  **Mechanism**: Block M3 muscarinic receptors → reduced bronchospasm and secretions\n\n  **Short-Acting (SAMA):**\n  - Ipratropium (Atrovent): onset 15-30 min, duration 4-6 hr\n  - Often combined with albuterol (DuoNeb, Combivent)\n\n  **Long-Acting (LAMA):**\n  - Tiotropium (Spiriva): once daily; reduces exacerbations in COPD\n  - Umeclidinium, aclidinium\n\n  #### Methylxanthines\n  - **Theophylline**: Narrow therapeutic window (10-20 mcg/mL); above 20 → toxicity (arrhythmias, seizures)\n  - Bronchodilator + mild anti-inflammatory + respiratory stimulant\n\n  ### Anti-Inflammatory Agents\n  **Inhaled Corticosteroids (ICS):**\n  - Fluticasone, budesonide, beclomethasone\n  - NOT bronchodilators — reduce airway inflammation\n  - Rinse mouth after use → prevent oral candidiasis\n\n  **Systemic Corticosteroids:**\n  - Methylprednisolone, prednisone\n  - Used for COPD exacerbations, severe asthma\n  - Side effects with long-term use: hyperglycemia, osteoporosis, immunosuppression\n\n  **Leukotriene Modifiers:**\n  - Montelukast (Singulair): blocks LTD4 receptors; useful in aspirin-sensitive asthma, exercise-induced bronchospasm\n\n  ### Mucolytics & Expectorants\n  - **N-acetylcysteine (NAC/Mucomyst)**: Breaks disulfide bonds in mucus; bronchospasm risk (pretreat with bronchodilator); also antidote for acetaminophen overdose\n  - **Dornase alfa (Pulmozyme)**: Cleaves extracellular DNA in CF mucus\n  - **Hypertonic saline**: Osmotic agent; mobilizes secretions in CF, bronchiectasis\n  - **Guaifenesin**: Expectorant — thins secretions by increasing water content\n\n  ### Miscellaneous Respiratory Medications\n  | Drug | Use | Notes |\n  |------|-----|-------|\n  | Epinephrine | Anaphylaxis, cardiac arrest | Alpha + Beta agonist |\n  | Racemic epinephrine | Croup (laryngotracheobronchitis) | Nebulized; may cause rebound edema |\n  | Heliox (He/O₂) | Severe asthma, croup, stridor | Decreases turbulence; low density gas |\n  | Magnesium sulfate | Severe asthma | Bronchodilator; smooth muscle relaxant |\n  | Caffeine citrate | Apnea of prematurity | Methylxanthine |\n\n  ### Inhaled Drug Delivery\n  **MDI (Metered Dose Inhaler):**\n  - Most efficient with spacer/VHC (valved holding chamber)\n  - MDI + spacer = equivalent to nebulizer for acute asthma\n\n  **Nebulizers:**\n  - Small volume nebulizer (SVN): 6-8 min treatment\n  - Large volume nebulizer (LVN): continuous bronchodilator therapy\n  - Mesh nebulizer: silent, efficient, less residual drug"
  },
  {
    "id": 8,
    "title": "Patient Assessment & Monitoring",
    "description": "Respiratory assessment techniques, hemodynamic monitoring, and interpretation of clinical data.",
    "sortOrder": 8,
    "keyPoints": [
      "Normal respiratory rate: 12-20 breaths/min; <8 or >30 = significant",
      "Tidal volume: 500 mL (7 mL/kg) at rest; minute ventilation = RR × TV",
      "Inspection: use of accessory muscles, paradoxical breathing, cyanosis, clubbing, barrel chest",
      "Palpation: tactile fremitus increased with consolidation, decreased with effusion/pneumothorax",
      "Percussion: dull = consolidation/effusion; hyperresonant = pneumothorax/emphysema",
      "Auscultation: wheezes (obstruction), crackles (fluid/fibrosis), rhonchi (secretions), stridor (upper airway)",
      "SpO₂ >95% normal; 88-92% target for COPD; <88% = significant hypoxemia",
      "Normal capillary refill <2 seconds; delayed indicates poor perfusion",
      "P0.1 (occlusion pressure): effort to initiate breath; normal <2 cmH₂O; >4-6 suggests high WOB",
      "Sputum: color, consistency, amount; yellow/green = infection; rust-colored = pneumococcal pneumonia"
    ],
    "studyContent": "## Patient Assessment & Monitoring\n\n  ### Respiratory History\n  - Chief complaint, onset, duration, severity\n  - Associated symptoms: fever, chest pain, cough, sputum, dyspnea, orthopnea, PND\n  - PMH: asthma, COPD, cardiac disease, smoking history (pack-years)\n  - Medications, allergies, occupational/environmental exposures\n  - Functional status: MRC dyspnea scale\n\n  ### Physical Examination\n\n  #### Inspection\n  - **Breathing pattern**: Rate, depth, rhythm\n  - **Chest shape**: Barrel chest (emphysema), kyphoscoliosis, pectus deformities\n  - **Retractions**: Subcostal, intercostal, supraclavicular — increased WOB\n  - **Accessory muscle use**: SCM, scalenes — significant respiratory distress\n  - **Paradoxical breathing**: Abdomen inward on inspiration (diaphragm fatigue)\n  - **Pursed-lip breathing**: Creates auto-PEEP; seen in COPD\n  - **Cyanosis**: Central (lips, tongue) = systemic hypoxemia; Peripheral = vasoconstriction\n  - **Clubbing**: Chronic hypoxemia, CF, lung cancer, idiopathic pulmonary fibrosis\n\n  #### Palpation\n  - **Tracheal position**: Deviation away from tension pneumothorax; toward collapse/effusion\n  - **Tactile fremitus**: Vibration felt with \"99\" — ↑ with consolidation; ↓ with effusion or PTX\n\n  #### Percussion\n  | Finding | Sound | Cause |\n  |---------|-------|-------|\n  | Normal | Resonant | Normal lung |\n  | Consolidation | Dull | Pneumonia, atelectasis |\n  | Effusion | Dull/Flat | Pleural effusion |\n  | Pneumothorax | Hyperresonant | Air in pleural space |\n  | Emphysema | Hyperresonant | Air trapping |\n\n  #### Auscultation\n  | Sound | Description | Clinical Significance |\n  |-------|-------------|----------------------|\n  | Vesicular | Soft, low-pitched | Normal peripheral lung |\n  | Bronchial | Loud, high-pitched | Normal over trachea; abnormal over lung parenchyma = consolidation |\n  | Wheezes | High-pitched, musical | Airway obstruction (asthma, COPD, foreign body) |\n  | Crackles (fine) | Short, discontinuous | Fibrosis, early CHF |\n  | Crackles (coarse) | Louder, bubbling | Secretions, pulmonary edema |\n  | Rhonchi | Low-pitched, continuous | Secretions in large airways |\n  | Pleural friction rub | Grating sound | Pleuritis |\n  | Stridor | Inspiratory (usually) | Upper airway obstruction |\n\n  ### Monitoring Parameters\n  - **Pulse oximetry (SpO₂)**: Target 92-98% (COPD: 88-92%)\n  - **EtCO₂**: Normal 35-45 mmHg; tracks PaCO₂ trends\n  - **Respiratory mechanics**: Compliance, resistance, auto-PEEP, Pplat\n  - **Sputum**: Color (yellow/green = bacteria; rust = Strep pneumo; pink/frothy = pulmonary edema; black = smoke inhalation), consistency, quantity\n\n  ### Hemodynamic Monitoring\n  - **Normal HR**: 60-100 bpm; **BP**: 90-140/60-90 mmHg\n  - **CVP**: 2-8 mmHg (guides fluid status)\n  - **PCWP**: 6-12 mmHg; >18 = cardiogenic pulmonary edema\n  - **Cardiac output**: 4-8 L/min\n  - **Mixed venous O₂ (SvO₂)**: 65-75%; <60% = increased O₂ extraction (shock, high demand)"
  },
  {
    "id": 9,
    "title": "NICU & Neonatal Respiratory Care",
    "description": "Neonatal respiratory care: RDS and surfactant therapy, CPAP and neonatal ventilation, resuscitation, PPHN, BPD, air leaks, and care of the critically ill newborn.",
    "sortOrder": 9,
    "keyPoints": [
      "Neonatal RDS: surfactant deficiency in premature infants; ground glass opacity on CXR",
      "Surfactant therapy: beractant (Survanta), calfactant (Infasurf), poractant (Curosurf)",
      "CPAP for neonates: prevents alveolar collapse; nasal prongs at 5-7 cmH₂O",
      "Apnea of prematurity: cessation of breathing >20 sec; treat with caffeine citrate",
      "BPD (bronchopulmonary dysplasia): chronic lung disease after premature birth + O₂/ventilation",
      "Meconium aspiration: thick meconium below cords → intubate and suction",
      "Transient tachypnea of newborn (TTN): retained fetal lung fluid; resolves in 24-48 hours",
      "PPHN: failed cardiopulmonary transition; inhaled nitric oxide; pre/post-ductal SpO₂ guides therapy",
      "Neonatal ventilation: volume-targeted 4–6 mL/kg; HFOV/HFJV for air leak and refractory respiratory failure",
      "Air leak syndromes: pneumothorax — transillumination, needle decompression, chest tube drainage"
    ],
    "studyContent": "## NICU & Neonatal Respiratory Care\n\n  ### Fetal Lung Development\n  - **Pseudoglandular** (5-17 wk): Airway formation\n  - **Canalicular** (16-26 wk): Alveolar capillary proximity develops\n  - **Saccular** (24-38 wk): Gas exchange units form\n  - **Alveolar** (36 wk – 2 yr): Alveolar multiplication\n  - Surfactant production: adequate by ~34-35 weeks; immature before 28 weeks\n\n  ### Neonatal Respiratory Distress Syndrome (RDS)\n  **Cause**: Surfactant deficiency in premature infants\n\n  **Clinical features:**\n  - Tachypnea, grunting, nasal flaring, retractions\n  - CXR: bilateral ground-glass opacities, air bronchograms\n  - Decreased lung compliance\n\n  **Treatment:**\n  - Surfactant replacement therapy (give within 2 hours of birth in severe cases)\n    - Beractant (Survanta): bovine-derived\n    - Poractant alfa (Curosurf): porcine-derived\n    - Calfactant (Infasurf): calf-derived\n  - Nasal CPAP (NCPAP): 5-7 cmH₂O\n  - Gentle ventilation if CPAP fails: target TV 4-6 mL/kg; Pplat <28 cmH₂O\n\n  ### Neonatal Resuscitation (NRP)\n  1. **Warm, dry, stimulate** — first 30 seconds\n  2. **Assess**: Tone, breathing, HR\n  3. **PPV** if HR <100 or apnea (21% FiO₂ initially)\n  4. **Intubate/chest compressions** if HR <60 despite PPV\n  5. **Epinephrine** (0.01-0.03 mg/kg IV) if HR <60 despite CPR\n\n  ### Neonatal Conditions\n\n  **Transient Tachypnea of Newborn (TTN)**\n  - Retained fetal lung fluid; common after C-section\n  - Resolves within 24-48 hours; supportive O₂ therapy\n\n  **Meconium Aspiration Syndrome (MAS)**\n  - Thick meconium → chemical pneumonitis + airway obstruction\n  - Management: If non-vigorous newborn with meconium → intubate, suction trachea, then resuscitate\n\n  **Persistent Pulmonary Hypertension (PPHN)**\n  - Failed transition from fetal to adult circulation\n  - Right-to-left shunting across PDA/PFO\n  - Treatment: 100% O₂, iNO (inhaled nitric oxide), ECMO if refractory\n\n  **Bronchopulmonary Dysplasia (BPD)**\n  - Chronic lung disease of prematurity from O₂ toxicity + barotrauma\n  - Defined as need for O₂ supplementation at 36 weeks corrected gestational age\n"
  },
  {
    "id": 10,
    "title": "Critical Care & Emergency Respiratory",
    "description": "ARDS, pulmonary embolism, pneumothorax, status asthmaticus, and respiratory emergencies.",
    "sortOrder": 10,
    "keyPoints": [
      "ARDS Berlin definition: acute onset <1 week, bilateral infiltrates, not fully explained by cardiac/fluid, P/F ratio <300",
      "Mild ARDS: P/F 200-300; Moderate: 100-200; Severe: <100",
      "ARDS treatment: lung-protective ventilation (TV 6 mL/kg IBW, Pplat <30), prone positioning for P/F <150",
      "Pulmonary embolism: sudden dyspnea, tachycardia, pleuritic chest pain; CXR often normal",
      "PE treatment: anticoagulation (heparin); massive PE → thrombolytics or embolectomy",
      "Tension pneumothorax: tracheal deviation away, hypotension, absent breath sounds — needle decompression",
      "Status asthmaticus: severe bronchospasm refractory to initial treatment; may need IV Mg²⁺, BiPAP, intubation",
      "Pneumonia VAP diagnosis: new infiltrate + fever + leukocytosis + purulent sputum after 48 hrs on vent",
      "Sepsis-induced respiratory failure: most common cause of ARDS in ICU",
      "ECMO (extracorporeal membrane oxygenation): last resort for refractory ARDS or cardiac failure"
    ],
    "studyContent": "## Critical Care & Emergency Respiratory\n\n  ### ARDS (Acute Respiratory Distress Syndrome)\n\n  **Berlin Definition (2012):**\n  1. Onset within 1 week of clinical insult or new/worsening respiratory symptoms\n  2. Bilateral opacities on imaging (CXR or CT) not explained by collapse, effusion, or nodules\n  3. Not fully explained by cardiac failure or fluid overload\n  4. P/F ratio <300 with PEEP ≥5 cmH₂O\n\n  | Severity | P/F Ratio |\n  |----------|-----------|\n  | Mild | 201-300 |\n  | Moderate | 101-200 |\n  | Severe | ≤100 |\n\n  **ARDS Management:**\n  1. **Lung-protective ventilation** (ARDSNet):\n     - TV 6 mL/kg IBW (can go down to 4 mL/kg)\n     - Plateau pressure ≤30 cmH₂O\n     - Permissive hypercapnia (pH >7.20 acceptable)\n  2. **PEEP optimization**: Use PEEP/FiO₂ table or best compliance strategy\n  3. **Prone positioning**: For P/F <150 → reduces mortality (PROSEVA trial)\n  4. **Conservative fluid strategy**: Avoid fluid overload once hemodynamically stable\n  5. **Neuromuscular blockade**: Cisatracurium for 48 hrs if P/F <150 (controversial)\n  6. **iNO, HFOV, ECMO**: Rescue therapies for refractory cases\n\n  **Common Causes:** Pneumonia, sepsis, aspiration, trauma, burns, pancreatitis\n\n  ### Pulmonary Embolism (PE)\n  **Symptoms**: Sudden-onset dyspnea, pleuritic chest pain, tachycardia, hemoptysis\n\n  **Diagnostic workup:**\n  - CXR: usually normal; occasionally Hampton's hump (wedge infarct) or Westermark sign (oligemia)\n  - EKG: sinus tachycardia most common; S1Q3T3 pattern\n  - D-dimer: sensitive but not specific; used to rule out in low probability\n  - CT pulmonary angiography: **gold standard**\n  - V/Q scan: alternative when CT contraindicated\n\n  **Treatment:**\n  - Hemodynamically stable: Anticoagulation (heparin → warfarin or DOAC)\n  - Massive PE (hemodynamic instability): Systemic thrombolytics (tPA), catheter-directed thrombolysis, or surgical embolectomy\n\n  ### Pneumothorax\n  | Type | Cause |\n  |------|-------|\n  | Spontaneous (primary) | Tall, thin young male; ruptured bleb |\n  | Spontaneous (secondary) | COPD, cystic fibrosis, PCP |\n  | Tension | Ball-valve mechanism; life-threatening |\n  | Iatrogenic | Post-procedure (central line, thoracentesis, ventilator) |\n\n  **Tension Pneumothorax:** Tracheal deviation away from affected side, hypotension, JVD, absent breath sounds\n  → Immediate needle decompression (2nd ICS, MCL) → chest tube\n\n  ### Status Asthmaticus\n  Severe asthma attack not responding to standard bronchodilators\n\n  **Management:**\n  - High-flow O₂ (target SpO₂ 92-95%)\n  - Continuous nebulized albuterol\n  - Ipratropium (Atrovent)\n  - IV/oral corticosteroids (methylprednisolone 125 mg IV)\n  - IV magnesium sulfate 2g over 20 min\n  - Heliox (70:30 or 80:20) if refractory\n  - BiPAP if exhausted but cooperative\n  - Intubation (last resort): high risk; use ketamine for RSI; avoid high pressures\n\n  ### Ventilator-Associated Pneumonia (VAP)\n  **Diagnosis (after ≥48 hrs on vent):**\n  - New/progressive infiltrate on CXR\n  - Fever >38°C or hypothermia <36°C\n  - Leukocytosis or leukopenia\n  - Purulent secretions\n\n  **VAP Bundle Prevention:**\n  - HOB ≥30°\n  - Daily sedation vacation\n  - Daily SBT assessment\n  - Chlorhexidine oral care\n  - DVT and PUD prophylaxis\n  - Subglottic secretion drainage\n\n  ### ECMO (Extracorporeal Membrane Oxygenation)\n  **VV-ECMO** (venovenous): For respiratory failure; oxygenates blood externally\n  **VA-ECMO** (venoarterial): For combined cardiac and respiratory failure\n\n  Indications: Refractory ARDS (P/F <80 despite optimal management), bridge to transplant, severe air leak syndrome"
  },
  {
    "id": 11,
    "title": "PICU & Pediatric Respiratory Care",
    "description": "Scenario-based practice on paediatric airway emergencies, ventilation, PARDS, and chronic respiratory care from croup and bronchiolitis to tracheostomy emergencies.",
    "sortOrder": 11,
    "keyPoints": [
      "Cuffed ETT size = (age/4) + 3.5 mm; oral depth is about 3 x tube size in cm",
      "Racemic epinephrine 2.25% at 0.05 mL/kg (max 0.5 mL) treats moderate-severe croup; observe 2-3 hours for rebound",
      "Dexamethasone 0.6 mg/kg PO (max 16 mg) is first-line for croup",
      "Epiglottitis: never instrument the airway - intubate in theatre with ENT present, then IV ceftriaxone",
      "RSV bronchiolitis care is supportive: oxygen/high-flow and hydration, not bronchodilators or antibiotics",
      "IV magnesium sulfate 25-75 mg/kg (max 2 g) is an adjunct in severe paediatric asthma",
      "Oxygenation index = (FiO2 x MAP x 100) / PaO2; PALICC severe PARDS is OI 16 or above",
      "Ventilate children lung-protectively: 6-8 mL/kg, plateau pressure at or below 28 cmH2O",
      "Guillain-Barre 20/30/40 rule: VC <20 mL/kg, MIP weaker than -30, MEP <40 signals impending failure",
      "A tracheostomy suction catheter that will not pass means a blocked tube - change it immediately"
    ],
    "studyContent": "## PICU & Pediatric Respiratory Care\n\nChildren are not small adults: the airway is narrower, the chest wall more compliant, and oxygen consumption higher, so deterioration is fast and early recognition matters.\n\n### Upper Airway Obstruction\n- **Croup (laryngotracheitis):** barking cough, stridor, steeple sign. Dexamethasone 0.6 mg/kg PO (max 16 mg); nebulised racemic epinephrine 2.25%, 0.05 mL/kg (max 0.5 mL) for stridor at rest, then observe 2-3 hours for rebound.\n- **Epiglottitis:** drooling, tripod position, thumbprint sign. Do not instrument the airway; intubate in theatre with anaesthesia and ENT present, then IV ceftriaxone.\n- **Foreign body:** sudden monophonic wheeze, unilateral air trapping; rigid bronchoscopy is definitive.\n\n### Lower Airway and Parenchymal Disease\n- **RSV bronchiolitis:** supportive care only - oxygen or high-flow nasal cannula, hydration, apnoea monitoring in young infants. Bronchodilators and antibiotics are not routine.\n- **Asthma:** continuous albuterol, steroids, IV magnesium sulfate 25-75 mg/kg (max 2 g). Heliox helps only at low FiO2. A normalising PaCO2 in a tiring child is ominous.\n- **Cystic fibrosis:** bronchodilator, hypertonic saline and dornase alfa, then airway clearance; dual antipseudomonal antibiotics for exacerbations.\n\n### Airway Skills\n| Task | Rule |\n|---|---|\n| Cuffed ETT size | (age / 4) + 3.5 mm |\n| Uncuffed ETT size | (age / 4) + 4 mm |\n| Oral ETT depth | about 3 x tube size (cm) |\n| Cuff pressure | keep below 20-25 cmH2O |\n| Blocked tube | DOPE: Displacement, Obstruction, Pneumothorax, Equipment |\n\n### Ventilation and PARDS\n- Lung-protective ventilation: tidal volume 6-8 mL/kg predicted body weight, plateau pressure at or below 28 cmH2O, titrated PEEP, permissive hypercapnia.\n- **Oxygenation index** = (FiO2 x mean airway pressure x 100) / PaO2. PALICC: mild OI 4 to <8, moderate 8 to <16, severe 16 or above. Use the oxygen saturation index when no arterial gas is available.\n- Severe PARDS: consider prone positioning; inhaled nitric oxide improves oxygenation only, not mortality.\n\n### Special Situations\n- **Drowning:** hypoxic arrest - ventilate early, rewarm hypothermic patients, support ARDS with PEEP; no routine antibiotics or steroids.\n- **Sepsis:** 10-20 mL/kg fluid boluses with reassessment (up to 40-60 mL/kg in the first hour), antibiotics within 1 hour, epinephrine for cold shock and norepinephrine for warm shock.\n- **Neuromuscular weakness:** track vital capacity and inspiratory force (20/30/40 rule in Guillain-Barre); nocturnal BiPAP and cough assist for SMA and Duchenne dystrophy; avoid succinylcholine in myopathy.\n- **Tracheostomy:** keep a same-size and one-size-smaller spare tube at the bedside; a suction catheter that will not pass means change the tube; deflate the cuff before any speaking valve trial.\n"
  },
  {
    "id": 12,
    "title": "ECMO & Extracorporeal Support",
    "description": "ECMO selection, circuit management, anticoagulation, complications, and weaning for respiratory and cardiac failure.",
    "sortOrder": 12,
    "keyPoints": [
      "VV ECMO supports gas exchange only; VA ECMO supports heart and lungs",
      "EOLIA criteria: P/F <80 for >6 h despite optimal care",
      "Blood flow and FdO2 drive oxygenation on VV ECMO",
      "Sweep gas flow drives CO2 removal",
      "Use lung-rest ventilator settings once on full ECMO",
      "Heparin monitored with ACT, aPTT, and anti-Xa",
      "Watch for hemolysis, bleeding, and limb ischemia daily",
      "Harlequin syndrome occurs with peripheral VA ECMO",
      "Wean VV ECMO with a sweep-off trial",
      "Neonatal ECMO: sustained OI >40 despite maximal therapy"
    ],
    "studyContent": "## ECMO Basics\nExtracorporeal membrane oxygenation (ECMO) drains venous blood, pumps it through a membrane oxygenator, and returns it to the patient. It buys time for recovery or transplant; it does not treat the underlying disease.\n\n### VV vs VA\n- **VV ECMO** — drainage and return are both venous. It supports **gas exchange only** and requires adequate native cardiac function. Used for severe ARDS and refractory hypercapnia.\n- **VA ECMO** — blood returns to the arterial system. It supports **heart and lungs**, used for cardiogenic shock, cardiac arrest (ECPR), and failure to wean from bypass.\n- **ECCO2R** — low-flow removal of CO2 only; little oxygenation benefit.\n\n### Indications\nEOLIA-style VV criteria: PaO2/FiO2 <80 for >6 hours (or <50 for >3 hours), or pH <7.25 with PaCO2 ≥60 for >6 hours, despite lung-protective ventilation, proning, and paralysis. Neonatal criteria include an oxygenation index persistently >40 despite maximal therapy, high-frequency ventilation, and inhaled nitric oxide — classic in CDH, MAS, and PPHN.\n\n## Circuit Management\n| Variable | Controls | Key point |\n|---|---|---|\n| Blood flow | Oxygenation | Higher flow = more O2 delivery |\n| Sweep gas | CO2 removal | Higher sweep = lower PaCO2 |\n| FdO2 | Oxygenation | Set 0.21–1.0 on the blender |\n\n- **Recirculation** (VV): return and drainage tips too close; systemic saturation falls while drainage blood looks bright red.\n- **Ventilator rest settings:** low rate, low driving pressure, PEEP ~10 cm H2O, low FiO2.\n- **Anticoagulation:** heparin is standard. Monitor ACT (~160–220 s), aPTT (60–80 s), and anti-Xa (0.3–0.5 IU/mL) per center protocol.\n\n## Complications\n- **Bleeding** — most common; check platelets, fibrinogen, and cannula sites.\n- **Hemolysis** — rising plasma-free hemoglobin and LDH; suspect circuit thrombus or excessive negative inlet pressure.\n- **Limb ischemia** (VA) — prevented with a distal perfusion cannula.\n- **Harlequin (north-south) syndrome** — peripheral VA ECMO with recovering heart and failing lungs: the upper body gets hypoxemic blood. Monitor right radial gases.\n\n## Weaning\nFor VV ECMO, perform a **sweep-off trial**: turn sweep to zero on acceptable ventilator settings and follow ABGs for several hours. Stable gas exchange means the native lungs have recovered and decannulation can be considered. VA weaning uses stepwise flow reductions with echocardiography and hemodynamic monitoring."
  },
  {
    "id": 13,
    "title": "Hemodynamic Monitoring",
    "description": "Invasive pressure monitoring, cardiac output measurement, shock profiles, and oxygen delivery concepts.",
    "sortOrder": 13,
    "keyPoints": [
      "MAP is the most reliable value from a damped arterial line",
      "CVP normally 2–8 mmHg; trends beat single values",
      "SVR = [(MAP − CVP) / CO] × 80",
      "PVR = [(mean PAP − PAWP) / CO] × 80",
      "Cardiogenic shock: high PAWP, low CI, high SVR",
      "Septic shock: low SVR, high or normal CI",
      "SvO2 normally 60–80%; low values mean low delivery or high use",
      "Fick and thermodilution are the two classic CO methods",
      "PPV >13% and passive leg raise predict fluid responsiveness",
      "DO2 = CO × CaO2 × 10; normal about 1,000 mL/min"
    ],
    "studyContent": "## Invasive Lines\nAn **arterial line** gives beat-to-beat blood pressure and easy ABG access. Level and zero the transducer at the phlebostatic axis. A **fast-flush (square-wave) test** checks damping: an overdamped system (air, clot, soft tubing) falsely lowers systolic and raises diastolic pressure, while MAP stays fairly accurate; an underdamped system overshoots systolic.\n\n### Central and PA Pressures\n- **CVP / RAP:** 2–8 mmHg. Reflects right-sided filling and venous return.\n- **PAP:** about 25/10 mmHg, mean ~14 mmHg.\n- **PAWP:** 6–12 mmHg. Estimates left atrial pressure; read at **end-expiration**. Giant **v waves** suggest acute mitral regurgitation.\n- A PA catheter also measures cardiac output and mixed venous saturation.\n\n## Key Calculations\n| Value | Formula | Normal |\n|---|---|---|\n| CI | CO / BSA | 2.5–4.0 L/min/m² |\n| SVR | [(MAP − CVP) / CO] × 80 | 800–1,200 dynes·s/cm⁵ |\n| PVR | [(mPAP − PAWP) / CO] × 80 | <250 dynes·s/cm⁵ |\n| DO2 | CO × CaO2 × 10 | ~1,000 mL/min |\n\n**Cardiac output methods:** thermodilution (cold bolus through the PA catheter) is unreliable with severe tricuspid regurgitation or intracardiac shunts. The **Fick method** uses CO = VO2 / (CaO2 − CvO2).\n\n## Shock Profiles\n| State | CO/CI | PAWP | SVR | Clues |\n|---|---|---|---|---|\n| Cardiogenic | Low | High | High | Cold, wet |\n| Hypovolemic | Low | Low | High | Cold, dry; low CVP |\n| Distributive | High | Low–normal | Low | Warm, febrile |\n| Obstructive | Low | Varies | High | Equalized diastolic pressures in tamponade |\n\n## Oxygen Transport\n**SvO2** (pulmonary artery) normally runs 60–80%; **ScvO2** (SVC) runs slightly higher. A falling SvO2 with stable SaO2, hemoglobin, and VO2 means falling cardiac output. The normal oxygen extraction ratio (VO2/DO2) is ~25%. **Fluid responsiveness** is predicted by pulse pressure variation >13% (controlled ventilation, sinus rhythm) or a ≥10% rise in CO with passive leg raise. The **IABP** inflates at the dicrotic notch to boost coronary perfusion and deflates just before systole to cut afterload — improving supply while lowering demand."
  },
  {
    "id": 14,
    "title": "Respiratory Diseases & Disorders",
    "description": "Recognition, assessment, and evidence-based respiratory management of common and critical pulmonary diseases and disorders.",
    "sortOrder": 14,
    "keyPoints": [
      "COPD exacerbation: controlled O2 target 88-92%, NIV for acute hypercapnic acidosis",
      "Asthma: a normal or rising PaCO2 in severe exacerbation signals fatigue and impending failure",
      "ARDS Berlin: bilateral infiltrates, onset within 1 week, PaO2/FiO2 on PEEP >=5",
      "ARDS care: 6 mL/kg PBW, plateau <=30 cmH2O, PEEP/FiO2 table, prone if P/F <150",
      "Pneumonia: CURB-65 stratifies CAP; pneumonia >48 h after intubation is VAP",
      "PE: high Wells = CTPA + anticoagulate; D-dimer only excludes in low/intermediate probability",
      "Massive PE with hypotension and RV strain is an indication for thrombolysis",
      "IPF: UIP pattern, honeycombing, restriction and low DLCO",
      "TB: chronic cough, upper-lobe cavitation, airborne isolation and sputum AFB/NAAT",
      "Neuromuscular failure: falling FVC and weak NIF precede hypoxemia; NIV helps in ALS"
    ],
    "studyContent": "## Respiratory Diseases & Disorders\n\n### Obstructive Disease\n- **COPD exacerbation:** increased dyspnea, sputum change, hypoxemia and possible hypercapnia. Use controlled oxygen targeting **SpO2 88-92%** in patients at risk for CO2 retention. Bilevel NIV is first-line for acute hypercapnic respiratory acidosis (pH <7.35, PaCO2 elevated) when the airway is protected.\n- **Asthma:** severe exacerbation shows silent chest, single-word speech and exhaustion. PaCO2 should be low; a normal or rising PaCO2 is ominous. Treat with inhaled bronchodilators, systemic steroids, magnesium when severe, and prepare for intubation if tiring.\n\n### ARDS\nBerlin criteria require onset within 1 week, bilateral opacities not fully explained by cardiac failure, and impaired oxygenation on PEEP >=5 cmH2O.\n\n| Severity | PaO2/FiO2 |\n|---|---|\n| Mild | 201-300 |\n| Moderate | 101-200 |\n| Severe | <=100 |\n\n- Ventilate with **6 mL/kg predicted body weight**, plateau pressure <=30 cmH2O, and the ARDSNet PEEP/FiO2 table.\n- Prone positioning for >=16 hours/day improves survival when PaO2/FiO2 <150. Early neuromuscular blockade for 48 hours may help in severe ARDS with dyssynchrony.\n\n### Pneumonia and Infection\n- **CAP:** CURB-65 = Confusion, Urea >7 mmol/L, RR >=30, low BP, age >=65. Score >=3 is severe.\n- **HAP/VAP:** pneumonia >48 hours after admission or intubation. Obtain cultures promptly and start timely empiric antibiotics. Prevent VAP with head-of-bed elevation 30-45 degrees, oral care and daily breathing trials.\n- **TB:** chronic cough, night sweats, weight loss, hemoptysis and upper-lobe cavitation. Use airborne isolation and sputum AFB, culture and NAAT.\n- **COVID/viral failure:** falling ROX index on high-flow oxygen predicts failure; do not delay intubation in a tiring patient.\n\n### Vascular, Interstitial and Pleural Disease\n- **Pulmonary embolism:** Wells score guides testing. Low/intermediate probability plus negative D-dimer excludes PE; high probability needs CTPA and empiric anticoagulation. Hypotensive PE with RV dysfunction needs thrombolysis. PE increases dead space and widens the A-a gradient.\n- **Cystic fibrosis:** thick secretions, chronic Pseudomonas, pancreatic insufficiency. Daily airway clearance and targeted antibiotics for exacerbations.\n- **IPF:** progressive dyspnea, dry cough, bibasal crackles, clubbing, UIP pattern with honeycombing, restriction and reduced DLCO.\n- **Pleural effusion:** Light's criteria separate exudate from transudate. Continuous bubbling in a chest-tube water seal means air leak.\n\n### Cancer and Neuromuscular Failure\n- **Lung cancer:** spiculated mass, hemoptysis and weight loss require tissue diagnosis and staging. Facial swelling with distended neck veins suggests SVC syndrome.\n- **ALS:** falling FVC, weak cough and hypercapnia are treated with nocturnal NIV and cough assist. **Myasthenia gravis:** FVC ~15 mL/kg or weak NIF with bulbar signs means ICU care and likely intubation, even if SpO2 is normal."
  },
  {
    "id": 15,
    "title": "Ventilator Waveforms & Graphics",
    "description": "How to read ventilator scalars and loops to identify modes, lung mechanics, leaks, air trapping, and patient-ventilator asynchrony.",
    "sortOrder": 15,
    "keyPoints": [
      "Square flow = constant flow in volume control; decelerating flow = pressure control / pressure support",
      "Expiratory flow not returning to zero means auto-PEEP and air trapping",
      "Scooped pressure scalar in volume control = flow starvation; raise flow",
      "Double triggering = effort outlasts set inspiratory time; breath stacking follows",
      "Volume loop that does not close, with exhaled < inhaled volume, means a leak",
      "Beaking at the top of the P-V loop = alveolar overdistension",
      "P-V loop slope is compliance; a flatter loop means stiffer lungs",
      "Wider peak-to-plateau pressure gap means higher airway resistance",
      "End-expiratory hold reveals total PEEP; total minus set PEEP = auto-PEEP",
      "Esophageal pressure estimates pleural pressure; transpulmonary pressure = airway minus Pes"
    ],
    "studyContent": "## Scalars: Pressure, Flow, and Volume Over Time\n\nScalars plot one variable against time and are the fastest way to identify the mode and spot asynchrony.\n\n- **Volume control:** constant (square) flow, fixed tidal volume, pressure rises progressively and varies with mechanics\n- **Pressure control:** square pressure waveform, decelerating flow, tidal volume varies with compliance and resistance\n- **Pressure support:** patient-triggered, decelerating flow, cycles off at a set percentage of peak flow (commonly 25%)\n- A **concave, scooped pressure scalar** in volume control means flow starvation — patient demand exceeds set flow\n\n### Flow-Time Clues\n\n- Expiratory flow that **does not return to zero** before the next breath = incomplete exhalation and **auto-PEEP**\n- Confirm auto-PEEP with an **end-expiratory hold**: total PEEP minus set PEEP = auto-PEEP\n- Auto-PEEP creates a threshold load, causing **ineffective triggering** — visible efforts with no breath delivered\n\n## Loops: Pressure-Volume and Flow-Volume\n\n- The **slope of the P-V loop is compliance**: a flatter loop means stiffer lungs and a higher plateau pressure\n- **Hysteresis** — separation of inspiratory and expiratory limbs — reflects recruitment and surfactant behavior\n- **Beaking** (flattening and bending right at high volume) = overdistension; reduce volume or pressure\n- A **lower inflection point** marks where widespread recruitment begins in ARDS\n- A flow-volume or P-V loop that **does not close**, with exhaled volume persistently below inhaled volume, indicates a **leak**\n- Lower peak expiratory flow with a prolonged expiratory limb, plus a large peak-to-plateau gap, indicates **increased airway resistance**\n\n### Separating Resistance From Compliance\n\n- Peak pressure rises with either problem; **plateau pressure** separates them\n- Plateau rises with peak = compliance problem; plateau unchanged while peak rises = resistance problem\n- Raising inspiratory flow raises peak but not plateau pressure — the extra pressure is resistive\n\n## Asynchrony Patterns\n\n- **Double triggering:** effort continues after cycle-off, stacking a second breath; often a too-short inspiratory time\n- **Delayed cycling:** mechanical inspiration outlasts neural inspiration, common in pressure support with leaks or COPD; raise the cycle-off percentage\n- **Premature cycling:** breath ends before effort ends, which can also lead to double triggering\n- **Autotriggering:** breaths without effort from condensate, leaks, cardiac oscillations, or an overly sensitive trigger\n\n## Esophageal Balloon Basics\n\n- Esophageal pressure (**Pes**) estimates **pleural pressure** in the dependent-to-mid lung\n- **Transpulmonary pressure = airway pressure − Pes**; it estimates true lung stress, especially in obesity or raised abdominal pressure\n- Validate position with an **occlusion (Baydur) test**: during chest compressions with the airway occluded, ΔPes/ΔPaw should be near 1 (about 0.8–1.2)\n"
  },
  {
    "id": 16,
    "title": "Infection Control & Respiratory Equipment",
    "description": "Transmission-based precautions, equipment disinfection and sterilization, VAP prevention, and the ventilators, monitors, and analyzers respiratory therapists use and maintain.",
    "sortOrder": 16,
    "keyPoints": [
      "Standard precautions apply to every patient; add contact, droplet, or airborne precautions by transmission route",
      "Airborne precautions (TB): negative-pressure room and fit-tested N95 or higher respirator",
      "Semicritical items need at least high-level disinfection; critical items need sterilization",
      "Pasteurization (~70°C for 30 min) is intermediate-level disinfection, not sterilization",
      "Do not change ventilator circuits routinely — only when soiled or malfunctioning",
      "VAP bundle: head of bed 30–45°, daily sedation interruption and extubation readiness, oral care, subglottic drainage",
      "Soap and water for visibly soiled hands and after C. difficile care — alcohol does not kill spores",
      "Verify spirometers daily with a 3-L syringe within ±3%; stop reporting blood gas results when QC fails",
      "DPIs need strong inspiratory flow; use an MDI with spacer or a nebulizer when flow or coordination is poor",
      "Concentrators use zeolite sieve beds; falling outlet O2 suggests sieve, filter, or compressor failure"
    ],
    "studyContent": "## Precautions and Hand Hygiene\n\n- **Standard precautions** apply to all patients: hand hygiene, gloves, and gown, mask, and eye protection when splashes are anticipated\n- **Contact** (MRSA, C. difficile): gown and gloves — **Droplet** (influenza): surgical mask\n- **Airborne** (tuberculosis, measles, varicella): negative-pressure room, fit-tested **N95 or higher** respirator; patient wears a surgical mask during transport\n- **Alcohol-based rub** is routine unless hands are visibly soiled; use **soap and water** for visible soil and spore-formers such as C. difficile\n\n## Processing Reusable Equipment\n\n### Spaulding Classification\n\n- **Critical** items enter sterile tissue or vessels — **sterilization** required\n- **Semicritical** items contact mucous membranes — cleaning plus at least **high-level disinfection**\n- **Noncritical** items contact intact skin — low-level disinfection\n- **Pasteurization** (~70°C/158°F for 30 minutes) is intermediate-level disinfection: kills vegetative organisms, not spores\n- After disinfection: rinse, **dry thoroughly**, inspect, function-test, package, and store clean — never store devices wet\n\n### Ventilator Circuits and VAP Prevention\n\n- Change circuits only when **visibly soiled or malfunctioning**, not on a fixed schedule; drain condensate away from the patient\n- **VAP bundle:** head of bed 30–45°, daily sedation interruption with extubation-readiness assessment, oral care, subglottic drainage, early mobility\n\n## Machines and Devices RTs Use\n\n- **ICU ventilators:** Servo offers **NAVA** (driven by diaphragmatic electrical activity, Edi); Hamilton offers **ASV**; Puritan Bennett offers **PAV+** (proportional assist)\n- **Transport ventilators:** check battery, oxygen duration, alarms, circuit, and delivery on a test lung first\n- **BiPAP/CPAP:** IPAP − EPAP = pressure support augmenting tidal volume; EPAP stents the airway and can offset auto-PEEP\n- **High-flow nasal cannula:** heated, humidified gas up to ~60 L/min; stable FiO2, dead-space washout, modest positive pressure\n- **Aerosol devices:** jet SVN for most drugs/suspensions; MDI plus spacer fixes poor coordination; DPI needs forceful inspiratory flow (~60 L/min); ultrasonic units give dense mist, heat the drug, and handle suspensions inconsistently\n- **Oxygen concentrators:** zeolite sieve beds remove nitrogen; verify outlet O2 with an analyzer\n- **Suction:** closed systems preserve PEEP; adult vacuum ~80–120 mmHg, catheter ≤ half the tube diameter, suction on withdrawal only\n\n## Calibration and Quality Control\n\n- **Spirometry:** verify daily with a **3-L syringe**, within ±3% (2.91–3.09 L); recalibrate if out of range\n- **PFT lab:** plethysmography measures thoracic gas volume including trapped gas; DLCO uses dilute carbon monoxide with an inert tracer\n- **Blood gas analyzers:** run multi-level QC; a consistent shift means systematic error — stop reporting, correct, and document\n- **Capnographs:** moisture in the sampling line and failure to zero distort the waveform, including a raised baseline\n"
  },
  {
    "id": 17,
    "title": "Chest Imaging Interpretation",
    "description": "How to read chest X-rays and CT basics at the bedside: tube positions, volume loss, effusions, edema, pneumothorax, and hyperinflation.",
    "sortOrder": 17,
    "keyPoints": [
      "ETT tip should sit 3-5 cm above the carina in adults",
      "Check every tube and line position on the post-placement film",
      "Volume loss shifts fissures, trachea, and diaphragm toward the lesion",
      "Silhouette sign localizes disease by which border is lost",
      "Effusion blunts the costophrenic angle with a meniscus shape",
      "ARDS lacks cardiomegaly, Kerley lines, and large effusions",
      "Supine pneumothorax shows the deep sulcus sign",
      "Mediastinum over 8 cm after trauma suggests aortic injury",
      "Hyperinflation flattens the diaphragms and widens the AP diameter",
      "Ground-glass on CT does not obscure vessels; consolidation does"
    ],
    "studyContent": "## Chest Imaging Interpretation\n\n### Systematic Approach\n- Check patient, date, projection (AP vs PA), rotation, penetration, and inspiration before interpreting.\n- Review in order: airways and tubes, breathing (lung fields), circulation (heart and mediastinum), diaphragm, and everything else (bones, soft tissues).\n- Compare with prior films whenever available; change over time is often the key finding.\n\n### Tubes and Lines\n- Endotracheal tube tip: 3-5 cm above the carina with the head neutral. Neck flexion advances the tip, extension withdraws it.\n- A tube entering the right mainstem bronchus causes left lung collapse and right hyperinflation.\n- Nasogastric tubes must cross the diaphragm in the midline and end in the stomach; a tube following a bronchus into the lung is an emergency.\n- Central venous catheter tips should lie in the lower superior vena cava or at the cavoatrial junction, never in a lung field.\n\n### Volume Loss and the Silhouette Sign\n- Collapse causes volume loss: fissures move toward the lesion, the trachea and mediastinum shift toward it, and the hemidiaphragm rises.\n- Right upper lobe collapse elevates the minor fissure; lower lobe collapse obscures the diaphragm outline.\n- The silhouette sign localizes disease: loss of the right heart border means right middle lobe disease, loss of the right hemidiaphragm means right lower lobe disease, and loss of the left hemidiaphragm means left lower lobe disease.\n\n### Effusion, Edema, and Pneumothorax\n- Pleural effusion blunts the costophrenic angle with a concave meniscus, higher laterally. About 200-300 mL is needed on an upright PA film; a lateral view detects less.\n- Cardiogenic edema: enlarged heart, perihilar bat-wing opacities, Kerley B lines, and effusions. ARDS: bilateral patchy opacities without cardiomegaly or high filling pressures.\n- Pneumothorax on an upright film shows a visceral pleural line with no vessels beyond it. In a supine patient look for the deep sulcus sign and unusual basal lucency.\n\n### Trauma, Hyperinflation, and CT Basics\n- Mediastinal widening over about 8 cm with loss of the aortic knob after blunt trauma suggests aortic injury; obtain CT angiography.\n- Hyperinflation: flattened diaphragms, more than 10 posterior ribs visible, increased AP diameter, and a narrow vertical heart.\n- On CT, ground-glass opacity is hazy increased attenuation that does not obscure vessels; consolidation obscures vessels and may show air bronchograms."
  },
  {
    "id": 18,
    "title": "Sleep Studies & Sleep-Disordered Breathing",
    "description": "Polysomnography staging, apnea classification, AHI severity, Cheyne-Stokes breathing, and CPAP/BiPAP titration principles.",
    "sortOrder": 18,
    "keyPoints": [
      "N1 is light transitional sleep; N2 has spindles and K-complexes",
      "N3 slow-wave sleep shows delta waves in over 20% of an epoch",
      "REM has low muscle tone, sawtooth waves, and rapid eye movements",
      "AHI 5-15 mild, 15-30 moderate, over 30 severe",
      "Obstructive apnea: airflow absent but effort continues",
      "Central apnea: both airflow and effort are absent",
      "Mixed apnea starts central and ends obstructive",
      "Cheyne-Stokes is crescendo-decrescendo breathing with central apneas",
      "Titrate CPAP to the lowest pressure abolishing events in supine REM",
      "Excess pressure can cause treatment-emergent central apneas"
    ],
    "studyContent": "## Sleep Studies and Sleep-Disordered Breathing\n\n### Polysomnography Basics\n- Full polysomnography records EEG, eye movements (EOG), chin and leg EMG, airflow, respiratory effort, oximetry, ECG, and body position.\n- Sleep efficiency, sleep latency, REM latency, arousal index, and the apnea-hypopnea index (AHI) are core summary measures.\n- Most slow-wave sleep occurs in the first third of the night; REM periods lengthen toward morning.\n\n### Sleep Staging\n- Wake: alpha rhythm with eyes closed, high muscle tone.\n- N1: light transitional sleep, theta activity, vertex sharp waves; normally about 5% of the night.\n- N2: sleep spindles and K-complexes on a theta background; the largest share of total sleep time.\n- N3: slow-wave sleep, high-amplitude delta waves in at least 20% of the epoch; hardest stage to arouse from.\n- REM: low-voltage mixed-frequency EEG, sawtooth waves, rapid eye movements, and skeletal muscle atonia. Dreaming, irregular breathing, and variable heart rate occur here, and obstructive events are often worst in REM.\n\n### Classifying Respiratory Events\n- Apnea: airflow drops at least 90% for at least 10 seconds.\n- Obstructive apnea: effort persists or increases despite absent airflow; often with snoring and paradoxical chest-abdominal motion.\n- Central apnea: airflow and effort are both absent for at least 10 seconds.\n- Mixed apnea: begins without effort, then effort resumes without airflow.\n- Hypopnea: airflow drops at least 30% for at least 10 seconds with a desaturation of 3-4% or an arousal, depending on the scoring rule used.\n- AHI severity: under 5 normal, 5-15 mild, 15-30 moderate, over 30 severe.\n\n### Cheyne-Stokes and Titration\n- Cheyne-Stokes respiration is crescendo-decrescendo tidal volume separated by central apneas, with cycle lengths of 45-90 seconds. It is linked to heart failure and prolonged circulation time.\n- CPAP titration raises pressure until apneas, hypopneas, snoring, and arousals are abolished in all positions and stages, especially supine REM.\n- If central apneas emerge or persist at higher pressures, consider treatment-emergent central apnea; BiPAP, and in selected heart failure cases adaptive servo-ventilation evaluation, may follow.\n- Split-night studies diagnose apnea in the first portion and titrate therapy in the remainder when criteria are met."
  },
  {
    "id": 19,
    "title": "Pulmonary Rehabilitation & Home Care",
    "description": "Rehab program components, exercise testing, home oxygen qualification, home ventilation basics, smoking cessation, and energy conservation for daily life.",
    "sortOrder": 19,
    "keyPoints": [
      "Rehab combines exercise training, education, and behavior change",
      "The 6-minute walk test guides intensity and oxygen titration",
      "Train with oxygen to keep SpO2 at or above about 88-90%",
      "Home O2 Group I: resting PaO2 55 or less, or SpO2 88% or less",
      "PaO2 56-59 qualifies only with cor pulmonale, edema, or polycythemia",
      "Nocturnal NIV rests muscles in chronic hypercapnic COPD",
      "Varenicline and combination NRT are first-line quit aids",
      "Bupropion is contraindicated with seizure disorders",
      "Exhale on exertion and use pursed-lip breathing during ADLs",
      "Sit, organize, and pace ADLs to conserve energy"
    ],
    "studyContent": "## Pulmonary Rehabilitation and Home Care\n\n### Program Components\n- Pulmonary rehabilitation is a supervised program for chronic respiratory disease built on exercise training, education, self-management, nutrition, and psychosocial support.\n- Candidates include COPD patients with dyspnea despite optimal therapy, and patients before and after lung surgery or transplantation.\n- Outcomes measured include exercise capacity, dyspnea scores, quality of life, and exacerbation and hospital use.\n\n### Exercise Testing and Training\n- The 6-minute walk test measures distance, symptoms, heart rate, and oxygen saturation on room air or the patient's usual oxygen.\n- Walk distance and desaturation set the initial training intensity and reveal exertional hypoxemia needing supplemental oxygen.\n- Training combines endurance work (walking, cycling) with upper- and lower-extremity resistance training, typically 2-3 sessions weekly for 6-12 weeks.\n- Stop or modify exercise for chest pain, severe desaturation unresponsive to oxygen, or intolerable dyspnea.\n\n### Home Oxygen Qualification\n- Standard (Medicare Group I) criteria at rest, awake, on room air: PaO2 at or below 55 mmHg, or SpO2 at or below 88%.\n- Group II: PaO2 56-59 mmHg or SpO2 89% with dependent edema, cor pulmonale or P pulmonale, or hematocrit above 56%.\n- Exercise qualification: desaturation to PaO2 55 or SpO2 88% or below during exercise that improves with oxygen. Sleep qualification uses sustained desaturation during sleep.\n- Reassess need after an exacerbation resolves; many patients no longer qualify at 60-90 days.\n\n### Home Ventilation and Smoking Cessation\n- Home noninvasive ventilation supports chronic hypercapnic respiratory failure, neuromuscular disease, and chest wall disorders, most often at night.\n- Caregivers must be trained in mask fit, circuit checks, alarms, humidification, and the backup plan for power or equipment failure.\n- Smoking cessation combines counseling with pharmacotherapy: varenicline, combination nicotine replacement (patch plus gum or lozenge), or bupropion.\n- Bupropion lowers seizure threshold and is contraindicated with seizure disorders; varenicline is dosed with a quit date about 1 week after starting.\n\n### Energy Conservation and ADLs\n- Teach patients to sit for dressing, bathing, and grooming, keep supplies within easy reach, and slide rather than lift objects.\n- Pace tasks with planned rest breaks, exhale on the effort phase, and use pursed-lip breathing to slow the respiratory rate.\n- Coordinate inhaler use before activity and schedule demanding tasks at the patient's best time of day."
  }
];
