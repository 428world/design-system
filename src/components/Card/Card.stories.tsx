import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';

const meta = {
  title: 'Atoms/Card',
  component: Card,
  args: { children: 'Card content', padded: true, raised: false, tone: 'light' },
  argTypes: { tone: { control: 'inline-radio', options: ['light', 'ink'] } },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Surfaces: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      <Card padded style={{ width: 240 }}>Light card</Card>
      <Card padded raised style={{ width: 240 }}>Raised card</Card>
      <Card padded tone="ink" raised style={{ width: 240 }}>Ink card</Card>
    </div>
  ),
};
