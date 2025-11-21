import type { ChangeEvent } from 'react';

export interface UseHexRowInputParams {
  /**
   * 行インデックス
   */
  rowIndex: number;

  /**
   * 16進数に正規化済みの値
   */
  normalizedValue: string;

  /**
   * 正規値を変更した時のコールバック
   */
  onChangeNormalized?: (rowIndex: number, newValue: string) => void;
}

export interface UseHexRowInputReturn {
  /**
   * 入力値
   */
  value: string;

  /**
   * 入力値が不正かどうか
   */
  isError: boolean;

  /**
   * 入力された時のコールバック
   */
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;

  /**
   * 入力が確定した時のコールバック
   */
  handleBlur: () => void;
}
