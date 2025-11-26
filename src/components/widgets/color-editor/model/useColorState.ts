import { useState, useMemo, useCallback } from 'react';
import type { ColorResult } from 'react-color';
import type { ColorKey, RecentColorsState, UseColorState } from './UseColorStateReturn';

// 最近使った色の最大数
const MAX_RECENT_COLORS = 10;

/**
 * 前景色・背景色・最近使った色を管理するカスタムフック
 */
export const useColorState = (): UseColorState => {
  // 現在編集対象となっている色のキー
  const [activeColorKey, setActiveColorKey] = useState<ColorKey>('foreground');
  // 前景色・背景色
  const [colors, setColors] = useState({
    foreground: '#000000',
    background: '#FFFFFF',
  });
  // 最近使った色リスト
  const [recentColors, setRecentColors] = useState<RecentColorsState>({
    foreground: [],
    background: [],
  });

  // 現在選択されている色
  const activeColor = useMemo(() => colors[activeColorKey], [colors, activeColorKey]);
  const activeRecentColors = useMemo(
    () => recentColors[activeColorKey],
    [recentColors, activeColorKey],
  );

  /**
   * 色の更新（プレビュー用）
   */
  const updateColor = useCallback(
    (color: ColorResult) => {
      const newHex = color.hex.toUpperCase();
      setColors((prev) => ({
        ...prev,
        [activeColorKey]: newHex,
      }));
    },
    [activeColorKey],
  );

  /**
   * ★ 色の確定（履歴追加）
   */
  const commitColor = useCallback(
    (color: ColorResult) => {
      const newHex = color.hex.toUpperCase();

      // 念のため色も更新（クリック操作などで onChange がスキップされた場合の保険）
      setColors((prev) => ({
        ...prev,
        [activeColorKey]: newHex,
      }));

      // 履歴に追加
      setRecentColors((prev) => {
        const currentList = prev[activeColorKey];
        const filteredList = currentList.filter((c) => c !== newHex);
        const newList = [newHex, ...filteredList];

        return {
          ...prev,
          [activeColorKey]: newList.slice(0, MAX_RECENT_COLORS),
        };
      });
    },
    [activeColorKey],
  );

  return {
    colors,
    activeColorKey,
    recentColors,
    activeColor,
    activeRecentColors,
    setActiveColorKey,
    updateColor,
    commitColor,
  };
};
