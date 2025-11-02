# 🎁 Architecture Guide

本ドキュメントでは内部設計方針をまとめています。  
Feature-Sliced Design（FSD）に基づき、アプリを「レイヤー」と「セグメント」で構成しています。

## 🎲 座標系

本アプリでは、ピクセルアートを 8×8 の盤面として扱う。

- 座標は **0始まりのインデックス** を使用する。
- **左上** のピクセルを `(row: 0, col: 0)` とする。
- **右下** のピクセルは `(row: 7, col: 7)` となる。
- 行（row）は下方向に増加し、列（col）は右方向に増加する。

このルールは描画、座標変換など全ての座標計算に適用される。

## 🗂 構成概要

各レイヤーの構成は次のように分類されます。

- **app / shared** はスライスを持たず、直下に `ui`, `lib`, `config` などのセグメントを配置します。
- **entities / features / widgets / pages** はスライス単位で構成し、各スライス内に `model`, `ui`, `lib`, `config`, `api` などのセグメントを持ちます。

```
└─ src
  ├─ app
  ├─ pages
  ├─ widgets
  ├─ features
  ├─ entities
  └─ shared
```

## 🧩 model セグメントの責務

`model` は各エンティティ・フィーチャーの **ドメインロジックの中心** を担う。

UI や外部環境に依存しない純粋なロジックのみを定義し、  
状態の定義・生成・変換・抽出といったデータ操作を一元的に扱う。

### 構成規則

| ファイル      | 役割               | 例                          |
| ------------- | ------------------ | --------------------------- |
| `types.ts`    | 型定義・データ構造 | `Pixel`, `Board`            |
| `factory.ts`  | 初期状態の生成     | `createEmptyBoard()`        |
| `updater.ts`  | 状態の変更・トグル | `togglePixel(board, coord)` |
| `selector.ts` | 情報の抽出・検索   | `getActivePixels(board)`    |
| `utils.ts`    | 補助的な変換・処理 | `cloneBoard(board)`         |

### 設計指針

- UI 層（`ui/`）は「**表示専用**」とし、状態の生成・変更は行わない。
- `model` はアプリの「**状態とロジックの単一の出入口**」となるよう設計する。
- 全ての関数は **副作用を持たない純粋関数** を基本とする。
  - 例：`createEmptyBoard(8)` は毎回同じ出力を返す。
- 状態はイミュータブルに扱う。更新は常に新しいオブジェクトを返す。

### 利用例

```ts
// model/factory.ts
export const createEmptyBoard = (size: number): Board => {
  ...
}
```
