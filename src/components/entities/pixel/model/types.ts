/**
 * ドット（1ピクセル）を表すデータ構造
 */
export interface Pixel {
  /**
   * 位置情報（row, col）
   */
  coord: Coord;

  /**
   * 状態（value: 0 or 1）
   */
  value: 0 | 1;

  /**
   * ピクセルの色
   * ※指定がない場合はデフォルトの色が使用される
   */
  color?: string;
}

/**
 * ピクセルの座標を表す型
 * - row: 行インデックス（上からの位置）
 * - col: 列インデックス（左からの位置）
 */
export interface Coord {
  /**
   * 行番号
   */
  row: number;

  /**
   * 列番号
   */
  col: number;
}
