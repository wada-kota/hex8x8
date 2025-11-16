import type { Meta, StoryObj } from '@storybook/react';

import { useState } from 'react';

import { HexRowInput } from './HexRowInput';

const meta: Meta<typeof HexRowInput> = {
  title: 'features/hex-row-input/HexRowInput',
  component: HexRowInput,
};
export default meta;

type Story = StoryObj<typeof HexRowInput>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState('');

    return (
      <div className="w-40">
        <HexRowInput index={0} normalizedValue={value} onChangeNormalized={(_, v) => setValue(v)} />
      </div>
    );
  },
};
