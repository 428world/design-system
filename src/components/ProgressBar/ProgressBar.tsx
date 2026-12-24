import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './ProgressBar.css';

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  /** 0–100. */
  value: number;
  /** Accessible name, e.g. "Perimeter progress". */
  label: string;
  /** Left meta text under the bar. Defaults to "Progress N %". */
  startText?: ReactNode;
  /** Right meta text under the bar (coordinates, ETA…). */
  endText?: ReactNode;
  /** `wip` (yellow, on ink), `accent` or `ink`. */
  tone?: 'wip' | 'accent' | 'ink';
}

const toneColor = {
  wip: 'var(--ds-color-wip)',
  accent: 'var(--ds-color-accent)',
  ink: 'var(--ds-fg-default)',
};

export function ProgressBar({ value, label, startText, endText, tone = 'wip', className, style, ...rest }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      className={cx('ds-root', 'ds-progress', className)}
      style={{ ['--ds-progress-color' as string]: toneColor[tone], ...style }}
      {...rest}
    >
      <div className="ds-progress__track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
        <div className="ds-progress__fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="ds-progress__meta">
        <span>{startText ?? `Progress ${pct} %`}</span>
        {endText && <span>{endText}</span>}
      </div>
    </div>
  );
}
