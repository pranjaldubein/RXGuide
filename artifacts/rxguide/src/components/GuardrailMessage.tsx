import { AlertTriangle, MapPin, Search } from "lucide-react";

interface GuardrailMessageProps {
  onFindKendra: () => void;
  onSearchByName: () => void;
}

export function GuardrailMessage({ onFindKendra, onSearchByName }: GuardrailMessageProps) {
  return (
    <div className="bg-[#FFFBEB] border-[1.5px] border-[#FDE68A] rounded-[12px] p-4 mt-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="text-[#D97706] w-6 h-6 shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-[#92400E] font-medium text-[15px] leading-snug mb-4">
            RxGuide can't recommend medicines for symptoms. Please consult a doctor or visit your nearest Jan Aushadhi Kendra where a pharmacist can help.
          </p>
          <button
            onClick={onFindKendra}
            className="w-full bg-[#1B4332] text-white font-medium py-3 rounded-[12px] flex items-center justify-center gap-2 mb-2"
          >
            <MapPin className="w-5 h-5" />
            Find nearest Kendra
          </button>
          <button
            onClick={onSearchByName}
            className="w-full border-[1.5px] border-[#1D6FE8] text-[#1D6FE8] font-medium py-3 rounded-[12px] flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            Search by medicine name instead
          </button>
        </div>
      </div>
    </div>
  );
}
