import type { Board } from './types';
import type { Pixel } from '@/components/entities/pixel/model/types';

import { DEFAULT_BOARD_SIZE } from '@/components/shared/config/board';

/**
 * 指定されたサイズの空ボードを作成する
 */
export function createEmptyBoard(size: number = DEFAULT_BOARD_SIZE): Board {
  const pixels: Pixel[][] = Array.from({ length: size }, (_, row) =>
    Array.from({ length: size }, (_, col) => ({
      coord: { row, col },
      value: 0,
    })),
  );

  return {
    size,
    pixels,
  };
}
