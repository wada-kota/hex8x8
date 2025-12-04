import type { FC } from 'react';

import { Grid } from '@/components/entities/grid';
import { Board } from '@/components/entities/board';

import { type BoardModel } from '@/components/entities/board';
import { type Coord } from '@/components/entities/pixel';

import * as styles from './styles';

interface Props {
  className?: string;

  /**
   * ボードの構成データ
   */
  board: BoardModel;

  /**
   * 描画色（前景色）
   */
  pixelColor: string;

  /**
   * 背景色
   */
  backgroundColor: string;

  /**
   * プレビュー上のピクセルをクリックして反転される時のコールバック
   */
  onTogglePixel: (coord: Coord) => void;
}

export const Preview: FC<Props> = ({
  className,
  board,
  pixelColor,
  backgroundColor,
  onTogglePixel,
}) => {
  // TODO: スケール機能を実装する
  const pixelSize = 24;
  // TODO: グリッド色の設定機能
  const gridColor = '#bababa';

  return (
    <div className={className} css={styles.container}>
      {/* 行番号 */}
      <div className="text-gray-500 text-sm leading-none" css={styles.indexColumn}>
        {Array.from({ length: board.size }, (_, i) => (
          <span key={`line-${i}`} css={styles.indexItem(pixelSize)}>
            {i + 1}
          </span>
        ))}
      </div>

      {/* 盤面 */}
      <div className="w-fit relative" css={styles.boardContainer}>
        <Grid color={gridColor} boardSize={board.size} pixelSize={pixelSize} />
        <Board
          board={board}
          pixelColor={pixelColor}
          pixelSize={pixelSize}
          backgroundColor={backgroundColor}
          onPixelClick={onTogglePixel}
        />
      </div>
    </div>
  );
};
