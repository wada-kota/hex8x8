import type { Meta, StoryObj } from '@storybook/react';
import { Board } from './board';

import { useTogglePixel } from '@/components/features/toggle-pixel';

const meta: Meta<typeof Board> = {
  title: 'entities/board/Board',
  component: Board,
  args: {},
};
export default meta;
type Story = StoryObj<typeof Board>;

export const Default: Story = {
  render: () => {
    const { board, handleTogglePixel } = useTogglePixel();

    return (
      <div style={{ width: '100%' }}>
        <Board board={board} pixelColor="#269ae2" pixelSize={24} onPixelClick={handleTogglePixel} />
      </div>
    );
  },
};
