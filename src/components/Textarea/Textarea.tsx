import { forwardRef, useId } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../../utils/cx';
import '../TextField/TextField.css';
import './Textarea.css';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  /** Visually hide the label (it stays available to screen readers). */
  hideLabel?: boolean;
  helperText?: string;
  /** Error message. When set, the field is marked invalid. */
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hideLabel = false, helperText, error, rows = 4, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const textareaId = id ?? autoId;
  const describedBy = error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined;
  return (
    <div className={cx('ds-root', 'ds-field', className)}>
      <label className={hideLabel ? 'ds-visually-hidden' : 'ds-field__label'} htmlFor={textareaId}>
        {label}
      </label>
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        className="ds-field__input ds-textarea"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error ? (
        <span id={`${textareaId}-error`} className="ds-field__error">
          <Icon name="x" size={12} />
          {error}
        </span>
      ) : (
        helperText && (
          <span id={`${textareaId}-helper`} className="ds-field__helper">
            {helperText}
          </span>
        )
      )}
    </div>
  );
});
