import type { BoardModel } from '@/components/entities/board';

/**
 * 指定されたHex文字列をボードの特定の行に適用し、新しいボードモデルを返す。
 * この関数は状態を更新せず、新しいボードの状態を計算する純粋関数。
 */
export function hexRowToBoard(prev: BoardModel, rowIndex: number, hex: string): BoardModel {
  const size = prev.size;

  // Hexを2進数文字列に変換し、ボードサイズに合わせてゼロ埋め
  const bits = parseInt(hex, 16)
    .toString(2)
    .padStart(size, '0')
    .split('')
    .map((bit) => (bit === '1' ? 1 : 0));

  // ボードをクローンし、新しい状態を計算
  const newBoard = structuredClone(prev);

  for (let col = 0; col < size; col++) {
    newBoard.pixels[rowIndex][col].value = bits[col];
  }

  return newBoard;
}
