import type { FC } from 'react';

import { Input } from '@/components/shared/ui/input';
import { cn } from '@/components/shared/lib/utils';

import { useHexRowInput } from '../model/useHexRowInput';
import * as styles from './styles';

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
    <div css={styles.container}>
      <span className="text-muted-foreground" css={styles.indexLabel}>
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
