import type { Meta, StoryObj } from '@storybook/react-vite';
import { SkinAvatar } from './SkinAvatar';
import faceA from '../../assets/faces/face-A.png';
import faceB from '../../assets/faces/face-B.png';
import faceC from '../../assets/faces/face-C.png';
import faceD from '../../assets/faces/face-D.png';
import faceE from '../../assets/faces/face-E.png';

const meta = {
  title: 'Atoms/SkinAvatar',
  component: SkinAvatar,
  // Always pass a local face here: stories must not hit the network.
  args: { nick: 'Player A', src: faceA, size: 36 },
  argTypes: { size: { control: 'inline-radio', options: [28, 36] } },
  // Room for the nick, which shows above the face.
  decorators: [
    (Story) => (
      <div style={{ padding: '32px 48px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SkinAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};

export const Small: Story = { args: { size: 28 } };

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 6 }}>
      {[faceA, faceB, faceC, faceD, faceE].map((src, i) => (
        <SkinAvatar key={src} nick={`Player ${'ABCDE'[i]}`} src={src} />
      ))}
    </div>
  ),
};
