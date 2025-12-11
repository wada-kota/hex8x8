import type { BoardModel } from '@/components/entities/board';
import type { GridOption, Env, CreatePngResult, Options } from '../model/types';

/**
 * env に応じてオフスクリーン canvas (browser) or node-canvas (server) に描画し PNG を返す。
 * - browser: Blob
 * - server: Buffer
 */
export async function createBoardPng(
  board: BoardModel,
  { pixelColor, backgroundColor, scale = 32, grid = { enabled: true } }: Options,
  env: Env = 'browser',
): Promise<CreatePngResult | null> {
  const size = board.size * scale;

  if (env === 'browser') {
    // SSR 環境での安全策として、window オブジェクトが存在しない場合は何もしない
    if (typeof window === 'undefined' || typeof document === 'undefined') return null;

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // DOM canvas の場合、ctx が null になることはないが、型安全のためにチェックしている
    if (!ctx) return null;

    drawBoard(ctx, board, { pixelColor, backgroundColor, scale, grid, size });
    return await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/png'),
    );
  }

  // env === 'server'
  // dev の import 解析で解決されないように文字列経由で import する
  const dynamicImport = new Function('specifier', 'return import(specifier)');
  const { createCanvas } = (await dynamicImport('canvas')) as typeof import('canvas');

  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // node-canvas の場合、ctx が null になることはないが、型安全のためにチェックしている
  if (!ctx) return null;

  drawBoard(ctx, board, { pixelColor, backgroundColor, scale, grid, size });
  return canvas.toBuffer('image/png');
}

type DrawArgs = {
  pixelColor: string;
  backgroundColor: string;
  scale: number;
  grid: GridOption;
  size: number;
};

function drawBoard(
  ctx: CanvasRenderingContext2D | import('canvas').CanvasRenderingContext2D,
  board: BoardModel,
  { pixelColor, backgroundColor, scale, grid, size }: DrawArgs,
) {
  // 背景
  if (backgroundColor !== 'transparent') {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, size, size);
  } else {
    ctx.clearRect(0, 0, size, size);
  }

  // ピクセル
  board.pixels.forEach((row, r) =>
    row.forEach((px, c) => {
      if (!px.value) return;
      ctx.fillStyle = px.color ?? pixelColor;
      ctx.fillRect(c * scale, r * scale, scale, scale);
    }),
  );

  // グリッド
  if (grid.enabled) {
    const gridColor = grid.color ?? '#bababa';
    const lineWidth = grid.lineWidth ?? 1;
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = lineWidth;

    ctx.beginPath();
    for (let i = 0; i <= board.size; i += 1) {
      // Canvas の仕様上、座標 `size` の位置に線を描画すると、線の中心が `size` になり、
      // ループの最後（右端・下端）が領域外へはみ出してしまうため調整する
      const pos = i === board.size ? i * scale - 0.5 : i * scale + 0.5;
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, size);
      ctx.moveTo(0, pos);
      ctx.lineTo(size, pos);
    }
    ctx.stroke();
  }
}
