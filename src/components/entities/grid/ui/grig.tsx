import type { FC } from 'react';

import { DEFAULT_BOARD_SIZE } from '@/components/shared/config/board';

interface Props {
  className?: string;

  /**
   * グリッド線の色
   */
  color?: string;

  /**
   * ボード一辺のサイズ
   */
  boardSize?: number;

  /**
   * ピクセルのサイズ
   */
  pixelSize?: number;
}

export const Grid: FC<Props> = ({
  className,
  color = '#bababa',
  boardSize = DEFAULT_BOARD_SIZE,
  pixelSize = 24,
}) => {
  const totalSize = boardSize * pixelSize;

  // 縦線
  const verticalLines = Array.from({ length: boardSize - 1 }, (_, i) => {
    const x = (i + 1) * pixelSize;

    return (
      <line key={`v-${i}`} x1={x} y1={0} x2={x} y2={totalSize} stroke={color} strokeWidth={1} />
    );
  });

  // 横線
  const horizontalLines = Array.from({ length: boardSize - 1 }, (_, i) => {
    const y = (i + 1) * pixelSize;

    return (
      <line key={`h-${i}`} x1={0} y1={y} x2={totalSize} y2={y} stroke={color} strokeWidth={1} />
    );
  });

  return (
    <svg
      className={className}
      style={{ pointerEvents: 'none', position: 'absolute', inset: 0 }}
      width={totalSize}
      height={totalSize}
    >
      {/* 外枠 */}
      <rect
        x={0}
        y={0}
        width={totalSize}
        height={totalSize}
        fill="none"
        stroke={color}
        strokeWidth={2}
      />
      {[...verticalLines, ...horizontalLines]}
    </svg>
  );
};
