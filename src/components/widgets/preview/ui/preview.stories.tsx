import type { Meta, StoryObj } from '@storybook/react';
import { Preview } from './preview';

import { useTogglePixel } from '@/components/features/toggle-pixel';
import { DEFAULT_BOARD_SIZE } from '@/components/shared/config/board';

const meta: Meta<typeof Preview> = {
  title: 'widgets/preview/Preview',
  component: Preview,
  args: {},
};
export default meta;
type Story = StoryObj<typeof Preview>;

export const Default: Story = {
  args: {},
  render: () => {
    const { board, handleTogglePixel } = useTogglePixel(DEFAULT_BOARD_SIZE);

    return <Preview board={board} onTogglePixel={handleTogglePixel} />;
  },
};
