const { TwitterApi } = require('twitter-api-v2');
const { createCanvas } = require('canvas');

// プロジェクトの型定義を簡略化したもの
function createEmptyBoard(size = 8) {
  const pixels = Array.from({ length: size }, (_, row) =>
    Array.from({ length: size }, (_, col) => ({
      coord: { row, col },
      value: 0,
    })),
  );

  return {
    size,
    pixels,
  };
}

// Twitter APIクライアント初期化（APIキーが設定されている場合のみ）
let twitterClient = null;
if (
  process.env.X_API_KEY &&
  process.env.X_API_SECRET &&
  process.env.X_ACCESS_TOKEN &&
  process.env.X_ACCESS_TOKEN_SECRET
) {
  twitterClient = new TwitterApi({
    appKey: process.env.X_API_KEY,
    appSecret: process.env.X_API_SECRET,
    accessToken: process.env.X_ACCESS_TOKEN,
    accessSecret: process.env.X_ACCESS_TOKEN_SECRET,
  });
}

/**
 * ボード1行（sizeビット）をランダムに生成し、16進数表記へ変換した文字列を返す
 */
function randomHexForSize(size) {
  // 16進数1桁は2進数4bitのため、1行のサイズによって必要なhex桁数が決まる
  const hexDigits = Math.ceil(size / 4);
  // 1行のピクセルパターンの総数
  const maxValue = 2 ** size;

  const n = Math.floor(Math.random() * maxValue);
  return n.toString(16).toUpperCase().padStart(hexDigits, '0');
}

/**
 * ランダムなピクセルアートを生成
 */
function generateRandomArt(boardSize = 8) {
  const board = createEmptyBoard(boardSize);

  // ランダムな色を生成
  const colors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#96CEB4',
    '#FECA57',
    '#FF9FF3',
    '#54A0FF',
    '#5F27CD',
    '#00D2D3',
    '#FF9F43',
    '#FF3838',
    '#FF9F43',
    '#EE5A24',
    '#009432',
    '#0652DD',
    '#9980FA',
    '#FDA7DF',
    '#F79F1F',
    '#A3CB38',
    '#1289A7',
  ];
  const pixelColor = colors[Math.floor(Math.random() * colors.length)];
  const backgroundColor = '#FFFFFF';

  for (let row = 0; row < board.size; row++) {
    // sizeビット分のランダム値を表す16進数を生成（例: size=8 → "A5"）
    const hex = randomHexForSize(board.size);
    // hexをsizeビットの2進数文字列に変換し、配列[0/1]に変換
    const bits = [...parseInt(hex, 16).toString(2).padStart(board.size, '0')].map((b) =>
      b === '1' ? 1 : 0,
    );

    // 各行のピクセルを更新
    for (let col = 0; col < board.size; col++) {
      const newVal = bits[col];
      board.pixels[row][col].value = newVal;
      // ランダム生成時にONになったピクセルには色を設定する
      board.pixels[row][col].color = newVal === 1 ? pixelColor : undefined;
    }
  }

  return { board, pixelColor, backgroundColor };
}

/**
 * ボードをPNG画像に変換
 */
function boardToPng(board, pixelColor = '#000000', backgroundColor = '#FFFFFF', scale = 48) {
  const size = board.size * scale;
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // 背景塗りつぶし
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, size, size);

  // ピクセルを描画
  board.pixels.forEach((row, r) => {
    row.forEach((pixel, c) => {
      if (pixel.value === 1) {
        ctx.fillStyle = pixel.color ?? pixelColor;
        ctx.fillRect(c * scale, r * scale, scale, scale);
      }
    });
  });

  // グリッドを描画
  const gridColor = '#bababa';
  const lineWidth = 1;
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = lineWidth;

  ctx.beginPath();
  for (let i = 0; i <= board.size; i += 1) {
    const pos = i * scale + 0.5;
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, size);
    ctx.moveTo(0, pos);
    ctx.lineTo(size, pos);
  }
  ctx.stroke();

  return canvas.toBuffer('image/png');
}

/**
 * メイン処理
 */
async function main() {
  try {
    console.log('🎨 Generating random pixel art...');
    const { board, pixelColor, backgroundColor } = generateRandomArt();

    console.log('🖼️  Converting to PNG...');
    const imageBuffer = boardToPng(board, pixelColor, backgroundColor);

    if (!twitterClient) {
      console.log('⚠️  Twitter API keys not found. Saving image locally for testing...');
      require('fs').writeFileSync('generated-art.png', imageBuffer);
      console.log('✅ Test completed! Check generated-art.png');
      console.log(`Generated art with color: ${pixelColor}`);
      return;
    }

    console.log('📤 Uploading to Twitter...');
    const mediaId = await twitterClient.v1.uploadMedia(imageBuffer, {
      mimeType: 'image/png',
    });

    console.log('🐦 Posting tweet...');
    const tweet = await twitterClient.v2.tweet({
      text: `#hex8x8 #pixelart #randomart`,
      media: {
        media_ids: [mediaId],
      },
    });

    console.log('✅ Tweet posted successfully!', `https://twitter.com/i/status/${tweet.data.id}`);
  } catch (error) {
    console.error('❌ Error posting tweet:', error);
    process.exit(1);
  }
}

main();
