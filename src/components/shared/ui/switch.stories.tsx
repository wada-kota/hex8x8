import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './switch';

const meta: Meta<typeof Switch> = {
  title: 'shared/switch/Switch',
  component: Switch,
  args: {},
};
export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {};
