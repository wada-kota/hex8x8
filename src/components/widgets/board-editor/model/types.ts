import type { BoardModel } from '@/components/entities/board';
import type { Coord } from '@/components/entities/pixel';

export interface UseTogglePixelReturn {
  /**
   * ボードの構成情報
   */
  board: BoardModel;

  /**
   * Undo（取り消し）が可能かどうか
   */
  canUndo: boolean;

  /**
   * Redo（やり直し）が可能かどうか
   */
  canRedo: boolean;

  /**
   * 指定座標のピクセルを反転させる
   */
  handleTogglePixel: (coord: Coord) => void;

  /**
   * 1行分の16進数を受け取ってボード情報を更新する
   */
  updateRowFromHex: (rowIndex: number, hex: string) => void;

  /**
   * ピクセル状態を初期化する
   */
  clearPixels: () => void;

  /**
   * ピクセル状態をランダムに更新する
   */
  randomizePixels: () => void;

  /**
   * ボードの状態を元に戻す
   */
  undo: () => void;

  /**
   * 元に戻したボードの状態を進める
   */
  redo: () => void;
}
