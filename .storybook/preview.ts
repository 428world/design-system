import type { Preview } from '@storybook/react-vite';
import '../src/tokens/tokens.css';

const preview: Preview = {
  initialGlobals: {
    backgrounds: { value: 'paper' },
  },
  parameters: {
    layout: 'padded',
    controls: {
      matchers: {
        color: /(background|color)$/i,
      },
    },
    backgrounds: {
      options: {
        paper: { name: 'paper', value: '#F5F3F0' },
        white: { name: 'white', value: '#FFFFFF' },
        ink: { name: 'ink', value: '#1C1A1F' },
      },
    },
  },
};

export default preview;
