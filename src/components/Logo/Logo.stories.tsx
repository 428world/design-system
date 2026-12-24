import type { Meta, StoryObj } from '@storybook/react-vite';
import { Logo } from './Logo';

const meta = {
  title: 'Atoms/Logo',
  component: Logo,
  args: { variant: 'mark', size: 72, inverse: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['mark', 'icon', 'icon-only'] },
    wordmark: { control: 'inline-radio', options: ['display', 'pixel'] },
    size: { control: { type: 'range', min: 16, max: 160, step: 4 } },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Mark: Story = {};

export const WithIcon: Story = { args: { variant: 'icon' } };

export const OnInk: Story = {
  args: { variant: 'icon', inverse: true },
  globals: { backgrounds: { value: 'ink' } },
};

export const PixelWordmark: Story = { args: { variant: 'icon', wordmark: 'pixel' } };

export const WithProduct: Story = { args: { variant: 'icon', size: 28, product: 'Projects' } };

export const WithProductOnInk: Story = {
  args: { variant: 'icon', size: 28, product: 'Projects', inverse: true },
  globals: { backgrounds: { value: 'ink' } },
};

export const IconOnlySizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 24 }}>
      {[72, 40, 24, 16].map((s) => (
        <Logo key={s} variant="icon-only" size={s} />
      ))}
    </div>
  ),
};
