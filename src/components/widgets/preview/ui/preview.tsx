import { type FC, useRef, useEffect, useState } from 'react';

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
  const containerRef = useRef<HTMLDivElement>(null);
  const indexColumnRef = useRef<HTMLDivElement>(null);
  const [pixelSize, setPixelSize] = useState(24);
  // TODO: グリッド色の設定機能
  const gridColor = '#bababa';

  useEffect(() => {
    const container = containerRef.current;
    const indexColumn = indexColumnRef.current;
    if (!container || !indexColumn) return;

    const updatePixelSize = () => {
      const indexRatio = 0.7;
      const indexMargin = 6;

      const { width } = container.getBoundingClientRect();

      // 行番号列 0.7 列ぶん + 右マージンを考慮
      const widthPerCell = Math.floor((width - indexMargin) / (board.size + indexRatio));
      const nextPixelSize = Math.max(1, Math.min(widthPerCell, 56));

      setPixelSize((prev) => (prev === nextPixelSize ? prev : nextPixelSize));
    };

    // 初回計算
    updatePixelSize();

    // ResizeObserver でサイズ変更を監視
    const resizeObserver = new ResizeObserver(() => {
      // レイアウト反映後に計算して揺れを抑える
      requestAnimationFrame(updatePixelSize);
    });
    resizeObserver.observe(container);

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [board.size]);

  return (
    <div ref={containerRef} className={className} css={styles.container}>
      {/* 行番号 */}
      <div
        ref={indexColumnRef}
        className="text-gray-500 text-sm leading-none"
        css={styles.indexColumn}
      >
        {Array.from({ length: board.size }, (_, i) => (
          <span key={`line-${i}`} css={styles.indexItem(pixelSize)}>
            {i + 1}
          </span>
        ))}
      </div>

      {/* 盤面 */}
      <div css={styles.boardContainer(board.size, pixelSize)}>
        {/* 透明背景レイヤー（最下層） */}
        <div css={styles.transparentBackground(board.size, pixelSize)} />

        {/* 背景レイヤー（中間層、ピクセル含む） */}
        <div css={styles.boardLayer}>
          <Board
            board={board}
            pixelColor={pixelColor}
            pixelSize={pixelSize}
            backgroundColor={backgroundColor}
            onPixelClick={onTogglePixel}
          />
        </div>

        {/* グリッドレイヤー（最上層） */}
        <div css={styles.gridLayer}>
          <Grid color={gridColor} boardSize={board.size} pixelSize={pixelSize} />
        </div>
      </div>

      {/* 見た目上のバランスを取るためのスペーサー（行番号列と同じ幅） */}
      <div css={styles.indexSpacer(board.size, pixelSize)} aria-hidden />
    </div>
  );
};
