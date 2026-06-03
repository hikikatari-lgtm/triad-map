# Triad-Map

Tim Pierce『Fretboard Logic』のページ構成にインスパイアされた、
**ギターのトライアド（メジャー / マイナー）をフレットボード全域でマップとして見るアプリ**。

1 つのコード（例: C Major Triad）について、4 つの弦グループ（1〜3 / 2〜4 / 3〜5 / 4〜6）
それぞれの指板を縦に並べ、ネック上に現れるすべての押さえられる転回をまとめて表示する。
ルート音はピンクで強調。

## 技術スタック
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- Vercel デプロイ（GitHub連携、mainにpushで自動デプロイ）

## プロジェクト構成
```
src/
  app/
    layout.tsx                  # ルートレイアウト
    page.tsx                    # メインUI
  components/
    StringGroupFretboard.tsx    # 弦グループ1つ分の指板SVG
  lib/
    music.ts                    # 音名・度数・チューニング
    triads.ts                   # 押弦可能なグリップを動的計算
```

## データの考え方

`QUALITY_TONES`（`maj=[0,4,7]` / `min=[0,3,7]`）から転回ごとのコードトーン並びを生成し、
`computeAllGrips(quality, rootNote, group)` がネック上で押さえられる（**スパン ≤ 5 フレット**）
グリップをすべて列挙する。同じ転回のオクターブ違いも含む。コードトーンを変えるなら
`QUALITY_TONES` に 1 行足すだけ。

## デプロイ
`git push origin main` で Vercel が自動デプロイ。

## 関連プロジェクト
- chord-inversion: https://chord-inversion.vercel.app （1コンビネーション深掘り型）
- chord-lab: https://chord-lab-ten.vercel.app
- key-lab: https://key-lab-kappa.vercel.app
- guitar-chord: https://guitar-chord-ten.vercel.app

@AGENTS.md
