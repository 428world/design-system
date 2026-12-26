import { useSyncExternalStore } from 'react';
import type { RefObject } from 'react';
import './sheet.css';

const NARROW = '(width < 768px)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(NARROW);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

const subscribeToNothing = () => () => {};

/** Whether an open modal is shown as a bottom sheet: on narrow screens, and only with the app density. */
export function useSheet(ref: RefObject<HTMLElement | null>, open: boolean): boolean {
  return useSyncExternalStore(
    open ? subscribe : subscribeToNothing,
    () => open && window.matchMedia(NARROW).matches && !!ref.current?.closest('[data-density="app"]'),
    () => false,
  );
}
