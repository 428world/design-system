import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FilterTag, Tag } from './Tag';

const meta = {
  title: 'Atoms/Tag',
  component: Tag,
  args: { children: 'Farm', variant: 'outline', size: 'sm' },
  argTypes: {
    variant: { control: 'select', options: ['ink', 'white', 'accent', 'outline', 'online', 'wip'] },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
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
