import React, { createContext, useContext, useState } from "react";

export interface Medicine {
  brandName: string;
  genericName: string;
  category: string;
  drugCode: string;
  usedFor: string;
  dosage: string;
  sideEffects: string[];
  seriousSideEffects: string[];
  janAushadhi: {
    name: string;
    code: string;
    mrp: number;
    brandedMrp: number;
    saving: number;
  };
}

export const MOCK_MEDICINE: Medicine = {
  brandName: "Crocin 500mg",
  genericName: "Paracetamol",
  category: "Analgesic",
  drugCode: "001",
  usedFor: "Fever and mild to moderate pain relief",
  dosage: "1–2 tablets every 4–6 hours. Max 8 tablets per day.",
  sideEffects: ["Nausea", "Skin rash", "Headache"],
  seriousSideEffects: ["Liver damage if overdosed"],
  janAushadhi: {
    name: "Paracetamol 500mg",
    code: "PMBJP #001",
    mrp: 1.2,
    brandedMrp: 4.5,
    saving: 73,
  },
};

interface AppContextType {
  medicine: Medicine;
  setMedicine: (m: Medicine) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [medicine, setMedicine] = useState<Medicine>(MOCK_MEDICINE);

  return (
    <AppContext.Provider value={{ medicine, setMedicine }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
