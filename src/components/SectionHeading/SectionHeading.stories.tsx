import type { Meta, StoryObj } from '@storybook/react-vite';
import { SectionHeading } from './SectionHeading';

const meta = {
  title: 'Molecules/SectionHeading',
  component: SectionHeading,
  args: { eyebrow: 'Season gallery', title: 'Projects' },
  argTypes: { size: { control: 'inline-radio', options: ['section', 'hero'] } },
} satisfies Meta<typeof SectionHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Section: Story = {};

export const Hero: Story = {
  args: { size: 'hero', level: 1, eyebrow: 'Technical SMP · Java · Season [N]', title: 'Every tick counts.' },
};

export const Inverse: Story = {
  args: { inverse: true, title: 'Progress' },
  globals: { backgrounds: { value: 'ink' } },
};
