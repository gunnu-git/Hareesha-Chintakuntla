import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQS } from '@/src/data/site';
import { ScrollFadeUp, WordReveal } from '@/src/components/MotionPrimitives';

export function FaqAccordion() {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="questions"
      className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 bg-[#F4F2EC]"
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-10 sm:mb-12">
          <WordReveal
            text="Questions you might have"
            as="h2"
            className="text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F2A22] [text-wrap:balance]"
          />
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <ScrollFadeUp key={faq.question} delay={idx * 0.05}>
                <div className="rounded-[24px] bg-[#FFFFFF] border border-[#0F2A22]/8 overflow-hidden">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-6 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F2A22]"
                  >
                    <span className="font-display font-bold text-lg sm:text-[19px] tracking-[-0.02em] text-[#0F2A22] leading-snug">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.22,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="w-10 h-10 rounded-full bg-[#C8F26B] text-[#0F2A22] inline-flex items-center justify-center shrink-0"
                    >
                      <Plus className="w-5 h-5" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: -6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -4 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.22,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="px-6 sm:px-7 pb-6 pt-0"
                      >
                        <p className="text-[15px] sm:text-base text-[#0F2A22]/78 leading-relaxed max-w-[60ch]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollFadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
