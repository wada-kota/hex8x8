import { css } from '@emotion/react';
import { MEDIA_QUERY } from '@/components/shared/config/constants';

export const pickerStyles = {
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

// SketchPicker の入力フィールドを隠すための共通スタイル
const hidePickerFields = css`
  & .sketch-picker > div:nth-of-type(3) {
    display: none !important;
  }
`;

export const panelContainer = css`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const inlinePickerWrapper = css`
  display: block;
  ${hidePickerFields}
  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    display: none;
  }
`;

export const recentColorsContainer = css`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const recentColorsHeader = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const recentColorsTitle = css`
  font-size: 0.875rem;
  color: hsl(var(--foreground));
  margin: 0;
`;

export const sheetTriggerWrapper = css`
  display: none;
  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    display: block;
  }
`;

export const paletteTriggerButton = css`
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  padding: 0;
  cursor: pointer;
  border: 1px solid transparent;
  background-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: hsl(var(--primary));
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    background-color: hsl(var(--muted));
    transform: scale(1.1);
  }
`;

export const paletteIcon = css`
  width: 24px;
  height: 24px;
`;

export const sheetContentWrapper = css`
  max-width: 640px;
  width: 100%;
  margin: 0 auto;
  padding: 0 24px 24px 24px;
  display: flex;
  justify-content: center;
  ${hidePickerFields}
`;

export const recentColorList = css`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: center;
`;

export const recentColorButton = (color: string) => css`
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  cursor: pointer;
  border: 1px solid transparent;
  background-color: ${color};
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: scale(1.1);
  }
`;

export const editorContainer = css`
  background-color: hsl(var(--background));
  border-radius: 0.5rem;
  border: 1px solid hsl(var(--border));
  padding: 1rem;
`;

export const tabsList = css`
  width: 100%;
  border-bottom: 1px solid hsl(var(--border));
`;

export const tabsContent = css`
  margin-top: 1rem;
`;
