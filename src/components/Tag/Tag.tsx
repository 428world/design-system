import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { cx } from '../../utils/cx';
import './Tag.css';

export type TagVariant = 'ink' | 'white' | 'accent' | 'outline' | 'online' | 'wip' | 'owner';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * `ink` / `white` / `outline`: categories and states.
   * `accent`: highlighted category (e.g. Redstone). Use sparingly.
   * `online` / `wip`: server and project status — ink surfaces only.
   * `owner`: Owner role, follows the theme. Use it with `icon="crown"`.
   */
  variant?: TagVariant;
  size?: 'sm' | 'md';
  /** 12px icon shown before the text. */
  icon?: IconName;
  children: ReactNode;
}

export function Tag({ variant = 'outline', size = 'sm', icon, className, children, ...rest }: TagProps) {
  const hasDot = variant === 'online' || variant === 'wip';
  return (
    <span className={cx('ds-root', 'ds-tag', `ds-tag--${variant}`, size === 'md' && 'ds-tag--md', className)} {...rest}>
      {hasDot && <span className="ds-tag__dot" aria-hidden="true" />}
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}

export interface FilterTagProps extends Omit<HTMLAttributes<HTMLButtonElement>, 'onChange'> {
  selected?: boolean;
  onSelect?: () => void;
  /** 12px icon shown before the text. */
  icon?: IconName;
  /** Number of results, shown after the text: "Redstone · 2". */
  count?: number;
  children: ReactNode;
}

/** Clickable tag for filter rows (e.g. project categories). */
export function FilterTag({ selected = false, onSelect, icon, count, className, children, ...rest }: FilterTagProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cx('ds-root', 'ds-tag', 'ds-tag--md', selected ? 'ds-tag--ink' : 'ds-tag--outline', className)}
      {...rest}
    >
      {icon && <Icon name={icon} size={12} />}
      {children}
      {count !== undefined && ` · ${count}`}
    </button>
  );
}
