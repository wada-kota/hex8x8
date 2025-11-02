import type { Pixel } from '@/components/entities/pixel/model/types';

/**
 * ボードのデータ構造
 */
export interface Board {
  /**
   * ボードの一辺の長さ
   */
  size: number;

  /**
   * ピクセルの2次元配列
   */
  pixels: Pixel[][];
}
