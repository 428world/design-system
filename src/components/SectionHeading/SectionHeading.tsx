import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './SectionHeading.css';

export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  /** Small mono label above the title. */
  eyebrow?: string;
  /** Heading level for the title. Default h2. */
  level?: 1 | 2 | 3;
  /** `hero`: the big landing title. */
  size?: 'hero' | 'section';
  /** White text, for ink sections. */
  inverse?: boolean;
}

export function SectionHeading({ title, eyebrow, level = 2, size = 'section', inverse = false, className, ...rest }: SectionHeadingProps) {
  const H = `h${level}` as const;
  return (
    <div className={cx('ds-root', 'ds-heading', size === 'hero' && 'ds-heading--hero', inverse && 'ds-heading--inverse', className)} {...rest}>
      {eyebrow && <span className="ds-heading__eyebrow">{eyebrow}</span>}
      <H className="ds-heading__title">{title}</H>
    </div>
  );
}
