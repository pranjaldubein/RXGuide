import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Header } from "./components/Header";
import { SearchScreen } from "./components/SearchScreen";
import { MedicineCard } from "./components/MedicineCard";
import { PrescriptionUpload } from "./components/PrescriptionUpload";
import { KendraFinder } from "./components/KendraFinder";
import { ProfileProvider, useProfile, SavedMedicine } from "./context/ProfileContext";
import { LoginSheet } from "./components/LoginSheet";
import { ProfileScreen } from "./components/ProfileScreen";
import { medicineList } from "./data/medicineList";

const queryClient = new QueryClient();

export type Screen = 'search' | 'medicineCard' | 'prescriptionUpload' | 'kendraFinder' | 'profile';

type CardMedicine = {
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
};

const defaultMedicine: CardMedicine = {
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
    mrp: 1.20,
    brandedMrp: 4.50,
    saving: 73,
  },
};

function savedMedicineToCard(medicine: SavedMedicine): CardMedicine {
  const catalogMatch = medicineList.find(
    (m) => m.genericName.toLowerCase() === medicine.genericName.toLowerCase()
  );

  if (catalogMatch?.janAushadhiAlternative) {
    const alt = catalogMatch.janAushadhiAlternative;
    const saving = Math.round(
      ((alt.brandedPrice - alt.genericPrice) / alt.brandedPrice) * 100
    );
    return {
      brandName: medicine.brandName,
      genericName: medicine.genericName,
      category: "Medicine",
      drugCode: "",
      usedFor: medicine.indication || "As prescribed",
      dosage: "As directed by your doctor.",
      sideEffects: [],
      seriousSideEffects: [],
      janAushadhi: {
        name: alt.name,
        code: "",
        mrp: alt.genericPrice,
        brandedMrp: alt.brandedPrice,
        saving,
      },
    };
  }

  const alt = medicine.janAushadhiAlternative;
  if (alt) {
    const saving = Math.round(
      ((alt.brandedPrice - alt.genericPrice) / alt.brandedPrice) * 100
    );
    return {
      brandName: medicine.brandName,
      genericName: medicine.genericName,
      category: "Medicine",
      drugCode: "",
      usedFor: medicine.indication || "As prescribed",
      dosage: "As directed by your doctor.",
      sideEffects: [],
      seriousSideEffects: [],
      janAushadhi: {
        name: alt.name,
        code: "",
        mrp: alt.genericPrice,
        brandedMrp: alt.brandedPrice,
        saving,
      },
    };
  }

  return {
    brandName: medicine.brandName,
    genericName: medicine.genericName,
    category: "Medicine",
    drugCode: "",
    usedFor: medicine.indication || "As prescribed",
    dosage: "As directed by your doctor.",
    sideEffects: [],
    seriousSideEffects: [],
    janAushadhi: {
      name: `${medicine.genericName} (Jan Aushadhi)`,
      code: "",
      mrp: 0,
      brandedMrp: 0,
      saving: 0,
    },
  };
}

function AppContent() {
  const [screen, setScreen] = useState<Screen>('search');
  const [searchInitialQuery, setSearchInitialQuery] = useState("");
  const [searchAutoFocus, setSearchAutoFocus] = useState(false);
  const [loginSheetOpen, setLoginSheetOpen] = useState(false);
  const [loginSheetStep, setLoginSheetStep] = useState(1);
  const [currentMedicine, setCurrentMedicine] = useState<CardMedicine>(defaultMedicine);
  const isJudgeMode = new URLSearchParams(window.location.search).get('mode') === 'judge';
  const { profile, updateProfile } = useProfile();

  const goToSearch = (query = "", autoFocus = false) => {
    setSearchInitialQuery(query);
    setSearchAutoFocus(autoFocus);
    setScreen('search');
  };

  const openLoginSheet = (step = 1) => {
    setLoginSheetStep(step);
    setLoginSheetOpen(true);
  };

  const handleMedicineSelectFromProfile = (medicine: SavedMedicine) => {
    setCurrentMedicine(savedMedicineToCard(medicine));
    setScreen('medicineCard');
  };

  const handleExtractedMedicines = (extracted: SavedMedicine[]) => {
    if (extracted.length === 0) return;
    const existing = new Set(profile.medicines.map((m) => m.genericName.toLowerCase()));
    const newMeds = extracted.filter(
      (m) => !existing.has(m.genericName.toLowerCase())
    );
    if (newMeds.length > 0) {
      updateProfile({ medicines: [...profile.medicines, ...newMeds] });
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex justify-center">
      <div className="w-full max-w-[480px] bg-white min-h-screen relative shadow-sm flex flex-col">
        <Header
          onHome={() => goToSearch()}
          onLoginClick={() => openLoginSheet(1)}
          onProfileClick={() => setScreen('profile')}
        />

        <div className="flex-1 bg-[#F3F4F6]">
          {screen === 'search' && (
            <SearchScreen
              onSearch={() => setScreen('medicineCard')}
              onUploadClick={() => setScreen('prescriptionUpload')}
              onFindKendra={() => setScreen('kendraFinder')}
              initialQuery={searchInitialQuery}
              autoFocus={searchAutoFocus}
            />
          )}

          {screen === 'medicineCard' && (
            <MedicineCard
              medicine={currentMedicine}
              isJudgeMode={isJudgeMode}
              onBack={() => goToSearch()}
              onFindKendra={() => setScreen('kendraFinder')}
              onSearchAnother={() => goToSearch()}
              onSearchAgain={() => goToSearch('', true)}
            />
          )}

          {screen === 'prescriptionUpload' && (
            <PrescriptionUpload
              onBack={() => goToSearch()}
              onMedicineSelect={() => setScreen('medicineCard')}
              onSearchByName={(name) => goToSearch(name, true)}
              onMedicinesExtracted={handleExtractedMedicines}
            />
          )}

          {screen === 'kendraFinder' && (
            <KendraFinder
              onBack={() => setScreen('medicineCard')}
            />
          )}

          {screen === 'profile' && (
            <ProfileScreen
              onBack={() => goToSearch()}
              onLogout={() => goToSearch()}
              onEditConditions={() => { openLoginSheet(3); setScreen('search'); }}
              onEditReactions={() => { openLoginSheet(4); setScreen('search'); }}
              onEditMedicines={() => { openLoginSheet(5); setScreen('search'); }}
              onSearchClick={() => goToSearch('', true)}
              onUploadClick={() => setScreen('prescriptionUpload')}
              onMedicineSelect={handleMedicineSelectFromProfile}
            />
          )}
        </div>
      </div>

      <LoginSheet
        open={loginSheetOpen}
        onClose={() => setLoginSheetOpen(false)}
        initialStep={loginSheetStep}
      />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProfileProvider>
        <AppContent />
      </ProfileProvider>
    </QueryClientProvider>
  );
}

export default App;
