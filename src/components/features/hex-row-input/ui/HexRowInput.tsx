import type { FC, ChangeEventHandler } from 'react';

import { Input } from '@/components/shared/ui/input';

import { cn } from '@/components/shared/lib/utils';

interface Props {
  /**
   * 入力値
   */
  value: string;

  /**
   * 行インデックス
   */
  rowIndex: number;

  /**
   * 入力値が不正かどうか
   */
  isError?: boolean;

  /**
   * 入力に変更があった時のコールバック
   */
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export const HexRowInput: FC<Props> = ({ value, rowIndex, isError = false, onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <span
        className="w-4 text-sm text-muted-foreground text-right"
        style={{ display: 'block', padding: '12px 16px' }}
      >
        {rowIndex + 1}
      </span>
      <Input
        className={cn(
          'font-mono text-center uppercase',
          isError && 'border-destructive text-destructive',
        )}
        maxLength={2}
        placeholder="0A"
        value={value}
        onChange={onChange}
      />
    </div>
  );
};
