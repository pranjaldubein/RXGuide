import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Header } from "./components/Header";
import { SearchScreen } from "./components/SearchScreen";
import { MedicineCard } from "./components/MedicineCard";
import { PrescriptionUpload } from "./components/PrescriptionUpload";
import { KendraFinder } from "./components/KendraFinder";

const queryClient = new QueryClient();

export type Screen = 'search' | 'medicineCard' | 'prescriptionUpload' | 'kendraFinder';

const mockMedicine = {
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
    saving: 73
  }
};

function AppContent() {
  const [screen, setScreen] = useState<Screen>('search');
  const [searchInitialQuery, setSearchInitialQuery] = useState("");
  const [searchAutoFocus, setSearchAutoFocus] = useState(false);
  const isJudgeMode = new URLSearchParams(window.location.search).get('mode') === 'judge';

  const goToSearch = (query = "", autoFocus = false) => {
    setSearchInitialQuery(query);
    setSearchAutoFocus(autoFocus);
    setScreen('search');
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex justify-center">
      <div className="w-full max-w-[480px] bg-white min-h-screen relative shadow-sm flex flex-col">
        <Header onHome={() => goToSearch()} />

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
              medicine={mockMedicine}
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
            />
          )}

          {screen === 'kendraFinder' && (
            <KendraFinder
              onBack={() => setScreen('medicineCard')}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
