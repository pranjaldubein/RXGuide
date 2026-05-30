import { useState, useEffect } from 'react';
import { UserProfile } from '../context/ProfileContext';
import { precautionRules, conditionCautions } from '../data/precautionRules';

export interface PrecautionResult {
  medicineName: string;
  conditionName: string;
  text: string;
  source: 'local' | 'gemini';
  mode: 'condition' | 'medicine';
}

function runLocalMedicineRules(profile: UserProfile): PrecautionResult[] {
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
          mode: 'medicine',
        });
      }
    }
  }
  return results;
}

function runLocalConditionCautions(profile: UserProfile): PrecautionResult[] {
  return conditionCautions
    .filter((caution) =>
      profile.conditions.some((c) =>
        c.toLowerCase().includes(caution.condition.toLowerCase())
      )
    )
    .map((caution) => ({
      medicineName: '',
      conditionName: caution.condition,
      text: caution.text,
      source: 'local' as const,
      mode: 'condition' as const,
    }));
}

function selectMode(
  profile: UserProfile,
  medicineResults: PrecautionResult[],
  conditionResults: PrecautionResult[]
): PrecautionResult[] {
  if (profile.medicines.length === 0) return conditionResults;
  if (medicineResults.length > 0) return medicineResults;
  return conditionResults;
}

async function runGemini(profile: UserProfile): Promise<PrecautionResult[]> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) throw new Error('No Gemini API key');

  const hasMedicines = profile.medicines.length > 0;
  const medicineList = hasMedicines
    ? profile.medicines.map((m) => m.genericName).join(', ')
    : '';

  const prompt = `You are a clinical pharmacist assistant. A patient has the following health conditions: ${profile.conditions.join(', ')}.
${hasMedicines ? `They are taking these medicines: ${medicineList}.` : 'They have not saved any medicines yet.'}

Return ONLY a JSON array. No preamble. No markdown. No code fences.

${hasMedicines ? `For each medicine×condition pair where a genuine precaution exists, include:
{"mode":"medicine","medicineName":"<brand or generic>","conditionName":"<condition keyword>","text":"<plain English caution, max 2 sentences>"}` : ''}

For each condition where a general OTC caution applies (e.g. avoiding certain supplements or common OTC medicines), include:
{"mode":"condition","medicineName":"","conditionName":"<condition keyword>","text":"<plain English caution, max 2 sentences>"}

Rules:
- Plain English only. No clinical jargon.
- Never say "safe" or "unsafe". Use phrases like "a precaution exists" or "worth discussing with your doctor".
- Maximum 2 sentences per item.
- Only return genuinely relevant cautions. Empty array [] if none apply.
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
  const parsed = JSON.parse(text.replace(/```json|```/g, '').trim()) as Array<{
    mode: string;
    medicineName: string;
    conditionName: string;
    text: string;
  }>;
  return parsed.map((r) => ({
    medicineName: r.medicineName ?? '',
    conditionName: r.conditionName ?? '',
    text: r.text ?? '',
    source: 'gemini' as const,
    mode: r.mode === 'medicine' ? 'medicine' : ('condition' as const),
  }));
}

export function usePrecautions(profile: UserProfile): PrecautionResult[] {
  const [results, setResults] = useState<PrecautionResult[]>([]);

  useEffect(() => {
    if (!profile.isLoggedIn || profile.conditions.length === 0) {
      setResults([]);
      return;
    }

    const engine = import.meta.env.VITE_PRECAUTION_ENGINE;

    if (engine === 'gemini') {
      runGemini(profile)
        .then((geminiResults) => {
          const medResults = geminiResults.filter((r) => r.mode === 'medicine');
          const condResults = geminiResults.filter((r) => r.mode === 'condition');
          setResults(selectMode(profile, medResults, condResults));
        })
        .catch(() => {
          const medResults = runLocalMedicineRules(profile);
          const condResults = runLocalConditionCautions(profile);
          setResults(selectMode(profile, medResults, condResults));
        });
    } else {
      const medResults = runLocalMedicineRules(profile);
      const condResults = runLocalConditionCautions(profile);
      setResults(selectMode(profile, medResults, condResults));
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
      mode: 'medicine' as const,
    }));
}

async function runGeminiForMedicine(
  profile: UserProfile,
  genericName: string
): Promise<PrecautionResult[]> {
  const singleMedicineProfile = {
    ...profile,
    medicines: [{ brandName: genericName, genericName, indication: '' }],
  };
  const results = await runGemini(singleMedicineProfile);
  return results.filter((r) => r.mode === 'medicine');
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
