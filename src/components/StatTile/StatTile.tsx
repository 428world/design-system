import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './StatTile.css';

export interface StatTileProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  /** Light tile for paper/white surfaces. Default is the ink tile. */
  tone?: 'ink' | 'light';
}

/** A single server metric: players, TPS, version, world day… */
export function StatTile({ label, value, hint, tone = 'ink', className, ...rest }: StatTileProps) {
  return (
    <div className={cx('ds-root', 'ds-stat', tone === 'light' && 'ds-stat--light', className)} {...rest}>
      <span className="ds-stat__label">{label}</span>
      <span className="ds-stat__value">{value}</span>
      {hint && <span className="ds-stat__hint">{hint}</span>}
    </div>
  );
}
