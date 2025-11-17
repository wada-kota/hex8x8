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

  return { board, setBoard, handleTogglePixel };
}
