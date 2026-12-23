import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SegmentedControl } from './SegmentedControl';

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
