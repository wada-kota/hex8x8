import { type FC } from 'react';

import { Preview } from '@/components/widgets/preview';
import { HexEditor } from '@/components/widgets/hex-editor';
import { ColorEditor, useColorState } from '@/components/widgets/color-editor';
import { Button } from '@/components/shared/ui/button';
import { Icon } from '@/components/shared/ui/icons/icon';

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

  const colorState = useColorState();
  const rows = boardToHexRows(board);

  return (
    <div css={styles.pageContainer}>
      <div css={styles.previewColumn}>
        <Preview
          board={board}
          // ここで渡す pixelColor はデフォルト色として使われる（colorが未設定のピクセル用）
          // 新規に塗る際は handleTogglePixel に渡す色が使われる
          pixelColor={colorState.colors.foreground}
          backgroundColor={colorState.colors.background}
          onTogglePixel={(coord) => handleTogglePixel(coord, colorState.colors.foreground)}
        />

        <div css={styles.buttonContainer}>
          <Button size="lg">
            <Icon icon="download" />
            Download PNG
          </Button>
          <Button variant="secondary" size="lg">
            <Icon icon="share" />
            Share on X (Twitter)
          </Button>
        </div>
      </div>

      <div css={styles.editorColumn}>
        <HexEditor
          rows={rows}
          canUndo={canUndo}
          canRedo={canRedo}
          onUpdateHex={(rowIndex, hex) =>
            updateRowFromHex(rowIndex, hex, colorState.colors.foreground)
          }
          onRandomPixels={() => randomizePixels(colorState.colors.foreground)}
          onClearPixels={clearPixels}
          onUndo={undo}
          onRedo={redo}
        />
        <ColorEditor colorState={colorState} />
      </div>
    </div>
  );
};
