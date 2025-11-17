import { type FC, useCallback } from 'react';

import { HexRowInput } from '@/components/features/hex-row-input';

import { cn } from '@/components/shared/lib/utils';

interface Props {
  className?: string;

  /**
   * プレビューの各行に対応するHexの配列
   */
  rows: string[];

  /**
   * Hexを更新した時のコールバック
   */
  onUpdateHex: (rowIndex: number, hex: string) => void;
}

export const HexEditor: FC<Props> = ({ className, rows, onUpdateHex }) => {
  // 対応する行の入力値を更新する
  const handleUpdateRow = useCallback((rowIndex: number, normalized: string) => {
    onUpdateHex(rowIndex, normalized);
  }, []);

  return (
    <div
      className={cn('grid grid-cols-2 gap-x-4 gap-y-2 min-w-[300px]', className)}
      style={{ minWidth: '300px' }}
    >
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
