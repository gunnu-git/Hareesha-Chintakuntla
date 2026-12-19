import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface WordRevealProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  delay?: number;
}

export function WordReveal({
  text,
  className = '',
  as = 'h2',
  delay = 0,
}: WordRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-top mr-[0.24em] last:mr-0 pb-[0.06em]"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.58,
              delay: delay + index * 0.045,
              ease: EASE_OUT,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface ScrollFadeUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function ScrollFadeUp({
  children,
  className = '',
  delay = 0,
}: ScrollFadeUpProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPhotoProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  wipeFrom?: 'left' | 'right';
}

export function ParallaxPhoto({
  src,
  alt,
  width = 1200,
  height = 800,
  className = '',
  imgClassName = '',
  wipeFrom = 'left',
}: ParallaxPhotoProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[24px] bg-[#173D32]/15 ${className}`}
    >
      {prefersReducedMotion ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover block ${imgClassName}`}
        />
      ) : (
        <motion.div
          className="relative w-full h-full"
          initial={{
            opacity: 0,
            x: wipeFrom === 'left' ? -24 : 24,
            scale: 1.03,
          }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: EASE_OUT }}
        >
          <motion.img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{ y, scale: 1.07 }}
            className={`w-full h-full object-cover block ${imgClassName}`}
          />
        </motion.div>
      )}
    </div>
  );
}

interface CountUpCurrencyProps {
  value: number;
  className?: string;
}

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function CountUpCurrency({ value, className = '' }: CountUpCurrencyProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const previousValueRef = useRef(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      previousValueRef.current = value;
      return;
    }

    const from = previousValueRef.current;
    const to = value;
    if (from === to) return;

    const duration = 380;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(from + (to - from) * eased);
      setDisplayValue(next);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        previousValueRef.current = to;
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, prefersReducedMotion]);

  return (
    <span className={`tabular-nums ${className}`}>
      {inrFormatter.format(displayValue)}
    </span>
  );
}
