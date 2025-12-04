import { css } from '@emotion/react';

export const container = css`
  display: flex;
  width: 100%;
`;

export const indexColumn = css`
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-right: 8px;
`;

export const indexItem = (pixelSize: number) => css`
  display: flex;
  justify-content: center;
  align-items: center;
  width: ${pixelSize}px;
  height: ${pixelSize}px;
`;

export const boardContainer = css`
  position: relative;
  width: fit-content;
`;
