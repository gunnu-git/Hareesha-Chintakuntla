import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { STEPS } from '@/src/data/site';
import { ScrollFadeUp, WordReveal } from '@/src/components/MotionPrimitives';

export function HowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'center 0.45'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 bg-[#0F2A22] text-[#F4F2EC]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <WordReveal
            text="How we get you live"
            as="h2"
            className="text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#F4F2EC] [text-wrap:balance]"
          />
          <ScrollFadeUp delay={0.1}>
            <p className="mt-4 text-base sm:text-lg text-[#F4F2EC]/75 leading-relaxed">
              Three plain steps from your first call to ready parent enquiries.
            </p>
          </ScrollFadeUp>
        </div>

        <div className="relative">
          {/* Desktop horizontal connecting track */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-6 right-6 h-[3px] rounded-full bg-[#F4F2EC]/18 overflow-hidden"
          >
            <motion.div
              className="h-full w-full bg-[#C8F26B] origin-left"
              style={{
                scaleX: prefersReducedMotion ? 1 : lineScale,
              }}
            />
          </div>

          {/* Mobile vertical connecting track */}
          <div
            aria-hidden="true"
            className="md:hidden absolute top-6 bottom-6 left-[23px] w-[3px] rounded-full bg-[#F4F2EC]/18 overflow-hidden"
          >
            <motion.div
              className="w-full h-full bg-[#C8F26B] origin-top"
              style={{
                scaleY: prefersReducedMotion ? 1 : lineScale,
              }}
            />
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative z-10">
            {STEPS.map((step, idx) => (
              <li key={step.number} className="relative flex md:flex-col gap-5 md:gap-6">
                <ScrollFadeUp
                  delay={idx * 0.1}
                  className="flex md:flex-col gap-5 md:gap-6 w-full"
                >
                  <span className="w-12 h-12 rounded-full bg-[#C8F26B] text-[#0F2A22] font-display font-bold text-lg flex items-center justify-center shrink-0 tabular-nums shadow-sm">
                    {step.number}
                  </span>
                  <div className="pt-0.5 md:pt-0">
                    <h3 className="font-display font-bold text-xl sm:text-[22px] tracking-[-0.02em] text-[#FFFFFF] leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] sm:text-base text-[#F4F2EC]/75 leading-relaxed max-w-[34ch]">
                      {step.body}
                    </p>
                  </div>
                </ScrollFadeUp>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
