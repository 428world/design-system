import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { CopyIpButton } from './CopyIpButton';

const meta = {
  title: 'Molecules/CopyIpButton',
  component: CopyIpButton,
  args: { ip: 'play.428.example', online: true, onCopy: fn() },
} satisfies Meta<typeof CopyIpButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Online: Story = {};
export const Offline: Story = { args: { online: false } };
