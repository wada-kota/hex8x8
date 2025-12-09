import { type FC, useCallback, useState } from 'react';

import { Preview } from '@/components/widgets/preview';
import { HexEditor } from '@/components/widgets/hex-editor';
import { ColorEditor, useColorState } from '@/components/widgets/color-editor';
import { Button } from '@/components/shared/ui/button';
import { Icon } from '@/components/shared/ui/icons/icon';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/shared/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/shared/ui/sheet';
import { useToast } from '@/components/shared/ui/toast';

import { useBoardState, boardToHexRows } from '@/components/widgets/board-editor';

import { DEFAULT_BOARD_SIZE } from '@/components/shared/config/board';
import { downloadBoardAsPng, createBoardPng } from '@/components/features/download';
import { shareOnXWithImage } from '@/components/features/share-on-x';

import * as styles from './styles';
import {
  sheetTitleWithPadding,
  modalContent,
  previewImage,
  tweetLabel,
  tweetTextarea,
} from './styles';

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

  const { addToast } = useToast();

  // 確認モーダルの状態
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const [tweetText, setTweetText] = useState<string>('#hex8x8 #pixelart');
  const [isPosting, setIsPosting] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);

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

  // 確認画面を開く（画像を生成してプレビュー表示）
  const handleOpenShareModal = useCallback(async () => {
    try {
      // 画像を生成
      const blob = await createBoardPng(
        board,
        {
          pixelColor: colorState.colors.pixel,
          backgroundColor: colorState.colors.background,
          scale: 48,
          grid: { enabled: true },
        },
        'browser',
      );

      if (!blob || !(blob instanceof Blob)) {
        addToast({
          title: 'エラー',
          description: '画像の生成に失敗しました',
          variant: 'destructive',
        });
        return;
      }

      // Blob URLを作成してプレビュー表示
      const url = URL.createObjectURL(blob);
      setPreviewImageUrl(url);
      setIsShareModalOpen(true);
    } catch (error) {
      console.error('Failed to generate preview image:', error);
      addToast({
        title: 'エラー',
        description: '画像の生成に失敗しました',
        variant: 'destructive',
      });
    }
  }, [board, colorState.colors.pixel, colorState.colors.background]);

  // モーダルを閉じる
  const handleCloseShareModal = useCallback(() => {
    setIsShareModalOpen(false);
    // Blob URLをクリーンアップ
    if (previewImageUrl) {
      URL.revokeObjectURL(previewImageUrl);
      setPreviewImageUrl(null);
    }
  }, [previewImageUrl]);

  // 確認ダイアログを開く
  const handleOpenConfirmDialog = useCallback(() => {
    setIsConfirmDialogOpen(true);
  }, []);

  // 確認ダイアログを閉じる
  const handleCloseConfirmDialog = useCallback(() => {
    setIsConfirmDialogOpen(false);
  }, []);

  // 実際に投稿する
  const handleConfirmShare = useCallback(async () => {
    if (!previewImageUrl) return;

    setIsPosting(true);
    try {
      const result = await shareOnXWithImage({
        board,
        pixelColor: colorState.colors.pixel,
        backgroundColor: colorState.colors.background,
        text: tweetText,
      });

      if (result.success) {
        // 成功したらツイートURLを開く
        if (result.tweetUrl) {
          window.open(result.tweetUrl, '_blank');
        }
        setIsConfirmDialogOpen(false);
        handleCloseShareModal();
        addToast({
          title: '投稿完了',
          description: 'Xに投稿しました！',
          variant: 'default',
        });
      } else {
        addToast({
          title: '投稿失敗',
          description: `Xへの投稿に失敗しました: ${result.error}`,
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Failed to share on X:', error);
      addToast({
        title: '投稿失敗',
        description: 'Xへの投稿に失敗しました',
        variant: 'destructive',
      });
    } finally {
      setIsPosting(false);
    }
  }, [
    board,
    colorState.colors.pixel,
    colorState.colors.background,
    tweetText,
    previewImageUrl,
    handleCloseShareModal,
  ]);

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
          <Button variant="secondary" css={styles.button} onClick={handleOpenShareModal}>
            <Icon icon="share" />
            Share on X
          </Button>
        </div>
      </div>

      {/* 投稿確認モーダル */}
      <Sheet open={isShareModalOpen} onOpenChange={setIsShareModalOpen}>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle css={sheetTitleWithPadding}>Xに投稿する</SheetTitle>
            <SheetDescription>内容を確認してから投稿してください。</SheetDescription>
          </SheetHeader>

          <div css={modalContent}>
            {/* 画像プレビュー */}
            {previewImageUrl && (
              <div css={{ display: 'flex', justifyContent: 'center' }}>
                <img src={previewImageUrl} alt="Preview" css={previewImage} />
              </div>
            )}

            {/* ツイート本文プレビュー */}
            <div>
              <label css={tweetLabel}>ツイート本文</label>
              <textarea
                value={tweetText}
                onChange={(e) => setTweetText(e.target.value)}
                css={tweetTextarea}
                placeholder="ツイート本文を入力..."
              />
            </div>
          </div>

          <SheetFooter>
            <Button onClick={handleOpenConfirmDialog} disabled={isPosting || !previewImageUrl}>
              {isPosting ? '投稿中...' : '投稿する'}
            </Button>
            <Button variant="secondary" onClick={handleCloseShareModal} disabled={isPosting}>
              キャンセル
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* 最終確認ダイアログ */}
      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>投稿の確認</DialogTitle>
            <DialogDescription style={{ paddingTop: '8px' }}>
              本当にXに投稿してよろしいですか？
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="secondary" onClick={handleCloseConfirmDialog} disabled={isPosting}>
              キャンセル
            </Button>
            <Button onClick={handleConfirmShare} disabled={isPosting}>
              {isPosting ? '投稿中...' : '投稿する'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
