import type { Meta, StoryObj } from '@storybook/react';
import { ColorEditor } from './ColorEditor';

const meta: Meta<typeof ColorEditor> = {
  title: 'widgets/color-editor/ColorEditor',
  component: ColorEditor,
  args: {},
};
export default meta;
type Story = StoryObj<typeof ColorEditor>;

export const Default: Story = {
  render: () => (
    <div style={{ width: '640px' }}>
      <ColorEditor />
    </div>
  ),
};
