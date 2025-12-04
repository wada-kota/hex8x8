import { describe, it, expect } from 'vitest';

import { togglePixel } from './togglePixel';
import { createEmptyBoard } from '@/components/entities/board';

import type { Coord } from '@/components/entities/pixel';

describe('togglePixel', () => {
  it('指定した座標のピクセル値を反転できる', () => {
    const board = createEmptyBoard(3);
    const coord: Coord = { row: 1, col: 2 };
    const color = '#000000';

    // 初期状態は全部 0 のはず
    expect(board.pixels[1][2].value).toBe(0);

    const updated = togglePixel(board, coord, color);

    // 該当ピクセルだけが反転している
    expect(updated.pixels[1][2].value).toBe(1);
    // 他のピクセルは変化していない
    expect(updated.pixels[0][0].value).toBe(0);
  });

  it('イミュータブルに動作する（元の board が変化しない）', () => {
    const board = createEmptyBoard(2);
    const coord: Coord = { row: 0, col: 0 };
    const color = '#000000';

    const updated = togglePixel(board, coord, color);
    expect(board.pixels[0][0].value).toBe(0);
    expect(updated.pixels[0][0].value).toBe(1);
    expect(updated).not.toBe(board);
  });
});
