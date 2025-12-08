import { css } from '@emotion/react';

export const container = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
`;

export const inputGrid = css`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 16px;
  row-gap: 8px;

  @media (max-width: 768px) {
    gap: 8px;
  }
`;
