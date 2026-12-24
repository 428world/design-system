import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';

const meta = {
  title: 'Molecules/TextField',
  component: TextField,
  args: {
    label: 'Username',
    placeholder: 'Enter a Java username',
    helperText: '3 to 16 characters: letters, numbers and underscore.',
    mono: true,
    maxLength: 16,
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithError: Story = {
  args: { defaultValue: 'ab', error: 'Too short: at least 3 characters.' },
};

export const PlainText: Story = {
  args: { label: 'Server role', mono: false, defaultValue: 'Redstone engineering', helperText: undefined, placeholder: undefined },
};

export const Disabled: Story = { args: { disabled: true, defaultValue: 'Steve_428' } };

export const WithIcon: Story = { args: { iconStart: 'users' } };

export const Search: Story = {
  args: {
    type: 'search',
    label: 'Search projects',
    hideLabel: true,
    iconStart: 'search',
    placeholder: 'Search projects',
    helperText: undefined,
    mono: false,
    maxLength: undefined,
  },
};
