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
    // ローカルステートのみを更新
    setRawValue(e.target.value);
  }, []);

  /**
   * フォーカスが外れた時（入力確定時）のハンドラー
   */
  const handleBlur = useCallback(() => {
    const sanitized = rawValue.replace(/[^0-9a-fA-F]/g, '');

    // 2桁が完成していて、かつ正規表現エラーがない場合にのみ親の関数を呼び出す
    if (sanitized.length === 2 && sanitized.length === rawValue.length) {
      onChangeNormalized?.(rowIndex, sanitized);
      return;
    }

    // 2桁未満や不正な値の場合、ローカルの状態をボードの現在の状態に戻す
    setRawValue(normalizedValue);
  }, [rawValue, rowIndex, normalizedValue, onChangeNormalized]);

  const sanitized = rawValue.replace(/[^0-9a-fA-F]/g, '');
  const hasInvalidChar = rawValue.length > 0 && sanitized.length !== rawValue.length;
  const isIncomplete = !hasInvalidChar && rawValue.length === 1;

  const isError = hasInvalidChar || isIncomplete;

  return {
    value: rawValue,
    handleChange,
    handleBlur,
    isError,
  };
}
