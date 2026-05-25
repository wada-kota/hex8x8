# Hex → 8x8

16 進数の入力から **8×8 のフルカラードット絵** を生成する SPA。Feature-Sliced Design（FSD）ベースで、ランダム生成・PNG 出力・X 共有・MCP Apps 連携・GitHub Actions による自動投稿までを最小構成で実装しています。

## 📸 Screenshots

![hex8x8 demo](./docs/screenshots/hero.gif)

## 🌱 Features

- **Hex 入力**: 1 行ずつ 16 進数を入力してドット絵を構成
- **ピクセル編集**: 任意のセルを直接トグル
- **フルカラー対応**: 各ピクセルに任意の色を指定可能（色相 / 明度ピッカー UI）
- **ランダム生成**: ワンクリックで盤面とカラーを生成
- **ライブプレビュー** / グリッド表示切り替え / スケール調整
- **PNG ダウンロード**: 描いた絵を画像として保存
- **X (Twitter) 共有**: 画像とタグ付きテキストでシェア
- **MCP Apps Server**: Claude などの MCP クライアントから直接ピクセルアートを送り込んでエディタを開ける（[詳細](./docs/mcp-implementation.md)）
- **GitHub Actions 自動投稿**: 1 日 1 回ランダム生成したアートを自動ツイート

## 🧪 Tech Stack

- **Vite** + **React 19** + **TypeScript**
- **Emotion** / **TailwindCSS** / **Radix UI** / **lucide-react**
- **Storybook 10** / **Vitest** / **Testing Library**
- **ESLint** + **Prettier** + **Husky** + **lint-staged**
- **@modelcontextprotocol/sdk** + **@modelcontextprotocol/ext-apps** (MCP Apps)
- **twitter-api-v2** + **canvas** (自動投稿)
- **Vercel** (デプロイ)

## 🚀 Quick Start

```sh
# 1. 依存解決
npm install

# 2. 開発サーバ起動 (http://localhost:5173)
npm run dev

# 3. プロダクションビルド
npm run build

# 4. Storybook
npm run storybook
```

> Node.js は `package.json` の `volta` フィールドに固定されています（現在 `23.11.0`）。Volta 利用時は自動で切替されます。

## 📜 Available Scripts

| Script                    | 説明                                                     |
| ------------------------- | -------------------------------------------------------- |
| `npm run dev`             | Vite の開発サーバを起動                                  |
| `npm run build`           | 型チェック付きのプロダクションビルド                     |
| `npm run preview`         | ビルド成果物をローカルでプレビュー                       |
| `npm run lint`            | ESLint 実行                                              |
| `npm run format`          | Prettier で全ファイル整形                                |
| `npm run test`            | Vitest を一回実行                                        |
| `npm run storybook`       | Storybook を `http://localhost:6006` で起動              |
| `npm run build-storybook` | Storybook を静的ビルド                                   |
| `npm run mcp:build`       | MCP Apps 用の単一 HTML を `dist/mcp-app.html` にバンドル |

## 🔐 環境変数

GitHub Actions の自動投稿でのみ使用します。ローカルでは設定不要です。

| 変数名                  | 用途                            |
| ----------------------- | ------------------------------- |
| `X_API_KEY`             | X (Twitter) Consumer Key        |
| `X_API_SECRET`          | X (Twitter) Consumer Secret     |
| `X_ACCESS_TOKEN`        | X (Twitter) Access Token        |
| `X_ACCESS_TOKEN_SECRET` | X (Twitter) Access Token Secret |

`.github/workflows/auto-tweet.yml` がこれらを **GitHub Secrets** から読み込みます。リポジトリの `Settings → Secrets and variables → Actions` で登録してください。

## 🤖 Claude Desktop から呼び出せる（MCP Apps）

このリポジトリは **MCP Apps Server** として動作するので、Claude Desktop の会話の中から hex8x8 を呼び出してドット絵を描かせることができます。

![朝日テーマで Claude が描いた例](./docs/screenshots/mcp1.png)

他のテーマでも：

|           「自由に描いて」           |          「宇宙の架空生物」          |
| :----------------------------------: | :----------------------------------: |
| ![mcp2](./docs/screenshots/mcp2.png) | ![mcp3](./docs/screenshots/mcp3.png) |

### セットアップ

```sh
# 1. UI バンドルをビルド
npm run mcp:build
```

Claude Desktop の設定ファイル `~/Library/Application Support/Claude/claude_desktop_config.json` に登録：

```json
{
  "mcpServers": {
    "hex8x8": {
      "command": "npx",
      "args": ["tsx", "/absolute/path/to/hex8x8/mcp-server.ts"]
    }
  }
}
```

提供するツール:

- `prepare-pixel-art`: 8×8 のピクセル配列（カラーコード or `null`）を受け取る
- `open-pixel-editor`: バンドルされたエディタを開いて受け取った絵を表示

詳細・トラブルシュートは [`docs/mcp-implementation.md`](./docs/mcp-implementation.md) を参照。

## 🐦 自動投稿（GitHub Actions）

> ⚠️ **現在は停止中**。過去の投稿は [@hex8x8](https://x.com/hex8x8) で見られます。

`.github/workflows/auto-tweet.yml` が毎日 **JST 23:30** に起動し、`scripts/auto-tweet.cjs` がランダム生成したドット絵を画像付きでツイートします。

- 起動条件: `schedule` (cron) または `workflow_dispatch` による手動実行
- 認証: 上記の X 環境変数 4 本を GitHub Secrets に登録
- ローカル動作確認: `node scripts/test-tweet.cjs`（投稿せず画像生成のみ）

> ⚠️ GitHub Actions のスケジュールワークフローは、リポジトリに **60 日間アクティビティがないと自動的に無効化** されます。長期間 push が無かった場合は Actions タブから `Enable workflow` で再有効化してください。

## 🏛️ アーキテクチャ

Feature-Sliced Design（FSD）に基づき、`src/components/` 配下を以下の責務で分割しています。

```
src/components
├─ app        : 外枠・Provider・グローバルスタイル
├─ pages      : 画面単位
├─ widgets    : ページ内セクション
├─ features   : 機能（ユースケース）単位
├─ entities   : ドメインモデル
└─ shared     : 共通の技術リソース
```

- 上位 → 下位の依存のみ許可、スライス間の参照は `index.ts` 経由
- 詳細な設計方針・座標系・`model` セグメントの責務は [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) を参照

## 🚢 デプロイ

[Vercel](https://hex8x8.vercel.app/) にデプロイしています。`api/share/tweet.ts` は Vercel の Serverless Function として動作します。
