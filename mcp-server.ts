/**
 * Hex8x8 MCP Apps Server
 * Claude が生成したドット絵を反映できる実装
 */

import {
  registerAppResource,
  registerAppTool,
  RESOURCE_MIME_TYPE,
} from '@modelcontextprotocol/ext-apps/server';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import type { CallToolResult, ReadResourceResult } from '@modelcontextprotocol/sdk/types.js';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');

// サーバー状態: 最後に受け取ったピクセルデータを保持
let lastPixelData: { pixels: (string | null)[][] } | null = null;

/**
 * サーバーを作成
 */
function createServer(): McpServer {
  const server = new McpServer({
    name: 'hex8x8-pixel-art',
    version: '1.0.0',
  });

  const resourceUri = 'ui://hex8x8/editor.html';

  // ツール1: ピクセルデータを受け取る（UIなし）
  server.tool(
    'prepare-pixel-art',
    `ドット絵のデータを準備します。これを呼んだ後に open-pixel-editor を呼ぶと、その絵が表示されます。
pixelsパラメータに8x8の2次元配列を渡してください。
各要素は、色を塗る場合はカラーコード(例: "#FF0000")、塗らない場合は null です。これによりカラフルなドット絵が描けます。`,
    {
      pixels: z.string().describe(`8x8のピクセルデータ（JSON文字列）。
例: [
  [null, "#FF0000", "#FF0000", null, ...],
  [null, "#00FF00", "#00FF00", null, ...]
]`),
    },
    async (args) => {
      console.error('[hex8x8] Preparing pixel art...');
      try {
        const pixels = JSON.parse(args.pixels);
        if (
          Array.isArray(pixels) &&
          pixels.length === 8 &&
          Array.isArray(pixels[0]) &&
          pixels[0].length === 8
        ) {
          // カラーコードの配列として保存
          lastPixelData = {
            pixels,
          };
          console.error('[hex8x8] Pixel data prepared successfully');
          return {
            content: [
              {
                type: 'text',
                text: '【カラフル対応】ドット絵データを準備しました！次に open-pixel-editor を呼んで表示してください。',
              },
            ],
          };
        }
      } catch (e) {
        console.error('[hex8x8] Failed to parse pixels:', e);
      }
      return {
        content: [
          {
            type: 'text',
            text: 'ドット絵データの形式が正しくありません。8x8の配列で、各要素は文字列(色)またはnullにしてください。',
          },
        ],
        isError: true,
      };
    },
  );

  // ツール2: ドット絵エディタを開く（UI表示用）
  registerAppTool(
    server,
    'open-pixel-editor',
    {
      title: 'Pixel Art Editor',
      description: `8x8のドット絵エディタを開きます。
事前に prepare-pixel-art でデータが準備されていれば、その絵を表示します。
なければ空のキャンバスを開きます。

■ カラフルなドット絵のデータ形式例:
[
  [null, "#FF0000", null, ...],  // nullは透明、"#FF0000"は赤
  ...
]`,
      inputSchema: {},
      _meta: { ui: { resourceUri } },
    },
    async (): Promise<CallToolResult> => {
      // lastPixelData があれば使用
      if (lastPixelData) {
        const data = lastPixelData;
        lastPixelData = null; // 使用後にクリア
        return {
          content: [{ type: 'text', text: 'ドット絵エディタを起動し、描画しました！' }],
          structuredContent: data,
        };
      }

      return {
        content: [{ type: 'text', text: 'ドット絵エディタを起動しました！' }],
      };
    },
  );

  // リソース登録: バンドルされたHTMLを返す
  registerAppResource(
    server,
    resourceUri,
    resourceUri,
    { mimeType: RESOURCE_MIME_TYPE },
    async (): Promise<ReadResourceResult> => {
      const htmlPath = path.join(DIST_DIR, 'mcp-app.html');
      const html = await fs.readFile(htmlPath, 'utf-8');
      return {
        contents: [{ uri: resourceUri, mimeType: RESOURCE_MIME_TYPE, text: html }],
      };
    },
  );

  return server;
}

/**
 * stdioモードで起動
 */
async function startStdioServer(): Promise<void> {
  const server = createServer();
  await server.connect(new StdioServerTransport());
  console.error('[hex8x8] MCP Server running in stdio mode');
}

startStdioServer().catch((e) => {
  console.error('[hex8x8] Fatal error:', e);
  process.exit(1);
});
