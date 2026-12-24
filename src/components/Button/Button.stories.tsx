import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Button, ButtonLink } from './Button';
import { iconNames } from '../Icon/Icon';

const meta = {
  title: 'Atoms/Button',
  component: Button,
  args: { children: 'View progress', variant: 'primary', size: 'md', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'accent', 'secondary', 'ghost', 'danger', 'danger-ghost'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    iconStart: { control: 'select', options: [undefined, ...iconNames] },
    iconEnd: { control: 'select', options: [undefined, ...iconNames] },
    iconOnly: { control: 'select', options: [undefined, ...iconNames] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Accent: Story = {
  args: { variant: 'accent', children: 'View progress' },
  parameters: {
    docs: { description: { story: 'Use once per screen, for the most important action.' } },
  },
};

export const Secondary: Story = { args: { variant: 'secondary', children: 'View projects' } };

export const Ghost: Story = { args: { variant: 'ghost', children: 'Cancel', size: 'sm' } };

export const Danger: Story = { args: { variant: 'danger', iconStart: 'trash', children: 'Delete project' } };

export const DangerGhost: Story = { args: { variant: 'danger-ghost', iconStart: 'trash', children: 'Delete project' } };

export const DangerLinks: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <ButtonLink href="#delete" variant="danger" size="sm">
        Delete project
      </ButtonLink>
      <ButtonLink href="#leave" variant="danger-ghost" size="sm">
        Leave project
      </ButtonLink>
    </div>
  ),
};

export const WithIcon: Story = {
  args: { variant: 'secondary', iconStart: 'download', children: 'Download schematic' },
};

export const IconOnly: Story = {
  args: { iconOnly: 'chevron-right', variant: 'accent', 'aria-label': 'Next', children: undefined },
};

export const Disabled: Story = { args: { disabled: true, children: 'Disabled' } };

export const AsLink: Story = {
  render: () => (
    <ButtonLink href="#progress" variant="accent" iconEnd="arrow-right">
      Open tool
    </ButtonLink>
  ),
};

export const OnInk: Story = {
  globals: { backgrounds: { value: 'ink' } },
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Button onInk iconOnly="chevron-left" aria-label="Previous" />
      <Button onInk variant="accent" iconOnly="chevron-right" aria-label="Next" />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="accent">Accent</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button size="sm">Small</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
};
