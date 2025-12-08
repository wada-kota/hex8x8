export interface GridOption {
  /**
   * グリッド線を描画するかどうか
   */
  enabled: boolean;

  /**
   * グリッド線の色
   */
  color?: string;

  /**
   * グリッド線の幅
   */
  lineWidth?: number;
}

export interface Options {
  /**
   * ピクセルの色
   */
  pixelColor: string;

  /**
   * 背景色
   */
  backgroundColor: string;

  /**
   * 1ピクセルあたりの出力サイズ（px）
   */
  scale?: number;

  /**
   * グリッド線の描画設定
   */
  grid?: GridOption;
}

/**
 * 実行環境（browser or server）
 */
export type Env = 'browser' | 'server';

/**
 * ダウンロードしたPNGの結果
 */
export type CreatePngResult = Blob | Buffer;
