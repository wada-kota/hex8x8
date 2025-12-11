import type { Meta, StoryObj } from '@storybook/react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from './dialog';
import { Button } from './button';

const meta: Meta<typeof Dialog> = {
  title: 'shared/dialog/Dialog',
  component: Dialog,
};
export default meta;
type Story = StoryObj<typeof Dialog>;

export const Default: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>確認</DialogTitle>
          <DialogDescription>この操作を実行しますか？</DialogDescription>
        </DialogHeader>

        <div style={{ padding: '24px' }}>ダイアログのメインコンテンツ</div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">キャンセル</Button>
          </DialogClose>
          <Button>実行する</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const Confirmation: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>投稿の確認</DialogTitle>
          <DialogDescription>本当にXに投稿してよろしいですか？</DialogDescription>
        </DialogHeader>

        <div style={{ padding: '24px' }}>
          <div style={{ marginBottom: '16px' }}>
            <img
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2Y5ZjlmOSI+PC9yZWN0PgogIDx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UHJldmlldzwvdGV4dD4KPC9zdmc+"
              alt="プレビュー"
              style={{
                width: '100%',
                maxWidth: '200px',
                height: 'auto',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
              }}
            />
          </div>
          <p style={{ fontSize: '14px', color: '#666' }}>
            ツイート本文: #hex8x8 #ドット絵 #pixelart #randomart
          </p>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">キャンセル</Button>
          </DialogClose>
          <Button>投稿する</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const Alert: Story = {
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>警告</DialogTitle>
          <DialogDescription>この操作は取り消すことができません。</DialogDescription>
        </DialogHeader>

        <div style={{ padding: '24px', color: '#dc2626' }}>
          ⚠️ 削除するとデータが完全に失われます。
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">キャンセル</Button>
          </DialogClose>
          <Button variant="destructive">削除する</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};
