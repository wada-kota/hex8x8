import { useState, useRef, useCallback } from 'react';

import type { BoardModel } from '@/components/entities/board';
import type { Coord } from '@/components/entities/pixel';
import type { UseTogglePixelReturn } from './types';

import { createEmptyBoard } from '@/components/entities/board';
import { togglePixel } from '../../../features/toggle-pixel/model/togglePixel';

export function useBoardState(initialSize = 8): UseTogglePixelReturn {
  const [board, setBoard] = useState<BoardModel>(() => createEmptyBoard(initialSize));

  /**
   * undo/redo 用スタック
   */
  const undoStack = useRef<BoardModel[]>([]);
  const redoStack = useRef<BoardModel[]>([]);

  /**
   * ボードの状態を更新する時に呼び出す共通関数
   * undo スタックへの履歴追加と redo スタックの履歴削除を行う
   */
  const applyChange = useCallback((updater: (prev: BoardModel) => BoardModel) => {
    setBoard((prev) => {
      // 直前の状態を履歴に保存
      undoStack.current.push(structuredClone(prev));
      // 新しい編集が入ったので redo は破棄
      redoStack.current = [];

      const next = updater(prev);
      return next;
    });
  }, []);

  /**
   * 指定座標のピクセルを反転させる
   */
  const handleTogglePixel = useCallback(
    (coord: Coord) => {
      applyChange((prev) => togglePixel(prev, coord));
    },
    [applyChange],
  );

  /**
   * 1行分の16進数を受け取ってボード情報を更新する
   */
  const updateRowFromHex = useCallback((rowIndex: number, hex: string) => {
    applyChange((prev) => {
      const size = prev.size;

      const bits = parseInt(hex, 16)
        .toString(2)
        .padStart(size, '0')
        .split('')
        .map((bit) => (bit === '1' ? 1 : 0));

      const newBoard = structuredClone(prev);

      for (let col = 0; col < size; col++) {
        newBoard.pixels[rowIndex][col].value = bits[col];
      }

      return newBoard;
    });
  }, []);

  /**
   * ピクセルの状態を初期化する
   */
  const clearPixels = useCallback(() => {
    applyChange((prev) => {
      const newBoard = structuredClone(prev);
      const emptyBoard = createEmptyBoard(prev.size);

      newBoard.pixels = emptyBoard.pixels;
      return newBoard;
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
    applyChange((prev) => {
      const size = prev.size;
      const newBoard = structuredClone(prev);

      for (let row = 0; row < size; row++) {
        // sizeビット分のランダム値を表す16進数を生成（例: size=8 → "A5"）
        const hex = randomHexForSize(size);
        // hexをsizeビットの2進数文字列に変換し、配列[0/1]に変換
        const bits = [...parseInt(hex, 16).toString(2).padStart(size, '0')].map((b) =>
          b === '1' ? 1 : 0,
        );

        // 各行のピクセルを更新
        for (let col = 0; col < size; col++) {
          newBoard.pixels[row][col].value = bits[col];
        }
      }

      return newBoard;
    });
  }, [applyChange]);

  /**
   * ボードの状態を元に戻す
   */
  const undo = useCallback(() => {
    if (undoStack.current.length === 0) {
      return;
    }

    setBoard((current) => {
      const prev = undoStack.current.pop()!;
      // 現在の状態を redo 用に積む
      redoStack.current.push(structuredClone(current));
      return prev;
    });
  }, []);

  /**
   * 元に戻したボードの状態を進める
   */
  const redo = useCallback(() => {
    if (redoStack.current.length === 0) {
      return;
    }

    setBoard((current) => {
      const newBoard = redoStack.current.pop()!;
      // 現在の状態を undo 用に積む
      undoStack.current.push(structuredClone(current));
      return newBoard;
    });
  }, []);

  return { board, handleTogglePixel, updateRowFromHex, clearPixels, randomizePixels, undo, redo };
}
