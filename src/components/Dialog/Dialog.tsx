import { useEffect, useId, useLayoutEffect, useRef } from 'react';
import type { DialogHTMLAttributes, ReactNode } from 'react';
import { Button } from '../Button/Button';
import { cx } from '../../utils/cx';
import './Dialog.css';

/** Open dialogs, the topmost last: only that one answers to Esc. */
const openDialogs: HTMLDialogElement[] = [];

export interface DialogProps
  extends Omit<DialogHTMLAttributes<HTMLDialogElement>, 'title' | 'open' | 'onClose' | 'onCancel' | 'closedby'> {
  open: boolean;
  /**
   * Called when the user asks to close, with Esc or the close button.
   * The dialog only closes when `open` changes: keep it `true` to prevent closing.
   */
  onClose: () => void;
  title: string;
  /** Accessible name of the close button. */
  closeLabel: string;
  /** Maximum width in px. Narrow screens use the available width. */
  width?: 560 | 640 | 980;
  /** Actions, aligned to the end. */
  footer?: ReactNode;
}

/** Modal over the page. Its content stays mounted while it is closed. */
export function Dialog({
  open,
  onClose,
  title,
  closeLabel,
  width = 560,
  footer,
  className,
  style,
  children,
  ...rest
}: DialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Content that overflows takes focus, so the keyboard can scroll it (Safari does not do it by itself)
  useEffect(() => {
    const content = contentRef.current;
    if (!open || !content) return;
    const observer = new ResizeObserver(() => {
      content.tabIndex = content.scrollHeight > content.clientHeight ? 0 : -1;
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, [open]);

  // A layout effect cleans up before an unmounted dialog leaves the page, while close() can still return the focus
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    // Chromium skips the cancel event when Esc is repeated, so stop the key itself. It is on the
    // document because focus leaves the dialog when the focused button gets disabled.
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || e.isComposing) return;
      if (openDialogs[openDialogs.length - 1] !== dialog) return;
      e.preventDefault();
      onCloseRef.current();
    };

    dialog.showModal();
    openDialogs.push(dialog);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      openDialogs.splice(openDialogs.indexOf(dialog), 1);
      dialog.close();
    };
  }, [open]);

  return (
    <dialog
      aria-labelledby={titleId}
      // Clicking on plain content keeps the focus inside
      tabIndex={-1}
      {...rest}
      ref={dialogRef}
      className={cx('ds-root', 'ds-dialog', className)}
      style={{ width, ...style }}
      // Close requests other than Esc, like the Android back gesture. File inputs also send a cancel event that bubbles.
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        onClose();
      }}
      // The browser closed it without asking, for example from a form with method="dialog"
      onClose={(e) => {
        if (e.target !== e.currentTarget || !open || e.currentTarget.open) return;
        e.currentTarget.showModal();
        onClose();
      }}
    >
      <div className="ds-dialog__header">
        <h2 id={titleId} className="ds-dialog__title">
          {title}
        </h2>
        <Button variant="secondary" size="sm" iconOnly="x" aria-label={closeLabel} onClick={onClose} />
      </div>
      <div ref={contentRef} className="ds-dialog__content">{children}</div>
      {footer && <div className="ds-dialog__footer">{footer}</div>}
    </dialog>
  );
}
