import type { Meta, StoryObj } from '@storybook/react';
import { HexEditor } from './HexEditor';

import { useBoardState, boardToHexRows } from '@/components/widgets/board-editor';
import { DEFAULT_BOARD_SIZE } from '@/components/shared/config/board';

const meta: Meta<typeof HexEditor> = {
  title: 'widgets/hex-editor/HexEditor',
  component: HexEditor,
  args: {},
};
export default meta;
type Story = StoryObj<typeof HexEditor>;

export const Default: Story = {
  render: () => {
    const { board, canUndo, canRedo, updateRowFromHex, randomizePixels, clearPixels, undo, redo } =
      useBoardState(DEFAULT_BOARD_SIZE);
    const rows = boardToHexRows(board);

    return (
      <HexEditor
        rows={rows}
        canUndo={canUndo}
        canRedo={canRedo}
        onUpdateHex={updateRowFromHex}
        onRandomPixels={randomizePixels}
        onClearPixels={clearPixels}
        onUndo={undo}
        onRedo={redo}
      />
    );
  },
};
