import type { FC, PointerEvent as ReactPointerEvent } from 'react';

import type { Board as BoardModel } from '../model/types';
import type { Coord } from '@/components/entities/pixel';

import { Pixel } from '@/components/entities/pixel/ui/pixel';

interface Props {
  className?: string;

  /**
   * ボードの構成情報
   */
  board: BoardModel;

  /**
   * ピクセルの色（デフォルト）
   * ※個別のピクセルに色が指定されていない場合に使用される
   */
  pixelColor: string;

  /**
   * ピクセルのサイズ
   */
  pixelSize?: number;

  /**
   * ボードの背景色
   */
  backgroundColor?: string;

  /**
   * ピクセルをクリックした時のコールバック
   */
  onPixelClick?: (coord: Coord) => void;
}

export const Board: FC<Props> = ({
  className,
  board,
  pixelColor,
  pixelSize = 24,
  backgroundColor = '#e4e4e7',
  onPixelClick,
}) => {
  // ポインタ位置を最寄りセルにスナップしてからクリック座標を決定する
  // 境界上の誤タップを防ぎ、セル単位で確実にヒットさせるための処理
  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!onPixelClick) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const calcIndex = (value: number) =>
      Math.min(Math.max(Math.floor(value / pixelSize), 0), board.size - 1);

    const row = calcIndex(y);
    const col = calcIndex(x);

    onPixelClick({ row, col });
  };

  return (
    <div
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${board.size}, ${pixelSize}px)`,
        gridTemplateRows: `repeat(${board.size}, ${pixelSize}px)`,
        backgroundColor,
      }}
      onPointerDown={handlePointerDown}
    >
      {board.pixels.flat().map((pixel) => (
        <Pixel
          key={`${pixel.coord.row}-${pixel.coord.col}`}
          coord={pixel.coord}
          value={pixel.value}
          // 個別の色が指定されていればそれを使い、なければデフォルト色（現在の選択色など）を使う
          color={pixel.color ?? pixelColor}
          size={pixelSize}
        />
      ))}
    </div>
  );
};
