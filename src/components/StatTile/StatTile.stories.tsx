import type { Meta, StoryObj } from '@storybook/react';
import { StatTile } from './StatTile';

const meta = {
  title: 'Molecules/StatTile',
  component: StatTile,
  args: { label: 'Players', value: '[N]/[MAX]', tone: 'ink' },
  argTypes: { tone: { control: 'inline-radio', options: ['ink', 'light'] } },
  decorators: [(Story) => <div style={{ width: 200 }}><Story /></div>],
} satisfies Meta<typeof StatTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { tone: 'light', label: 'Iron farm', value: '[N] items/h', hint: 'x [X] · z [Z]' } };

export const Ink: Story = { parameters: { backgrounds: { default: 'ink' } } };
