import { type FC, useCallback } from 'react';

import { Preview } from '@/components/widgets/preview';
import { HexEditor } from '@/components/widgets/hex-editor';
import { ColorEditor, useColorState } from '@/components/widgets/color-editor';
import { Button } from '@/components/shared/ui/button';
import { Icon } from '@/components/shared/ui/icons/icon';

import { useBoardState, boardToHexRows } from '@/components/widgets/board-editor';

import { DEFAULT_BOARD_SIZE } from '@/components/shared/config/board';
import { downloadBoardAsPng } from '@/components/features/download/lib/downloadBoardAsPng';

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
  const handleDownloadPng = useCallback(() => {
    downloadBoardAsPng(board, {
      pixelColor: colorState.colors.pixel,
      backgroundColor: colorState.colors.background,
      // TODO: 出力スケールのUI連動（ユーザ指定）を実装する
      scale: 48,
      // TODO: グリッド線の有無・色をUIで切り替えできるようにする
      grid: { enabled: true },
      fileName: 'pixel-art.png',
    });
  }, [board, colorState.colors.background, colorState.colors.pixel]);

  return (
    <div css={styles.pageContainer}>
      <h2 css={styles.title}>Pixel Art Creator</h2>
      <div css={styles.previewColumn}>
        <Preview
          board={board}
          // ここで渡す pixelColor はデフォルト色として使われる（colorが未設定のピクセル用）
          // 新規に塗る際は handleTogglePixel に渡す色が使われる
          pixelColor={colorState.colors.pixel}
          backgroundColor={colorState.colors.background}
          onTogglePixel={(coord) => handleTogglePixel(coord, colorState.colors.pixel)}
        />

        {/* アクションボタン */}
        <div css={styles.actionsContainer}>
          {/* Undo・Redo */}
          <div css={styles.undoRedoButtons}>
            <Button variant="ghost" size="icon-sm" disabled={!canUndo} onClick={undo}>
              <Icon icon="undo" />
            </Button>
            <Button variant="ghost" size="icon-sm" disabled={!canRedo} onClick={redo}>
              <Icon icon="redo" />
            </Button>
          </div>

          {/* ランダム生成・リセット */}
          <div css={styles.operationButtons}>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => randomizePixels(colorState.colors.pixel)}
            >
              <Icon icon="dice" />
              Randomize
            </Button>
            <Button variant="destructive" size="sm" onClick={clearPixels}>
              <Icon icon="trash" />
              Clear
            </Button>
          </div>
        </div>

        <div css={styles.buttonContainer}>
          <Button css={styles.button} onClick={handleDownloadPng}>
            <Icon icon="download" />
            Download PNG
          </Button>
          <Button variant="secondary" css={styles.button}>
            <Icon icon="share" />
            Share on X
          </Button>
        </div>
      </div>

      <div css={styles.editorColumn}>
        {/* ヘキサエディタ */}
        <div css={styles.hexEditorWrapper}>
          <h3 css={styles.sectionTitle}>
            <Icon icon="code" size={18} />
            HEX Editor
          </h3>
          <HexEditor
            rows={rows}
            onUpdateHex={(rowIndex, hex) =>
              updateRowFromHex(rowIndex, hex, colorState.colors.pixel)
            }
          />
        </div>

        {/* カラーエディタ */}
        <div css={styles.colorEditorWrapper}>
          <h3 css={styles.sectionTitle}>
            <Icon icon="palette" size={16} />
            Color Palette
          </h3>
          <ColorEditor colorState={colorState} />
        </div>
      </div>
    </div>
  );
};
