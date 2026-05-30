import { Search, Upload } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { GuardrailMessage } from "./GuardrailMessage";
import { HomeHero } from "./HomeHero";

interface SearchScreenProps {
  onSearch: (query: string) => void;
  onUploadClick: () => void;
  onFindKendra: () => void;
  initialQuery?: string;
  autoFocus?: boolean;
}

export function SearchScreen({ onSearch, onUploadClick, onFindKendra, initialQuery = "", autoFocus = false }: SearchScreenProps) {
  const [query, setQuery] = useState(initialQuery);
  const [showGuardrail, setShowGuardrail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, []);

  const guardrailWords = ["fever", "cold", "pain", "cough", "headache", "suggest", "recommend", "should i take"];

  const handleSearch = () => {
    if (!query.trim()) return;

    const lowerQuery = query.toLowerCase();
    const hitGuardrail = guardrailWords.some(word => lowerQuery.includes(word));

    if (hitGuardrail) {
      setShowGuardrail(true);
    } else {
      setShowGuardrail(false);
      onSearch(query);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSearchByName = () => {
    setQuery("");
    setShowGuardrail(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  return (
    <div className="space-y-0">
      <HomeHero />
      <div className="p-4 space-y-4">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="text-[#6B8099] w-5 h-5" />
        </div>
        <input
          ref={inputRef}
          data-testid="input-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full bg-white border-[1.5px] border-[#1B4332] text-[#1B4332] pl-10 pr-4 py-3.5 rounded-[12px] focus:outline-none focus:ring-0 placeholder:text-[#6B8099] text-[15px]"
          placeholder="Search medicine name (e.g. Crocin, Metformin...)"
          style={{ boxShadow: query ? '0 0 0 3px rgba(29,111,232,0.12)' : 'none' }}
        />
        <button
          data-testid="button-search"
          onClick={handleSearch}
          className="absolute inset-y-0 right-0 pr-3 flex items-center"
        >
          <div className="bg-[#1B4332] text-white px-3 py-1.5 rounded-[8px] text-sm font-medium">Search</div>
        </button>
      </div>

      {showGuardrail && (
        <GuardrailMessage
          onFindKendra={onFindKendra}
          onSearchByName={handleSearchByName}
        />
      )}

      <button
        data-testid="button-upload-prescription"
        onClick={onUploadClick}
        className="w-full bg-[#F0F4F8] border-2 border-dashed border-[#B8C8D8] rounded-[12px] py-6 flex flex-col items-center justify-center gap-3 transition-colors active:bg-[#E2E8F0]"
      >
        <Upload className="w-8 h-8 text-[#1D6FE8]" />
        <span className="text-[#1B4332] font-medium text-[15px]">Upload prescription image</span>
      </button>

      <div className="mt-3">
        <p className="text-[11px] uppercase text-[#94A3B8] tracking-wider mb-2">Common searches</p>
        <div className="flex gap-2 flex-wrap">
          {["Paracetamol", "Metformin", "Omeprazole"].map((chip) => (
            <button
              key={chip}
              data-testid={`chip-${chip.toLowerCase()}`}
              onClick={() => {
                setQuery(chip);
                setShowGuardrail(false);
                onSearch(chip);
              }}
              className="bg-[#EFF6FF] text-[#1E40AF] border border-[#BFDBFE] rounded-[20px] px-[14px] py-[5px] text-[13px] cursor-pointer"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}
