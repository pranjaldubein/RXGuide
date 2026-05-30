import { Pill } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  onHome: () => void;
}

export function Header({ onHome }: HeaderProps) {
  const [lang, setLang] = useState<"EN" | "HI">("EN");

  return (
    <header className="bg-[#1B4332] px-4 py-4 sticky top-0 z-50 flex items-center justify-between">
      <button onClick={onHome} className="flex items-start flex-col text-left">
        <div className="flex items-center gap-2">
          <Pill className="text-[#1D6FE8] w-6 h-6" />
          <span className="text-white text-[20px] font-bold tracking-tight">RxGuide</span>
        </div>
        <span className="text-[#6EE7B7] text-[12px] font-medium tracking-wide pl-8">
          Jan Aushadhi partner
        </span>
      </button>
      
      <div className="flex items-center gap-2">
        <button 
          onClick={() => setLang("EN")}
          className={`px-3 py-1 text-sm font-medium rounded-[8px] transition-colors ${
            lang === "EN" 
              ? "bg-[#1D6FE8] text-white border border-[#1D6FE8]" 
              : "bg-transparent text-white border border-white"
          }`}
        >
          EN
        </button>
        <button 
          onClick={() => setLang("HI")}
          className={`px-3 py-1 text-sm font-medium rounded-[8px] transition-colors ${
            lang === "HI" 
              ? "bg-[#1D6FE8] text-white border border-[#1D6FE8]" 
              : "bg-transparent text-white border border-white"
          }`}
        >
          हिंदी
        </button>
      </div>
    </header>
  );
}
