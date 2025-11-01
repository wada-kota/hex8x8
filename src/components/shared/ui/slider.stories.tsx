import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from './slider';
import { useState } from 'react';

const meta: Meta<typeof Slider> = {
  title: 'shared/slider/Slider',
  component: Slider,
  args: {
    defaultValue: [50],
    max: 100,
    min: 0,
    step: 1,
  },
};
export default meta;
type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.defaultValue);

    return (
      <div className="w-[300px] space-y-4">
        <Slider {...args} value={value} onValueChange={setValue} />
      </div>
    );
  },
};
