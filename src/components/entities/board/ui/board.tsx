import type { FC } from 'react';

import type { Board as BoardModel } from '../model/types';

import { Pixel } from '@/components/entities/pixel/ui/pixel';

interface Props {
  className?: string;

  /**
   * ボードの構成情報
   */
  board: BoardModel;

  /**
   * ピクセルの色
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
}

export const Board: FC<Props> = ({
  className,
  board,
  pixelColor,
  pixelSize = 24,
  backgroundColor = '#e4e4e7',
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
          color={pixelColor}
          size={pixelSize}
        />
      ))}
    </div>
  );
};
