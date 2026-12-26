import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { Button, type ButtonProps } from '../Button/Button';
import { Icon, type IconName } from '../Icon/Icon';
import { cx } from '../../utils/cx';
import { useSheet } from '../../utils/useSheet';
import './Menu.css';

/** Space between the panel and its trigger, and the minimum to the edges of the viewport. */
const GAP_PX = 8;

export interface MenuItem {
  label: string;
  /** Called after the menu closes and the focus is back on the trigger. */
  onSelect: () => void;
  icon?: IconName;
  disabled?: boolean;
  /** For destructive actions. */
  danger?: boolean;
}

export interface MenuProps extends Omit<ButtonProps, 'href' | 'onClick' | 'onKeyDown'> {
  items: Array<MenuItem | 'separator'>;
  /** Title of the action sheet. Without it, the sheet takes its accessible name from the trigger. */
  sheetTitle?: string;
  /** Text of the button that closes the action sheet. Without it, there is no button. */
  cancelLabel?: string;
}

/** Below the trigger, or above it when there is no space, always inside the viewport. */
function place(panel: HTMLElement, trigger: HTMLElement) {
  const { clientWidth, clientHeight } = document.documentElement;
  const { offsetWidth, offsetHeight } = panel;
  const { top, bottom, left } = trigger.getBoundingClientRect();
  const below = bottom + GAP_PX;
  const fitsBelow = below + offsetHeight + GAP_PX <= clientHeight;
  panel.style.top = `${fitsBelow ? Math.max(GAP_PX, below) : Math.max(GAP_PX, Math.min(top, clientHeight) - GAP_PX - offsetHeight)}px`;
  panel.style.left = `${Math.max(GAP_PX, Math.min(left, clientWidth - offsetWidth - GAP_PX))}px`;
}

/**
 * Button that opens a list of actions. The other props go to the trigger, as in `Button`.
 * With the app density, the list is an action sheet on screens narrower than 768px.
 */
export function Menu({ items, sheetTitle, cancelLabel, id, ...trigger }: MenuProps) {
  const autoId = useId();
  const triggerId = id ?? autoId;
  const menuId = `${triggerId}-menu`;
  const titleId = `${triggerId}-title`;
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);
  const sheet = useSheet(triggerRef, open);

  useEffect(() => {
    const dialog = sheetRef.current;
    if (!sheet || !dialog) return;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  }, [sheet]);

  useEffect(() => {
    const panel = panelRef.current;
    const button = triggerRef.current;
    if (!open || sheet || !panel || !button) return;

    // A popover is drawn above everything, so a dialog or a scroll area cannot clip it
    panel.popover = 'manual';
    panel.showPopover();
    const update = () => place(panel, button);
    update();
    panel.querySelector<HTMLElement>('[role="menuitem"]')?.focus();

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panel.contains(target) && !button.contains(target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [open, sheet]);

  const close = () => {
    // The trigger cannot take the focus while the sheet is modal
    sheetRef.current?.close();
    triggerRef.current?.focus();
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Tab') {
      // In a sheet, Tab goes through the actions and the cancel button. In a panel it closes, and
      // the browser moves the focus from the trigger to its next or previous element.
      if (!sheet) close();
      return;
    }

    const options = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    const current = options.indexOf(document.activeElement as HTMLElement);
    const last = options.length - 1;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') options[current < last ? current + 1 : 0]?.focus();
    else if (e.key === 'ArrowUp') options[current > 0 ? current - 1 : last]?.focus();
    else if (e.key === 'Home') options[0]?.focus();
    else if (e.key === 'End') options[last]?.focus();
    else return;
    // Also tells a Dialog around the menu that Esc is already used
    e.preventDefault();
  };

  // The backdrop belongs to the dialog, so a click on it is a click on the dialog above its top edge
  const onSheetClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget && e.clientY < e.currentTarget.getBoundingClientRect().top) close();
  };

  const rows = items.map((item, i) =>
    item === 'separator' ? (
      <div key={i} role="separator" className="ds-menu__separator" />
    ) : (
      <button
        key={i}
        type="button"
        role="menuitem"
        tabIndex={sheet ? 0 : -1}
        // Not the native attribute: arrow keys must reach disabled items too
        aria-disabled={item.disabled || undefined}
        className={cx('ds-menu__item', item.danger && 'ds-menu__item--danger')}
        onClick={() => {
          if (item.disabled) return;
          close();
          item.onSelect();
        }}
      >
        {item.icon && <Icon name={item.icon} size={16} />}
        {item.label}
      </button>
    ),
  );

  return (
    <>
      <Button
        {...trigger}
        ref={triggerRef}
        id={triggerId}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowDown') return;
          e.preventDefault();
          setOpen(true);
        }}
      />
      {open && sheet && (
        <dialog
          ref={sheetRef}
          aria-labelledby={sheetTitle ? titleId : triggerId}
          // Clicking on plain content keeps the focus inside
          tabIndex={-1}
          className="ds-root ds-sheet ds-menu-sheet"
          onKeyDown={onKeyDown}
          onClick={onSheetClick}
          // Close requests other than Esc, like the Android back gesture
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          // The browser can also close it without asking
          onClose={() => setOpen(false)}
        >
          {sheetTitle && (
            <h2 id={titleId} className="ds-menu-sheet__title">
              {sheetTitle}
            </h2>
          )}
          <div id={menuId} role="menu" aria-labelledby={sheetTitle ? titleId : triggerId} className="ds-menu-sheet__items">
            {rows}
          </div>
          {cancelLabel && (
            <div className="ds-menu-sheet__cancel">
              <Button variant="ghost" fullWidth onClick={close}>
                {cancelLabel}
              </Button>
            </div>
          )}
        </dialog>
      )}
      {open && !sheet && (
        <div
          ref={panelRef}
          id={menuId}
          role="menu"
          aria-labelledby={triggerId}
          // Clicking on a separator keeps the focus, and so the keyboard, in the menu
          tabIndex={-1}
          className="ds-root ds-menu"
          onKeyDown={onKeyDown}
        >
          {rows}
        </div>
      )}
    </>
  );
}
