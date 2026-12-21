import type { HTMLAttributes } from 'react';
import { Logo } from '../Logo/Logo';
import type { NavLink } from '../Navbar/Navbar';
import { cx } from '../../utils/cx';
import './Footer.css';

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  links: NavLink[];
  ip?: string;
  legal?: string;
}

export function Footer({ links, ip, legal = 'Not affiliated with Mojang or Microsoft.', className, ...rest }: FooterProps) {
  return (
    <footer className={cx('ds-root', 'ds-footer', className)} {...rest}>
      <div className="ds-footer__inner">
        <Logo variant="icon" wordmark="pixel" inverse size={32} />
        <ul className="ds-footer__links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          {ip && <li className="ds-footer__muted">{ip}</li>}
        </ul>
        <span className="ds-footer__legal">{legal}</span>
      </div>
    </footer>
  );
}
