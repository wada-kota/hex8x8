// src/components/features/download/lib/downloadBoardAsPng.ts
import type { BoardModel } from '@/components/entities/board';
import { createBoardPng } from './createBoardPng';
import type { Options } from '../model/types';

interface DownloadOptions extends Options {
  /**
   * ダウンロードするファイル名
   */
  fileName?: string;
}

/**
 * ブラウザ専用: PNG を生成して即ダウンロードさせる
 */
export async function downloadBoardAsPng(
  board: BoardModel,
  {
    pixelColor,
    backgroundColor,
    scale = 32,
    grid = { enabled: true },
    fileName = 'pixel-art.png',
  }: DownloadOptions,
): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    throw new Error(
      'downloadBoardAsPng is browser-only. Use createBoardPng with env="server" on the server.',
    );
  }

  const blob = await createBoardPng(board, { pixelColor, backgroundColor, scale, grid }, 'browser');
  if (!blob) return;

  if (!(blob instanceof Blob)) {
    console.warn('createBoardPng (browser env) returned non-Blob. Skip download.');
    return;
  }

  // Blob を URL に変換してダウンロード
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
}
