import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './input';

const meta: Meta<typeof Input> = {
  title: 'shared/input/Input',
  component: Input,
  args: {
    type: 'text',
    onChange: () => console.log('onChange'),
  },
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = { args: { placeholder: '1A' } };

export const Range: Story = { args: { type: 'range' } };
