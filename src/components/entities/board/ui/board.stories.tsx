import type { Meta, StoryObj } from '@storybook/react';
import { Board } from './board';

import { createEmptyBoard } from '../model/factory';

const meta: Meta<typeof Board> = {
  title: 'entities/board/Board',
  component: Board,
  args: {},
};
export default meta;
type Story = StoryObj<typeof Board>;

export const Default: Story = {
  render: () => {
    const board = createEmptyBoard(8);

    return (
      <div style={{ width: '100%' }}>
        <Board board={board} pixelColor="#269ae2" pixelSize={24} onPixelClick={() => {}} />
      </div>
    );
  },
};
