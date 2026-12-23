import type { Meta, StoryObj } from '@storybook/react-vite';
import { Timeline } from './Timeline';
import { Card } from '../Card/Card';

const meta = {
  title: 'Molecules/Timeline',
  component: Timeline,
  args: {
    entries: [
      { id: '4', date: '[DD/MM]', title: 'The End is open.', text: 'First steps towards the enderman farm.' },
      { id: '3', date: '[DD/MM]', title: 'New storage room.', text: 'Automatic sorting by item.' },
      { id: '2', date: '[DD/MM]', title: 'Spawn finished.', text: 'Rail network to every base.' },
      { id: '1', date: '[DD/MM]', title: 'The season begins.', text: 'New world, seed [SEED].' },
    ],
  },
  decorators: [
    (Story) => (
      <Card padded style={{ maxWidth: 640 }}>
        <Story />
      </Card>
    ),
  ],
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
