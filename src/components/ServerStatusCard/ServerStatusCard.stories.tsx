import type { Meta, StoryObj } from '@storybook/react';
import { ServerStatusCard } from './ServerStatusCard';

const meta = {
  title: 'Organisms/ServerStatusCard',
  component: ServerStatusCard,
  args: {
    online: true,
    stats: [
      { label: 'Players', value: '[N]/[MAX]' },
      { label: 'TPS', value: '[TPS]' },
      { label: 'Version', value: '[1.XX]' },
      { label: 'World day', value: '[DAY]' },
    ],
    note: 'Whitelist · request access on Discord',
  },
  decorators: [(Story) => <div style={{ maxWidth: 380 }}><Story /></div>],
} satisfies Meta<typeof ServerStatusCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Online: Story = {};
export const Offline: Story = { args: { online: false } };
