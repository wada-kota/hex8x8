import { useState, useRef, useCallback, useEffect } from 'react';

import type { BoardModel } from '@/components/entities/board';
import type { Coord } from '@/components/entities/pixel';
import type { UseTogglePixelReturn } from './types';

import { createEmptyBoard } from '@/components/entities/board';
import { togglePixel } from '@/components/features/toggle-pixel/model/togglePixel';
import { hexRowToBoard } from './hexRowToBoard';

export function useBoardState(initialSize = 8): UseTogglePixelReturn {
  const [board, setBoard] = useState<BoardModel>(() => createEmptyBoard(initialSize));

  /**
   * undo/redo 用スタック
   */
  const undoStack = useRef<BoardModel[]>([]);
  const redoStack = useRef<BoardModel[]>([]);

  const canUndo = undoStack.current.length > 0;
  const canRedo = redoStack.current.length > 0;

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
   * MCP Apps からのピクセルデータを受け取る
   */
  useEffect(() => {
    // 互換性のため、数値(0/1)または文字列(色コード|null)を受け入れる
    const handleMcpPixelsUpdate = (
      event: CustomEvent<{ pixels: (number | string | null)[][]; color?: string }>,
    ) => {
      const { pixels, color } = event.detail;

      if (!pixels || pixels.length !== 8) return;

      applyChange((prev) => {
        const newBoard = structuredClone(prev);

        for (let row = 0; row < 8; row++) {
          for (let col = 0; col < 8; col++) {
            const rawValue = pixels[row]?.[col];

            // ケース1: カラフル対応 (文字列)
            if (typeof rawValue === 'string') {
              newBoard.pixels[row][col].value = 1;
              newBoard.pixels[row][col].color = rawValue;
            }
            // ケース2: 透明 (null)
            else if (rawValue === null) {
              newBoard.pixels[row][col].value = 0;
              newBoard.pixels[row][col].color = undefined;
            }
            // ケース3: 従来の数値 (0/1)
            else if (typeof rawValue === 'number') {
              const value = rawValue === 1 ? 1 : 0;
              newBoard.pixels[row][col].value = value;
              newBoard.pixels[row][col].color = value === 1 ? color || '#FF6B35' : undefined;
            }
          }
        }

        return newBoard;
      });

      console.log('[hex8x8] Board updated from MCP pixels data');
    };

    window.addEventListener('mcp-pixels-update', handleMcpPixelsUpdate as EventListener);

    return () => {
      window.removeEventListener('mcp-pixels-update', handleMcpPixelsUpdate as EventListener);
    };
  }, [applyChange]);

  /**
   * 指定座標のピクセルを反転させる
   */
  const handleTogglePixel = useCallback(
    (coord: Coord, color: string) => {
      applyChange((prev) => togglePixel(prev, coord, color));
    },
    [applyChange],
  );

  /**
   * 1行分の16進数を受け取ってボード情報を更新する
   * ※入力確定時に使用する
   */
  const updateRowFromHex = useCallback((rowIndex: number, hex: string, color: string) => {
    applyChange((prev) => {
      // まずはHEXからボード状態を更新（この時点では色は考慮されない可能性がある）
      const updatedBoard = hexRowToBoard(prev, rowIndex, hex);

      // 更新された行のピクセルに対して、ONのものには色を設定する
      updatedBoard.pixels[rowIndex] = updatedBoard.pixels[rowIndex].map((pixel) => {
        if (pixel.value === 1) {
          // 既に色が設定されている場合は維持すべきかもしれないが、
          // Hex入力での上書き更新という文脈では「現在の色で塗る」方が直感的
          return { ...pixel, color };
        }
        // OFFの場合は色は不要（あるいはundefined）
        return { ...pixel, color: undefined };
      });

      return updatedBoard;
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
  const randomizePixels = useCallback(
    (color: string) => {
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
            const newVal = bits[col] as 0 | 1;
            newBoard.pixels[row][col].value = newVal;
            // ランダム生成時にONになったピクセルには色を設定する
            newBoard.pixels[row][col].color = newVal === 1 ? color : undefined;
          }
        }

        return newBoard;
      });
    },
    [applyChange],
  );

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

  return {
    board,
    canUndo,
    canRedo,
    handleTogglePixel,
    updateRowFromHex,
    clearPixels,
    randomizePixels,
    undo,
    redo,
  };
}
