import type { FC } from 'react';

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
  return (
    <div
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${board.size}, ${pixelSize}px)`,
        gridTemplateRows: `repeat(${board.size}, ${pixelSize}px)`,
        backgroundColor,
      }}
    >
      {board.pixels.flat().map((pixel) => (
        <Pixel
          key={`${pixel.coord.row}-${pixel.coord.col}`}
          coord={pixel.coord}
          value={pixel.value}
          // 個別の色が指定されていればそれを使い、なければデフォルト色（現在の選択色など）を使う
          color={pixel.color ?? pixelColor}
          size={pixelSize}
          onClick={onPixelClick}
        />
      ))}
    </div>
  );
};
