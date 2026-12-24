import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Button, type ButtonProps } from '../Button/Button';
import { Icon, type IconName } from '../Icon/Icon';
import { cx } from '../../utils/cx';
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

/** Button that opens a list of actions. The other props go to the trigger, as in `Button`. */
export function Menu({ items, id, ...trigger }: MenuProps) {
  const autoId = useId();
  const triggerId = id ?? autoId;
  const menuId = `${triggerId}-menu`;
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const button = triggerRef.current;
    if (!open || !panel || !button) return;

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
  }, [open]);

  const close = () => {
    triggerRef.current?.focus();
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    // From the trigger, the browser moves the focus to its next or previous element
    if (e.key === 'Tab') return close();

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
      {open && (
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
          {items.map((item, i) =>
            item === 'separator' ? (
              <div key={i} role="separator" className="ds-menu__separator" />
            ) : (
              <button
                key={i}
                type="button"
                role="menuitem"
                tabIndex={-1}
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
          )}
        </div>
      )}
    </>
  );
}
