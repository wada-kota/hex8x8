import { createBoardPng } from '@/components/features/download';
import type { ShareOptions, ShareResult } from '../model/types';

/**
 * BlobをBase64文字列に変換
 */
function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        resolve(result);
      } else {
        reject(new Error('Failed to convert blob to base64'));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * 画像付きでX（Twitter）に投稿
 */
export async function shareOnXWithImage({
  board,
  pixelColor,
  backgroundColor,
  text,
}: ShareOptions): Promise<ShareResult> {
  try {
    // 画像生成
    const blob = await createBoardPng(
      board,
      {
        pixelColor,
        backgroundColor,
        scale: 48,
        grid: { enabled: true },
      },
      'browser',
    );

    if (!blob) {
      return {
        success: false,
        error: 'Failed to generate image',
      };
    }

    if (!(blob instanceof Blob)) {
      return {
        success: false,
        error: 'Invalid image format',
      };
    }

    // BlobをBase64に変換
    const base64 = await blobToBase64(blob);

    // API Routeにリクエスト
    const response = await fetch('/api/share/tweet', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageData: base64,
        text: text,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: result.error || result.details || 'Failed to share on X',
      };
    }

    return {
      success: true,
      tweetUrl: result.tweetUrl,
    };
  } catch (error) {
    console.error('Share on X error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}
