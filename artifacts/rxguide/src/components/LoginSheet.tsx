import { useState, useRef, useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import { useProfile, SavedMedicine, MedicineReaction } from '../context/ProfileContext';
import { searchMedicines, MedicineEntry } from '../data/medicineList';

interface LoginSheetProps {
  open: boolean;
  onClose: () => void;
  initialStep?: number;
}

type Step = 1 | 2 | 3 | 4 | 5;

const DEMO_OTP = '123456';

const COMMON_CONDITIONS = [
  'Sugar / Diabetes',
  'BP / Blood pressure',
  'Thyroid',
  'Heart condition',
  'Asthma',
  'Arthritis',
];

const ORGAN_CONDITIONS = [
  'Kidney stones',
  'Kidney disease',
  'Hep B / Liver',
  'Fatty liver',
];

const REACTION_TYPES = ['Rash / itching', 'Swelling', 'Breathing issue', 'Vomiting', 'Other'];

/* ── Sheet wrapper ── */
function BottomSheet({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      return;
    }
    setVisible(false);
    const t = setTimeout(() => setMounted(false), 300);
    return () => clearTimeout(t);
  }, [open]);

  if (!mounted) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ maxWidth: '100vw' }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black transition-opacity duration-[250ms]"
        style={{ opacity: visible ? 0.45 : 0 }}
        onClick={onClose}
      />
      {/* Sheet */}
      <div
        className="relative w-full max-w-[480px] bg-white rounded-t-[20px] px-5 pb-8 pt-4 transition-transform duration-[280ms] ease-out"
        style={{ transform: visible ? 'translateY(0)' : 'translateY(100%)', maxHeight: '92vh', overflowY: 'auto' }}
      >
        {/* drag handle */}
        <div className="flex justify-center mb-4">
          <div className="w-8 h-1 rounded-full bg-[#E5E7EB]" />
        </div>
        {children}
      </div>
    </div>
  );
}

/* ── Step dots ── */
function StepDots({ current }: { current: 1 | 2 | 3 }) {
  return (
    <div className="flex gap-2 justify-center mb-4">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className="w-2 h-2 rounded-full transition-colors duration-150"
          style={{ background: n === current ? '#1B4332' : '#D1D5DB' }}
        />
      ))}
    </div>
  );
}

/* ── Chip ── */
function Chip({
  label,
  selected,
  variant = 'common',
  onClick,
}: {
  label: string;
  selected: boolean;
  variant?: 'common' | 'organ' | 'neutral';
  onClick: () => void;
}) {
  let bg = 'white';
  let border = '#D1D5DB';
  let color = '#111827';
  if (selected) {
    if (variant === 'common') { bg = '#F0FDF4'; border = '#BBF7D0'; color = '#14532D'; }
    else if (variant === 'organ') { bg = '#FFFBEB'; border = '#FDE68A'; color = '#92400E'; }
    else { bg = '#EFF6FF'; border = '#BFDBFE'; color = '#1E40AF'; }
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-[20px] px-3 py-1.5 text-[13px] border transition-colors duration-150"
      style={{ background: bg, borderColor: border, color }}
    >
      {label}
    </button>
  );
}

