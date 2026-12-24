import type { HTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { cx } from '../../utils/cx';
import './Notice.css';

export type NoticeTone = 'info' | 'danger' | 'status';

export interface NoticeProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * `info`: neutral, for help and context.
   * `danger`: something failed or needs care.
   * `status`: ink with a green icon, for live or completed states.
   */
  tone?: NoticeTone;
  icon?: IconName;
  /**
   * Announces the notice to screen readers when it appears or changes.
   * Omit it for notices that are part of the page.
   */
  role?: 'status' | 'alert';
}

/** Short message with an icon. */
export function Notice({ tone = 'info', icon = 'info', className, children, ...rest }: NoticeProps) {
  return (
    <div className={cx('ds-root', 'ds-notice', `ds-notice--${tone}`, className)} {...rest}>
      <Icon name={icon} size={16} className="ds-notice__icon" />
      <div className="ds-notice__text">{children}</div>
    </div>
  );
}
