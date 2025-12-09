import type { BoardModel } from '@/components/entities/board';

/**
 * X（Twitter）共有のオプション
 */
export interface ShareOptions {
  /**
   * ボードデータ
   */
  board: BoardModel;

  /**
   * ピクセルの色
   */
  pixelColor: string;

  /**
   * 背景色
   */
  backgroundColor: string;

  /**
   * ツイート本文（オプション）
   * 指定しない場合はデフォルトのテキストが使用される
   */
  text?: string;
}

/**
 * 共有結果
 */
export interface ShareResult {
  /**
   * 成功したかどうか
   */
  success: boolean;

  /**
   * ツイートURL（成功時）
   */
  tweetUrl?: string;

  /**
   * エラーメッセージ（失敗時）
   */
  error?: string;
}
