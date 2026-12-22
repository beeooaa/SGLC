import { useEffect, useRef, useState, type ReactNode } from 'react';

export type RevealVariant = 'slide' | 'fade' | 'scale';

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
  immediate?: boolean;
}

export function Reveal({
  children,
  variant = 'slide',
  delayMs = 0,
  className = '',
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (shown) return;

    if (immediate) {
      const raf = window.requestAnimationFrame(() => setShown(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const el = ref.current;
    if (!el) return;

    // Trigger immediately if already inside or above the viewport on mount
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      const raf = window.requestAnimationFrame(() => setShown(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, shown]);

  const preClass =
    variant === 'fade'
      ? 'sglc-pre-fade'
      : variant === 'scale'
        ? 'sglc-pre-scale'
        : 'sglc-pre-slide';

  const inClass =
    variant === 'fade'
      ? 'sglc-fade-in'
      : variant === 'scale'
        ? 'sglc-scale-in'
        : 'sglc-slide-in';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: delayMs ? `${delayMs}ms` : undefined }}
      className={`${preClass} ${shown ? inClass : ''} ${className}`}
    >
      {children}
    </div>
  );
}
