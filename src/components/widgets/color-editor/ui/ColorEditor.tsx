import type { FC } from 'react';

import { useColorState } from '../model/useColorState';
import type { ColorKey } from '../model/UseColorStateReturn';

import { SketchPicker, type ColorResult } from 'react-color';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/shared/ui';

import * as styles from './styles';

/**
 * 共通部分
 */
interface ColorPanelProps {
  /**
   * カラーコード .e.g #123456
   */
  color: string;

  /**
   * 最近使った色の履歴リスト
   */
  recentColors: string[];

  /**
   * カラーピッカーを操作して色を変更した時のコールバック
   */
  onColorChange: (color: ColorResult) => void;

  /**
   * カラーピッカーの操作が完了した時のコールバック
   */
  onColorChangeComplete: (color: ColorResult) => void;
}

const ColorPickerPanel: FC<ColorPanelProps> = ({
  color,
  recentColors,
  onColorChange,
  onColorChangeComplete,
}) => {
  return (
    <div css={styles.panelContainer}>
      {/* カラーピッカー本体 */}
      <SketchPicker
        styles={styles.pickerStyles}
        disableAlpha
        color={color}
        presetColors={[]}
        onChange={onColorChange}
        onChangeComplete={onColorChangeComplete}
      />

      {/* 最近使った色 */}
      <div css={styles.recentColorsContainer}>
        <p className="text-foreground text-sm">Recent Colors</p>
        <div css={styles.recentColorList}>
          {recentColors.map((recentColor) => (
            <button
              key={recentColor}
              type="button"
              className="hover:scale-110 transition-transform"
              css={styles.recentColorButton(recentColor)}
              onClick={() =>
                onColorChangeComplete({
                  hex: recentColor,
                  hsl: { h: 0, s: 0, l: 0 },
                  rgb: { r: 0, g: 0, b: 0 },
                })
              }
              aria-label={`Select color ${recentColor}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * メインコンポーネント
 */
interface Props {
  className?: string;
}

export const ColorEditor: FC<Props> = ({ className }) => {
  const { activeColor, activeRecentColors, setActiveColorKey, updateColor, commitColor } =
    useColorState();

  const TABS: ColorKey[] = ['foreground', 'background'];

  return (
    <Tabs
      className={`bg-background rounded-lg border p-4 ${className ?? ''}`}
      defaultValue="foreground"
      onValueChange={(val) => setActiveColorKey(val as ColorKey)}
    >
      {/* 前景色・背景色の切り替えタブ */}
      <TabsList className="w-full border-b">
        <TabsTrigger variant="underline" value="foreground">
          foreground
        </TabsTrigger>
        <TabsTrigger variant="underline" value="background">
          background
        </TabsTrigger>
      </TabsList>

      {/* カラー選択 */}
      {TABS.map((key) => (
        <TabsContent key={key} className="mt-4" value={key}>
          <ColorPickerPanel
            color={activeColor}
            recentColors={activeRecentColors}
            onColorChange={updateColor}
            onColorChangeComplete={commitColor}
          />
        </TabsContent>
      ))}
    </Tabs>
  );
};
