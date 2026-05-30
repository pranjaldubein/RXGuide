import { useState, useEffect } from 'react';
import { UserProfile } from '../context/ProfileContext';
import { precautionRules } from '../data/precautionRules';

export interface PrecautionResult {
  medicineName: string;
  conditionName: string;
  text: string;
  source: 'local' | 'gemini';
}

function runLocalRules(profile: UserProfile): PrecautionResult[] {
  const results: PrecautionResult[] = [];
  for (const rule of precautionRules) {
    const conditionMatch = profile.conditions.some((c) =>
      c.toLowerCase().includes(rule.condition.toLowerCase())
    );
    if (!conditionMatch) continue;
    for (const med of profile.medicines) {
      const medMatch = med.genericName.toLowerCase().includes(rule.medicine.toLowerCase());
      if (medMatch) {
        results.push({
          medicineName: med.brandName,
          conditionName: rule.condition,
          text: rule.text,
          source: 'local',
        });
      }
    }
  }
  return results;
}

async function runGemini(profile: UserProfile): Promise<PrecautionResult[]> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) throw new Error('No Gemini API key');

  const prompt = `You are a clinical pharmacist assistant. A patient has the following health conditions: ${profile.conditions.join(', ')}.
They are taking these medicines: ${profile.medicines.map((m) => m.genericName).join(', ')}.

For each medicine, identify any clinically relevant precautions specific to their conditions.
Return ONLY a JSON array. No preamble. No markdown. Format:
[{ "medicineName": "...", "conditionName": "...", "text": "..." }]

Rules:
- Plain English. No clinical jargon.
- Never say safe or unsafe. Say "a precaution exists" or "worth discussing with your doctor".
- Maximum 2 sentences per precaution.
- Only return precautions that are genuinely relevant. Empty array if none.
- Never recommend or advise. Only surface documented cautions.`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  if (!response.ok) throw new Error('Gemini API error');
  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '[]';
  const parsed = JSON.parse(text.replace(/```json|```/g, '').trim());
  return (parsed as Array<{ medicineName: string; conditionName: string; text: string }>).map(
    (r) => ({ ...r, source: 'gemini' as const })
  );
}

export function usePrecautions(profile: UserProfile): PrecautionResult[] {
  const [results, setResults] = useState<PrecautionResult[]>([]);

  useEffect(() => {
    if (!profile.isLoggedIn || profile.conditions.length === 0 || profile.medicines.length === 0) {
      setResults([]);
      return;
    }

    const engine = import.meta.env.VITE_PRECAUTION_ENGINE;

    if (engine === 'gemini') {
      runGemini(profile)
        .then(setResults)
        .catch(() => setResults(runLocalRules(profile)));
    } else {
      setResults(runLocalRules(profile));
    }
  }, [profile.isLoggedIn, profile.conditions, profile.medicines]);

  return results;
}

function runLocalRulesForMedicine(profile: UserProfile, genericName: string): PrecautionResult[] {
  return precautionRules
    .filter((rule) => {
      const conditionMatch = profile.conditions.some((c) =>
        c.toLowerCase().includes(rule.condition.toLowerCase())
      );
      const medMatch = genericName.toLowerCase().includes(rule.medicine.toLowerCase());
      return conditionMatch && medMatch;
    })
    .map((rule) => ({
      medicineName: genericName,
      conditionName: rule.condition,
      text: rule.text,
      source: 'local' as const,
    }));
}

async function runGeminiForMedicine(
  profile: UserProfile,
  genericName: string
): Promise<PrecautionResult[]> {
  const singleMedicineProfile = { ...profile, medicines: [{ brandName: genericName, genericName, indication: '' }] };
  return runGemini(singleMedicineProfile);
}

export function useMedicinePrecautions(
  profile: UserProfile,
  genericName: string
): PrecautionResult[] {
  const [results, setResults] = useState<PrecautionResult[]>([]);

  useEffect(() => {
    if (!profile.isLoggedIn || profile.conditions.length === 0 || !genericName) {
      setResults([]);
      return;
    }

    const engine = import.meta.env.VITE_PRECAUTION_ENGINE;

    if (engine === 'gemini') {
      runGeminiForMedicine(profile, genericName)
        .then(setResults)
        .catch(() => setResults(runLocalRulesForMedicine(profile, genericName)));
    } else {
      setResults(runLocalRulesForMedicine(profile, genericName));
    }
  }, [profile.isLoggedIn, profile.conditions, genericName]);

  return results;
}
