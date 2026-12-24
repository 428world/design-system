import type { HTMLAttributes } from 'react';
import catMark from '../../assets/cat-mark.png';
import appIcon from '../../assets/app-icon.png';
import { cx } from '../../utils/cx';
import './Logo.css';

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * `mark`: black cat + wordmark (on paper, white or accent). The dark theme shows the app icon instead.
   * `icon`: app icon + wordmark (works on ink).
   * `icon-only`: app icon alone (nav, favicon, avatars).
   */
  variant?: 'mark' | 'icon' | 'icon-only';
  /** Wordmark typeface: `display` (Unbounded, navbar) or `pixel` (Geist Pixel, everywhere else). */
  wordmark?: 'display' | 'pixel';
  /** Use on ink surfaces: white wordmark. Forces the icon variant for the cat. */
  inverse?: boolean;
  /** Product name next to the wordmark, e.g. "Studio". Ignored by `icon-only`. */
  product?: string;
  /** Wordmark font size in px; the image scales with it. */
  size?: number;
}

export function Logo({ variant = 'icon', wordmark = 'display', inverse = false, product, size = 28, className, style, ...rest }: LogoProps) {
  // The black cat disappears on ink, so inverse always uses the app icon.
  const resolved = inverse && variant === 'mark' ? 'icon' : variant;
  const productName = resolved === 'icon-only' ? undefined : product;
  return (
    <span
      className={cx('ds-root', 'ds-logo', inverse && 'ds-logo--inverse', className)}
      style={{ ['--ds-logo-size' as string]: `${size}px`, ...style }}
      role="img"
      aria-label={productName ? `428 ${productName}` : '428'}
      {...rest}
    >
      {resolved === 'mark' ? (
        // CSS shows one of the two, depending on the theme
        <>
          <img className="ds-logo__mark" src={catMark} alt="" />
          <img className="ds-logo__icon ds-logo__icon--dark" src={appIcon} alt="" />
        </>
      ) : (
        <img className="ds-logo__icon" src={appIcon} alt="" />
      )}
      {resolved !== 'icon-only' && (
        <span className={cx('ds-logo__word', wordmark === 'pixel' && 'ds-logo__word--pixel')} aria-hidden="true">
          428
        </span>
      )}
      {productName && (
        <span className="ds-logo__product" aria-hidden="true">
          {productName}
        </span>
      )}
    </span>
  );
}
