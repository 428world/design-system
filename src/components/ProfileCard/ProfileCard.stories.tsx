import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProfileCard } from './ProfileCard';

const meta = {
  title: 'Organisms/ProfileCard',
  component: ProfileCard,
  args: {
    username: 'YourNick',
    role: 'Redstone engineering',
    background: 'ink',
    stats: [
      { label: 'Since', value: '[DATE]' },
      { label: 'Projects', value: '[N]' },
      { label: 'Hours', value: '[N] h' },
    ],
  },
  argTypes: { background: { control: 'inline-radio', options: ['ink', 'paper', 'white', 'accent'] } },
  decorators: [(Story) => <div style={{ maxWidth: 720 }}><Story /></div>],
} satisfies Meta<typeof ProfileCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ink: Story = {};
export const Paper: Story = { args: { background: 'paper' } };
export const White: Story = { args: { background: 'white' } };
export const Accent: Story = { args: { background: 'accent' } };
