import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './SkinAvatar.css';

export interface SkinAvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Minecraft nick. Shown on hover, focus or tap, and used as the accessible name. */
  nick: string;
  /** Size in px. Default 28. */
  size?: 24 | 28 | 32 | 36;
  /** Face image. Defaults to mc-heads.net, which receives the nick. */
  src?: string;
}

/** Minecraft skin face that reveals the player's nick. */
export function SkinAvatar({ nick, size = 28, src, className, ...rest }: SkinAvatarProps) {
  return (
    <span className={cx('ds-root', 'ds-skin', className)} role="img" aria-label={nick} tabIndex={0} {...rest}>
      <img
        className="ds-skin__face"
        src={src ?? `https://mc-heads.net/avatar/${encodeURIComponent(nick)}/64`}
        alt=""
        width={size}
        height={size}
      />
      <span className="ds-skin__nick" aria-hidden="true">
        {nick}
      </span>
    </span>
  );
}
