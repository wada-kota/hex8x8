import type { Meta, StoryObj } from '@storybook/react';
import { Pixel } from './pixel';

const meta: Meta<typeof Pixel> = {
  title: 'entities/pixel/Pixel',
  component: Pixel,
  args: {
    coord: { row: 0, col: 0 },
    value: 1,
    size: 16,
    color: '#000',
  },
};
export default meta;
type Story = StoryObj<typeof Pixel>;

export const On: Story = { args: { value: 1 } };
export const Off: Story = { args: { value: 0 } };
