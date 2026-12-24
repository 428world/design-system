import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup } from './RadioGroup';
import type { RadioGroupProps } from './RadioGroup';
import { Select } from '../Select/Select';

const options = [
  { value: 'public', label: 'Public', description: 'Anyone can see the project.' },
  { value: 'members', label: 'Members', description: 'Only server members can see it.' },
  { value: 'private', label: 'Private' },
];

function StatefulRadioGroup(args: RadioGroupProps<string>) {
  const [value, setValue] = useState(args.value);
  return <RadioGroup {...args} value={value} onChange={setValue} />;
}

const meta = {
  title: 'Molecules/RadioGroup',
  component: RadioGroup,
  args: {
    label: 'Visibility',
    helperText: 'You can change it later.',
    options,
    value: undefined,
    onChange: () => {},
  },
  render: (args) => <StatefulRadioGroup {...args} />,
  decorators: [(Story) => <div style={{ maxWidth: 480 }}><Story /></div>],
} satisfies Meta<typeof RadioGroup<string>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { value: 'members' } };

export const WithError: Story = { args: { error: 'Choose who can see the project.' } };

export const Disabled: Story = { args: { disabled: true, value: 'members' } };

export const DisabledOption: Story = {
  args: { value: 'public', options: options.map((o) => ({ ...o, disabled: o.value === 'private' })) },
};

export const WithContent: Story = {
  args: {
    label: 'Location',
    helperText: undefined,
    value: 'new',
    options: [
      { value: 'new', label: 'New place', description: 'Set the coordinates later.' },
      {
        value: 'existing',
        label: 'Existing place',
        description: 'Reuse a place that is already on the map.',
        content: (
          <Select label="Place">
            <option value="spawn">Spawn</option>
            <option value="storage">Main storage</option>
            <option value="nether">Nether hub</option>
          </Select>
        ),
      },
    ],
  },
};
