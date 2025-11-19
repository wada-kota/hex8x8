import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';
import { Icon as IconUI } from './icons/icon';

const meta: Meta<typeof Button> = {
  title: 'shared/button/Button',
  component: Button,
  args: {
    variant: 'default',
    size: 'default',
    children: 'ボタン',
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'ボタン',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'ボタン',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: (
      <>
        <IconUI icon="trash" />
        削除
      </>
    ),
  },
};

export const Icon: Story = {
  args: {
    size: 'icon',
    variant: 'ghost',
    children: <IconUI icon="setting" />,
  },
};
