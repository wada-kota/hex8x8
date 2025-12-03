import type { Meta, StoryObj } from '@storybook/react';
import { ColorEditor } from './ColorEditor';
import { useColorState } from '../model/useColorState';

const meta: Meta<typeof ColorEditor> = {
  title: 'widgets/color-editor/ColorEditor',
  component: ColorEditor,
  args: {},
};
export default meta;
type Story = StoryObj<typeof ColorEditor>;

export const Default: Story = {
  render: () => {
     
    const colorState = useColorState();
    return (
      <div style={{ width: '640px' }}>
        <ColorEditor colorState={colorState} />
      </div>
    );
  },
};
