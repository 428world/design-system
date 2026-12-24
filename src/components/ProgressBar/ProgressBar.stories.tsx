import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from './ProgressBar';

const meta = {
  title: 'Atoms/ProgressBar',
  component: ProgressBar,
  args: { value: 62, label: 'Project progress', endText: 'x [X] · z [Z]', tone: 'wip' },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 100 } },
    tone: { control: 'inline-radio', options: ['wip', 'accent', 'ink'] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnInk: Story = {
  globals: { backgrounds: { value: 'ink' } },
  decorators: [(Story) => <div style={{ color: 'white' }}><Story /></div>],
};

export const OnPaper: Story = { args: { tone: 'accent' } };

export const ThemeText: Story = { args: { tone: 'ink' } };

export const HiddenText: Story = { args: { tone: 'ink', hideText: true } };
