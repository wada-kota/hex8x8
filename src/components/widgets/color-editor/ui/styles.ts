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
    saturation: {
      paddingBottom: '40%',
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

export const currentColorContainer = css`
  display: none;
  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;

export const currentColorTitle = css`
  font-size: 0.875rem;
  color: hsl(var(--foreground));
  margin: 0;
`;

export const currentColorRow = css`
  display: flex;
  align-items: center;
  gap: 8px;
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

export const recentColorsTitle = css`
  font-size: 0.875rem;
  color: hsl(var(--foreground));
  margin: 0;
`;

export const colorsWrapper = css`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  min-height: 68px;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    min-height: 60px;
  }
`;

export const recentColorList = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 25px;
  max-width: 100%;
  width: 100%;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    gap: 12px 23px;
  }
`;

export const sheetTriggerWrapper = css`
  display: none;
  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
  }
`;

export const paletteTriggerButton = css`
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  padding: 0;
  cursor: pointer;
  border: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: scale(1.1);
  }
`;

export const paletteIcon = css`
  width: 16px;
  height: 16px;
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.5));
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

export const transparentColorButton = css`
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  border: 1px solid hsl(var(--border));
  background-image:
    linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb),
    linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb);
  background-size: 8px 8px;
  background-position:
    0 0,
    4px 4px;
  background-color: transparent;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: scale(1.1);
  }

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    width: 24px;
    height: 24px;
  }
`;

export const recentColorButton = (color: string) => css`
  width: 28px;
  height: 28px;
  border-radius: 9999px;
  cursor: pointer;
  border: 1px solid transparent;
  background-color: ${color};
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: scale(1.1);
  }

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    width: 24px;
    height: 24px;
  }
`;

export const editorContainer = css`
  background-color: hsl(var(--background));
  border-radius: 0.5rem;
  border: 1px solid hsl(var(--border));
  padding: 8px 16px 16px 16px;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    padding-top: 4px;
  }
`;

export const tabsList = css`
  width: 100%;
  border-bottom: 1px solid hsl(var(--border));
`;

export const tabsContent = css`
  margin-top: 16px;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    margin-top: 0;
  }
`;
