import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProjectCard } from './Card';

const meta = {
  title: 'Organisms/ProjectCard',
  component: ProjectCard,
  args: {
    title: 'Iron farm',
    status: 'done',
    category: 'Farm',
    description: 'Short project summary: what it does, where it is and why it matters for the server.',
    metaStart: '[DATE]',
    metaEnd: '[N] items/h',
  },
  argTypes: {
    status: { control: 'inline-radio', options: ['done', 'wip'] },
    progress: { control: { type: 'range', min: 0, max: 100 } },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof ProjectCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Done: Story = {};

export const InProgress: Story = {
  args: {
    title: 'Wither perimeter',
    status: 'wip',
    category: 'Redstone',
    accentCategory: true,
    description: undefined,
    progress: 62,
    metaEnd: 'x [X] · z [Z]',
  },
};
