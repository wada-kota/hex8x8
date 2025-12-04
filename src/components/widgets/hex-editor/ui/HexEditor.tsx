import { type FC, useCallback } from 'react';

import { HexRowInput } from '@/components/features/hex-row-input';

import * as styles from './styles';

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
  const handleUpdateRow = useCallback(
    (rowIndex: number, normalized: string) => {
      onUpdateHex(rowIndex, normalized);
    },
    [onUpdateHex],
  );

  return (
    <div className={className} css={styles.container}>
      {/* Hex 入力欄 */}
      <div className="min-w-[300px]" css={styles.inputGrid}>
        {rows.map((normalized, rowIndex) => (
          <HexRowInput
            key={rowIndex}
            index={rowIndex}
            normalizedValue={normalized}
            onChangeNormalized={handleUpdateRow}
          />
        ))}
      </div>
    </div>
  );
};
