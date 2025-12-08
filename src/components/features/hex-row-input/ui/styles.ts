import { css } from '@emotion/react';

export const container = css`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`;

export const indexLabel = css`
  display: block;
  width: 16px;
  padding: 6px;
  font-size: 12px;

  @media (max-width: 768px) {
    width: 12px;
  }
`;
