// 与えられたコード（root + quality）について、ある弦グループ上の
// すべての押弦可能な転回を、ネック全域にわたって列挙する。

import {
  STRING_OPEN_PITCH,
  QUALITY_TONES,
  noteIndex,
  type TriadQuality,
} from "@/lib/music";

export interface StringGroup {
  id: string;
  label: string;
  strings: number[]; // 低音弦→高音弦
}

// Tim Pierce 本の並び順に合わせて 1〜3 → 4〜6 へ
export const TRIAD_GROUPS: StringGroup[] = [
  { id: "1-3", label: "1〜3弦", strings: [3, 2, 1] },
  { id: "2-4", label: "2〜4弦", strings: [4, 3, 2] },
  { id: "3-5", label: "3〜5弦", strings: [5, 4, 3] },
  { id: "4-6", label: "4〜6弦", strings: [6, 5, 4] },
];

export interface TriadGrip {
  inversion: number; // 0: 基本, 1: 第1, 2: 第2
  frets: number[]; // 低音弦→高音弦
  strings: number[]; // 低音弦→高音弦
  tones: number[]; // 各音の root からの半音
}

// 転回ごとに、低音弦→高音弦に並ぶ半音オフセット
function inversionTones(quality: TriadQuality, k: number): number[] {
  const t = QUALITY_TONES[quality];
  return t.map((_, i) => t[(i + k) % t.length]);
}

// 与えられた quality + root + 弦グループで、押弦可能（スパン ≤ maxSpan）かつ
// 全音がフレット 0..maxFret 内に収まるすべての転回・全オクターブを列挙
export function computeAllGrips(
  quality: TriadQuality,
  rootNote: string,
  group: StringGroup,
  options: { maxFret?: number; maxSpan?: number } = {},
): TriadGrip[] {
  const { maxFret = 17, maxSpan = 5 } = options;
  const rootIdx = noteIndex(rootNote);
  const grips: TriadGrip[] = [];

  for (let k = 0; k < 3; k++) {
    const tones = inversionTones(quality, k);
    const targets = tones.map((t) => (t + rootIdx) % 12);
    const bassString = group.strings[0];
    const bassOpen = STRING_OPEN_PITCH[bassString];
    const bassClass = bassOpen % 12;
    const bassLowest = (((targets[0] - bassClass) % 12) + 12) % 12;

    for (let bassFret = bassLowest; bassFret <= maxFret; bassFret += 12) {
      const frets: number[] = [bassFret];
      let prevPitch = bassOpen + bassFret;
      let valid = true;
      for (let i = 1; i < group.strings.length; i++) {
        const s = group.strings[i];
        const open = STRING_OPEN_PITCH[s];
        const openClass = open % 12;
        let fret = (((targets[i] - openClass) % 12) + 12) % 12;
        let pitch = open + fret;
        while (pitch <= prevPitch) {
          fret += 12;
          pitch += 12;
        }
        if (fret > maxFret) {
          valid = false;
          break;
        }
        frets.push(fret);
        prevPitch = pitch;
      }
      if (!valid) continue;
      const span = Math.max(...frets) - Math.min(...frets);
      if (span > maxSpan) continue;
      grips.push({ inversion: k, frets, strings: group.strings, tones });
    }
  }

  return grips;
}
