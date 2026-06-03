"use client";

// 教則本（Tim Pierce）の各行に対応する 1 つの弦グループを描く SVG。
// その弦グループでの全グリップ（全転回・全オクターブ）を 1 つのネック上に並べる。
// ルート音をピンクで強調し、他のコードトーンは黒。グリップ内のドットを薄い線で結ぶ。

import {
  STRING_OPEN_PITCH,
  intervalDegree,
  noteName,
  preferFlat,
} from "@/lib/music";
import type { TriadGrip } from "@/lib/triads";

interface Props {
  grips: TriadGrip[];
  rootNote: string;
  display: "degree" | "note";
  label: string; // 例: "1〜3弦使用"
}

export default function StringGroupFretboard({
  grips,
  rootNote,
  display,
  label,
}: Props) {
  const NUM_FRETS = 17;
  const fretWidth = 38;
  const stringSpacing = 18;
  const padX = 28;
  const padY = 16;
  const width = padX * 2 + fretWidth * NUM_FRETS;
  const height = padY * 2 + stringSpacing * 5;
  const useFlats = preferFlat(rootNote);

  // 上=1弦(高E) 〜 下=6弦(低E) で表示
  const displayOrder = [1, 2, 3, 4, 5, 6];
  const stringRow: Record<number, number> = {};
  displayOrder.forEach((s, row) => (stringRow[s] = row));

  const inlayFrets = [3, 5, 7, 9, 12, 15];
  const doubleInlayFrets = [12];

  return (
    <div className="w-full">
      <div className="mb-1 text-[11px] font-bold text-neutral-400">{label}</div>
      <div className="overflow-x-auto rounded-md border border-neutral-800 bg-neutral-900/70 p-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block"
          style={{ minWidth: width }}
        >
          {/* 背景 */}
          <rect
            x={padX}
            y={padY - 4}
            width={fretWidth * NUM_FRETS}
            height={stringSpacing * 5 + 8}
            fill="#1a1a1d"
            rx={3}
          />
          {/* インレイ */}
          {Array.from({ length: NUM_FRETS }, (_, i) => i + 1)
            .filter((f) => inlayFrets.includes(f))
            .map((f) => {
              const cx = padX + fretWidth * (f - 0.5);
              const cy = padY + (stringSpacing * 5) / 2;
              if (doubleInlayFrets.includes(f)) {
                return (
                  <g key={f}>
                    <circle cx={cx} cy={cy - stringSpacing} r={3} fill="#3a3a3e" />
                    <circle cx={cx} cy={cy + stringSpacing} r={3} fill="#3a3a3e" />
                  </g>
                );
              }
              return <circle key={f} cx={cx} cy={cy} r={3} fill="#3a3a3e" />;
            })}
          {/* ナット */}
          <rect
            x={padX - 3}
            y={padY - 4}
            width={4}
            height={stringSpacing * 5 + 8}
            fill="#e5e5e5"
          />
          {/* フレット線 */}
          {Array.from({ length: NUM_FRETS + 1 }, (_, i) => (
            <line
              key={i}
              x1={padX + fretWidth * i}
              y1={padY - 4}
              x2={padX + fretWidth * i}
              y2={padY + stringSpacing * 5 + 4}
              stroke="#6a6a6e"
              strokeWidth={i === 0 ? 0 : 1.2}
            />
          ))}
          {/* 弦 */}
          {displayOrder.map((_, row) => (
            <line
              key={row}
              x1={padX}
              y1={padY + stringSpacing * row}
              x2={padX + fretWidth * NUM_FRETS}
              y2={padY + stringSpacing * row}
              stroke="#bbbbbb"
              strokeWidth={0.7 + row * 0.2}
              opacity={0.85}
            />
          ))}
          {/* フレット番号 */}
          {[3, 5, 7, 9, 12, 15, 17]
            .filter((f) => f <= NUM_FRETS)
            .map((f) => (
              <text
                key={f}
                x={padX + fretWidth * (f - 0.5)}
                y={padY + stringSpacing * 5 + 14}
                textAnchor="middle"
                fontSize={8}
                fill="#7a7a7e"
                fontFamily="monospace"
              >
                {f}
              </text>
            ))}
          {/* グリップ内の連結線（薄く） */}
          {grips.map((g, gi) => {
            const pts = g.strings.map((s, i) => {
              const fret = g.frets[i];
              const x = fret === 0 ? padX - 12 : padX + fretWidth * (fret - 0.5);
              const y = padY + stringSpacing * stringRow[s];
              return `${x},${y}`;
            });
            return (
              <polyline
                key={`line-${gi}`}
                points={pts.join(" ")}
                fill="none"
                stroke="#888"
                strokeOpacity={0.6}
                strokeWidth={1.2}
              />
            );
          })}
          {/* 押弦 */}
          {grips.map((g, gi) =>
            g.strings.map((s, i) => {
              const fret = g.frets[i];
              const cx =
                fret === 0 ? padX - 12 : padX + fretWidth * (fret - 0.5);
              const cy = padY + stringSpacing * stringRow[s];
              const openClass = STRING_OPEN_PITCH[s] % 12;
              const noteIdx = (openClass + fret) % 12;
              const degree = intervalDegree(g.tones[i]);
              const isRoot = degree === "R";
              return (
                <g key={`n-${gi}-${i}`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={8}
                    fill={isRoot ? "#ec4899" : "#1f1f22"}
                    stroke={isRoot ? "#fff" : "#cccccc"}
                    strokeWidth={isRoot ? 1.2 : 1}
                  />
                  <text
                    x={cx}
                    y={cy + 3}
                    textAnchor="middle"
                    fontSize={7}
                    fontWeight={700}
                    fill={isRoot ? "#1a1a1d" : "#e5e5e5"}
                    fontFamily="monospace"
                  >
                    {display === "degree"
                      ? degree
                      : noteName(noteIdx, useFlats)}
                  </text>
                </g>
              );
            }),
          )}
        </svg>
      </div>
    </div>
  );
}
