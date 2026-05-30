export interface PrecautionRule {
  condition: string;
  medicine: string;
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
