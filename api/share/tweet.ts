import type { VercelRequest, VercelResponse } from '@vercel/node';
import { TwitterApi } from 'twitter-api-v2';

interface TweetRequestBody {
  /**
   * Base64エンコードされた画像データ
   */
  imageData: string;

  /**
   * ツイート本文
   */
  text?: string;
}

/**
 * 許可するオリジンのリストを取得
 */
function getAllowedOrigins(requestOrigin?: string): string[] {
  // 環境変数から許可オリジンを取得（カンマ区切り）
  const envOrigins = process.env.ALLOWED_ORIGINS;
  const origins: string[] = envOrigins ? envOrigins.split(',').map((o) => o.trim()) : [];

  // VercelのデプロイURLパターン（プレビュー・本番）
  if (requestOrigin && /^https:\/\/hex8x8.*\.vercel\.app$/.test(requestOrigin)) {
    origins.push(requestOrigin);
  }

  // 開発環境ではlocalhostも許可
  if (process.env.NODE_ENV === 'development' || !process.env.VERCEL) {
    origins.push('http://localhost:3001');
  }

  return [...new Set(origins)];
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const requestOrigin = req.headers.origin;
  // 許可するオリジンのリストを取得
  const allowedOrigins = getAllowedOrigins(requestOrigin);

  // CORS設定（許可されたオリジンのみ）
  if (requestOrigin && allowedOrigins.includes(requestOrigin)) {
    res.setHeader('Access-Control-Allow-Origin', requestOrigin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // OPTIONSリクエストの処理
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // POSTリクエストのみ許可
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { imageData, text }: TweetRequestBody = req.body;

    // バリデーション
    if (!imageData) {
      return res.status(400).json({ error: 'Image data is required' });
    }

    // 環境変数の確認
    if (
      !process.env.X_API_KEY ||
      !process.env.X_API_SECRET ||
      !process.env.X_ACCESS_TOKEN ||
      !process.env.X_ACCESS_TOKEN_SECRET
    ) {
      return res.status(500).json({ error: 'Twitter API credentials are not configured' });
    }

    // Twitter APIクライアント初期化
    const twitterClient = new TwitterApi({
      appKey: process.env.X_API_KEY,
      appSecret: process.env.X_API_SECRET,
      accessToken: process.env.X_ACCESS_TOKEN,
      accessSecret: process.env.X_ACCESS_TOKEN_SECRET,
    });

    // Base64画像データをBufferに変換
    const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '');
    const imageBuffer = Buffer.from(base64Data, 'base64');

    // 画像をTwitterにアップロード
    const mediaId = await twitterClient.v1.uploadMedia(imageBuffer, {
      mimeType: 'image/png',
    });

    // デフォルトのツイート本文
    const tweetText = text || '#hex8x8 #ドット絵 #pixelart #randomart';

    // ツイート投稿
    const tweet = await twitterClient.v2.tweet({
      text: tweetText,
      media: {
        media_ids: [mediaId],
      },
    });

    // 成功レスポンス
    res.status(200).json({
      success: true,
      tweetId: tweet.data.id,
      tweetUrl: `https://twitter.com/i/status/${tweet.data.id}`,
    });
  } catch (error) {
    console.error('Twitter API Error:', error);

    // エラーレスポンス
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    const errorCode = error instanceof Error && 'code' in error ? error.code : undefined;

    res.status(500).json({
      error: 'Failed to post tweet',
      details: errorMessage,
      code: errorCode,
    });
  }
}
