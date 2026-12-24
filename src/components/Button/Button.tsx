import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { cx } from '../../utils/cx';
import './Button.css';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger' | 'danger-ghost';
export type ButtonSize = 'md' | 'sm';

interface BaseProps {
  /**
   * `primary`: ink, the default action.
   * `accent`: #E74161 — the single most important action on a screen.
   * `secondary`: white with border.
   * `ghost`: no fill, no shadow.
   * `danger`: solid danger fill, for confirming a destructive action.
   * `danger-ghost`: danger text without fill, for offering one. Not meant for ink surfaces.
   */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Icon shown before the label. */
  iconStart?: IconName;
  /** Icon shown after the label. */
  iconEnd?: IconName;
  /** Square button with one icon. Requires `aria-label`. */
  iconOnly?: IconName;
  /** Use on ink surfaces: white border, no hard shadow. */
  onInk?: boolean;
  fullWidth?: boolean;
  children?: ReactNode;
}

export type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
export type ButtonLinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function classes(p: BaseProps, className?: string) {
  return cx(
    'ds-root',
    'ds-button',
    `ds-button--${p.variant ?? 'primary'}`,
    p.size === 'sm' && 'ds-button--sm',
    p.iconOnly && 'ds-button--icon-only',
    p.onInk && 'ds-button--on-ink',
    p.fullWidth && 'ds-button--full',
    className,
  );
}

function content(p: BaseProps) {
  if (p.iconOnly) return <Icon name={p.iconOnly} />;
  return (
    <>
      {p.iconStart && <Icon name={p.iconStart} size={16} />}
      {p.children}
      {p.iconEnd && <Icon name={p.iconEnd} size={16} />}
    </>
  );
}

/** Button with the 428 hard-shadow press interaction. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(props, ref) {
  const { variant, size, iconStart, iconEnd, iconOnly, onInk, fullWidth, children, className, type = 'button', ...rest } = props;
  const base = { variant, size, iconStart, iconEnd, iconOnly, onInk, fullWidth, children };
  return (
    <button ref={ref} type={type} className={classes(base, className)} {...rest}>
      {content(base)}
    </button>
  );
});

/** Same look as Button, rendered as a link. */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(function ButtonLink(props, ref) {
  const { variant, size, iconStart, iconEnd, iconOnly, onInk, fullWidth, children, className, ...rest } = props;
  const base = { variant, size, iconStart, iconEnd, iconOnly, onInk, fullWidth, children };
  return (
    <a ref={ref} className={classes(base, className)} {...rest}>
      {content(base)}
    </a>
  );
});
