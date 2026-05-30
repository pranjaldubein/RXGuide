import { ChevronLeft, Upload, AlertTriangle, Pencil, Search, CameraOff, ChevronRight } from "lucide-react";
import { useState } from "react";

interface PrescriptionUploadProps {
  onBack: () => void;
  onMedicineSelect: () => void;
  onSearchByName: (name: string) => void;
  onMedicinesExtracted?: (medicines: Array<{ brandName: string; genericName: string; indication: string }>) => void;
}

interface MedicineItem {
  brand: string;
  generic: string;
  confident: boolean;
}

interface CardState {
  notFound: boolean;
  editing: boolean;
  editValue: string;
  skipped: boolean;
}

const mockMedicines: MedicineItem[] = [
  { brand: "Crocin 500mg", generic: "Paracetamol", confident: true },
  { brand: "Mtfrmn 500mg", generic: "Metformin", confident: false },
  { brand: "Omeprazole 20mg", generic: "Omeprazole", confident: true },
];

export function PrescriptionUpload({ onBack, onMedicineSelect, onSearchByName, onMedicinesExtracted }: PrescriptionUploadProps) {
  const [extracted, setExtracted] = useState(false);
  const [cardStates, setCardStates] = useState<CardState[]>(
    mockMedicines.map(m => ({ notFound: false, editing: false, editValue: m.brand, skipped: false }))
  );

  const updateCard = (index: number, update: Partial<CardState>) => {
    setCardStates(prev => prev.map((s, i) => i === index ? { ...s, ...update } : s));
  };

  const allLowConfidence = mockMedicines.every(m => !m.confident);
  const visibleMedicines = mockMedicines
    .map((m, i) => ({ ...m, idx: i }))
    .filter(m => !cardStates[m.idx].skipped);

  const handleCardTap = (idx: number, confident: boolean) => {
    if (confident) {
      onMedicineSelect();
    } else {
      updateCard(idx, { notFound: true });
    }
  };

  return (
    <div className="bg-white min-h-[calc(100vh-72px)] flex flex-col">
      <div className="px-4 py-3 flex items-center border-b border-gray-100">
        <button
          data-testid="button-back-upload"
          onClick={onBack}
          className="p-1 -ml-1 text-[#1B4332] hover:bg-gray-100 rounded-full"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="p-4 space-y-6">
        <h2 className="text-[#1B4332] font-bold text-[18px]">Upload your prescription</h2>

        <div className="bg-[#F0F4F8] border-2 border-dashed border-[#B8C8D8] rounded-[12px] min-h-[180px] flex flex-col items-center justify-center p-6 text-center">
          <Upload className="text-[#1D6FE8] w-12 h-12 mb-4" />
          <div className="text-[#1B4332] font-medium text-[15px] mb-1">Tap to upload or drag prescription image</div>
          <div className="text-[#6B8099] text-[12px]">Supports JPG, PNG, PDF</div>
        </div>

        {!extracted ? (
          <button
            data-testid="button-simulate-ocr"
            onClick={() => {
              setExtracted(true);
              onMedicinesExtracted?.(
                mockMedicines.map((m) => ({ brandName: m.brand, genericName: m.generic, indication: 'As prescribed' }))
              );
            }}
            className="w-full bg-[#1D6FE8] text-white font-medium py-3.5 rounded-[12px] flex items-center justify-center"
          >
            Extract medicines from prescription
          </button>
        ) : allLowConfidence ? (
          <div className="flex flex-col items-center justify-center text-center py-8 px-2 animate-in fade-in duration-300">
            <CameraOff className="text-[#6B8099] w-14 h-14 mb-4" />
            <h3 className="text-[#1B4332] font-bold text-[18px] mb-2">Couldn't read prescription clearly</h3>
            <p className="text-[#6B8099] text-[13px] mb-8">The image may be blurry or too dark</p>
            <div className="w-full space-y-3">
              <button
                onClick={() => setExtracted(false)}
                className="w-full bg-[#1B4332] text-white font-medium py-3.5 rounded-[12px] flex items-center justify-center"
              >
                Try uploading again
              </button>
              <button
                onClick={() => onSearchByName("")}
                className="w-full border-[1.5px] border-[#1D6FE8] text-[#1D6FE8] font-medium py-3.5 rounded-[12px] flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Search medicines manually
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                visibleMedicines.some(m => !m.confident)
                  ? 'bg-[#FFFBEB] text-[#92400E]'
                  : 'bg-[#F0FDF4] text-[#14532D]'
              }`}>
                {visibleMedicines.some(m => !m.confident) ? 'OCR Confidence: Mixed' : 'OCR Confidence: High'}
              </span>
              <span className="text-[#6B8099] text-sm font-medium">{visibleMedicines.length} medicines detected</span>
            </div>

            <div className="space-y-3">
              {visibleMedicines.map((med) => {
                const state = cardStates[med.idx];

                if (state.notFound) {
                  return (
                    <div
                      key={med.idx}
                      className="bg-white border border-[#FCD34D] border-l-[3px] border-l-[#D97706] rounded-[12px] p-4"
                    >
                      <div className="flex items-start gap-2 mb-4">
                        <AlertTriangle className="text-[#D97706] w-5 h-5 shrink-0 mt-0.5" />
                        <div className="text-[#92400E] text-[13px] font-medium leading-snug">
                          "{state.editValue}" not found in Jan Aushadhi database
                        </div>
                      </div>

                      {state.editing ? (
                        <div className="flex gap-2">
                          <input
                            autoFocus
                            className="flex-1 border border-[#D97706] rounded-[8px] px-3 py-2 text-[14px] text-[#1B4332] focus:outline-none focus:ring-0"
                            value={state.editValue}
                            onChange={(e) => updateCard(med.idx, { editValue: e.target.value })}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && state.editValue.trim()) {
                                updateCard(med.idx, { editing: false, notFound: false });
                                onMedicineSelect();
                              }
                            }}
                          />
                          <button
                            onClick={() => {
                              if (state.editValue.trim()) {
                                updateCard(med.idx, { editing: false, notFound: false });
                                onMedicineSelect();
                              }
                            }}
                            className="bg-[#1B4332] text-white px-3 py-2 rounded-[8px] text-[13px] font-medium whitespace-nowrap"
                          >
                            Search
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <button
                            onClick={() => updateCard(med.idx, { editing: true })}
                            className="w-full bg-[#FFFBEB] border border-[#FCD34D] text-[#92400E] font-medium py-2.5 rounded-[8px] flex items-center justify-center gap-2 text-[13px]"
                          >
                            <Pencil className="w-4 h-4" />
                            Edit medicine name
                          </button>
                          <button
                            onClick={() => onSearchByName(state.editValue)}
                            className="w-full border-[1.5px] border-[#1D6FE8] text-[#1D6FE8] font-medium py-2.5 rounded-[8px] flex items-center justify-center gap-2 text-[13px]"
                          >
                            <Search className="w-4 h-4" />
                            Search medicine database manually
                          </button>
                          <button
                            onClick={() => updateCard(med.idx, { skipped: true })}
                            className="w-full text-[#6B8099] font-medium py-2 text-[13px] text-center"
                          >
                            Skip this medicine
                          </button>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <button
                    key={med.idx}
                    data-testid={`card-medicine-${med.idx}`}
                    onClick={() => handleCardTap(med.idx, med.confident)}
                    className={`w-full bg-white border border-gray-100 border-l-[3px] rounded-[12px] p-4 flex items-center justify-between text-left ${
                      med.confident ? 'border-l-[#1B4332]' : 'border-l-[#D97706]'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-[#1B4332] font-bold text-[15px] mb-0.5">{state.editValue}</div>
                      <div className="text-[#6B8099] text-[13px] font-medium">{med.generic}</div>
                      {!med.confident && (
                        <div className="text-[#92400E] text-[11px] mt-1">
                          Couldn't read clearly — please verify
                        </div>
                      )}
                    </div>
                    {med.confident ? (
                      <ChevronRight className="text-[#1B4332] w-5 h-5 opacity-50 shrink-0 ml-2" />
                    ) : (
                      <Pencil className="text-[#D97706] w-4 h-4 shrink-0 ml-2" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
