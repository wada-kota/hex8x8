import type { BoardModel } from '@/components/entities/board';
import type { Coord } from '@/components/entities/pixel';

export interface UseTogglePixelReturn {
  /**
   * ボードの構成情報
   */
  board: BoardModel;

  /**
   * 指定座標のピクセルを反転させる
   */
  handleTogglePixel: (coord: Coord) => void;
}
