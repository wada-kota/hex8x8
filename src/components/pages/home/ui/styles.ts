import { css } from '@emotion/react';

export const pageContainer = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  padding: 32px;
  min-height: 100vh;
`;

export const contentWrapper = css`
  display: flex;
  gap: 64px;
  align-items: flex-start;
  flex-wrap: wrap;
  justify-content: center;
`;

export const editorColumn = css`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
