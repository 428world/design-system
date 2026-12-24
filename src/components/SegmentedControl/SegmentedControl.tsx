import { useId, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { cx } from '../../utils/cx';
import './SegmentedControl.css';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  /** Icon shown before the label. */
  icon?: IconName;
}

export interface SegmentedControlProps<T extends string> {
  label: string;
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Visually hide the label (it stays available to screen readers). */
  hideLabel?: boolean;
  /** `inline`: joined buttons in one row. `grid`: separate buttons that fill the available width. */
  layout?: 'inline' | 'grid';
  className?: string;
}

/** Single-choice control, keyboard navigable as a radio group (arrow keys). */
export function SegmentedControl<T extends string>({ label, options, value, onChange, hideLabel = false, layout = 'inline', className }: SegmentedControlProps<T>) {
  const labelId = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const current = options.findIndex((o) => o.value === value);
    const next = (current + dir + options.length) % options.length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div className={cx('ds-root', 'ds-segmented', layout === 'grid' && 'ds-segmented--grid', className)}>
      <span id={labelId} className={hideLabel ? 'ds-visually-hidden' : 'ds-segmented__label'}>
        {label}
      </span>
      <div className="ds-segmented__group" role="radiogroup" aria-labelledby={labelId} onKeyDown={onKeyDown}>
        {options.map((o, i) => {
          const checked = o.value === value;
          return (
            <button
              key={o.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1}
              className="ds-segmented__option"
              onClick={() => onChange(o.value)}
            >
              {o.icon && <Icon name={o.icon} size={16} />}
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
