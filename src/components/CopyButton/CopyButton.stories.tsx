import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { CopyButton } from './CopyButton';

/** Replaces the clipboard while a story is open, so its result does not depend on browser permissions. */
function mockClipboard(clipboard: { writeText: (text: string) => Promise<void> } | undefined) {
  return () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: clipboard });
    return () => {
      Reflect.deleteProperty(navigator, 'clipboard');
    };
  };
}

const meta = {
  title: 'Molecules/CopyButton',
  component: CopyButton,
  args: {
    text: 'play.example.com',
    label: 'Copy address',
    copiedLabel: 'Address copied',
    failedLabel: 'The address could not be copied',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'accent', 'secondary', 'ghost'] },
  },
} satisfies Meta<typeof CopyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

let written: string[] = [];

export const Copied: Story = {
  args: {
    text: '900719925474099312345',
    label: 'Copy member ID',
    copiedLabel: 'Member ID copied',
    failedLabel: 'The member ID could not be copied',
  },
  parameters: {
    docs: { description: { story: 'Shows the check for two seconds. Reload the story to see it again.' } },
  },
  beforeEach: () => {
    written = [];
    return mockClipboard({ writeText: async (text) => void written.push(text) })();
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: args.label }));
    await expect(await canvas.findByText(args.copiedLabel)).toBeInTheDocument();
    await expect(written).toEqual([args.text]);
  },
};

export const Failed: Story = {
  parameters: {
    docs: { description: { story: 'The browser rejected the copy. Reload the story to see it again.' } },
  },
  beforeEach: mockClipboard({ writeText: () => Promise.reject(new Error('Not allowed')) }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: args.label }));
    await expect(await canvas.findByText(args.failedLabel)).toBeInTheDocument();
  },
};

export const ClipboardUnavailable: Story = {
  ...Failed,
  parameters: {
    docs: { description: { story: 'Pages without HTTPS have no clipboard: it fails the same way.' } },
  },
  beforeEach: mockClipboard(undefined),
};

export const Disabled: Story = { args: { disabled: true } };

export const OnInk: Story = {
  args: { onInk: true, variant: 'primary' },
  globals: { backgrounds: { value: 'ink' } },
};
