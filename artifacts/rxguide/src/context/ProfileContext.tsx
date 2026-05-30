import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export interface SavedMedicine {
  brandName: string;
  genericName: string;
  indication: string;
  janAushadhiAlternative?: {
    name: string;
    brandedPrice: number;
    genericPrice: number;
  };
}

export interface MedicineReaction {
  medicineName: string;
  reactionType: string;
}

export interface UserProfile {
  phone: string;
  conditions: string[];
  medicines: SavedMedicine[];
  reactions: MedicineReaction[];
  isLoggedIn: boolean;
}

const defaultProfile: UserProfile = {
  phone: '',
  conditions: [],
  medicines: [],
  reactions: [],
  isLoggedIn: false,
};

const STORAGE_KEY = 'rxguide_profile';

function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaultProfile, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return defaultProfile;
}

function saveProfile(profile: UserProfile) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore
  }
}

interface ProfileContextValue {
  profile: UserProfile;
  updateProfile: (update: Partial<UserProfile>) => void;
  logout: () => void;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(loadProfile);

  const updateProfile = useCallback((update: Partial<UserProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...update };
      saveProfile(next);
      return next;
    });
  }, []);

  const logout = useCallback(() => {
    const cleared = { ...defaultProfile };
    saveProfile(cleared);
    setProfile(cleared);
  }, []);

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  return (
    <ProfileContext.Provider value={{ profile, updateProfile, logout }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
