import type { Meta, StoryObj } from '@storybook/react';
import { Home } from './Home';

const meta: Meta<typeof Home> = {
  title: 'pages/home/Home',
  component: Home,
  args: {},
};
export default meta;
type Story = StoryObj<typeof Home>;

export const Default: Story = {
  args: {},
  render: () => {
    return (
      <div style={{ width: '100svw' }}>
        <Home />
      </div>
    );
  },
};
