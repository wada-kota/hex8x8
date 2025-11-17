import type { BoardModel } from '@/components/entities/board';

/**
 * ボード情報をHexに変換する
 */
export function boardToHexRows(board: BoardModel): string[] {
  return board.pixels.map((row) => {
    // プレビュー1行分の2進数
    const bits = row.map((px) => px.value).join('');

    // プレビュー1行分の16進数
    const hex = parseInt(bits, 2).toString(16).toUpperCase().padStart(2, '0');
    return hex;
  });
}
