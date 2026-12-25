import { createRoot } from 'react-dom/client';
import '@428world/design-system/tokens.css';
import * as ds from '@428world/design-system';

// Uses every export, so that the bundler cannot leave any component out
console.log(Object.keys(ds).map((name) => ds[name as keyof typeof ds]));

createRoot(document.getElementById('root')!).render(
  <ds.Card>
    <ds.Logo />
    <ds.Button variant="accent">Join</ds.Button>
  </ds.Card>,
);
