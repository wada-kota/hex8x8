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
    const { board, updateRowFromHex } = useBoardState(DEFAULT_BOARD_SIZE);
    const rows = boardToHexRows(board);
    const defaultColor = '#000000';

    return (
      <HexEditor
        rows={rows}
        onUpdateHex={(rowIndex, hex) => updateRowFromHex(rowIndex, hex, defaultColor)}
      />
    );
  },
};
