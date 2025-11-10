import type { FC } from 'react';

import { Grid } from '@/components/entities/grid';
import { Board, createEmptyBoard } from '@/components/entities/board';

interface Props {
  className?: string;
}

export const Preview: FC<Props> = () => {
  const board = createEmptyBoard();
  // TODO: スケール機能を実装する
  const pixelSize = 24;
  // TODO: カラーピッカー機能を実装する
  const gridColor = '#bababa';
  const pixelColor = '#269ae2';
  const boardColor = '#e4e4e7';

  return (
    <div style={{ display: 'flex' }}>
      {/* 行番号 */}
      <div className="flex flex-col justify-center mr-2 text-gray-500 text-sm leading-none">
        {Array.from({ length: board.size }, (_, i) => (
          <span
            key={`line-${i}`}
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: `${pixelSize}px`,
              height: `${pixelSize}px`,
            }}
          >
            {i + 1}
          </span>
        ))}
      </div>

      {/* 盤面 */}
      <div className="w-fit relative">
        <Grid color={gridColor} />
        <Board
          board={board}
          pixelColor={pixelColor}
          pixelSize={pixelSize}
          backgroundColor={boardColor}
        />
      </div>
    </div>
  );
};
