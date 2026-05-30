import { ChevronLeft, ChevronRight, Upload } from "lucide-react";
import { useState } from "react";

interface PrescriptionUploadProps {
  onBack: () => void;
  onMedicineSelect: () => void;
}

export function PrescriptionUpload({ onBack, onMedicineSelect }: PrescriptionUploadProps) {
  const [extracted, setExtracted] = useState(false);

  const mockMedicines = [
    { brand: "Crocin 500mg", generic: "Paracetamol", category: "Analgesic" },
    { brand: "Metformin 500mg", generic: "Metformin", category: "Antidiabetic" },
    { brand: "Omeprazole 20mg", generic: "Omeprazole", category: "Antacid" },
  ];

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
            onClick={() => setExtracted(true)}
            className="w-full bg-[#1D6FE8] text-white font-medium py-3.5 rounded-[12px] flex items-center justify-center"
          >
            Extract medicines from prescription
          </button>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#F0FDF4] text-[#14532D] px-3 py-1 rounded-full text-sm font-medium">
                OCR Confidence: High
              </span>
              <span className="text-[#6B8099] text-sm font-medium">3 medicines detected</span>
            </div>

            <div className="space-y-3">
              {mockMedicines.map((med, index) => (
                <button
                  key={index}
                  data-testid={`card-medicine-${index}`}
                  onClick={onMedicineSelect}
                  className="w-full bg-white border border-gray-100 border-l-[3px] border-l-[#1B4332] rounded-[12px] p-4 flex items-center justify-between text-left"
                >
                  <div>
                    <div className="text-[#1B4332] font-bold text-[15px] mb-0.5">{med.brand}</div>
                    <div className="text-[#6B8099] text-[13px] font-medium">{med.generic}</div>
                  </div>
                  <ChevronRight className="text-[#1B4332] w-5 h-5 opacity-50" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
