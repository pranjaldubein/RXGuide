import { ChevronLeft, Info, MapPin, Search } from "lucide-react";
import { DebugPanel } from "./DebugPanel";

interface MedicineCardProps {
  onBack: () => void;
  onFindKendra: () => void;
  onSearchAnother: () => void;
  medicine: {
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
    }
  };
}

export function MedicineCard({ onBack, onFindKendra, onSearchAnother, medicine }: MedicineCardProps) {
  return (
    <div className="bg-white min-h-[calc(100vh-72px)] flex flex-col">
      <div className="px-4 py-3 flex items-center border-b border-gray-100">
        <button 
          data-testid="button-back-search"
          onClick={onBack}
          className="p-1 -ml-1 text-[#1B4332] hover:bg-gray-100 rounded-full"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="ml-2 font-semibold text-[#1B4332] text-lg">Medicine Details</h2>
      </div>

      <div className="p-4 flex-1 space-y-6">
        <div data-testid="card-medicine" className="bg-white rounded-[12px] border border-gray-100 overflow-hidden">
          
          <div className="bg-[#1B4332] p-4 relative">
            <h3 className="text-white text-[17px] font-semibold mb-1">{medicine.brandName}</h3>
            <p className="text-[#6EE7B7] text-[12px] font-medium">
              {medicine.genericName} &middot; {medicine.category}
            </p>
            <div className="absolute top-4 right-4 bg-[#1D6FE8] text-white px-2 py-0.5 rounded-[8px] text-[11px] font-bold tracking-wide uppercase">
              DRUG #{medicine.drugCode}
            </div>
          </div>

          <div className="p-4 space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#F0F4F8] rounded-[8px] p-3">
                <div className="text-[#6B8099] text-[10px] font-bold uppercase tracking-wider mb-1">Used For</div>
                <div className="text-[#1B4332] text-[13px] font-medium leading-tight">{medicine.usedFor}</div>
              </div>
              <div className="bg-[#F0F4F8] rounded-[8px] p-3">
                <div className="text-[#6B8099] text-[10px] font-bold uppercase tracking-wider mb-1">Standard Dose</div>
                <div className="text-[#1B4332] text-[13px] font-medium leading-tight">{medicine.dosage}</div>
              </div>
            </div>

            <div>
              <h4 className="text-[#1B4332] font-medium mb-3">Side Effects</h4>
              <div className="flex flex-wrap gap-2 mb-3">
                {medicine.sideEffects.map((effect, i) => (
                  <span key={i} className="bg-[#EFF6FF] text-[#1E40AF] px-2.5 py-1 rounded-[8px] text-[13px] font-medium">
                    {effect}
                  </span>
                ))}
              </div>
              {medicine.seriousSideEffects.length > 0 && (
                <div>
                  <div className="text-[#991B1B] font-bold text-[13px] mb-2 uppercase tracking-wide flex items-center gap-1">
                    &#9888; Serious:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {medicine.seriousSideEffects.map((effect, i) => (
                      <span key={i} className="bg-[#FEE2E2] text-[#991B1B] px-2.5 py-1 rounded-[8px] text-[13px] font-medium">
                        {effect}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-[12px] p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-[#14532D] font-bold text-[15px]">{medicine.janAushadhi.name}</div>
                  <div className="text-[#14532D] opacity-70 text-[12px] mt-0.5">{medicine.janAushadhi.code}</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-end gap-3">
                  <div className="text-[#14532D] font-bold text-[24px] leading-none">
                    &#8377;{medicine.janAushadhi.mrp.toFixed(2)}<span className="text-[14px] font-medium opacity-80">/tab</span>
                  </div>
                  <div className="text-[#14532D] opacity-50 line-through text-[14px] font-medium mb-0.5">
                    &#8377;{medicine.janAushadhi.brandedMrp.toFixed(2)}
                  </div>
                </div>
                <div className="bg-[#1D6FE8] text-white px-3 py-1 rounded-[20px] text-[13px] font-bold">
                  Save {medicine.janAushadhi.saving}%
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                data-testid="button-find-kendra"
                onClick={onFindKendra}
                className="w-full bg-[#1B4332] text-white font-medium py-3.5 rounded-[12px] flex items-center justify-center gap-2"
              >
                <MapPin className="w-5 h-5" />
                Find nearest Jan Aushadhi Kendra
              </button>
              <button
                data-testid="button-search-another"
                onClick={onSearchAnother}
                className="w-full bg-transparent border-[1.5px] border-[#1D6FE8] text-[#1D6FE8] font-medium py-3.5 rounded-[12px] flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Search another medicine
              </button>
            </div>

            <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-[8px] p-3 flex items-start gap-2.5">
              <Info className="text-[#1D6FE8] w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-[#1E40AF] text-[12px] leading-snug">
                For general awareness only. Always follow your doctor's or pharmacist's advice before taking any medicine.
              </p>
            </div>

            <DebugPanel />
          </div>
        </div>
      </div>
    </div>
  );
}
