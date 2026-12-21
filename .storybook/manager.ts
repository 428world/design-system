import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: `<span style="display:inline-flex;align-items:center;gap:10px;font:900 26px/1 'Unbounded','Arial Black',sans-serif;letter-spacing:-0.06em;color:#1C1A1F">
      <img src="./brand/app-icon.png" alt="" width="36" height="36" style="display:block" />428
    </span>`,
    brandUrl: './',
    brandTarget: '_self',
    colorPrimary: '#E74161',
    colorSecondary: '#E74161',
  }),
});
