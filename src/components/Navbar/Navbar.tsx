import type { HTMLAttributes, ReactNode } from 'react';
import { Logo } from '../Logo/Logo';
import { cx } from '../../utils/cx';
import './Navbar.css';

export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  links: NavLink[];
  /** href of the current page; that link gets the accent underline. */
  currentHref?: string;
  homeHref?: string;
  /** Right slot, usually <CopyIpButton />. */
  action?: ReactNode;
}

/** Top navigation. Wraps onto several lines on narrow screens. */
export function Navbar({ links, currentHref, homeHref = '/', action, className, ...rest }: NavbarProps) {
  return (
    <nav aria-label="Main" className={cx('ds-root', 'ds-navbar', className)} {...rest}>
      <a className="ds-navbar__brand" href={homeHref}>
        <Logo variant="icon" size={28} />
      </a>
      <ul className="ds-navbar__links">
        {links.map((l) => (
          <li key={l.href}>
            <a className="ds-navbar__link" href={l.href} aria-current={l.href === currentHref ? 'page' : undefined}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      {action}
    </nav>
  );
}
