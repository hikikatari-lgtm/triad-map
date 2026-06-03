// 音名・度数・スタンダードチューニング

export const NOTES_SHARP = [
  "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B",
] as const;

export const NOTES_FLAT = [
  "C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B",
] as const;

// 6弦=低E2(40)、5弦=A2(45)、4弦=D3(50)、3弦=G3(55)、2弦=B3(59)、1弦=高E4(64)
export const STRING_OPEN_PITCH: Record<number, number> = {
  6: 40,
  5: 45,
  4: 50,
  3: 55,
  2: 59,
  1: 64,
};

export function noteIndex(name: string): number {
  const s = NOTES_SHARP.indexOf(name as (typeof NOTES_SHARP)[number]);
  if (s >= 0) return s;
  const f = NOTES_FLAT.indexOf(name as (typeof NOTES_FLAT)[number]);
  if (f >= 0) return f;
  return 0;
}

export function noteName(idx: number, preferFlat = false): string {
  const i = ((idx % 12) + 12) % 12;
  return preferFlat ? NOTES_FLAT[i] : NOTES_SHARP[i];
}

const FLAT_ROOTS = new Set(["F", "Bb", "Eb", "Ab", "Db", "Gb"]);
export function preferFlat(root: string): boolean {
  return FLAT_ROOTS.has(root);
}

// 12音すべて。Tim Pierce 本のページ順（C, C#/Db, D, ...）に合わせる
export const ALL_ROOTS = [
  "C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B",
] as const;

export type TriadQuality = "maj" | "min";

export const TRIAD_QUALITIES: TriadQuality[] = ["maj", "min"];

export const QUALITY_TONES: Record<TriadQuality, number[]> = {
  maj: [0, 4, 7],
  min: [0, 3, 7],
};

export const QUALITY_LABEL: Record<TriadQuality, string> = {
  maj: "メジャー",
  min: "マイナー",
};

export const QUALITY_SUFFIX: Record<TriadQuality, string> = {
  maj: "",
  min: "m",
};

// 半音差を度数表記に変換
export function intervalDegree(semitones: number): string {
  const s = ((semitones % 12) + 12) % 12;
  switch (s) {
    case 0: return "R";
    case 3: return "♭3";
    case 4: return "3";
    case 7: return "5";
    default: return String(s);
  }
}
