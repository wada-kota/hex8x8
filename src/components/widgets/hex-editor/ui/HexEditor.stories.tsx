import type { Meta, StoryObj } from '@storybook/react';
import { HexEditor } from './HexEditor';

const meta: Meta<typeof HexEditor> = {
  title: 'widgets/hex-editor/HexEditor',
  component: HexEditor,
  args: {},
};
export default meta;
type Story = StoryObj<typeof HexEditor>;

export const Default: Story = {};
