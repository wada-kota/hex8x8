import { css } from '@emotion/react';

export const container = css`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 24px;
  min-width: 300px;
`;

export const actionsContainer = css`
  display: flex;
  gap: 16px;
`;

export const inputGrid = css`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 1rem;
  row-gap: 0.5rem;
`;
