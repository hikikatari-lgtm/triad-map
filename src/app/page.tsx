"use client";

import { useMemo, useState } from "react";
import {
  ALL_ROOTS,
  QUALITY_LABEL,
  QUALITY_SUFFIX,
  TRIAD_QUALITIES,
  type TriadQuality,
} from "@/lib/music";
import { TRIAD_GROUPS, computeAllGrips } from "@/lib/triads";
import StringGroupFretboard from "@/components/StringGroupFretboard";

export default function Home() {
  const [rootNote, setRootNote] = useState<string>("C");
  const [quality, setQuality] = useState<TriadQuality>("maj");
  const [display, setDisplay] = useState<"degree" | "note">("note");

  const gripsByGroup = useMemo(
    () =>
      TRIAD_GROUPS.map((g) => ({
        group: g,
        grips: computeAllGrips(quality, rootNote, g),
      })),
    [rootNote, quality],
  );

  const chordSymbol = `${rootNote} ${QUALITY_LABEL[quality]}`;
  const shortSymbol = `${rootNote}${QUALITY_SUFFIX[quality]}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="mb-1 text-2xl font-bold text-amber-400">🎸 Triad-Map</h1>
      <p className="mb-6 text-xs text-neutral-500">
        トライアド（メジャー / マイナー）をフレットボード全域のマップとして見る
      </p>

      {/* ルート音 */}
      <div className="mb-3">
        <div className="mb-1.5 text-[10px] uppercase tracking-wider text-neutral-500">
          ルート音
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ALL_ROOTS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRootNote(r)}
              className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                rootNote === r
                  ? "border-amber-400 bg-amber-400 text-black"
                  : "border-neutral-700 text-neutral-200 hover:border-amber-400/60"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* クオリティ（メジャー / マイナー） */}
      <div className="mb-4 flex items-center gap-3">
        <div>
          <div className="mb-1.5 text-[10px] uppercase tracking-wider text-neutral-500">
            クオリティ
          </div>
          <div className="inline-flex rounded-lg border border-neutral-800 bg-neutral-900 p-[3px]">
            {TRIAD_QUALITIES.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuality(q)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  quality === q
                    ? "bg-amber-400 text-black"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {QUALITY_LABEL[q]}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-[10px] uppercase tracking-wider text-neutral-500">
            表示
          </div>
          <div className="inline-flex rounded-lg border border-neutral-800 bg-neutral-900 p-[3px]">
            <button
              type="button"
              onClick={() => setDisplay("note")}
              className={`rounded-md px-2.5 py-1 text-[11px] transition-colors ${
                display === "note"
                  ? "bg-amber-400 text-black"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              音名
            </button>
            <button
              type="button"
              onClick={() => setDisplay("degree")}
              className={`rounded-md px-2.5 py-1 text-[11px] transition-colors ${
                display === "degree"
                  ? "bg-amber-400 text-black"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              度数
            </button>
          </div>
        </div>
      </div>

      {/* 大きなコード名 */}
      <div className="mb-4 flex items-baseline gap-3">
        <h2 className="font-mono text-3xl font-bold text-amber-400">
          {shortSymbol}
        </h2>
        <span className="text-sm text-neutral-500">{chordSymbol} Triad</span>
      </div>

      {/* 4つの弦グループを縦に並べる */}
      <div className="space-y-4">
        {gripsByGroup.map(({ group, grips }) => (
          <StringGroupFretboard
            key={group.id}
            grips={grips}
            rootNote={rootNote}
            display={display}
            label={`${group.label}使用`}
          />
        ))}
      </div>

      <div className="mt-4 text-[10px] text-neutral-500">
        <span style={{ color: "#ec4899" }}>●</span> ルート &nbsp;
        <span className="text-neutral-300">●</span> その他のコードトーン
      </div>
    </div>
  );
}
