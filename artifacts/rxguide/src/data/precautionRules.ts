export interface PrecautionRule {
  condition: string;
  medicine: string;
  text: string;
}

export interface ConditionCaution {
  condition: string;
  text: string;
}

export const precautionRules: PrecautionRule[] = [
  {
    condition: 'kidney',
    medicine: 'metformin',
    text: 'Metformin has a listed caution for kidney conditions. Mention this to your doctor or pharmacist before taking.',
  },
  {
    condition: 'kidney',
    medicine: 'telmisartan',
    text: 'ARBs like Telmisartan may require dose adjustment in kidney conditions. Check with your prescriber.',
  },
  {
    condition: 'liver',
    medicine: 'paracetamol',
    text: 'Paracetamol should be used with caution in liver disease. Use the lowest effective dose.',
  },
  {
    condition: 'diabetes',
    medicine: 'metoprolol',
    text: 'Beta-blockers like Metoprolol can mask symptoms of low blood sugar. Monitor carefully.',
  },
  {
    condition: 'bp',
    medicine: 'ibuprofen',
    text: 'NSAIDs like Ibuprofen can raise blood pressure and reduce the effect of BP medicines.',
  },
  {
    condition: 'kidney',
    medicine: 'ibuprofen',
    text: 'NSAIDs like Ibuprofen can worsen kidney function. Prefer Paracetamol if pain relief is needed.',
  },
  {
    condition: 'liver',
    medicine: 'atorvastatin',
    text: 'Statins like Atorvastatin are used cautiously in liver conditions. Regular monitoring advised.',
  },
  {
    condition: 'diabetes',
    medicine: 'prednisolone',
    text: 'Steroids like Prednisolone can raise blood sugar significantly. Monitor levels closely.',
  },
];

export const conditionCautions: ConditionCaution[] = [
  {
    condition: 'diabetes',
    text: 'Avoid self-medicating with steroids or high-dose aspirin without a doctor\'s guidance — both can raise blood sugar.',
  },
  {
    condition: 'bp',
    text: 'NSAIDs like Ibuprofen can raise blood pressure and reduce the effect of your BP medicines. Prefer Paracetamol for pain.',
  },
  {
    condition: 'kidney',
    text: 'Avoid high doses of Vitamin C supplements — they can worsen kidney stones. Also limit long-term NSAID use.',
  },
  {
    condition: 'liver',
    text: 'Paracetamol should be used at the lowest effective dose. Avoid alcohol-containing tonics and health drinks.',
  },
  {
    condition: 'thyroid',
    text: 'Antacids and calcium supplements can interfere with thyroid medicine absorption. Take them at least 4 hours apart.',
  },
  {
    condition: 'arthritis',
    text: 'Long-term NSAID use can affect kidney function and stomach lining. Discuss safer pain relief options with your doctor.',
  },
];
