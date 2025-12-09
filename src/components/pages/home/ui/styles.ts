import { css } from '@emotion/react';
import { MEDIA_QUERY } from '@/components/shared/config/constants';

export const pageContainer = css`
  display: grid;
  grid-template-columns: minmax(0, 648px) minmax(0, 380px);
  grid-template-rows: auto 1fr;
  gap: 24px 36px;
  width: 100%;
  padding: 24px;
  justify-content: center;
  align-items: center;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 12px 24px;
    padding-bottom: 100px; /* 下部固定ボタンエリアの高さ分の余白 */
  }
`;

export const title = css`
  grid-row: 1;
  grid-column: 1 / -1;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--foreground);
  align-self: center;
  justify-self: center;
  text-align: center;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    font-size: 18px;
  }
`;

export const previewColumn = css`
  /* * 動的な左右 padding の計算 
   * W (画面幅) は 100vw を使用し、pxに変換した上で計算を行う
   */
  --dynamic-padding-h: calc(24px + (100vw - 769px) * 0.08);

  grid-row: 2;
  grid-column: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 36px;
  width: 100%;
  max-width: 648px;
  padding: 24px clamp(24px, var(--dynamic-padding-h), 48px);
  background-color: #fafafa;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  align-self: stretch;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    gap: 24px;
    max-width: 100%;
    padding: 0;
    background-color: transparent;
    border: none;
    align-items: center;
  }
`;

export const buttonContainer = css`
  display: flex;
  justify-content: space-around;
  gap: 16px;
  width: 100%;
  padding-top: 16px;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    display: flex;
    justify-items: center;
    gap: 12px;
    padding: 16px 8px;
    padding-bottom: calc(16px + env(safe-area-inset-bottom));
    background-color: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border-top: 1px solid #e0e0e0;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
    z-index: 10;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
  }
`;

export const button = css`
  flex: 1;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    max-width: 300px;
    width: 50%;
  }
`;

export const editorColumn = css`
  grid-row: 2;
  grid-column: 2;
  display: flex;
  flex-direction: column;
  gap: 36px;
  padding: 24px;
  background-color: #fafafa;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  align-self: stretch;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    max-width: 100%;
    padding: 12px 16px;
  }
`;

export const actionsContainer = css`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  width: 100%;
  order: -1;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    order: 0;
  }
`;

export const undoRedoButtons = css`
  display: flex;
  gap: 8px;
`;

export const operationButtons = css`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;

  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    gap: 8px;
  }
`;

export const sectionTitle = css`
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  color: var(--foreground);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const hexEditorWrapper = css`
  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    order: 3;
  }
`;

export const colorEditorWrapper = css`
  @media ${MEDIA_QUERY.IS_SMART_PHONE} {
    order: 2;
  }
`;

// Share Modal Styles
export const sheetTitleWithPadding = css({
  paddingTop: '16px',
});

export const modalContent = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '36px',
  padding: '0 16px',
});

export const previewImage = css({
  maxWidth: '100%',
  height: 'auto',
  border: '1px solid #e0e0e0',
  borderRadius: '8px',
});

export const tweetLabel = css({
  display: 'block',
  marginBottom: '8px',
  fontSize: '14px',
  fontWeight: '500',
});

export const tweetTextarea = css({
  width: '100%',
  minHeight: '100px',
  padding: '8px',
  border: '1px solid #e0e0e0',
  borderRadius: '4px',
  fontSize: '14px',
  fontFamily: 'inherit',
});
