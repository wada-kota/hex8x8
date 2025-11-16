import { type FC, useState, useCallback } from 'react';

import { HexRowInput } from '@/components/features/hex-row-input';

export const HexEditor: FC = () => {
  // プレビューの各行に対応する入力欄ごとに値を保持するステート（16進数）
  const [rows, setRows] = useState<string[]>(Array(8).fill(''));

  // 対応する行の入力値を更新する
  const handleUpdateRow = useCallback((rowIndex: number, normalized: string) => {
    setRows((prev) => prev.map((v, i) => (i === rowIndex ? normalized : v)));

    const bits = parseInt(normalized, 16).toString(2).padStart(8, '0').split('').map(Number);

    // TODO: プレビュー反映機能を実装
    console.log(`row ${rowIndex}:`, bits);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2" style={{ minWidth: '300px' }}>
      {rows.map((normalized, rowIndex) => (
        <HexRowInput
          key={rowIndex}
          index={rowIndex}
          normalizedValue={normalized}
          onChangeNormalized={handleUpdateRow}
        />
      ))}
    </div>
  );
};
