import type { Meta, StoryObj } from '@storybook/react';
import { useToast, ToastContainer, ToastContextProvider, ToastProvider } from './toast';
import { Button } from './button';

// Toastをテストするためのコンポーネント
function ToastDemo({ type }: { type?: 'success' | 'error' | 'info' | 'simple' | 'all' }) {
  const { addToast } = useToast();

  const showErrorToast = () => {
    addToast({
      title: '投稿失敗',
      description: 'Xへの投稿に失敗しました。もう一度お試しください。',
      variant: 'destructive',
    });
  };

  const renderButtons = () => {
    switch (type) {
      case 'success':
        return (
          <Button
            onClick={() =>
              addToast({
                title: '成功',
                description: '操作が正常に完了しました',
                variant: 'default',
              })
            }
          >
            成功トーストを表示
          </Button>
        );
      case 'error':
        return (
          <Button variant="destructive" onClick={showErrorToast}>
            エラートーストを表示
          </Button>
        );
      case 'info':
        return (
          <Button
            onClick={() =>
              addToast({
                title: '情報',
                description: '新しい通知があります',
              })
            }
          >
            情報トーストを表示
          </Button>
        );
      case 'simple':
        return (
          <Button
            onClick={() =>
              addToast({
                description: '短いメッセージのみ',
              })
            }
          >
            シンプルメッセージを表示
          </Button>
        );
      default:
        return (
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Button
              onClick={() =>
                addToast({
                  title: '成功',
                  description: '操作が正常に完了しました',
                  variant: 'default',
                })
              }
            >
              成功トースト
            </Button>

            <Button variant="destructive" onClick={showErrorToast}>
              エラートースト
            </Button>

            <Button
              onClick={() =>
                addToast({
                  title: '情報',
                  description: '新しい通知があります',
                })
              }
            >
              情報トースト
            </Button>

            <Button
              onClick={() =>
                addToast({
                  description: '短いメッセージのみ',
                })
              }
            >
              メッセージのみ
            </Button>
          </div>
        );
    }
  };

  return renderButtons();
}

const meta: Meta<typeof ToastContainer> = {
  title: 'shared/toast/Toast',
  component: ToastContainer,
  decorators: [
    (Story) => (
      <ToastProvider>
        <ToastContextProvider>
          <Story />
          <ToastContainer />
        </ToastContextProvider>
      </ToastProvider>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof ToastContainer>;

export const Success: Story = {
  render: () => <ToastDemo type="success" />,
};

export const Error: Story = {
  render: () => <ToastDemo type="error" />,
};
