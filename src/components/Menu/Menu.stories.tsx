import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, userEvent, within } from 'storybook/test';
import { Menu } from './Menu';
import { iconNames } from '../Icon/Icon';

const meta = {
  title: 'Molecules/Menu',
  component: Menu,
  args: {
    'aria-label': 'Project actions',
    variant: 'secondary',
    iconOnly: 'more',
    items: [
      { label: 'Edit project', icon: 'edit', onSelect: fn() },
      { label: 'Copy link', icon: 'link', onSelect: fn() },
      { label: 'Move to archive', icon: 'file', disabled: true, onSelect: fn() },
      'separator',
      { label: 'Delete project', icon: 'trash', danger: true, onSelect: fn() },
    ],
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'accent', 'secondary', 'ghost'] },
    iconOnly: { control: 'select', options: [undefined, ...iconNames] },
  },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDangerItem: Story = {
  parameters: {
    docs: { description: { story: 'Opens by itself, with a disabled item and a danger item after a separator.' } },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Project actions' }));
    await expect(screen.getByRole('menu', { name: 'Project actions' })).toBeVisible();
    await expect(screen.getByRole('menuitem', { name: 'Edit project' })).toHaveFocus();
  },
};

export const TextTrigger: Story = {
  args: {
    'aria-label': undefined,
    iconOnly: undefined,
    iconEnd: 'chevron-down',
    children: 'Sort by',
    items: [
      { label: 'Name', onSelect: fn() },
      { label: 'Last change', onSelect: fn() },
    ],
  },
};

export const NearTheEdges: Story = {
  parameters: {
    layout: 'fullscreen',
    docs: { description: { story: 'The panel moves to stay inside the viewport.' } },
  },
  render: (args) => (
    <div
      style={{ display: 'grid', gridTemplateColumns: 'auto auto', placeContent: 'space-between', height: '100vh', padding: 16, boxSizing: 'border-box' }}
    >
      {['Top left', 'Top right', 'Bottom left', 'Bottom right'].map((corner) => (
        <div key={corner}>
          <Menu {...args} aria-label={corner} />
        </div>
      ))}
    </div>
  ),
};

const phone = (theme: 'light' | 'dark') => ({ theme, density: 'app', viewport: { value: 'phone' } });

export const ActionSheet: Story = {
  ...WithDangerItem,
  args: { sheetTitle: 'Project actions', cancelLabel: 'Cancel' },
  globals: phone('light'),
  parameters: {
    docs: { description: { story: 'With the app density, an action sheet below 768px. Tapping outside closes it.' } },
  },
};

export const ActionSheetDark: Story = { ...ActionSheet, globals: phone('dark') };
