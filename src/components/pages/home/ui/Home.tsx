import { type FC } from 'react';

import { Preview } from '@/components/widgets/preview';
import { HexEditor } from '@/components/widgets/hex-editor';
import { ColorEditor } from '@/components/widgets/color-editor';

import { useBoardState, boardToHexRows } from '@/components/widgets/board-editor';

import { DEFAULT_BOARD_SIZE } from '@/components/shared/config/board';

import * as styles from './styles';

export const Home: FC = () => {
  // TODO: ボードサイズ変更機能の実装（ローンチ後）
  const {
    board,
    canUndo,
    canRedo,
    handleTogglePixel,
    updateRowFromHex,
    randomizePixels,
    clearPixels,
    undo,
    redo,
  } = useBoardState(DEFAULT_BOARD_SIZE);
  const rows = boardToHexRows(board);

  return (
    <div css={styles.pageContainer}>
      <div css={styles.contentWrapper}>
        <Preview board={board} onTogglePixel={handleTogglePixel} />

        <div css={styles.editorColumn}>
          <ColorEditor />
          <HexEditor
            rows={rows}
            canUndo={canUndo}
            canRedo={canRedo}
            onUpdateHex={updateRowFromHex}
            onRandomPixels={randomizePixels}
            onClearPixels={clearPixels}
            onUndo={undo}
            onRedo={redo}
          />
        </div>
      </div>
    </div>
  );
};