/* ─────────────────────────────── SHEET 1 — Phone ─────────────────────────────── */
function PhoneSheet({
  onSendOTP,
  onClose,
}: {
  onSendOTP: (phone: string) => void;
  onClose: () => void;
}) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSend = () => {
    if (phone.trim().length !== 10 || !/^\d{10}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    onSendOTP(phone.trim());
  };

  return (
    <>
      <h2 className="text-[18px] font-semibold text-[#111827] mb-6">Login to RxGuide</h2>

      <div className="mb-4">
        <label className="block text-[13px] text-[#374151] font-medium mb-1.5">Mobile number</label>
        <div className="flex gap-2">
          <div
            className="w-14 flex items-center justify-center border rounded-[8px] text-[14px] text-[#6B8099] bg-[#F9FAFB] shrink-0"
            style={{ border: '0.5px solid #D1D5DB', padding: '10px 0' }}
          >
            +91
          </div>
          <input
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, ''));
              if (error) setError('');
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Enter 10-digit number"
            autoFocus
            className="flex-1 text-[14px] rounded-[8px] px-3 focus:outline-none"
            style={{ border: `0.5px solid ${error ? '#991B1B' : '#D1D5DB'}`, padding: '10px 12px' }}
          />
        </div>
        {error && <p className="text-[12px] mt-1.5" style={{ color: '#991B1B' }}>{error}</p>}
      </div>

      <button
        onClick={handleSend}
        className="w-full text-white text-[14px] font-medium py-[11px] rounded-[20px] mt-2"
        style={{ background: '#1B4332' }}
      >
        Send OTP
      </button>

      <p className="text-[12px] text-[#6B8099] text-center mt-3">No account needed — we create one for you</p>

      <button onClick={onClose} className="w-full text-[13px] text-[#6B8099] mt-4 py-2 text-center">
        Cancel
      </button>
    </>
  );
}

/* ─────────────────────────────── SHEET 2 — OTP ─────────────────────────────── */
function OTPSheet({
  phone,
  onVerified,
  onBack,
}: {
  phone: string;
  onVerified: () => void;
  onBack: () => void;
}) {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(42);
  const [canResend, setCanResend] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    refs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (countdown <= 0) { setCanResend(true); return; }
    const t = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [countdown]);

  const verify = useCallback(
    (d: string[]) => {
      const code = d.join('');
      if (code === DEMO_OTP) {
        setError('');
        onVerified();
      } else {
        setError('Incorrect OTP. Demo mode: use 123456');
      }
    },
    [onVerified]
  );

  const handleChange = (idx: number, val: string) => {
    const ch = val.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[idx] = ch;
    setDigits(next);
    if (error) setError('');
    if (ch && idx < 5) {
      refs.current[idx + 1]?.focus();
    }
    if (next.every((d) => d)) verify(next);
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  const handleResend = () => {
    setDigits(['', '', '', '', '', '']);
    setError('');
    setCountdown(42);
    setCanResend(false);
    refs.current[0]?.focus();
  };

  return (
    <>
      <h2 className="text-[18px] font-semibold text-[#111827] mb-2">Verify OTP</h2>
      <p className="text-[13px] text-[#6B8099] mb-5">OTP sent to +91 {phone}</p>

      {/* Demo banner */}
      <div className="mb-4 rounded-[8px] px-3 py-2 text-[12px] text-[#1E40AF] bg-[#EFF6FF] border border-[#BFDBFE]">
        Demo mode: use OTP <strong>123456</strong>
      </div>

      <div className="flex gap-2 justify-between mb-4">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            type="tel"
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className="text-center text-[20px] font-medium focus:outline-none rounded-[8px] transition-colors"
            style={{
              width: 44,
              height: 48,
              border: `0.5px solid ${d ? '#1B4332' : '#D1D5DB'}`,
            }}
          />
        ))}
      </div>

      {error && <p className="text-[12px] mb-3" style={{ color: '#991B1B' }}>{error}</p>}

      <div className="text-center mb-4">
        {canResend ? (
          <button onClick={handleResend} className="text-[12px] font-medium" style={{ color: '#1B4332' }}>
            Resend OTP
          </button>
        ) : (
          <span className="text-[12px] text-[#6B8099]">
            Resend OTP in 0:{String(countdown).padStart(2, '0')}
          </span>
        )}
      </div>

      <button
        onClick={() => verify(digits)}
        className="w-full text-white text-[14px] font-medium py-[11px] rounded-[20px]"
        style={{ background: '#1B4332' }}
      >
        Verify &amp; continue
      </button>

      <button onClick={onBack} className="w-full text-[13px] text-[#6B8099] mt-3 py-2 text-center">
        ← Change number
      </button>
    </>
  );
}

