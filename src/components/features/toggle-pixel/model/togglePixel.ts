import type { Coord } from '@/components/entities/pixel';
import type { BoardModel } from '@/components/entities/board';

/**
 * 指定した座標のピクセル値（0 or 1）を反転させる
 *
 * @param board - 対象のボード情報
 * @param coord - 反転するピクセルの座標
 * @returns 新しいボード情報
 */
export function togglePixel(board: BoardModel, coord: Coord): BoardModel {
  // 反転対象のピクセル座標（行・列）
  const { row, col } = coord;

  return {
    ...board,
    pixels: board.pixels.map((rowPixels, rIndex) =>
      rIndex !== row
        ? rowPixels
        : rowPixels.map((pixel, cIndex) =>
            cIndex !== col ? pixel : { ...pixel, value: pixel.value ? 0 : 1 },
          ),
    ),
  };
}
