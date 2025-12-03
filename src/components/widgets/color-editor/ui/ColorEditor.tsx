import type { FC } from 'react';

import { useColorState } from '../model/useColorState';
import type { ColorKey } from '../model/UseColorStateReturn';

import { SketchPicker, type ColorResult } from 'react-color';
import { PaletteIcon } from 'lucide-react';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/shared/ui';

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
      <div css={styles.inlinePickerWrapper}>
        <SketchPicker
          styles={styles.pickerStyles}
          disableAlpha
          color={color}
          presetColors={[]}
          onChange={onColorChange}
          onChangeComplete={onColorChangeComplete}
        />
      </div>

      {/* 最近使った色 */}
      <div css={styles.recentColorsContainer}>
        <div css={styles.recentColorsHeader}>
          <p css={styles.recentColorsTitle}>Recent Colors</p>
        </div>

        <div css={styles.recentColorList}>
          <div css={styles.sheetTriggerWrapper}>
            <Sheet>
              <SheetTrigger asChild>
                <button type="button" css={styles.paletteTriggerButton}>
                  <PaletteIcon css={styles.paletteIcon} />
                </button>
              </SheetTrigger>
              <SheetContent side="bottom">
                <SheetHeader>
                  <SheetTitle>Select Color</SheetTitle>
                  <SheetDescription>Pick a color to apply.</SheetDescription>
                </SheetHeader>
                <div css={styles.sheetContentWrapper}>
                  <SketchPicker
                    styles={styles.pickerStyles}
                    disableAlpha
                    color={color}
                    presetColors={[]}
                    onChange={onColorChange}
                    onChangeComplete={onColorChangeComplete}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {recentColors.map((recentColor) => (
            <button
              key={recentColor}
              type="button"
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
      className={className}
      css={styles.editorContainer}
      defaultValue="foreground"
      onValueChange={(val) => setActiveColorKey(val as ColorKey)}
    >
      {/* 前景色・背景色の切り替えタブ */}
      <TabsList css={styles.tabsList}>
        <TabsTrigger variant="underline" value="foreground">
          foreground
        </TabsTrigger>
        <TabsTrigger variant="underline" value="background">
          background
        </TabsTrigger>
      </TabsList>

      {/* カラー選択 */}
      {TABS.map((key) => (
        <TabsContent key={key} css={styles.tabsContent} value={key}>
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
