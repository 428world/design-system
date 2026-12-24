import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Molecules/Checkbox',
  component: Checkbox,
  args: { label: 'I have read the server rules' },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { helperText: 'They are short.' } };

export const Checked: Story = { args: { defaultChecked: true } };

export const WithError: Story = { args: { error: 'Accept the rules to continue.' } };

export const Disabled: Story = { args: { disabled: true } };

export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } };

export const Checklist: Story = {
  args: { strikeWhenChecked: true },
  render: (args) => (
    <>
      <Checkbox {...args} label="Dig the perimeter" defaultChecked />
      <Checkbox {...args} label="Place the collection line and connect it to the main storage" defaultChecked />
      <Checkbox {...args} label="Light up the surroundings" />
    </>
  ),
};
