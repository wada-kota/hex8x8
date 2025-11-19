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

  /**
   * ボード1行（sizeビット）をランダムに生成し、16進数表記へ変換した文字列を返す
   */
  function randomHexForSize(size: number): string {
    // 16進数1桁は2進数4bitのため、1行のサイズによって必要なhex桁数が決まる
    const hexDigits = Math.ceil(size / 4);
    // 1行のピクセルパターンの総数
    const maxValue = 2 ** size;

    const n = Math.floor(Math.random() * maxValue);
    return n.toString(16).toUpperCase().padStart(hexDigits, '0');
  }

  /**
   * ピクセルの状態をランダムに更新する
   */
  const randomizePixels = useCallback(() => {
    setBoard((prev) => {
      const size = prev.size;
      const copy = structuredClone(prev);

      for (let row = 0; row < size; row++) {
        // sizeビット分のランダム値を表す16進数を生成（例: size=8 → "A5"）
        const hex = randomHexForSize(size);
        // hexをsizeビットの2進数文字列に変換し、配列[0/1]に変換
        const bits = [...parseInt(hex, 16).toString(2).padStart(size, '0')].map((b) =>
          b === '1' ? 1 : 0,
        );

        // 各行のピクセルを更新
        for (let col = 0; col < size; col++) {
          copy.pixels[row][col].value = bits[col];
        }
      }

      return copy;
    });
  }, []);

  return { board, handleTogglePixel, updateRowFromHex, clearPixels, randomizePixels };
}
