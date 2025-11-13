import type { Meta, StoryObj } from '@storybook/react';

import { useState } from 'react';

import { HexRowInput } from './HexRowInput';
import { useHexRowInput } from '@/components/features/hex-row-input/model/useHexRowInput';

const meta: Meta<typeof HexRowInput> = {
  title: 'features/hex-row-input/HexRowInput',
  component: HexRowInput,
};
export default meta;
type Story = StoryObj<typeof HexRowInput>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState('1A');

    const {
      value: displayValue,
      handleChange,
      isError,
    } = useHexRowInput({
      rowIndex: 0,
      normalizedValue: value,
      onChangeNormalized: (_, newValue) => setValue(newValue),
    });

    return (
      <div className="w-40">
        <HexRowInput rowIndex={0} value={displayValue} onChange={handleChange} isError={isError} />
      </div>
    );
  },
};
