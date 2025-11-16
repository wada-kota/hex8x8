import { useState, useCallback, useEffect, type ChangeEvent } from 'react';

import type { UseHexRowInputParams, UseHexRowInputReturn } from './types';

/**
 * 16進数入力欄の状態を管理するカスタムフック
 */
export function useHexRowInput({
  rowIndex,
  normalizedValue,
  onChangeNormalized,
}: UseHexRowInputParams): UseHexRowInputReturn {
  // 入力値を管理するステート
  const [rawValue, setRawValue] = useState('');

  // 入力が2桁の場合に値を正規化する
  useEffect(() => {
    const sanitized = rawValue.replace(/[^0-9a-fA-F]/g, '');
    if (sanitized.length !== 2) {
      return;
    }

    onChangeNormalized?.(rowIndex, sanitized);
  }, [rawValue, rowIndex, onChangeNormalized]);

  /**
   * 正規化済みの値が更新されたら入力値を更新
   */
  useEffect(() => {
    if (normalizedValue === rawValue) {
      return;
    }

    setRawValue(normalizedValue);
  }, [normalizedValue]);

  // 入力欄の更新ハンドラー
  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setRawValue(e.target.value);
  }, []);

  const sanitized = rawValue.replace(/[^0-9a-fA-F]/g, '');
  const hasInvalidChar = rawValue.length > 0 && sanitized.length !== rawValue.length;
  const isIncomplete = !hasInvalidChar && rawValue.length === 1;

  const isError = hasInvalidChar || isIncomplete;

  return {
    value: rawValue,
    handleChange,
    isError,
  };
}
