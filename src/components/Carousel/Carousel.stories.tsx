import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Carousel } from './Carousel';
import { SectionHeading } from '../SectionHeading/SectionHeading';

const slides = [
  { id: 'spawn', title: 'Spawn and rail network', meta: '[DATE] · x [X] z [Z]' },
  { id: 'iron', title: 'Iron farm', meta: '[DATE] · [N] items/h' },
  { id: 'storage', title: 'Automatic storage', meta: '[DATE] · [N] chests' },
  { id: 'wither', title: 'Wither perimeter', meta: '[DATE] · in progress' },
  { id: 'end', title: 'Reaching the End', meta: '[DATE] · /dim end' },
];

const meta = {
  title: 'Organisms/Carousel',
  component: Carousel,
  globals: { backgrounds: { value: 'ink' } },
  parameters: { layout: 'padded' },
  args: {
    slides,
    heading: <SectionHeading eyebrow="Season gallery" title="Progress" inverse />,
    onIndexChange: fn(),
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Autoplay: Story = {
  args: { autoplayMs: 4000 },
  parameters: {
    docs: { description: { story: 'Pauses on hover/focus and never runs when the user prefers reduced motion.' } },
  },
};
