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

const boardWithPattern = (() => {
  const board = createEmptyBoard(8);

  board.pixels[0][0].value = 1;
  board.pixels[1][1].value = 1;
  board.pixels[1][2].value = 1;
  board.pixels[2][2].value = 1;
  board.pixels[2][1].value = 1;
  board.pixels[3][3].value = 1;
  board.pixels[3][4].value = 1;
  board.pixels[4][3].value = 1;
  board.pixels[4][4].value = 1;
  board.pixels[5][5].value = 1;
  board.pixels[5][6].value = 1;
  board.pixels[6][6].value = 1;
  board.pixels[6][5].value = 1;
  board.pixels[7][7].value = 1;

  return board;
})();

export const Default: Story = {
  render: () => (
    <div style={{ width: '100%' }}>
      <Board board={boardWithPattern} pixelColor="#269ae2" pixelSize={24} />
    </div>
  ),
};
