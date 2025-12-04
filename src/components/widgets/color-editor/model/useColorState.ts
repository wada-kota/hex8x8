import { useState, useMemo, useCallback } from 'react';
import type { ColorResult } from 'react-color';
import type { ColorKey, RecentColorsState, UseColorState } from './UseColorStateReturn';

// 最近使った色の最大数
const MAX_RECENT_COLORS = 12;

/**
 * 前景色・背景色・最近使った色を管理するカスタムフック
 */
export const useColorState = (): UseColorState => {
  // 現在編集対象となっている色のキー
  const [activeColorKey, setActiveColorKey] = useState<ColorKey>('foreground');
  // 前景色・背景色
  const [colors, setColors] = useState({
    foreground: '#000000',
    background: 'transparent',
  });
  // HSL情報を保持するための詳細ステート
  const [colorDetails, setColorDetails] = useState<Record<ColorKey, ColorResult | undefined>>({
    foreground: undefined,
    background: undefined,
  });
  // 最近使った色リスト
  const [recentColors, setRecentColors] = useState<RecentColorsState>({
    foreground: [],
    background: [],
  });

  // 現在選択されている色
  const activeColor = useMemo(() => colors[activeColorKey], [colors, activeColorKey]);
  const activeColorDetail = useMemo(
    () => colorDetails[activeColorKey],
    [colorDetails, activeColorKey],
  );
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
      // 詳細情報も保存（HSLを維持するため）
      setColorDetails((prev) => ({
        ...prev,
        [activeColorKey]: color,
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
      setColorDetails((prev) => ({
        ...prev,
        [activeColorKey]: color,
      }));

      // 履歴に追加
      setRecentColors((prev) => {
        const currentList = prev[activeColorKey];
        const filteredList = currentList.filter((c) => c !== newHex);
        const newList = [newHex, ...filteredList];

        // background は先頭に透明ボタンが固定であるため、履歴としては 11 件までに制限する
        const limit = activeColorKey === 'background' ? MAX_RECENT_COLORS - 1 : MAX_RECENT_COLORS;

        return {
          ...prev,
          [activeColorKey]: newList.slice(0, limit),
        };
      });
    },
    [activeColorKey],
  );

  /**
   * 背景色を transparent にリセットする
   */
  const setTransparentBackground = useCallback(() => {
    setColors((prev) => ({
      ...prev,
      background: 'transparent',
    }));
    setColorDetails((prev) => ({
      ...prev,
      background: undefined,
    }));
  }, []);

  return {
    colors,
    activeColorKey,
    recentColors,
    activeColor,
    activeRecentColors,
    activeColorDetail,
    setActiveColorKey,
    updateColor,
    commitColor,
    setTransparentBackground,
  };
};
