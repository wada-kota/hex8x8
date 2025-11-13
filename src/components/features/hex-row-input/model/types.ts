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
