import type { HTMLAttributes, ReactNode } from 'react';
import { Tag } from '../Tag/Tag';
import { StatTile } from '../StatTile/StatTile';
import { cx } from '../../utils/cx';
import './ServerStatusCard.css';

export interface ServerStat {
  label: string;
  value: ReactNode;
}

export interface ServerStatusCardProps extends HTMLAttributes<HTMLElement> {
  online: boolean;
  /** Usually four: players, TPS, version, world day. */
  stats: ServerStat[];
  note?: ReactNode;
  title?: string;
}

/** Live server status panel used in the landing hero. */
export function ServerStatusCard({ online, stats, note, title = 'Server status', className, ...rest }: ServerStatusCardProps) {
  return (
    <aside className={cx('ds-root', 'ds-status', className)} aria-label={title} {...rest}>
      <div className="ds-status__head">
        <h2 className="ds-status__title">{title}</h2>
        {online ? <Tag variant="online">Online</Tag> : <Tag variant="outline">Offline</Tag>}
      </div>
      <div className="ds-status__grid">
        {stats.map((s) => (
          <StatTile key={s.label} label={s.label} value={s.value} />
        ))}
      </div>
      {note && <span className="ds-status__note">{note}</span>}
    </aside>
  );
}
