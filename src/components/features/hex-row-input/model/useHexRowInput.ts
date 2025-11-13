import { useState, useCallback, useEffect, type ChangeEvent } from 'react';

import type { UseHexRowInputParams } from './types';

/**
 * プレビュー1行分の16進数入力を管理するカスタムフック
 */
export function useHexRowInput({
  rowIndex,
  normalizedValue,
  onChangeNormalized,
}: UseHexRowInputParams) {
  const [rawValue, setRawValue] = useState(normalizedValue);
  const [isError, setIsError] = useState(false);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const input = e.target.value;
      setRawValue(input);

      // 0〜9, A〜F のみ許可
      const sanitized = input.replace(/[^0-9a-fA-F]/g, '');

      const isValid = /^[0-9a-fA-F]{2}$/.test(sanitized);
      setIsError(!isValid);

      if (isValid) {
        const upper = sanitized.toUpperCase();
        onChangeNormalized?.(rowIndex, upper);
      }
    },
    [rowIndex, onChangeNormalized],
  );

  // プレビューエリアでの変更を反映
  useEffect(() => {
    setRawValue(normalizedValue);
  }, [normalizedValue]);

  const displayValue = rawValue.toUpperCase();

  return { value: displayValue, isError, handleChange };
}
