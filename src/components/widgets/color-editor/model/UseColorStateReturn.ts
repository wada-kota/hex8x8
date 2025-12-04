import type { Dispatch, SetStateAction } from 'react';
import type { ColorResult } from 'react-color';

export type ColorKey = 'foreground' | 'background';
export type RecentColorsState = Record<ColorKey, string[]>;

export interface UseColorState {
  /**
   * 前景色と背景色のカラーコード .e.g #123456
   */
  colors: {
    foreground: string;
    background: string;
  };

  /**
   * 選択されている色キー
   * - foreground
   * - background
   */
  activeColorKey: ColorKey;

  /**
   * 最近使った色の履歴リスト
   */
  recentColors: RecentColorsState;

  /**
   * 選択されている色キーの色コード .e.g #123456
   */
  activeColor: string;

  /**
   * 選択されている色の履歴リスト
   */
  activeRecentColors: string[];

  /**
   * 選択されている色の詳細情報（HSLなどを含む）
   */
  activeColorDetail?: ColorResult;

  /**
   * 色キーを変更した時のコールバック
   */
  setActiveColorKey: Dispatch<SetStateAction<ColorKey>>;

  /**
   * カラーピッカーを操作して色を変更した時のコールバック
   */
  updateColor: (color: ColorResult) => void;

  /**
   * カラーピッカーの操作が完了した時のコールバック
   */
  commitColor: (color: ColorResult) => void;

  /**
   * 背景色を transparent にリセットする
   */
  setTransparentBackground: () => void;
}
