import { type FC, useCallback } from 'react';

import { HexRowInput } from '@/components/features/hex-row-input';
import { Button } from '@/components/shared/ui';
import { Icon } from '@/components/shared/ui';

interface Props {
  className?: string;

  /**
   * プレビューの各行に対応するHexの配列
   */
  rows: string[];

  canUndo: boolean;

  canRedo: boolean;

  /**
   * Hexを更新した時のコールバック
   */
  onUpdateHex: (rowIndex: number, hex: string) => void;

  /**
   * ランダム生成時のコールバック
   */
  onRandomPixels: () => void;

  /**
   * ピクセル初期化時のコールバック
   */
  onClearPixels: () => void;

  /**
   * ボードの状態を戻す時のコールバック
   */
  onUndo: () => void;

  /**
   * ボードの状態を進める時のコールバック
   */
  onRedo: () => void;
}

export const HexEditor: FC<Props> = ({
  className,
  rows,
  canUndo,
  canRedo,
  onUpdateHex,
  onRandomPixels,
  onClearPixels,
  onUndo,
  onRedo,
}) => {
  // 対応する行の入力値を更新する
  const handleUpdateRow = useCallback((rowIndex: number, normalized: string) => {
    onUpdateHex(rowIndex, normalized);
  }, []);

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '24px',
        minWidth: '300px',
      }}
    >
      {/* Undo・Redo */}
      <div>
        <Button variant="ghost" size="icon" disabled={!canUndo} onClick={onUndo}>
          <Icon icon="undo" />
        </Button>
        <Button variant="ghost" size="icon" disabled={!canRedo} onClick={onRedo}>
          <Icon icon="redo" />
        </Button>
      </div>

      {/* ランダム生成・リセット */}
      <div style={{ display: 'flex', gap: '16px' }}>
        <Button variant="secondary" onClick={onRandomPixels}>
          <Icon icon="dice" />
          ランダム生成
        </Button>
        <Button variant="destructive" onClick={onClearPixels}>
          <Icon icon="trash" />
          全消去
        </Button>
      </div>

      {/* Hex 入力欄 */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 min-w-[300px]">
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
