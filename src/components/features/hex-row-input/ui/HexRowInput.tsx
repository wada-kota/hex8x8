import type { FC } from 'react';

import { Input } from '@/components/shared/ui/input';
import { cn } from '@/components/shared/lib/utils';

import { useHexRowInput } from '../model/useHexRowInput';

interface Props {
  /**
   * 入力欄のインデックス
   */
  index: number;

  /**
   * 正規化済みの値（16進数）
   * .e.g '1a'
   */
  normalizedValue: string;

  /**
   * 入力欄を更新する時のコールバック
   */
  onChangeNormalized: (rowIndex: number, normalized: string) => void;
}

export const HexRowInput: FC<Props> = ({ index, normalizedValue, onChangeNormalized }) => {
  const { value, isError, handleChange, handleBlur } = useHexRowInput({
    rowIndex: index,
    normalizedValue,
    onChangeNormalized,
  });

  return (
    <div className="flex items-center gap-2">
      <span
        className="w-4 text-sm text-muted-foreground text-right"
        style={{ display: 'block', padding: '12px 16px' }}
      >
        {index + 1}
      </span>
      <Input
        className={cn('font-mono text-center', isError && 'border-destructive text-destructive')}
        placeholder="00 ~ FF"
        maxLength={2}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
      />
    </div>
  );
};
