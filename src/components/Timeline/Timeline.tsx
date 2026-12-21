import type { OlHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './Timeline.css';

export interface TimelineEntry {
  id: string;
  /** Display date, e.g. "12/04". */
  date: string;
  /** Machine-readable date for <time>, e.g. "2026-04-12". */
  dateTime?: string;
  title: string;
  text?: string;
}

export interface TimelineProps extends OlHTMLAttributes<HTMLOListElement> {
  entries: TimelineEntry[];
}

/** Server log: newest first. */
export function Timeline({ entries, className, ...rest }: TimelineProps) {
  return (
    <ol className={cx('ds-root', 'ds-timeline', className)} {...rest}>
      {entries.map((e) => (
        <li key={e.id} className="ds-timeline__item">
          <time className="ds-timeline__date" dateTime={e.dateTime}>
            {e.date}
          </time>
          <span className="ds-timeline__text">
            <strong>{e.title}</strong>
            {e.text && <> {e.text}</>}
          </span>
        </li>
      ))}
    </ol>
  );
}
