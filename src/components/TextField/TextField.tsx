import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../../utils/cx';
import './TextField.css';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  /** Error message. When set, the field is marked invalid. */
  error?: string;
  /** Monospace input, for nicknames, IPs, seeds and coordinates. */
  mono?: boolean;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, helperText, error, mono = false, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined;
  return (
    <div className={cx('ds-root', 'ds-field', className)}>
      <label className="ds-field__label" htmlFor={inputId}>
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        className={cx('ds-field__input', mono && 'ds-field__input--mono')}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error ? (
        <span id={`${inputId}-error`} className="ds-field__error">
          <Icon name="x" size={12} />
          {error}
        </span>
      ) : (
        helperText && (
          <span id={`${inputId}-helper`} className="ds-field__helper">
            {helperText}
          </span>
        )
      )}
    </div>
  );
});
