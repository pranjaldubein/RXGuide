export interface MedicineEntry {
  brandName: string;
  genericName: string;
  indication: string;
  janAushadhiAlternative?: {
    name: string;
    brandedPrice: number;
    genericPrice: number;
  };
}

export const medicineList: MedicineEntry[] = [
  {
    brandName: 'Crocin 500mg',
    genericName: 'Paracetamol',
    indication: 'Fever, mild to moderate pain',
    janAushadhiAlternative: { name: 'Paracetamol 500mg', brandedPrice: 4.5, genericPrice: 1.2 },
  },
  {
    brandName: 'Dolo 650mg',
    genericName: 'Paracetamol',
    indication: 'Fever and pain relief',
    janAushadhiAlternative: { name: 'Paracetamol 650mg', brandedPrice: 5.0, genericPrice: 1.5 },
  },
  {
    brandName: 'Glycomet 500mg',
    genericName: 'Metformin',
    indication: 'Type 2 diabetes',
    janAushadhiAlternative: { name: 'Metformin 500mg', brandedPrice: 3.8, genericPrice: 0.9 },
  },
  {
    brandName: 'Glucophage 500mg',
    genericName: 'Metformin',
    indication: 'Type 2 diabetes management',
    janAushadhiAlternative: { name: 'Metformin 500mg', brandedPrice: 4.2, genericPrice: 0.9 },
  },
  {
    brandName: 'Omez 20mg',
    genericName: 'Omeprazole',
    indication: 'Acid reflux, gastric ulcer',
    janAushadhiAlternative: { name: 'Omeprazole 20mg', brandedPrice: 6.5, genericPrice: 1.8 },
  },
  {
    brandName: 'Pan 40mg',
    genericName: 'Pantoprazole',
    indication: 'Acidity, GERD',
    janAushadhiAlternative: { name: 'Pantoprazole 40mg', brandedPrice: 8.0, genericPrice: 2.1 },
  },
  {
    brandName: 'Telma 40mg',
    genericName: 'Telmisartan',
    indication: 'High blood pressure',
    janAushadhiAlternative: { name: 'Telmisartan 40mg', brandedPrice: 9.0, genericPrice: 2.5 },
  },
  {
    brandName: 'Metolar 25mg',
    genericName: 'Metoprolol',
    indication: 'High blood pressure, heart conditions',
    janAushadhiAlternative: { name: 'Metoprolol 25mg', brandedPrice: 7.5, genericPrice: 2.0 },
  },
  {
    brandName: 'Brufen 400mg',
    genericName: 'Ibuprofen',
    indication: 'Pain, inflammation, fever',
    janAushadhiAlternative: { name: 'Ibuprofen 400mg', brandedPrice: 5.5, genericPrice: 1.4 },
  },
  {
    brandName: 'Atorva 10mg',
    genericName: 'Atorvastatin',
    indication: 'High cholesterol',
    janAushadhiAlternative: { name: 'Atorvastatin 10mg', brandedPrice: 12.0, genericPrice: 3.2 },
  },
  {
    brandName: 'Wysolone 5mg',
    genericName: 'Prednisolone',
    indication: 'Inflammation, allergy, asthma',
    janAushadhiAlternative: { name: 'Prednisolone 5mg', brandedPrice: 4.0, genericPrice: 1.1 },
  },
  {
    brandName: 'Eltroxin 50mcg',
    genericName: 'Levothyroxine',
    indication: 'Hypothyroidism',
    janAushadhiAlternative: { name: 'Levothyroxine 50mcg', brandedPrice: 3.5, genericPrice: 0.8 },
  },
  {
    brandName: 'Thyronorm 75mcg',
    genericName: 'Levothyroxine',
    indication: 'Thyroid deficiency',
    janAushadhiAlternative: { name: 'Levothyroxine 75mcg', brandedPrice: 4.2, genericPrice: 1.0 },
  },
  {
    brandName: 'Augmentin 625mg',
    genericName: 'Amoxicillin + Clavulanate',
    indication: 'Bacterial infections',
  },
  {
    brandName: 'Azithral 500mg',
    genericName: 'Azithromycin',
    indication: 'Respiratory, skin infections',
    janAushadhiAlternative: { name: 'Azithromycin 500mg', brandedPrice: 28.0, genericPrice: 7.5 },
  },
  {
    brandName: 'Montair LC',
    genericName: 'Montelukast + Levocetirizine',
    indication: 'Allergic rhinitis, asthma',
    janAushadhiAlternative: { name: 'Montelukast 10mg', brandedPrice: 14.0, genericPrice: 3.8 },
  },
  {
    brandName: 'Allegra 120mg',
    genericName: 'Fexofenadine',
    indication: 'Allergies, hives',
    janAushadhiAlternative: { name: 'Fexofenadine 120mg', brandedPrice: 16.0, genericPrice: 4.2 },
  },
  {
    brandName: 'Ecosprin 75mg',
    genericName: 'Aspirin',
    indication: 'Blood clot prevention, heart conditions',
    janAushadhiAlternative: { name: 'Aspirin 75mg', brandedPrice: 2.5, genericPrice: 0.6 },
  },
  {
    brandName: 'Amaryl 2mg',
    genericName: 'Glimepiride',
    indication: 'Type 2 diabetes',
    janAushadhiAlternative: { name: 'Glimepiride 2mg', brandedPrice: 8.5, genericPrice: 2.2 },
  },
  {
    brandName: 'Amlodac 5mg',
    genericName: 'Amlodipine',
    indication: 'High blood pressure, angina',
    janAushadhiAlternative: { name: 'Amlodipine 5mg', brandedPrice: 5.0, genericPrice: 1.3 },
  },
];

export function searchMedicines(query: string): MedicineEntry[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return medicineList.filter(
    (m) =>
      m.brandName.toLowerCase().includes(q) ||
      m.genericName.toLowerCase().includes(q) ||
      m.indication.toLowerCase().includes(q)
  );
}
