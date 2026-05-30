import { ChevronLeft, Info, MapPin, Search, Share2, Check, Settings2 } from "lucide-react";
import { useState } from "react";
import { DebugPanel } from "./DebugPanel";
import { PrecautionBanner } from "./PrecautionBanner";
import { useProfile } from "../context/ProfileContext";
import { precautionRules } from "../data/precautionRules";
import type { PrecautionResult } from "../hooks/usePrecautions";

interface MedicineCardProps {
  onBack: () => void;
  onFindKendra: () => void;
  onSearchAnother: () => void;
  onSearchAgain: () => void;
  isJudgeMode: boolean;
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

export function MedicineCard({ onBack, onFindKendra, onSearchAnother, onSearchAgain, isJudgeMode, medicine }: MedicineCardProps) {
  const [copied, setCopied] = useState(false);
  const [showDebug, setShowDebug] = useState(isJudgeMode);
  const { profile } = useProfile();

  const inlinePrecautions: PrecautionResult[] = profile.isLoggedIn
    ? precautionRules
        .filter((rule) => {
          const conditionMatch = profile.conditions.some((c) =>
            c.toLowerCase().includes(rule.condition.toLowerCase())
          );
          const medMatch = medicine.genericName.toLowerCase().includes(rule.medicine.toLowerCase());
          return conditionMatch && medMatch;
        })
        .map((rule) => ({
          medicineName: medicine.brandName,
          conditionName: rule.condition,
          text: rule.text,
          source: 'local' as const,
        }))
    : [];

  const shareMessage = `💊 ${medicine.brandName} (${medicine.genericName}) is available at Jan Aushadhi Kendra for just ₹${medicine.janAushadhi.mrp.toFixed(2)}/tab instead of ₹${medicine.janAushadhi.brandedMrp.toFixed(2)} — save ${medicine.janAushadhi.saving}%!\n\nFound via RxGuide – Jan Aushadhi partner`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "RxGuide – Medicine Savings", text: shareMessage });
      } catch {
        // user dismissed share sheet — do nothing
      }
    } else {
      await navigator.clipboard.writeText(shareMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="bg-white min-h-[calc(100vh-72px)] flex flex-col">
      <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center">
          <button
            data-testid="button-back-search"
            onClick={onBack}
            className="p-1 -ml-1 text-[#1B4332] hover:bg-gray-100 rounded-full"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h2 className="ml-2 font-semibold text-[#1B4332] text-lg">Medicine Details</h2>
        </div>
        <button
          data-testid="button-toggle-debug"
          onClick={() => setShowDebug(d => !d)}
          className={`p-1.5 rounded-full transition-colors ${showDebug ? 'bg-[#1D6FE8] text-white' : 'text-[#6B8099] hover:bg-gray-100'}`}
          title="Toggle debug panel"
        >
          <Settings2 className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 flex-1 space-y-6">
        <div data-testid="card-medicine" className="bg-white rounded-[12px] border border-gray-100 overflow-hidden">

          <div className="bg-[#1B4332] p-4 pr-4 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-white text-[17px] font-semibold mb-1">{medicine.brandName}</h3>
              <p className="text-[#6EE7B7] text-[12px] font-medium">
                {medicine.genericName} &middot; {medicine.category}
              </p>
            </div>
            <div className="flex-shrink-0 bg-[#1D6FE8] text-white px-2 py-0.5 rounded-[8px] text-[10px] font-bold tracking-wide uppercase mt-0.5">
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
                  <div className="text-[#991B1B] font-medium text-[12px] mb-2 flex items-center gap-1">
                    <span style={{ fontSize: 13 }}>&#9888;</span> Serious side effect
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

            {inlinePrecautions.length > 0 && (
              <PrecautionBanner precautions={inlinePrecautions} />
            )}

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
                data-testid="button-share-savings"
                onClick={handleShare}
                className="w-full bg-[#1D6FE8] text-white font-medium py-3.5 rounded-[12px] flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
                {copied ? "Copied to clipboard!" : "Share savings with family"}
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

            <div className="flex items-center justify-between">
              <span className="text-[12px] text-[#6B8099]">Not the right medicine?</span>
              <button
                data-testid="button-search-again"
                onClick={onSearchAgain}
                className="text-[12px] text-[#1D6FE8] font-medium"
              >
                Search again →
              </button>
            </div>

            {showDebug ? (
              <DebugPanel />
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-2 bg-[#F0FDF4] border border-[#BBF7D0] rounded-[8px]">
                <span className="text-[#16A34A] text-[14px]">✓</span>
                <span className="text-[12px] text-[#14532D]">Verified from PMBJP 2025 government data</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
