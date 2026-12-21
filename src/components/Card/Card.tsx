import type { HTMLAttributes, ReactNode } from 'react';
import { Tag, type TagVariant } from '../Tag/Tag';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import { cx } from '../../utils/cx';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  tone?: 'light' | 'ink';
  /** Adds the 6px hard shadow. */
  raised?: boolean;
  /** Adds 24px inner padding. */
  padded?: boolean;
  as?: 'div' | 'article' | 'section' | 'aside';
  children: ReactNode;
}

/** Base surface: 3px ink border, 20px radius. */
export function Card({ tone = 'light', raised = false, padded = false, as: Tag_ = 'div', className, children, ...rest }: CardProps) {
  return (
    <Tag_
      className={cx('ds-root', 'ds-card', tone === 'ink' && 'ds-card--ink', raised && 'ds-card--raised', padded && 'ds-card--padded', className)}
      {...rest}
    >
      {children}
    </Tag_>
  );
}

export type ProjectStatus = 'done' | 'wip';

export interface ProjectCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  status: ProjectStatus;
  category: string;
  /** Highlight the category with the accent color. */
  accentCategory?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  description?: string;
  /** 0–100. Shown as a progress bar instead of the description meta for WIP projects. */
  progress?: number;
  metaStart?: ReactNode;
  metaEnd?: ReactNode;
  href?: string;
}

/**
 * Project card for the progress feed. Completed projects use the light card,
 * projects under construction switch to ink with a progress bar.
 */
export function ProjectCard({
  title,
  status,
  category,
  accentCategory = false,
  imageSrc,
  imageAlt = '',
  description,
  progress,
  metaStart,
  metaEnd,
  href,
  className,
  ...rest
}: ProjectCardProps) {
  const ink = status === 'wip';
  const statusTag: { variant: TagVariant; text: string } = ink
    ? { variant: 'wip', text: 'In progress' }
    : { variant: 'ink', text: 'Completed' };
  const categoryVariant: TagVariant = accentCategory ? 'accent' : 'outline';

  return (
    <Card as="article" tone={ink ? 'ink' : 'light'} raised className={className} {...rest}>
      <div className="ds-project__media">
        {imageSrc ? <img src={imageSrc} alt={imageAlt} loading="lazy" /> : <span className="ds-project__placeholder">Project screenshot</span>}
      </div>
      <div className="ds-project__body">
        <div className="ds-project__tags">
          <Tag variant={statusTag.variant}>{statusTag.text}</Tag>
          <Tag variant={categoryVariant}>{category}</Tag>
        </div>
        <h3 className="ds-project__title">{href ? <a href={href}>{title}</a> : title}</h3>
        {description && <p className="ds-project__desc">{description}</p>}
        {typeof progress === 'number' ? (
          <ProgressBar value={progress} label={`${title} progress`} endText={metaEnd} tone={ink ? 'wip' : 'accent'} />
        ) : (
          (metaStart || metaEnd) && (
            <div className="ds-project__meta">
              <span>{metaStart}</span>
              <span>{metaEnd}</span>
            </div>
          )
        )}
      </div>
    </Card>
  );
}
