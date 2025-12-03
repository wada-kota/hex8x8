import { css } from '@emotion/react';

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

export const panelContainer = css`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const recentColorsContainer = css`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const recentColorList = css`
  display: flex;
  gap: 24px;
  height: 1.25rem;
`;

export const recentColorButton = (color: string) => css`
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 9999px;
  cursor: pointer;
  border: 1px solid transparent;
  background-color: ${color};
`;
