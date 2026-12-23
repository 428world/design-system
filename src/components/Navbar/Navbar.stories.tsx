import type { Meta, StoryObj } from '@storybook/react';
import { Navbar } from './Navbar';

const links = [
  { label: 'Progress', href: '#progress' },
  { label: 'Projects', href: '#projects' },
  { label: 'Tools', href: '#tools' },
  { label: 'Log', href: '#log' },
];

const meta = {
  title: 'Organisms/Navbar',
  component: Navbar,
  parameters: { layout: 'padded' },
  args: { links, currentHref: '#progress' },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
};
