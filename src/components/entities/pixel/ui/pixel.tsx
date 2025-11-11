import type { FC } from 'react';

import type { Pixel as PixelModel } from '../model/types';
import type { Coord } from '@/components/entities/pixel';

interface Props extends Pick<PixelModel, 'coord' | 'value'> {
  className?: string;

  /**
   * ピクセルの色
   */
  color?: string;

  /**
   * ピクセルのサイズ
   */
  size?: number;

  /**
   * ピクセルをクリックした時のコールバック
   */
  onClick?: (coord: Coord) => void;
}

export const Pixel: FC<Props> = ({
  className,
  coord,
  value,
  color = '#000',
  size = 14,
  onClick,
}) => {
  const { row, col } = coord;

  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        backgroundColor: value ? color : 'transparent',
        cursor: 'pointer',
      }}
      data-row={row}
      data-col={col}
      onClick={() => onClick?.(coord)}
    />
  );
};
