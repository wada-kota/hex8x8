# Hex -> 8x8

16 進数の入力から **8x8 のドット絵** を生成する SPA です。 Feature-Sliced Design（FSD）をベースに、ランダム生成・PNG 出力・スケール調整・色調整・Tweet 用テキスト生成を最小構成で実装します。

## 🌱 Features

- Hex 値の入力
- ランダム生成
- PNG 出力
- スケール調整
- 色調整（前景・背景）
- ライブプレビュー
- グリッド表示切り替え
- Tweet テキスト生成（タグ付き）

## ⚙️ Architecture: Feature-Sliced Design

本プロジェクトはフロントエンドのスケーラブルな設計手法である、 **Feature-Sliced Design（FSD）** に基づいて構成されています。 小規模なアプリでも将来的な拡張・再利用・チーム開発を意識して設計を分離しています。

https://feature-sliced.design/ja

### 🗺️ 概要

FSD は、フロントエンドを「責務の階層（Layers）」で整理し、 各層の中を「意味の単位（Slices）」に分割、その内部を「役割（Segments）」で構成します。

- 上位層 → 下位層の依存は OK
- 下位層 → 上位層の依存は NG
- スライス間の参照は、必ず index.ts を通じて行う（直 import は禁止）

### 1️⃣ Layer（レイヤー）

アプリ全体を責務ごとに分類した大枠です。
各レイヤーは「どの範囲の知識を持っていいか」が明確に定義されています。

```
└─ src
  ├─ app
  ├─ pages
  ├─ widgets
  ├─ features
  ├─ entities
  └─ shared
```

| Layer        | 役割                                                                           | 例                                 |
| ------------ | ------------------------------------------------------------------------------ | ---------------------------------- |
| **app**      | アプリ全体の外枠。ルーティング、Provider、レイアウト、グローバルスタイルなど。 | `App.tsx`, `providers/`, `styles/` |
| **pages**    | ページ（画面）単位。複数の widget や feature を組み合わせて構成。              | `home/`, `settings/`               |
| **widgets**  | ページ内セクション。複数の feature / entity を束ねて構成するコンテナ。         | `login-form/`, `control-panel/`    |
| **features** | 機能（ユースケース）単位。1 つの操作に責務を絞る。                             | `auth/`, `pixel-art/`              |
| **entities** | ドメインモデル単位。データ構造と関連ロジックを保持。                           | `user/`, `bitmap/`                 |
| **shared**   | プロジェクト共通の技術リソース。汎用 UI・関数・定数など。                      | `ui/`, `lib/`, `config/`           |

> 💡 app と shared は「技術的レイヤー」なので、他レイヤーのようにスライスを細かく切らず、 ui/, lib/, config/ などの **セグメント単位** で構成します。

### 2️⃣ Slice（スライス）

レイヤー直下に存在する **独立したモジュール単位**。
「ひとつの機能」「ひとつのドメイン」を表します。

```
└─ src
  ├─ features
  │  └─ pixelArt ... スライス（1 つの機能）
  └─ entities
      └─ bitmap ... スライス（1 つのドメイン）
```

スライスは他のスライスに依存せず、**自身の公開 API (index.ts)** を通して外部と通信します。

### 3️⃣ Segment（セグメント）

スライス内部のディレクトリ構成。
役割ごとに分けることで、責務を明確化します。

```
└─ src
  └─ features
    └─ pixelArt
    ├─ model
    ├─ ui
    ├─ lib
    └─ index.ts ... pixelArt スライスの公開 API
```

| Segment     | 役割                                       | 例                            |
| ----------- | ------------------------------------------ | ----------------------------- |
| **ui/**     | 見た目の定義。React コンポーネントを配置。 | `Controls.tsx`, `Preview.tsx` |
| **model/**  | 状態・Hooks・ビジネスロジック。            | `usePixelArt.ts`              |
| **lib/**    | 純関数・小さなユーティリティ。             | `hexToByte.ts`                |
| **api/**    | 通信ロジック。                             | `fetchUser.ts`                |
| **config/** | 設定・定数。                               | `palettes.ts`                 |

### 🚀 アーキテクチャ方針の要約

- **app/shared** は技術レイヤー。スライスを持たずセグメントで構成。
- **entities/features** がアプリの中核。
- **widgets/pages** が組み立て担当。
- **全ての import は index.ts 経由**。
- **下位 → 上位の依存は禁止**。

この構成により、以下のメリットを得られます。

- 小規模でもスケーラブルに保守可能
- 各機能を単体で理解・差し替え・再利用しやすい
- アプリが大きくなっても依存関係が破綻しにくい

> 🔍 **より詳細な設計方針や座標系の仕様については [`ARCHITECTURE.md`](./docs/ARCHITECTURE.md) を参照してください。**
