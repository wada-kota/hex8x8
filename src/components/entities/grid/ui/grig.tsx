import type { FC, CSSProperties } from 'react';

interface Props {
  className?: string;

  /**
   * グリッド線の色
   */
  color?: string;

  /**
   * ピクセルのサイズ
   */
  pixelSize?: number;
}

export const Grid: FC<Props> = ({ className, color = '#bababa', pixelSize = 24 }) => {
  const gridStyle: CSSProperties = {
    backgroundImage: `
      linear-gradient(to right, ${color} 1px, transparent 1px),
      linear-gradient(to bottom, ${color} 1px, transparent 1px)
    `,
    backgroundSize: `${pixelSize}px ${pixelSize}px`,
    pointerEvents: 'none',
    position: 'absolute',
    inset: 0,
  };

  return <div className={className} style={gridStyle} />;
};
