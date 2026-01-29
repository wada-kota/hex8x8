# MCP Apps 対応ドット絵エディタ実装ガイド

このドキュメントでは、hex8x8 プロジェクトを MCP Apps (Claude Desktop で動作するアプリ) として実装した際の内容と知見をまとめています。

## 概要

Claude Desktop アプリ内で動作し、以下の機能を実現しています：

1. **インタラクティブな編集**: ユーザーがチャット画面内でドット絵を描ける
2. **AIとの連携**: Claude が考えたドット絵を生成し、キャンバスに反映する

## アーキテクチャ

### 1. サーバー構成 (`mcp-server.ts`)

SDK: `@modelcontextprotocol/sdk`, `@modelcontextprotocol/ext-apps`

#### 「2段階ツール方式」の採用

MCP Apps の仕様上、UIを表示するツール (`registerAppTool`) は引数を受け取るのが難しいため（仕様または現在の実装制限）、以下の2つのツールを組み合わせて実現しました。

1. **`prepare-pixel-art` (データ準備)**
   - 引数: `pixels` (JSON文字列), `color` (※後方互換用)
   - **`pixels` の仕様**: `(string | null)[][]` 型の8x8配列
     - 文字列: カラーコード (例: `"#FFD700"`)
     - `null`: 透明
     - ※ `[0, 1]` の数値配列も後方互換としてサポート（その場合 `color` 引数が使われる）
   - 役割: ピクセルデータを受け取り、サーバーのメモリ変数 `lastPixelData` に一時保存
   - UI: 表示しない（テキスト応答のみ）

2. **`open-pixel-editor` (UI表示)**
   - 引数: なし
   - 役割: ドット絵エディタのUI (`editor.html`) を開く
   - 動作: メモリに `lastPixelData` があれば、それを初期データとしてUIに渡す

### 2. クライアント実装

#### エントリーポイント (`src/mcp-app-entry.tsx`)

`@modelcontextprotocol/ext-apps` の `App` クラスを使用。

- **接続フロー**:
  1. `mcpApp.ontoolresult` ハンドラを登録（**connect()の前に行うこと！**）
  2. `mcpApp.connect()` でホスト（Claude）と接続
  3. `ontoolresult` で受け取ったデータをカスタムイベント `mcp-pixels-update` で発火

- **スタイリング**:
  - `applyDocumentTheme` でライト/ダークモードに追従
  - `applyHostStyleVariables` で Claude のデザインシステム（フォント、色など）を適用可能

#### アプリ連携 (`src/components/widgets/board-editor/model/useBoardState.ts`)

- `mcp-pixels-update` イベントをリッスン
- 受け取った 8x8 配列データを盤面ステートに反映
- `undo/redo` スタックも適切に処理

## ビルドとデプロイ

### ビルド設定 (`vite.config.mcp.ts`)

- `vite-plugin-singlefile` を使用して、HTML/CSS/JS を**単一のHTMLファイル**にバンドル
- これにより、MCP サーバーがリソースとして簡単に返却可能になる

### コマンド

```bash
# ビルド
npm run mcp:build

# サーバー起動 (stdioモード)
# ※通常は Claude Desktop の設定ファイル経由で起動される
```

## Claude Desktop 設定 (`claude_desktop_config.json`)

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

## トラブルシューティング

- **UIが表示されない**: `mcp-server.ts` で `_meta.ui.resourceUri` が正しく設定されているか確認。`registerAppTool` を使うのが無難。
- **データが反映されない**: Claude がデータを配列表記の**文字列**として送ってくることがある（例: `` `[[0,1...]]` ``）。サーバー側で `JSON.parse` が必要。
- **ログの確認**: `tail -f ~/Library/Logs/Claude/mcp*.log` でサーバーのログを確認可能。
