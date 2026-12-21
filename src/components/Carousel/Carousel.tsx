import { useCallback, useEffect, useId, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { Button } from '../Button/Button';
import { cx } from '../../utils/cx';
import './Carousel.css';

export interface CarouselSlide {
  id: string;
  title: string;
  /** Mono meta text: date, coordinates, rates… */
  meta?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface CarouselProps {
  slides: CarouselSlide[];
  /** Heading area on the left of the controls. */
  heading?: ReactNode;
  /** Accessible name of the gallery. */
  label?: string;
  /** Autoplay interval in ms. Disabled when the user prefers reduced motion. */
  autoplayMs?: number;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Progress gallery for ink sections. Arrow buttons, bar indicators,
 * keyboard (Left/Right when focused) and optional autoplay.
 */
export function Carousel({ slides, heading, label = 'Progress gallery', autoplayMs, initialIndex = 0, onIndexChange, className }: CarouselProps) {
  const [index, setIndex] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const regionId = useId();
  const count = slides.length;

  const go = useCallback(
    (next: number) => {
      const i = (next + count) % count;
      setIndex(i);
      onIndexChange?.(i);
    },
    [count, onIndexChange],
  );

  useEffect(() => {
    if (!autoplayMs || reducedMotion || paused || count < 2) return;
    const t = window.setInterval(() => go(index + 1), autoplayMs);
    return () => window.clearInterval(t);
  }, [autoplayMs, reducedMotion, paused, index, count, go]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(index + 1);
    }
  };

  if (count === 0) return null;

  return (
    <section
      className={cx('ds-root', 'ds-carousel', className)}
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="ds-carousel__header">
        <div>{heading}</div>
        <div className="ds-carousel__controls">
          <span className="ds-carousel__counter" aria-hidden="true">
            {pad(index + 1)}
            <span className="ds-carousel__total"> / {pad(count)}</span>
          </span>
          <Button onInk iconOnly="chevron-left" aria-label="Previous image" aria-controls={regionId} onClick={() => go(index - 1)} />
          <Button onInk variant="accent" iconOnly="chevron-right" aria-label="Next image" aria-controls={regionId} onClick={() => go(index + 1)} />
        </div>
      </div>

      <div id={regionId} className="ds-carousel__viewport" tabIndex={0} onKeyDown={onKeyDown} aria-live={autoplayMs && !paused ? 'off' : 'polite'}>
        <div className="ds-carousel__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((s, i) => (
            <figure
              key={s.id}
              className="ds-carousel__slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${s.title}`}
              aria-hidden={i !== index}
            >
              {s.imageSrc ? (
                <img src={s.imageSrc} alt={s.imageAlt ?? ''} loading={i === 0 ? 'eager' : 'lazy'} />
              ) : (
                <span className="ds-carousel__placeholder">Screenshot {i + 1}</span>
              )}
              <figcaption className="ds-carousel__caption">
                <span className="ds-carousel__title">{s.title}</span>
                {s.meta && <span className="ds-carousel__meta">{s.meta}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="ds-carousel__dots">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="ds-carousel__dot"
            aria-label={`Go to image ${i + 1}: ${s.title}`}
            aria-current={i === index}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}
