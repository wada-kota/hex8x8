import { useState, useCallback } from 'react';

import type { BoardModel } from '@/components/entities/board';
import type { Coord } from '@/components/entities/pixel';
import type { UseTogglePixelReturn } from './types';

import { createEmptyBoard } from '@/components/entities/board';
import { togglePixel } from '../../../features/toggle-pixel/model/togglePixel';

export function useBoardState(initialSize = 8): UseTogglePixelReturn {
  const [board, setBoard] = useState<BoardModel>(() => createEmptyBoard(initialSize));

  /**
   * 指定座標のピクセルを反転させる
   */
  const handleTogglePixel = useCallback((coord: Coord) => {
    setBoard((prev) => togglePixel(prev, coord));
  }, []);

  /**
   * 1行分の16進数を受け取ってボード情報を更新する
   */
  const updateRowFromHex = useCallback((rowIndex: number, hex: string) => {
    const bits = parseInt(hex, 16)
      .toString(2)
      .padStart(8, '0')
      .split('')
      .map((bit) => (bit === '1' ? 1 : 0));

    setBoard((prev) => {
      const copy = structuredClone(prev);
      for (let col = 0; col < 8; col++) {
        copy.pixels[rowIndex][col].value = bits[col];
      }

      return copy;
    });
  }, []);

  /**
   * ピクセルの状態を初期化する
   */
  const clearPixels = useCallback(() => {
    setBoard((prev) => {
      const copy = structuredClone(prev);
      const emptyBoard = createEmptyBoard(prev.size);

      copy.pixels = emptyBoard.pixels;
      return copy;
    });
  }, []);

  return { board, handleTogglePixel, updateRowFromHex, clearPixels };
}
