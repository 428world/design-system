import { forwardRef, useId } from 'react';
import type { SelectHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { cx } from '../../utils/cx';
import '../TextField/TextField.css';
import './Select.css';

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'multiple' | 'size'> {
  label: string;
  helperText?: string;
  /** Error message. When set, the field is marked invalid. */
  error?: string;
}

/** Native dropdown. Pass `<option>` elements as children. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, helperText, error, id, className, children, ...rest },
  ref,
) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const describedBy = error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined;
  return (
    <div className={cx('ds-root', 'ds-field', className)}>
      <label className="ds-field__label" htmlFor={selectId}>
        {label}
      </label>
      <div className="ds-select">
        <select
          ref={ref}
          id={selectId}
          className="ds-field__input ds-select__control"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...rest}
        >
          {children}
        </select>
        <Icon name="chevron-down" size={24} className="ds-select__icon" />
      </div>
      {error ? (
        <span id={`${selectId}-error`} className="ds-field__error">
          <Icon name="x" size={12} />
          {error}
        </span>
      ) : (
        helperText && (
          <span id={`${selectId}-helper`} className="ds-field__helper">
            {helperText}
          </span>
        )
      )}
    </div>
  );
});
