import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent, within } from 'storybook/test';
import { Dialog } from './Dialog';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { Menu } from '../Menu/Menu';
import { Notice } from '../Notice/Notice';
import { Select } from '../Select/Select';
import { TextField } from '../TextField/TextField';
import { Textarea } from '../Textarea/Textarea';

const OPEN_LABEL = 'Open dialog';

const meta = {
  title: 'Organisms/Dialog',
  component: Dialog,
  args: {
    open: false,
    onClose: fn(),
    title: 'Project details',
    closeLabel: 'Close dialog',
    width: 560,
    children: 'The storage hall has room for every block in the game, sorted by category.',
  },
  argTypes: {
    open: { control: false },
    children: { control: false },
    footer: { control: false },
    width: { control: 'inline-radio', options: [560, 640, 980] },
  },
  render: function DialogStory(args) {
    const [open, setOpen] = useState(false);
    const close = () => {
      args.onClose();
      setOpen(false);
    };
    return (
      <>
        <Button onClick={() => setOpen(true)}>{OPEN_LABEL}</Button>
        <Dialog {...args} open={open} onClose={close} />
      </>
    );
  },
  // Every story opens by itself, from its button so the focus has a place to return to
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: OPEN_LABEL }));
    await expect(screen.getByRole('dialog')).toBeVisible();
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Wide: Story = { args: { width: 640 } };

export const ExtraWide: Story = { args: { width: 980 } };

export const Form: Story = {
  args: { title: 'New project' },
  parameters: {
    docs: {
      description: {
        story: 'The submit button is in the footer, linked with `form`. To focus a field first, focus it in an effect.',
      },
    },
  },
  render: function FormStory(args) {
    const [open, setOpen] = useState(false);
    const nameRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
      if (open) nameRef.current?.focus();
    }, [open]);

    const submit = (e: FormEvent) => {
      e.preventDefault();
      setOpen(false);
    };

    return (
      <>
        <Button onClick={() => setOpen(true)}>{OPEN_LABEL}</Button>
        <Dialog
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" form="new-project">
                Create project
              </Button>
            </>
          }
        >
          <form id="new-project" onSubmit={submit} style={{ display: 'grid', gap: 24 }}>
            <TextField ref={nameRef} label="Name" required helperText="Shown in the project list." />
            <Select label="Type">
              <option>Farm</option>
              <option>Storage</option>
              <option>Redstone</option>
            </Select>
            <Textarea label="Description" rows={3} />
            <Checkbox label="Visible to every member" />
          </form>
        </Dialog>
      </>
    );
  },
};

export const DeleteConfirmation: Story = {
  args: { title: 'Delete project?' },
  parameters: {
    docs: {
      description: { story: 'Deleting takes three seconds here. Meanwhile, the owner ignores `onClose` and the dialog stays open.' },
    },
  },
  render: function DeleteConfirmationStory(args) {
    const [open, setOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
      if (!deleting) return;
      const timer = setTimeout(() => {
        setDeleting(false);
        setOpen(false);
      }, 3000);
      return () => clearTimeout(timer);
    }, [deleting]);

    const close = () => {
      if (!deleting) setOpen(false);
    };

    return (
      <>
        <Button onClick={() => setOpen(true)}>{OPEN_LABEL}</Button>
        <Dialog
          {...args}
          open={open}
          onClose={close}
          footer={
            <>
              <Button variant="ghost" disabled={deleting} onClick={close}>
                Cancel
              </Button>
              <Button variant="danger" iconStart="trash" disabled={deleting} onClick={() => setDeleting(true)}>
                {deleting ? 'Deleting…' : 'Delete project'}
              </Button>
            </>
          }
        >
          <Notice tone="danger" icon="trash">
            This deletes “Storage hall” for every member. It cannot be undone.
          </Notice>
        </Dialog>
      </>
    );
  },
};

export const LongContent: Story = {
  args: {
    title: 'Server rules',
    footer: <Button>Accept rules</Button>,
    children: Array.from({ length: 20 }, (_, i) => (
      <p key={i} style={{ margin: '0 0 16px' }}>
        {i + 1}. Ask before changing something another member built, and leave the area as you found it.
      </p>
    )),
  },
  parameters: { docs: { description: { story: 'Only the content scrolls.' } } },
};

export const WithMenu: Story = {
  args: {
    children: (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        Storage hall
        <Menu
          aria-label="Project actions"
          variant="secondary"
          size="sm"
          iconOnly="more"
          items={[
            { label: 'Edit project', icon: 'edit', onSelect: fn() },
            { label: 'Copy link', icon: 'link', onSelect: fn() },
            'separator',
            { label: 'Delete project', icon: 'trash', danger: true, onSelect: fn() },
          ]}
        />
      </div>
    ),
  },
  parameters: { docs: { description: { story: 'The menu is not clipped by the dialog, and Esc closes only the menu.' } } },
};

const phone = (theme: 'light' | 'dark') => ({ theme, density: 'app', viewport: { value: 'phone' } });

export const SheetForm: Story = {
  ...Form,
  globals: phone('light'),
  parameters: {
    docs: {
      description: {
        story: 'With the app density, a bottom sheet below 768px. The footer is the same: the sheet puts the main action first.',
      },
    },
  },
};

export const SheetFormDark: Story = { ...SheetForm, globals: phone('dark') };

export const SheetDeleteConfirmation: Story = { ...DeleteConfirmation, globals: phone('light') };

export const SheetDeleteConfirmationDark: Story = { ...DeleteConfirmation, globals: phone('dark') };

export const SheetLongContent: Story = { ...LongContent, globals: phone('light') };

export const SheetLongContentDark: Story = { ...LongContent, globals: phone('dark') };
