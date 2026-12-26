import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, iconNames, iconSizes } from './Icon';

const meta = {
  title: 'Atoms/Icon',
  component: Icon,
  args: { name: 'redstone', size: 24 },
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: 'inline-radio', options: iconSizes },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Use 12, 24 or 48px so every pixel stays whole; 16px is for small buttons and inputs. */
export const Sizes: Story = {
  render: ({ name }) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 32 }}>
      {iconSizes.map((size) => (
        <Icon key={size} name={name} size={size} />
      ))}
    </div>
  ),
};

/** Icons take the text color. */
export const Colors: Story = {
  render: ({ name, size }) => (
    <div style={{ display: 'flex', gap: 32 }}>
      {['fg-default', 'fg-muted', 'color-accent'].map((color) => (
        <span key={color} style={{ color: `var(--ds-${color})` }}>
          <Icon name={name} size={size} />
        </span>
      ))}
    </div>
  ),
};

/** Icons for roles, members and the archive. */
export const MembersAndArchive: Story = {
  render: ({ size }) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, font: 'var(--ds-text-label)' }}>
      {(['crown', 'user', 'user-minus', 'shield', 'archive', 'eye', 'undo'] as const).map((name) => (
        <span key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Icon name={name} size={size} />
          {name}
        </span>
      ))}
    </div>
  ),
};

/** Icons are decorative by default. Pass `label` when the icon carries meaning on its own. */
export const WithLabel: Story = { args: { name: 'check', label: 'Completed' } };
