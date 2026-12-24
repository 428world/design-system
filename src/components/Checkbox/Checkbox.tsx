import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../../utils/cx';
import '../TextField/TextField.css';
import './Checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  helperText?: string;
  /** Error message. When set, the checkbox is marked invalid. */
  error?: string;
  /** Strike through and mute the label when checked, for checklists. */
  strikeWhenChecked?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, helperText, error, strikeWhenChecked = false, id, className, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined;
  return (
    <div className={cx('ds-root', 'ds-checkbox', strikeWhenChecked && 'ds-checkbox--strike', className)}>
      <label className="ds-checkbox__row" htmlFor={inputId}>
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className="ds-checkbox__input"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...rest}
        />
        <Icon name="check" size={16} className="ds-checkbox__icon" />
        <span className="ds-checkbox__label">{label}</span>
      </label>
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
