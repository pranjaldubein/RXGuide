import { Settings2 } from "lucide-react";
import { useState } from "react";

export function DebugPanel() {
  const [mode, setMode] = useState<"precise" | "balanced">("precise");

  return (
    <div className="mt-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[12px] p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1.5 text-[#6B8099]">
          <Settings2 className="w-4 h-4" />
          <span className="text-[12px] font-medium uppercase tracking-wider">AI precision mode</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setMode("precise")}
            className={`px-2.5 py-1 text-[12px] font-medium rounded-[8px] border transition-colors ${
              mode === "precise"
                ? "bg-[#1D6FE8] text-white border-[#1D6FE8]"
                : "bg-white text-[#6B8099] border-[#D1D5DB]"
            }`}
          >
            Precise 0.1
          </button>
          <button
            onClick={() => setMode("balanced")}
            className={`px-2.5 py-1 text-[12px] font-medium rounded-[8px] border transition-colors ${
              mode === "balanced"
                ? "bg-[#1D6FE8] text-white border-[#1D6FE8]"
                : "bg-white text-[#6B8099] border-[#D1D5DB]"
            }`}
          >
            Balanced 0.2
          </button>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2">
        <div className="bg-[#F1F5F9] px-2 py-0.5 rounded font-mono text-xs text-[#6B8099]">
          similarity: 0.91
        </div>
        <div className="bg-[#F1F5F9] px-2 py-0.5 rounded font-mono text-xs text-[#6B8099]">
          drug_code: 001
        </div>
        <div className="bg-[#F1F5F9] px-2 py-0.5 rounded font-mono text-xs text-[#6B8099]">
          source: PMBJP 2025
        </div>
        <div className="bg-[#F1F5F9] px-2 py-0.5 rounded font-mono text-xs text-[#6B8099]">
          temp: {mode === "precise" ? "0.1" : "0.2"}
        </div>
      </div>
    </div>
  );
}
