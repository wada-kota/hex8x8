import type { Meta, StoryObj } from '@storybook/react';
import { Preview } from './preview';

const meta: Meta<typeof Preview> = {
  title: 'widgets/preview/Preview',
  component: Preview,
  args: {},
};
export default meta;
type Story = StoryObj<typeof Preview>;

export const Default: Story = {
  args: {},
};
