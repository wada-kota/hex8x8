import { css } from '@emotion/react';
import { MEDIA_QUERY } from '@/components/shared/config/constants';

export const pageContainer = css`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 32px;
  width: 100%;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    flex-direction: column;
    padding-bottom: 120px; /* 下部固定ボタンエリアの高さ分の余白 */
  }
`;

export const previewColumn = css`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;
  max-width: 648px;
  width: 100%;
  height: 100%;
  padding: 24px 48px;
  background-color: #fafafa;
  border: 1px solid #e0e0e0;
  border-radius: 8px;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    background-color: transparent;
    border: none;
  }
`;

export const buttonContainer = css`
  display: flex;
  gap: 16px;
  width: 100%;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 16px;
    padding-bottom: calc(16px + env(safe-area-inset-bottom));
    background-color: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-top: 1px solid #e0e0e0;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
    z-index: 10;
  }
`;

export const editorColumn = css`
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 348px;
  padding: 24px;
  background-color: #fafafa;
  border: 1px solid #e0e0e0;
  border-radius: 8px;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    flex-direction: column-reverse;
    max-width: 100%;
    padding: 16px;
  }
`;
