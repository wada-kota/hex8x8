// テスト用のスクリプト（実際に投稿せず、画像生成だけ確認）
const { createCanvas } = require('canvas');
const fs = require('fs');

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
    // Canvas の仕様上、座標 `size` の位置に線を描画すると、線の中心が `size` になり、
    // ループの最後（右端・下端）が領域外へはみ出してしまうため調整する
    const pos = i === board.size ? i * scale - 0.5 : i * scale + 0.5;
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, size);
    ctx.moveTo(0, pos);
    ctx.lineTo(size, pos);
  }
  ctx.stroke();

  return canvas.toBuffer('image/png');
}

async function main() {
  console.log('🎨 Testing random pixel art generation...');
  const { board, pixelColor, backgroundColor } = generateRandomArt();

  console.log('🖼️  Converting to PNG...');
  const imageBuffer = boardToPng(board, pixelColor, backgroundColor);

  console.log('💾 Saving test image...');
  fs.writeFileSync('test-art.png', imageBuffer);

  console.log('✅ Test completed! Check test-art.png');
  console.log(`Generated art with color: ${pixelColor}`);
}

main();
