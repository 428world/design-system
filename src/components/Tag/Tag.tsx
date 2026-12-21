import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Tag.css';

export type TagVariant = 'ink' | 'white' | 'accent' | 'outline' | 'online' | 'wip';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * `ink` / `white` / `outline`: categories and states.
   * `accent`: highlighted category (e.g. Redstone). Use sparingly.
   * `online` / `wip`: server and project status — ink surfaces only.
   */
  variant?: TagVariant;
  size?: 'sm' | 'md';
  children: ReactNode;
}

export function Tag({ variant = 'outline', size = 'sm', className, children, ...rest }: TagProps) {
  const hasDot = variant === 'online' || variant === 'wip';
  return (
    <span className={cx('ds-root', 'ds-tag', `ds-tag--${variant}`, size === 'md' && 'ds-tag--md', className)} {...rest}>
      {hasDot && <span className="ds-tag__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}

export interface FilterTagProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'onChange'> {
  selected?: boolean;
  onSelect?: () => void;
  children: ReactNode;
}

/** Clickable tag for filter rows (e.g. project categories). */
export function FilterTag({ selected = false, onSelect, className, children, ...rest }: FilterTagProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cx('ds-root', 'ds-tag', 'ds-tag--md', selected ? 'ds-tag--ink' : 'ds-tag--outline', className)}
      {...rest}
    >
      {children}
    </button>
  );
}
