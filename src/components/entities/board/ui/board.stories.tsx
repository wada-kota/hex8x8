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

const board = createEmptyBoard(8);

export const Default: Story = {
  render: () => (
    <div style={{ width: '100%' }}>
      <Board board={board} pixelColor="#269ae2" pixelSize={24} showGrid={true} />
    </div>
  ),
};

export const NoGrid: Story = {
  render: () => (
    <div style={{ width: '100%' }}>
      <Board board={board} pixelColor="#269ae2" pixelSize={24} />
    </div>
  ),
};
