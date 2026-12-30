import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface MagneticIconProps {
  children: React.ReactNode;
  strength?: number;
  scale?: number;
  className?: string;
}

/**
 * Exact pointer reaction from waverunmedia.com (.js-sticky / .js-sticky-item):
 * Normalizes pointer offset relative to element center [-1, 1], pulls the inner
 * icon smoothly toward the cursor (default ±9px for icons, up to ±20px for larger badges)
 * with scale(1.2) in 0.3s ease-out, then settles back smoothly in 0.4s on mouseleave.
 */
export const MagneticIcon: React.FC<MagneticIconProps> = ({
  children,
  strength = 9,
  scale = 1.2,
  className = '',
}) => {
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== 'mouse' || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setOffset({
      x: Math.max(-1, Math.min(1, nx)) * strength,
      y: Math.max(-1, Math.min(1, ny)) * strength,
      active: true,
    });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0, active: false });
  };

  return (
    <span
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-flex items-center justify-center ${className}`}
    >
      <span
        className="inline-flex items-center justify-center will-change-transform"
        style={{
          transform: offset.active
            ? `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0) scale(${scale})`
            : 'translate3d(0px, 0px, 0) scale(1)',
          transition: offset.active
            ? 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {children}
      </span>
    </span>
  );
};

interface EquinoxButtonProps {
  children: React.ReactNode;
  variant?: 'solid-light' | 'outlined-light' | 'solid-dark' | 'solid-red';
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  withWaverunArrow?: boolean;
  className?: string;
}

/**
 * Equinox rectangular high-luxury CTA featuring:
 * - Vertical "Slot Machine" label roll on hover
 * - Optional Waverun elastic arrow expansion
 */
export const EquinoxButton: React.FC<EquinoxButtonProps> = ({
  children,
  variant = 'solid-light',
  href,
  external = false,
  onClick,
  type = 'button',
  withWaverunArrow = true,
  className = '',
}) => {
  const variantClass =
    variant === 'solid-light'
      ? 'eq-btn-solid-light'
      : variant === 'solid-red'
        ? 'eq-btn-solid-red'
        : variant === 'solid-dark'
          ? 'eq-btn-solid-dark'
          : 'eq-btn-outlined-light';

  const inner = (
    <>
      <span className="eq-slot-wrap">
        <span className="eq-slot-primary">{children}</span>
        <span className="eq-slot-duplicate" aria-hidden="true">
          {children}
        </span>
      </span>
      {withWaverunArrow && (
        <span className="wr-arrow-expand" aria-hidden="true">
          <ArrowRight className="w-4 h-4 shrink-0" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        className={`eq-btn ${variantClass} ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`eq-btn ${variantClass} ${className}`}>
      {inner}
    </button>
  );
};

interface WordMaskHeadingProps {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  id?: string;
  indentFirstLine?: boolean;
}

/**
 * Equinox .word-mask upward staggered line/word reveal triggered cleanly on scroll.
 */
export const WordMaskHeading: React.FC<WordMaskHeadingProps> = ({
  lines,
  as: Tag = 'h2',
  className = '',
  id,
  indentFirstLine = false,
}) => {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag id={id} ref={ref as React.RefObject<HTMLHeadingElement>} className={className}>
      {lines.map((line, idx) => (
        <span
          key={line}
          className={`block overflow-clip pt-[0.22em] -mt-[0.22em] pb-[0.06em] ${indentFirstLine && idx === 0 ? 'md:pl-[12%]' : ''}`}
        >
          <span
            className="block will-change-transform transition-transform duration-700"
            style={{
              transform: visible ? 'translate3d(0, 0%, 0)' : 'translate3d(0, 122%, 0)',
              transitionTimingFunction: 'cubic-bezier(0.165, 0.84, 0.44, 1)',
              transitionDelay: `${idx * 95}ms`,
            }}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
};

/**
 * Equinox horizontal 1px hairline divider that draws scaleX(0 -> 1) from left on scroll.
 */
export const AnimatedRule: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
      <div
        className="h-px w-full bg-white/15 origin-left transition-transform duration-[850ms]"
        style={{
          transform: visible ? 'scaleX(1)' : 'scaleX(0)',
          transitionTimingFunction: 'cubic-bezier(0.77, 0, 0.175, 1)',
        }}
      />
    </div>
  );
};
