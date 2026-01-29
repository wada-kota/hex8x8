/**
 * MCP Apps用エントリーポイント
 *
 * Claude Desktopアプリ内で動作するドット絵エディタ
 */

import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  App as McpApp,
  applyDocumentTheme,
  applyHostStyleVariables,
  type McpUiHostContext,
} from '@modelcontextprotocol/ext-apps';

import App from '@/components/app/App';
import '@/components/app/styles/index.css';

// MCP Appインスタンスを作成
const mcpApp = new McpApp({
  name: 'Hex8x8 Pixel Art Editor',
  version: '1.0.0',
});

/**
 * ホストコンテキストの変更を処理（テーマ・スタイル対応）
 */
function handleHostContextChanged(ctx: McpUiHostContext) {
  // テーマを適用
  if (ctx.theme) {
    applyDocumentTheme(ctx.theme);
    console.log('[hex8x8] Theme applied:', ctx.theme);
  }

  // ホストのCSS変数を適用（視覚的一貫性のため）
  if (ctx.styles?.variables) {
    applyHostStyleVariables(ctx.styles.variables);
    console.log('[hex8x8] Host style variables applied');
  }
}

/**
 * MCP Apps対応のラッパーコンポーネント
 */
function McpAppWrapper() {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // 1. ハンドラを connect() の前に登録（公式サンプルに準拠）
    mcpApp.ontoolresult = (result) => {
      console.log('[hex8x8] Tool result received:', result);

      // structuredContent からピクセルデータを取得
      // カラフル対応: pixels は (string | null)[][] の可能性がある
      const structured = result.structuredContent as
        | { pixels?: (number | string | null)[][]; color?: string }
        | undefined;
      if (structured?.pixels && Array.isArray(structured.pixels)) {
        console.log('[hex8x8] Pixel data received from Claude:', structured.pixels);

        // カスタムイベントを発火してアプリに通知
        window.dispatchEvent(
          new CustomEvent('mcp-pixels-update', {
            detail: {
              pixels: structured.pixels,
              color: structured.color || '#FF6B35',
            },
          }),
        );
      }
    };

    mcpApp.ontoolinput = (params) => {
      console.log('[hex8x8] Tool input received:', params);
    };

    mcpApp.onerror = (error) => {
      console.error('[hex8x8] MCP App error:', error);
    };

    // ホストのテーマ変更に対応
    mcpApp.onhostcontextchanged = handleHostContextChanged;

    // 2. connect() を呼び出し、Promise の解決を待つ
    mcpApp
      .connect()
      .then(() => {
        console.log('[hex8x8] Connected to host');
        setIsConnected(true);

        // 初期のホストコンテキストを適用
        const ctx = mcpApp.getHostContext();
        if (ctx) {
          handleHostContextChanged(ctx);
        }
      })
      .catch((error) => {
        console.error('[hex8x8] Connection failed:', error);
      });

    return () => {
      // クリーンアップ
    };
  }, []);

  // 接続中の表示
  if (!isConnected) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          fontFamily: 'system-ui, sans-serif',
          backgroundColor: '#1a1a2e',
          color: '#eee',
        }}
      >
        Hex8x8 に接続中...
      </div>
    );
  }

  // メインアプリをレンダリング
  return <App />;
}

// Reactアプリをマウント
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <McpAppWrapper />
  </StrictMode>,
);

// グローバルにMCP Appを公開（デバッグ用）
declare global {
  interface Window {
    mcpApp: McpApp;
  }
}
window.mcpApp = mcpApp;
