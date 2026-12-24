import { forwardRef, useEffect, useState } from 'react';
import { Button, type ButtonProps } from '../Button/Button';
import { cx } from '../../utils/cx';
import './CopyButton.css';

const RESULT_DURATION_MS = 2000;

export interface CopyButtonProps
  extends Omit<
    ButtonProps,
    'size' | 'iconStart' | 'iconEnd' | 'iconOnly' | 'fullWidth' | 'children' | 'href' | 'onClick' | 'aria-label'
  > {
  /** Exact text to copy. Pass long numeric ids as strings: numbers lose precision. */
  text: string;
  /** Accessible name of the button, for example “Copy address”. */
  label: string;
  /** Announced to screen readers after copying. */
  copiedLabel: string;
  /** Announced to screen readers when the text could not be copied. */
  failedLabel: string;
}

const icons = { idle: 'copy', copied: 'check', failed: 'x' } as const;

/** Icon button that copies a text to the clipboard and reports the result. */
export const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(function CopyButton(
  { text, label, copiedLabel, failedLabel, variant = 'secondary', className, ...rest },
  ref,
) {
  const [result, setResult] = useState<{ status: keyof typeof icons; attempt: number }>({ status: 'idle', attempt: 0 });

  useEffect(() => {
    if (result.status === 'idle') return;
    const timer = setTimeout(() => setResult((prev) => ({ ...prev, status: 'idle' })), RESULT_DURATION_MS);
    return () => clearTimeout(timer);
  }, [result]);

  const copy = async () => {
    let status: 'copied' | 'failed' = 'copied';
    try {
      // navigator.clipboard is undefined outside secure contexts, which lands in the catch too
      await navigator.clipboard.writeText(text);
    } catch {
      status = 'failed';
    }
    setResult((prev) => ({ status, attempt: prev.attempt + 1 }));
  };

  return (
    <span className={cx('ds-root', 'ds-copy-button', className)}>
      <Button ref={ref} variant={variant} {...rest} size="sm" iconOnly={icons[result.status]} aria-label={label} onClick={copy} />
      <span role="status" className="ds-visually-hidden">
        {/* A new key per attempt makes a repeated result be announced again */}
        {result.status !== 'idle' && (
          <span key={result.attempt}>{result.status === 'copied' ? copiedLabel : failedLabel}</span>
        )}
      </span>
    </span>
  );
});
