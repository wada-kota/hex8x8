import type { FC } from 'react';

import { useColorState } from '../model/useColorState';
import type { ColorKey } from '../model/UseColorStateReturn';

import { SketchPicker, type ColorResult } from 'react-color';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/shared/ui';

/**
 * react-color (SketchPicker) 用のスタイル定義
 */
const PICKER_STYLES = {
  default: {
    picker: {
      width: '100%',
      padding: '0',
      backgroundColor: 'transparent',
      borderRadius: '8px',
      boxShadow: 'none',
    },
  },
};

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
    <div className="flex flex-col gap-4">
      {/* カラーピッカー本体 */}
      <SketchPicker
        styles={PICKER_STYLES}
        disableAlpha
        color={color}
        presetColors={[]}
        onChange={onColorChange}
        onChangeComplete={onColorChangeComplete}
      />

      {/* 最近使った色 */}
      <div className="flex flex-col gap-2">
        <p className="text-foreground text-sm">Recent Colors</p>
        <div className="flex gap-6 h-5">
          {recentColors.map((recentColor) => (
            <button
              key={recentColor}
              type="button"
              className="w-5 h-5 rounded-full cursor-pointer border border-transparent hover:scale-110 transition-transform"
              style={{ backgroundColor: recentColor }}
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
