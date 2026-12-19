import { useRef, type RefObject } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '@/src/data/site';

interface MarqueeRowProps {
  items: string[];
  direction: 'left' | 'right';
  baseSpeed: number;
  pausedRef: RefObject<boolean>;
  variant: 'primary' | 'secondary';
}

function MarqueeRow({
  items,
  direction,
  baseSpeed,
  pausedRef,
  variant,
}: MarqueeRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(direction === 'right' ? -50 : 0);
  const offsetRef = useRef(direction === 'right' ? -50 : 0);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || !trackRef.current) return;

    const speedFactor = pausedRef.current ? 0.25 : 1;
    const clampedDelta = Math.min(delta, 50);
    const move = (clampedDelta / 1000) * baseSpeed * speedFactor;

    if (direction === 'left') {
      offsetRef.current -= move;
      if (offsetRef.current <= -50) {
        offsetRef.current += 50;
      }
    } else {
      offsetRef.current += move;
      if (offsetRef.current >= 0) {
        offsetRef.current -= 50;
      }
    }

    x.set(offsetRef.current);
  });

  const translateStyle = useTransform(x, (v) => `${v}%`);

  const renderGroup = (groupKey: string, hidden: boolean) => (
    <div
      key={groupKey}
      aria-hidden={hidden}
      className="flex items-center shrink-0"
    >
      {items.map((item, idx) => (
        <span
          key={`${groupKey}-${idx}`}
          className="inline-flex items-center shrink-0 whitespace-nowrap"
        >
          <span
            className={
              variant === 'primary'
                ? 'font-display font-bold tracking-[-0.03em] text-[#FFFFFF] text-[clamp(1.65rem,3.6vw,3rem)] leading-none px-6 sm:px-9'
                : 'font-body font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/60 text-[clamp(0.75rem,1.2vw,0.95rem)] leading-none px-5 sm:px-8'
            }
          >
            {item}
          </span>
          <span
            className={
              variant === 'primary'
                ? 'w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#C8F26B] shrink-0'
                : 'w-1.5 h-1.5 rounded-full bg-[#C8F26B] shrink-0'
            }
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );

  if (prefersReducedMotion) {
    return (
      <div className="w-full overflow-hidden py-1.5">
        <div className="flex flex-wrap items-center justify-center gap-y-3 px-4">
          {items.slice(0, variant === 'primary' ? 2 : 3).map((item, idx) => (
            <span
              key={`static-${idx}`}
              className="inline-flex items-center whitespace-nowrap"
            >
              <span
                className={
                  variant === 'primary'
                    ? 'font-display font-bold tracking-[-0.03em] text-[#FFFFFF] text-[clamp(1.45rem,3vw,2.6rem)] leading-none px-4 sm:px-6'
                    : 'font-body font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/60 text-[clamp(0.72rem,1.1vw,0.9rem)] leading-none px-4 sm:px-6'
                }
              >
                {item}
              </span>
              {idx < (variant === 'primary' ? 1 : 2) && (
                <span
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#C8F26B] shrink-0"
                  aria-hidden="true"
                />
              )}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden">
      <motion.div
        ref={trackRef}
        style={{ x: translateStyle }}
        className="flex w-max will-change-transform"
      >
        {renderGroup('a', false)}
        {renderGroup('b', true)}
      </motion.div>
    </div>
  );
}

export function MarqueeStrip() {
  const hoveredRef = useRef(false);

  return (
    <section
      aria-label="What we set up"
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className="w-full overflow-hidden bg-[#091A15] border-y border-[#F4F2EC]/10 py-6 sm:py-8 space-y-5 sm:space-y-6 select-none"
    >
      <MarqueeRow
        items={MARQUEE_ROW_ONE}
        direction="left"
        baseSpeed={3.4}
        pausedRef={hoveredRef}
        variant="primary"
      />
      <MarqueeRow
        items={MARQUEE_ROW_TWO}
        direction="right"
        baseSpeed={2.6}
        pausedRef={hoveredRef}
        variant="secondary"
      />
    </section>
  );
}
