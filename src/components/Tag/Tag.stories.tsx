import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FilterTag, Tag } from './Tag';
import { iconNames } from '../Icon/Icon';

const meta = {
  title: 'Atoms/Tag',
  component: Tag,
  args: { children: 'Farm', variant: 'outline', size: 'sm' },
  argTypes: {
    variant: { control: 'select', options: ['ink', 'white', 'accent', 'outline', 'online', 'wip', 'owner'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    icon: { control: 'select', options: [undefined, ...iconNames] },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Categories: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <Tag variant="ink">Completed</Tag>
      <Tag variant="outline">Farm</Tag>
      <Tag variant="accent">Redstone</Tag>
      <Tag variant="outline">Megaproject</Tag>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <Tag icon="check" variant="ink">Completed</Tag>
      <Tag icon="tree">Farm</Tag>
      <Tag icon="redstone" variant="accent" size="md">Redstone</Tag>
    </div>
  ),
};

/** Member roles in both themes, whatever the toolbar says. */
export const Roles: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
      {(['light', 'dark'] as const).map((theme) => (
        <div key={theme} data-theme={theme} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, padding: 24 }}>
          <Tag variant="owner" icon="crown">Owner</Tag>
          <Tag variant="accent">Staff</Tag>
          <Tag variant="outline">Member</Tag>
        </div>
      ))}
    </div>
  ),
};

export const StatusOnInk: Story = {
  globals: { backgrounds: { value: 'ink' } },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, color: 'white' }}>
      <Tag variant="online" size="md">Online</Tag>
      <Tag variant="wip" size="md">In progress</Tag>
      <Tag variant="white" size="md">Completed</Tag>
      <Tag variant="outline" size="md">Farm</Tag>
    </div>
  ),
};

export const FilterRow: Story = {
  render: function FilterRowStory() {
    const options = ['All', 'Farms', 'Redstone', 'Megaprojects'];
    const [active, setActive] = useState('All');
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {options.map((o) => (
          <FilterTag key={o} selected={active === o} onSelect={() => setActive(o)}>
            {o}
          </FilterTag>
        ))}
      </div>
    );
  },
};

export const FilterRowWithIcons: Story = {
  render: function FilterRowWithIconsStory() {
    const options = [
      { name: 'All', count: 5 },
      { name: 'Farms', icon: 'tree', count: 3 },
      { name: 'Redstone', icon: 'redstone', count: 2 },
      { name: 'Megaprojects', icon: 'building', count: 0 },
    ] as const;
    const [active, setActive] = useState<string>('Redstone');
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {options.map(({ name, ...option }) => (
          <FilterTag key={name} selected={active === name} onSelect={() => setActive(name)} {...option}>
            {name}
          </FilterTag>
        ))}
      </div>
    );
  },
};
