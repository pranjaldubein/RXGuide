import { PrecautionResult } from '../hooks/usePrecautions';

interface PrecautionBannerProps {
  precautions: PrecautionResult[];
}

export function PrecautionBanner({ precautions }: PrecautionBannerProps) {
  if (precautions.length === 0) return null;

  return (
    <div className="space-y-2">
      {precautions.map((p, i) => (
        <div
          key={i}
          className="rounded-[8px] p-[10px_12px] border"
          style={{
            background: '#FFFBEB',
            borderColor: '#FDE68A',
          }}
        >
          <div className="flex items-center gap-1.5 mb-1">
            <span style={{ fontSize: 14 }}>⚠️</span>
            <span className="text-[13px] font-medium text-[#92400E]">For your profile</span>
          </div>
          <p className="text-[12px] text-[#92400E] leading-[1.5]">{p.text}</p>
          <p className="text-[12px] text-[#1B4332] mt-1.5">
            Discuss with your doctor or pharmacist →
          </p>
        </div>
      ))}
    </div>
  );
}
