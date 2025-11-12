import type { Meta, StoryObj } from '@storybook/react';
import { HexRowInput } from './HexRowInput';

const meta: Meta<typeof HexRowInput> = {
  title: 'features/hex-row-input/HexRowInput',
  component: HexRowInput,
  args: {
    value: '1A',
    rowIndex: 0,
    onChange: () => {},
  },
};
export default meta;
type Story = StoryObj<typeof HexRowInput>;

export const Default: Story = {};
