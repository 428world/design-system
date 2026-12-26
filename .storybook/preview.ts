import type { Preview } from '@storybook/react-vite';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import { MINIMAL_VIEWPORTS } from 'storybook/viewport';
import '../src/tokens/tokens.css';

// A decorator would miss the MDX pages, so follow the toolbar through the channel.
// The defaults set no attribute, which is how the website uses the library.
function applyGlobals({ globals }: { globals: Record<string, unknown> }) {
  // On body, not html: a background on html would keep the story background from filling the canvas
  const { dataset } = document.body;
  if (globals.theme === 'dark') dataset.theme = 'dark';
  else delete dataset.theme;
  if (globals.density === 'app') dataset.density = 'app';
  else delete dataset.density;
}

const channel = addons.getChannel();
channel.on(SET_GLOBALS, applyGlobals);
channel.on(GLOBALS_UPDATED, applyGlobals);

const preview: Preview = {
  initialGlobals: {
    backgrounds: { value: 'paper' },
    theme: 'light',
    density: 'website',
  },
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: {
        title: 'Theme',
        icon: 'contrast',
        items: [
          { value: 'light', title: 'Light theme' },
          { value: 'dark', title: 'Dark theme' },
        ],
        dynamicTitle: true,
      },
    },
    density: {
      description: 'Density',
      toolbar: {
        title: 'Density',
        icon: 'component',
        items: [
          { value: 'website', title: 'Website density' },
          { value: 'app', title: 'App density' },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: 'padded',
    controls: {
      matchers: {
        color: /(background|color)$/i,
      },
    },
    viewport: {
      options: {
        ...MINIMAL_VIEWPORTS,
        phone: { name: 'Phone (390 × 844)', styles: { width: '390px', height: '844px' }, type: 'mobile' },
      },
    },
    backgrounds: {
      options: {
        paper: { name: 'paper', value: 'var(--ds-bg-page)' },
        white: { name: 'white', value: 'var(--ds-bg-surface)' },
        ink: { name: 'ink', value: '#1C1A1F' },
      },
    },
  },
};

export default preview;
