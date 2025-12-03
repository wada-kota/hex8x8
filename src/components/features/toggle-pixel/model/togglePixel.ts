import type { Coord } from '@/components/entities/pixel';
import type { BoardModel } from '@/components/entities/board';

/**
 * 指定した座標のピクセル値を更新する
 *
 * @param board - 対象のボード情報
 * @param coord - 対象のピクセル座標
 * @param color - 塗る色
 * @returns 新しいボード情報
 */
export function togglePixel(board: BoardModel, coord: Coord, color: string): BoardModel {
  // 対象のピクセル座標（行・列）
  const { row, col } = coord;

  return {
    ...board,
    pixels: board.pixels.map((rowPixels, rIndex) =>
      rIndex !== row
        ? rowPixels
        : rowPixels.map((pixel, cIndex) => {
            if (cIndex !== col) return pixel;

            // 現在の状態
            const isActive = pixel.value === 1;
            const isSameColor = pixel.color === color;

            // ON状態で同じ色ならOFFにする（トグル）
            if (isActive && isSameColor) {
              return { ...pixel, value: 0 };
            }

            // それ以外（OFF状態、またはONだが色が違う）は指定色でONにする
            return { ...pixel, value: 1, color };
          }),
    ),
  };
}
