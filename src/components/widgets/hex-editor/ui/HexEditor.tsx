import { type FC, useState } from 'react';

import { HexRowInput, useHexRowInput } from '@/components/features/hex-row-input';

export const HexEditor: FC = () => {
  const [rows, setRows] = useState<string[]>(Array(8).fill(''));

  const handleUpdateRow = (rowIndex: number, normalized: string) => {
    // Board の行を更新（ここでは単に文字列保持）
    setRows((prev) => prev.map((v, i) => (i === rowIndex ? normalized : v)));

    // 基数変換
    const bits = parseInt(normalized, 16).toString(2).padStart(8, '0').split('').map(Number);

    console.log(`row ${rowIndex}:`, bits);
  };

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2" style={{ minWidth: '300px' }}>
      {rows.map((normalized, rowIndex) => {
        const { value, handleChange, isError } = useHexRowInput({
          rowIndex,
          normalizedValue: normalized,
          onChangeNormalized: handleUpdateRow,
        });

        return (
          <HexRowInput
            key={rowIndex}
            rowIndex={rowIndex}
            value={value}
            onChange={handleChange}
            isError={isError}
          />
        );
      })}
    </div>
  );
};
