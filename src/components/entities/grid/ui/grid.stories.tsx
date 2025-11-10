import type { Meta, StoryObj } from '@storybook/react';
import { Grid } from './grig';

const meta: Meta<typeof Grid> = {
  title: 'entities/grid/Grid',
  component: Grid,
  args: {},
};
export default meta;
type Story = StoryObj<typeof Grid>;

export const Default: Story = {
  args: {},
  render: () => (
    <div style={{ width: '192px', height: '192px', position: 'relative' }}>
      <Grid />
    </div>
  ),
};
