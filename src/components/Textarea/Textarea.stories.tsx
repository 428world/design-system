import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';

const meta = {
  title: 'Molecules/Textarea',
  component: Textarea,
  args: {
    label: 'Description',
    placeholder: 'What are you building?',
    helperText: 'Up to 500 characters.',
    maxLength: 500,
  },
  decorators: [(Story) => <div style={{ maxWidth: 480 }}><Story /></div>],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = {
  args: { defaultValue: 'Iron farm next to the main storage.\nIt still needs a collection line and a lighting pass.' },
};

export const WithError: Story = {
  args: { defaultValue: 'Farm', error: 'Too short: at least 20 characters.' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Iron farm next to the main storage.' },
};

export const HiddenLabel: Story = {
  args: {
    label: 'Write a comment',
    hideLabel: true,
    placeholder: 'Write a comment…',
    helperText: undefined,
    maxLength: undefined,
  },
};
