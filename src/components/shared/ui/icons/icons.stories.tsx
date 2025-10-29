import type { Meta, StoryObj } from '@storybook/react';
import { Icon } from './icon';

const meta: Meta<typeof Icon> = {
  title: 'shared/icons/Icons',
  component: Icon,
};
export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '32px 32px 32px', gap: '24px' }}>
      <Icon icon="dice" size={32} />
      <Icon icon="download" size={32} />
      <Icon icon="palette" size={32} />
      <Icon icon="palette" size={32} />
      <Icon icon="redo" size={32} />
      <Icon icon="setting" size={32} />
      <Icon icon="undo" size={32} />
    </div>
  ),
};
