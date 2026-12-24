import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

const meta = {
  title: 'Molecules/Select',
  component: Select,
  args: {
    label: 'Project type',
    helperText: 'You can change it later.',
    defaultValue: '',
    children: (
      <>
        <option value="">Choose a type</option>
        <option value="farm">Farm</option>
        <option value="storage">Storage</option>
        <option value="redstone">Redstone engineering</option>
      </>
    ),
  },
  argTypes: { children: { control: false } },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Filled: Story = { args: { defaultValue: 'redstone' } };

export const WithError: Story = { args: { error: 'Choose a project type.' } };

export const Disabled: Story = { args: { disabled: true, defaultValue: 'storage' } };
