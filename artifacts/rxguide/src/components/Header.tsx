import { Pill } from "lucide-react";

interface HeaderProps {
  onHome: () => void;
}

export function Header({ onHome }: HeaderProps) {
  return (
    <header className="bg-[#1B4332] px-4 py-4 flex items-center justify-between">
      <button onClick={onHome} className="flex items-start flex-col text-left">
        <div className="flex items-center gap-2">
          <Pill className="text-[#1D6FE8] w-6 h-6" />
          <span className="text-white text-[20px] font-bold tracking-tight">RxGuide</span>
        </div>
        <span className="text-[#6EE7B7] text-[12px] font-medium tracking-wide pl-8">
          Jan Aushadhi partner
        </span>
      </button>
    </header>
  );
}
