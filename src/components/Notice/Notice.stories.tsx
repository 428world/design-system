import type { Meta, StoryObj } from '@storybook/react-vite';
import { Notice } from './Notice';
import { iconNames } from '../Icon/Icon';

const meta = {
  title: 'Molecules/Notice',
  component: Notice,
  args: { tone: 'info', icon: 'info', children: 'Changes are saved when you leave the field.' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['info', 'danger', 'status'] },
    icon: { control: 'select', options: iconNames },
    role: { control: 'inline-radio', options: [undefined, 'status', 'alert'] },
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
} satisfies Meta<typeof Notice>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {
  globals: { backgrounds: { value: 'white' } },
};

export const Danger: Story = {
  args: { tone: 'danger', icon: 'trash', children: 'This deletes the project for every member.' },
};

export const Status: Story = {
  args: { tone: 'status', icon: 'check', children: 'The server is online.' },
};

export const LongText: Story = {
  args: {
    children:
      'Only members with the builder role can edit this project. Ask an administrator to give you the role, then reload the page.',
  },
  globals: { backgrounds: { value: 'white' } },
};

export const Announced: Story = {
  args: { tone: 'danger', role: 'alert', children: 'The project could not be saved. Try again.' },
  parameters: {
    docs: {
      description: {
        story: 'Set `role` only when the notice appears after an action: `alert` interrupts, `status` waits.',
      },
    },
  },
};
