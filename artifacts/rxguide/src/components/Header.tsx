import { Pill } from "lucide-react";
import { useProfile } from "../context/ProfileContext";

interface HeaderProps {
  onHome: () => void;
  onLoginClick: () => void;
  onProfileClick: () => void;
}

export function Header({ onHome, onLoginClick, onProfileClick }: HeaderProps) {
  const { profile } = useProfile();
  const initials = profile.phone ? profile.phone.slice(-2) : '??';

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

      {profile.isLoggedIn ? (
        <button
          onClick={onProfileClick}
          className="flex items-center justify-center rounded-full w-9 h-9 text-white text-[14px] font-semibold shrink-0"
          style={{ background: '#2D6A4F', animation: 'rxFadeIn 200ms ease' }}
          title="My profile"
        >
          {initials}
        </button>
      ) : (
        <button
          onClick={onLoginClick}
          className="flex items-center gap-1.5 text-white text-[13px] shrink-0 py-1.5 px-2.5 rounded-[8px] hover:bg-white/10 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          Login
        </button>
      )}

      <style>{`@keyframes rxFadeIn { from { opacity:0 } to { opacity:1 } }`}</style>
    </header>
  );
}
