import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SegmentedControl, type SegmentedOption } from './SegmentedControl';

type Pose = 'full' | 'head' | 'bust';

const meta = {
  title: 'Molecules/SegmentedControl',
  component: SegmentedControl,
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SkinPose: Story = {
  args: {
    label: 'Pose',
    value: 'full',
    options: [],
    onChange: () => {},
  },
  render: function SkinPoseStory() {
    const [pose, setPose] = useState<Pose>('full');
    return (
      <SegmentedControl<Pose>
        label="Pose"
        value={pose}
        onChange={setPose}
        options={[
          { value: 'full', label: 'Full body' },
          { value: 'head', label: 'Head' },
          { value: 'bust', label: 'Bust' },
        ]}
      />
    );
  },
};

const categories = [
  { value: 'farm', label: 'Farm', icon: 'tree' },
  { value: 'redstone', label: 'Redstone', icon: 'redstone' },
  { value: 'building', label: 'Building', icon: 'building' },
  { value: 'tool', label: 'Tool', icon: 'tool' },
  { value: 'other', label: 'Something else', icon: 'more' },
] satisfies SegmentedOption<string>[];

export const WithIcons: Story = {
  args: { label: 'Category', value: 'farm', options: categories.slice(0, 3), onChange: () => {} },
  render: function WithIconsStory(args) {
    const [value, setValue] = useState(args.value);
    return <SegmentedControl {...args} value={value} onChange={setValue} />;
  },
};

export const Grid: Story = {
  ...WithIcons,
  args: { ...WithIcons.args, options: categories, layout: 'grid' },
  decorators: [(Story) => <div style={{ maxWidth: 480 }}><Story /></div>],
};
