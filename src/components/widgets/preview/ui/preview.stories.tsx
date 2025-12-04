import type { Meta, StoryObj } from '@storybook/react';
import { Preview } from './preview';

import { useBoardState } from '@/components/widgets/board-editor';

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
    const { board, handleTogglePixel } = useBoardState(DEFAULT_BOARD_SIZE);
    const defaultColor = '#000000';

    return (
      <Preview
        board={board}
        pixelColor={defaultColor}
        backgroundColor="transparent"
        onTogglePixel={(coord) => handleTogglePixel(coord, defaultColor)}
      />
    );
  },
};
