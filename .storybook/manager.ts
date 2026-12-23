import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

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

// Storybook hardcodes "<page> ⋅ Storybook" as the tab title and has no option to change it
const TAB_TITLE = '428 Design System';

function brandTabTitle() {
  if (document.title.startsWith(TAB_TITLE)) return;
  const [page, suffix] = document.title.split(' ⋅ ');
  document.title = suffix ? `${TAB_TITLE} ⋅ ${page}` : TAB_TITLE;
}

brandTabTitle();
new MutationObserver(brandTabTitle).observe(document.head, { childList: true, subtree: true });
