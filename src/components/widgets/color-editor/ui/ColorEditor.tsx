import type { FC } from 'react';

import type { UseColorState } from '../model/UseColorStateReturn';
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
   * カラー詳細情報（HSLなどを含む）
   */
  colorDetail?: ColorResult;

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

  /**
   * 背景色を transparent にする（background タブ専用）
   */
  isBackground: boolean;
  onSetTransparent: () => void;
}

const ColorPickerPanel: FC<ColorPanelProps> = ({
  color,
  colorDetail,
  recentColors,
  onColorChange,
  onColorChangeComplete,
  isBackground,
  onSetTransparent,
}) => {
  // 詳細情報（HSL）がある場合はそれを優先、なければHEX文字列を使用
  const pickerColor = colorDetail?.hsl || (color === 'transparent' ? '#FFFFFF' : color);
  // backgroundColor用には文字列が必要
  const backgroundColorHex = colorDetail?.hex || (color === 'transparent' ? '#FFFFFF' : color);

  return (
    <div css={styles.panelContainer}>
      {/* カラーピッカー本体 */}
      <div css={styles.inlinePickerWrapper}>
        <SketchPicker
          styles={styles.pickerStyles}
          disableAlpha
          color={pickerColor}
          presetColors={[]}
          onChange={onColorChange}
          onChangeComplete={onColorChangeComplete}
        />
      </div>

      {/* 現在の色（モバイル専用） */}
      <div css={styles.currentColorContainer}>
        <p css={styles.currentColorTitle}>Current Color</p>
        <div css={styles.currentColorRow}>
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                css={styles.paletteTriggerButton}
                style={{ backgroundColor: backgroundColorHex }}
              >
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
                  color={pickerColor}
                  presetColors={[]}
                  onChange={onColorChange}
                  onChangeComplete={onColorChangeComplete}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* 最近使った色 */}
      <div css={styles.recentColorsContainer}>
        <p css={styles.recentColorsTitle}>Recent Colors</p>
        <div css={styles.colorsWrapper}>
          <div css={styles.recentColorList}>
            {isBackground && (
              <button
                type="button"
                css={styles.transparentColorButton}
                onClick={onSetTransparent}
                aria-label="Set transparent background"
              />
            )}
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
    </div>
  );
};

/**
 * メインコンポーネント
 */
interface Props {
  className?: string;
  colorState: UseColorState;
}

export const ColorEditor: FC<Props> = ({ className, colorState }) => {
  const {
    activeColor,
    activeColorDetail,
    activeRecentColors,
    activeColorKey,
    setActiveColorKey,
    updateColor,
    commitColor,
    setTransparentBackground,
  } = colorState;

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
            colorDetail={activeColorDetail}
            recentColors={activeRecentColors}
            onColorChange={updateColor}
            onColorChangeComplete={commitColor}
            isBackground={key === 'background' && activeColorKey === 'background'}
            onSetTransparent={setTransparentBackground}
          />
        </TabsContent>
      ))}
    </Tabs>
  );
};