/* ─────────────────────────────── SHEET 3 — Conditions ─────────────────────────────── */
function ConditionsSheet({
  initial,
  onContinue,
  onSkip,
}: {
  initial: string[];
  onContinue: (conditions: string[]) => void;
  onSkip: () => void;
}) {
  const [selected, setSelected] = useState<string[]>(initial);
  const [custom, setCustom] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  const toggle = (c: string) =>
    setSelected((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const addCustom = () => {
    if (custom.trim()) {
      toggle(custom.trim());
      setCustom('');
      setShowCustom(false);
    }
  };

  return (
    <>
      <StepDots current={1} />
      <h2 className="text-[17px] font-medium text-[#111827] mb-1">Any health conditions?</h2>
      <p className="text-[13px] text-[#6B8099] mb-4 leading-snug">
        Select all that apply. Helps us show relevant precautions — not medical advice.
      </p>

      <div className="mb-3">
        <p className="text-[13px] text-[#6B8099] mb-2">Common conditions</p>
        <div className="flex flex-wrap gap-2">
          {COMMON_CONDITIONS.map((c) => (
            <Chip key={c} label={c} selected={selected.includes(c)} variant="common" onClick={() => toggle(c)} />
          ))}
        </div>
      </div>

      <div className="mb-3">
        <p className="text-[13px] text-[#6B8099] mb-2">Organ-related</p>
        <div className="flex flex-wrap gap-2">
          {ORGAN_CONDITIONS.map((c) => (
            <Chip key={c} label={c} selected={selected.includes(c)} variant="organ" onClick={() => toggle(c)} />
          ))}
        </div>
      </div>

      {showCustom ? (
        <div className="flex gap-2 mb-3">
          <input
            autoFocus
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCustom()}
            placeholder="Type condition name..."
            className="flex-1 border border-[#D1D5DB] rounded-[8px] px-3 py-2 text-[13px] focus:outline-none"
          />
          <button
            onClick={addCustom}
            className="bg-[#1B4332] text-white px-3 rounded-[8px] text-[13px] font-medium"
          >
            Add
          </button>
        </div>
      ) : (
        <button
          onClick={() => setShowCustom(true)}
          className="text-[13px] mb-3 flex items-center gap-1"
          style={{ color: '#1B4332' }}
        >
          <span>+</span> Add a condition not listed
        </button>
      )}

      <div
        className="rounded-[8px] p-[10px_12px] mb-5 text-[12px] leading-snug"
        style={{ background: '#EFF6FF', border: '0.5px solid #BFDBFE', color: '#1E40AF' }}
      >
        ℹ️ These are self-reported. RxGuide uses this only to highlight existing drug warnings — not to diagnose or advise.
      </div>

      <button
        onClick={() => onContinue(selected)}
        className="w-full text-white text-[14px] font-medium py-[11px] rounded-[20px] mb-2"
        style={{ background: '#1B4332' }}
      >
        Continue
      </button>
      <button
        onClick={onSkip}
        className="w-full text-[14px] font-medium py-[11px] rounded-[20px] border"
        style={{ borderColor: '#1B4332', color: '#1B4332' }}
      >
        Skip for now
      </button>
    </>
  );
}

/* ─────────────────────────────── SHEET 4 — Reactions ─────────────────────────────── */
function ReactionsSheet({
  initial,
  onContinue,
  onSkip,
}: {
  initial: MedicineReaction[];
  onContinue: (reactions: MedicineReaction[]) => void;
  onSkip: () => void;
}) {
  const [reactions, setReactions] = useState<MedicineReaction[]>(initial);
  const [medicineName, setMedicineName] = useState('');
  const [reactionType, setReactionType] = useState('');

  const addReaction = () => {
    if (!medicineName.trim() || !reactionType) return;
    setReactions((prev) => [...prev, { medicineName: medicineName.trim(), reactionType }]);
    setMedicineName('');
    setReactionType('');
  };

  const removeReaction = (i: number) => setReactions((prev) => prev.filter((_, idx) => idx !== i));

  return (
    <>
      <StepDots current={2} />
      <h2 className="text-[17px] font-medium text-[#111827] mb-1">Ever had a bad reaction?</h2>
      <p className="text-[13px] text-[#6B8099] mb-4 leading-snug">
        Rash, swelling, difficulty breathing after taking a medicine? Add it here.
      </p>

      {reactions.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {reactions.map((r, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 bg-[#FEE2E2] text-[#991B1B] rounded-[20px] px-3 py-1 text-[12px]"
            >
              <span>{r.medicineName} · {r.reactionType}</span>
              <button onClick={() => removeReaction(i)} className="ml-0.5 opacity-60 hover:opacity-100">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <input
        value={medicineName}
        onChange={(e) => setMedicineName(e.target.value)}
        placeholder="e.g. Penicillin, Aspirin..."
        className="w-full border border-[#D1D5DB] rounded-[8px] px-3 py-2.5 text-[14px] mb-3 focus:outline-none"
      />

      <div className="flex flex-wrap gap-2 mb-3">
        {REACTION_TYPES.map((rt) => (
          <Chip
            key={rt}
            label={rt}
            selected={reactionType === rt}
            variant="neutral"
            onClick={() => setReactionType(reactionType === rt ? '' : rt)}
          />
        ))}
      </div>

      <button
        onClick={addReaction}
        className="w-full text-[14px] font-medium py-2.5 rounded-[20px] border mb-4"
        style={{ borderColor: '#1B4332', color: '#1B4332' }}
      >
        Add reaction
      </button>

      <div className="border-t border-gray-100 my-3" />
      <p className="text-[13px] text-[#6B8099] text-center mb-4">Nothing to add right now</p>

      <button
        onClick={() => onContinue(reactions)}
        className="w-full text-white text-[14px] font-medium py-[11px] rounded-[20px] mb-2"
        style={{ background: '#1B4332' }}
      >
        Continue
      </button>
      <button
        onClick={onSkip}
        className="w-full text-[14px] font-medium py-[11px] rounded-[20px] border"
        style={{ borderColor: '#1B4332', color: '#1B4332' }}
      >
        Skip
      </button>
    </>
  );
}

/* ─────────────────────────────── SHEET 5 — Medicines ─────────────────────────────── */
function MedicinesSheet({
  initial,
  onSave,
}: {
  initial: SavedMedicine[];
  onSave: (medicines: SavedMedicine[]) => void;
}) {
  const [medicines, setMedicines] = useState<SavedMedicine[]>(initial);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MedicineEntry[]>([]);

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    setSearchResults(q.trim() ? searchMedicines(q) : []);
  };

  const addMedicine = (entry: MedicineEntry) => {
    if (!medicines.some((m) => m.brandName === entry.brandName)) {
      setMedicines((prev) => [
        ...prev,
        {
          brandName: entry.brandName,
          genericName: entry.genericName,
          indication: entry.indication,
          janAushadhiAlternative: entry.janAushadhiAlternative,
        },
      ]);
    }
    setSearchQuery('');
    setSearchResults([]);
  };

  const removeMedicine = (i: number) => setMedicines((prev) => prev.filter((_, idx) => idx !== i));

  return (
    <>
      <StepDots current={3} />
      <h2 className="text-[17px] font-medium text-[#111827] mb-1">Medicines you take regularly</h2>
      <p className="text-[13px] text-[#6B8099] mb-4 leading-snug">
        We'll find Jan Aushadhi generics for each.
      </p>

      <div className="relative mb-2">
        <input
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search medicine name..."
          className="w-full border border-[#D1D5DB] rounded-[8px] pl-3 pr-4 py-2.5 text-[14px] mb-0 focus:outline-none"
        />
        {searchResults.length > 0 && (
          <div className="absolute left-0 right-0 top-full bg-white border border-[#D1D5DB] rounded-[8px] mt-1 z-10 overflow-hidden shadow-sm">
            {searchResults.slice(0, 5).map((r) => (
              <button
                key={r.brandName}
                onClick={() => addMedicine(r)}
                className="w-full text-left px-3 py-2.5 border-b border-gray-50 last:border-0 hover:bg-[#F9FAFB]"
              >
                <div className="text-[14px] font-medium text-[#1B4332]">{r.brandName}</div>
                <div className="text-[12px] text-[#6B8099]">{r.genericName} · {r.indication}</div>
              </button>
            ))}
          </div>
        )}
      </div>

      {medicines.length > 0 && (
        <div className="space-y-2 mt-3 mb-4">
          {medicines.map((m, i) => (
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
              <button onClick={() => removeMedicine(i)} className="text-[#6B8099] hover:text-[#1B4332] shrink-0 ml-1">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={() => onSave(medicines)}
        className="w-full text-white text-[14px] font-medium py-[11px] rounded-[20px] mt-2"
        style={{ background: '#1B4332' }}
      >
        Save &amp; go to my profile
      </button>
    </>
  );
}

/* ─────────────────────────────── Toast ─────────────────────────────── */
let toastTimeout: ReturnType<typeof setTimeout>;
export function showToast(msg: string) {
  const existing = document.getElementById('rxguide-toast');
  if (existing) existing.remove();
  clearTimeout(toastTimeout);

  const el = document.createElement('div');
  el.id = 'rxguide-toast';
  el.textContent = msg;
  el.style.cssText = `
    position: fixed; bottom: 80px; left: 50%; transform: translateX(-50%) translateY(20px);
    background: #1B4332; color: white; padding: 10px 20px; border-radius: 20px;
    font-size: 14px; font-family: 'DM Sans', sans-serif; z-index: 9999;
    opacity: 0; transition: opacity 250ms, transform 250ms;
    white-space: nowrap; max-width: 90vw;
  `;
  document.body.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    el.style.opacity = '1';
    el.style.transform = 'translateX(-50%) translateY(0)';
  }));
  toastTimeout = setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => el.remove(), 300);
  }, 2500);
}

/* ─────────────────────────────── Main orchestrator ─────────────────────────────── */
export function LoginSheet({ open, onClose, initialStep = 1 }: LoginSheetProps) {
  const { profile, updateProfile } = useProfile();
  const [step, setStep] = useState<Step>(initialStep as Step);
  const [phone, setPhone] = useState('');
  const [tempConditions, setTempConditions] = useState<string[]>(profile.conditions);
  const [tempReactions, setTempReactions] = useState<MedicineReaction[]>(profile.reactions);
  const isReturningUser = useRef(false);

  useEffect(() => {
    if (open) {
      setStep(initialStep as Step);
      setTempConditions(profile.conditions);
      setTempReactions(profile.reactions);
      isReturningUser.current = Boolean(profile.phone);
    }
  }, [open, initialStep]);

  const handleOTPVerified = () => {
    updateProfile({ phone, isLoggedIn: true });
    if (isReturningUser.current) {
      onClose();
    } else {
      setStep(3);
    }
  };

  const handleConditionsContinue = (conditions: string[]) => {
    setTempConditions(conditions);
    updateProfile({ conditions });
    setStep(4);
  };

  const handleReactionsContinue = (reactions: MedicineReaction[]) => {
    setTempReactions(reactions);
    updateProfile({ reactions });
    setStep(5);
  };

  const handleSaveMedicines = (medicines: SavedMedicine[]) => {
    updateProfile({ medicines });
    onClose();
    showToast('Profile saved ✓');
  };

  return (
    <BottomSheet open={open} onClose={onClose}>
      {step === 1 && (
        <PhoneSheet
          onSendOTP={(p) => { setPhone(p); setStep(2); }}
          onClose={onClose}
        />
      )}
      {step === 2 && (
        <OTPSheet
          phone={phone}
          onVerified={handleOTPVerified}
          onBack={() => setStep(1)}
        />
      )}
      {step === 3 && (
        <ConditionsSheet
          initial={tempConditions}
          onContinue={handleConditionsContinue}
          onSkip={() => setStep(4)}
        />
      )}
      {step === 4 && (
        <ReactionsSheet
          initial={tempReactions}
          onContinue={handleReactionsContinue}
          onSkip={() => setStep(5)}
        />
      )}
      {step === 5 && (
        <MedicinesSheet
          initial={profile.medicines}
          onSave={handleSaveMedicines}
        />
      )}
    </BottomSheet>
  );
}
