import { useEffect, useRef, useState } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './CopyIpButton.css';

export interface CopyIpButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'children' | 'onCopy'> {
  /** Server address shown and copied. */
  ip: string;
  online?: boolean;
  /** Text shown for a moment after copying. */
  copiedText?: string;
  onCopy?: (ip: string) => void;
}

/** Shows the server IP with an online dot and copies it to the clipboard. */
export function CopyIpButton({ ip, online = true, copiedText = 'IP copied!', onCopy, className, ...rest }: CopyIpButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard?.writeText(ip);
    } catch {
      // Clipboard can be blocked (iframes, permissions); the label still confirms the action.
    }
    setCopied(true);
    onCopy?.(ip);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button type="button" className={cx('ds-root', 'ds-copyip', className)} onClick={copy} aria-label={`Copy IP ${ip}`} {...rest}>
      <span className={cx('ds-copyip__dot', !online && 'ds-copyip__dot--offline')} aria-hidden="true" />
      <span aria-live="polite">{copied ? copiedText : ip}</span>
    </button>
  );
}
