import { ChevronLeft } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { usePrecautions } from '../hooks/usePrecautions';

interface ProfileScreenProps {
  onBack: () => void;
  onLogout: () => void;
  onEditConditions: () => void;
  onEditReactions: () => void;
  onEditMedicines: () => void;
}

export function ProfileScreen({
  onBack,
  onLogout,
  onEditConditions,
  onEditReactions,
  onEditMedicines,
}: ProfileScreenProps) {
  const { profile, logout } = useProfile();

  const handleLogout = () => {
    logout();
    onLogout();
  };
  const precautions = usePrecautions(profile);

  return (
    <div className="bg-[#F3F4F6] min-h-[calc(100vh-72px)] flex flex-col">
      {/* Sub-header */}
      <div className="bg-white px-4 py-3 flex items-center border-b border-gray-100">
        <button
          onClick={onBack}
          className="p-1 -ml-1 text-[#1B4332] hover:bg-gray-100 rounded-full"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h2 className="ml-2 font-semibold text-[#1B4332] text-[17px]">My profile</h2>
      </div>

      <div className="flex-1 p-4 space-y-3 overflow-y-auto pb-6">

        {/* Section 1 — Health conditions */}
        <div className="bg-white rounded-[12px] p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[13px] text-[#6B8099] font-medium">Health conditions</span>
            <button onClick={onEditConditions} className="text-[13px] font-medium" style={{ color: '#1B4332' }}>
              Edit
            </button>
          </div>
          {profile.conditions.length === 0 ? (
            <p className="text-[13px] text-[#6B8099]">None added yet.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {profile.conditions.map((c) => {
                const isOrgan = ['Kidney stones', 'Kidney disease', 'Hep B / Liver', 'Fatty liver'].includes(c);
                return (
                  <span
                    key={c}
                    className="rounded-[20px] px-3 py-1 text-[13px] border"
                    style={
                      isOrgan
                        ? { background: '#FFFBEB', borderColor: '#FDE68A', color: '#92400E' }
                        : { background: '#F0FDF4', borderColor: '#BBF7D0', color: '#14532D' }
                    }
                  >
                    {c}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* Section 2 — My medicines */}
        <div className="bg-white rounded-[12px] p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[13px] text-[#6B8099] font-medium">My medicines</span>
            <button onClick={onEditMedicines} className="text-[13px] font-medium" style={{ color: '#1B4332' }}>
              Edit
            </button>
          </div>
          {profile.medicines.length === 0 ? (
            <p className="text-[13px] text-[#6B8099]">None added yet.</p>
          ) : (
            <div className="space-y-2">
              {profile.medicines.map((m, i) => (
                <div key={i} className="flex items-center gap-2 bg-[#F9FAFB] rounded-[10px] px-3 py-2.5">
                  <div className="flex-1 min-w-0">
                    <div className="text-[14px] font-medium text-[#1B4332]">{m.brandName}</div>
                    <div className="text-[12px] text-[#6B8099]">{m.genericName} · {m.indication}</div>
                    {m.janAushadhiAlternative ? (
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="bg-[#F0FDF4] text-[#14532D] text-[10px] font-medium px-2 py-0.5 rounded-[10px] border border-[#BBF7D0]">
                          Jan Aushadhi
                        </span>
                        <span className="text-[11px] text-[#14532D]">
                          ₹{m.janAushadhiAlternative.brandedPrice} → ₹{m.janAushadhiAlternative.genericPrice}/strip
                        </span>
                      </div>
                    ) : (
                      <span className="bg-[#FFFBEB] text-[#92400E] text-[10px] font-medium px-2 py-0.5 rounded-[10px] border border-[#FDE68A] mt-1 inline-block">
                        Check with doctor
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          <button
            onClick={onEditMedicines}
            className="mt-3 flex items-center gap-1 text-[13px]"
            style={{ color: '#1B4332' }}
          >
            <span>+</span> Add new medicine
          </button>
        </div>

        {/* Section 3 — Precautions (conditional) */}
        {precautions.length > 0 && (
          <div className="space-y-2">
            {precautions.map((p, i) => (
              <div
                key={i}
                className="rounded-[8px] p-[12px] border"
                style={{ background: '#FFFBEB', borderColor: '#FDE68A' }}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span>⚠️</span>
                  <span className="text-[13px] font-medium text-[#92400E]">Precaution for you</span>
                </div>
                <p className="text-[12px] text-[#92400E] leading-[1.5]">{p.text}</p>
                <p className="text-[11px] text-[#6B8099] mt-1">
                  {p.medicineName} · {p.conditionName}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Section 4 — Bad reactions */}
        <div className="bg-white rounded-[12px] p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[13px] text-[#6B8099] font-medium">Bad reactions noted</span>
            <button onClick={onEditReactions} className="text-[13px] font-medium" style={{ color: '#1B4332' }}>
              Edit
            </button>
          </div>
          {profile.reactions.length === 0 ? (
            <p className="text-[13px] text-[#6B8099]">None noted.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {profile.reactions.map((r, i) => (
                <div
                  key={i}
                  className="bg-[#FEE2E2] text-[#991B1B] rounded-[20px] px-3 py-1 text-[12px]"
                >
                  {r.medicineName} · {r.reactionType}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer privacy */}
        <div
          className="rounded-[12px] px-4 py-3 text-center text-[12px] border-t"
          style={{ background: '#F0FDF4', borderColor: '#BBF7D0', color: '#14532D' }}
        >
          🔒 Stored only on your device · never shared with anyone
        </div>

        {/* Logout */}
        <div className="text-center pb-4">
          <button
            onClick={handleLogout}
            className="text-[13px] text-[#6B8099] py-2"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}
