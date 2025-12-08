import { css } from '@emotion/react';
import { MEDIA_QUERY } from '@/components/shared/config/constants';

export const container = css`
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
`;

export const indexColumn = css`
  display: flex;
  flex-direction: column;
  margin-right: 8px;
`;

export const indexItem = (pixelSize: number) => css`
  display: flex;
  justify-content: center;
  align-items: center;
  width: ${pixelSize}px;
  height: ${pixelSize}px;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    width: ${pixelSize * 0.7}px;
    height: ${pixelSize}px;
  }
`;

export const boardContainer = (boardSize: number, pixelSize: number) => css`
  position: relative;
  width: ${boardSize * pixelSize}px;
  height: ${boardSize * pixelSize}px;
  flex-shrink: 0;
`;

export const transparentBackground = (boardSize: number, pixelSize: number) => css`
  position: absolute;
  top: -8px;
  left: -8px;
  width: ${boardSize * pixelSize + 16}px;
  height: ${boardSize * pixelSize + 16}px;
  background-image:
    linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb),
    linear-gradient(45deg, #e5e7eb 25%, transparent 25%, transparent 75%, #e5e7eb 75%, #e5e7eb);
  background-size: 8px 8px;
  background-position:
    0 0,
    4px 4px;
  background-color: transparent;
  pointer-events: none;
  z-index: 0;
`;

export const boardLayer = css`
  position: relative;
  z-index: 1;
`;

export const gridLayer = css`
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
`;

export const indexSpacer = (boardSize: number, pixelSize: number) => css`
  width: ${pixelSize * 0.7 + 5}px;
  height: ${boardSize * pixelSize}px;
  flex-shrink: 0;
`;
