import { useRef } from 'react';
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  CalendarCheck,
  Check,
  MessageSquareText,
  Moon,
} from 'lucide-react';
import {
  AUDIT_TAKEAWAYS,
  CLOSING_PHOTO,
  PARENT_EXPERIENCE_PHOTO,
  SERVICES,
  SITE,
} from '@/src/data/site';
import { Logo, LogoMark } from '@/src/components/Logo';
import { BookButton } from '@/src/components/BookButton';
import { HeroChatPhone } from '@/src/components/HeroChatPhone';
import { MarqueeStrip } from '@/src/components/MarqueeStrip';
import { MissedVisitsCalculator } from '@/src/components/MissedVisitsCalculator';
import { HowItWorks } from '@/src/components/HowItWorks';
import { FaqAccordion } from '@/src/components/FaqAccordion';
import {
  ParallaxPhoto,
  ScrollFadeUp,
  WordReveal,
} from '@/src/components/MotionPrimitives';

const NAV_LINKS = [
  { href: '#what-changes', label: 'What changes' },
  { href: '#sample-builds', label: 'Sample builds' },
  { href: '#calculator', label: 'Estimate' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#questions', label: 'Questions' },
];

function ServiceIcon({ iconKey }: { iconKey: 'moon' | 'desk' }) {
  if (iconKey === 'moon') {
    return <Moon className="w-7 h-7 text-[#0F2A22]" aria-hidden="true" />;
  }
  return (
    <MessageSquareText className="w-7 h-7 text-[#0F2A22]" aria-hidden="true" />
  );
}

function ClosingSection() {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#0F2A22] px-4 sm:px-6 lg:px-8 py-24 sm:py-32"
    >
      <motion.img
        src={CLOSING_PHOTO.image}
        alt={CLOSING_PHOTO.alt}
        width={1200}
        height={800}
        loading="lazy"
        referrerPolicy="no-referrer"
        style={prefersReducedMotion ? undefined : { y: bgY, scale: 1.09 }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0F2A22]/78"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#091A15]/90 via-[#0F2A22]/45 to-[#0F2A22]/70"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <WordReveal
          text="Ready to wake up to every parent enquiry?"
          as="h2"
          className="text-[clamp(2.15rem,5vw,4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#FFFFFF] [text-wrap:balance]"
        />
        <ScrollFadeUp delay={0.1}>
          <p className="mt-5 text-base sm:text-lg text-[#F4F2EC]/82 leading-relaxed max-w-[46ch] mx-auto">
            Book a free audit call and leave with a clear WhatsApp plan built for your school in {SITE.city}.
          </p>
        </ScrollFadeUp>
        <ScrollFadeUp delay={0.18} className="mt-8 flex justify-center">
          <BookButton size="lg" variant="lime" />
        </ScrollFadeUp>
      </div>
    </section>
  );
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F2EC] text-[#0F2A22] overflow-x-clip pb-[74px] md:pb-0">
        {/* 1. Top bar */}
        <header className="sticky top-0 z-40 h-14 md:h-[72px] bg-[#0F2A22]/95 backdrop-blur-md border-b border-[#F4F2EC]/10 px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4 md:gap-8">
            <a
              href="#top"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F26B] rounded-lg shrink-0"
              aria-label={`${SITE.businessName} home`}
            >
              <Logo variant="light" size="sm" />
            </a>

            <nav
              aria-label="Page sections"
              className="hidden md:flex items-center gap-6 lg:gap-7"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#F4F2EC]/78 hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8F26B] rounded"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="shrink-0">
              <BookButton label="Free audit call" size="sm" variant="lime" />
            </div>
          </div>
        </header>

        <main id="top">
          {/* 2. Hero */}
          <section className="relative overflow-hidden bg-[#0F2A22] text-[#F4F2EC] px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
            {/* Soft drifting highlight glow */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-[-10%] w-[360px] h-[360px] sm:w-[540px] sm:h-[540px] rounded-full bg-[#C8F26B]/14 blur-[90px]"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: [0, -34, 18, 0],
                      y: [0, 28, -16, 0],
                      opacity: [0.6, 0.9, 0.65, 0.6],
                    }
              }
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <ScrollFadeUp>
                  <p className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#173D32] border border-[#F4F2EC]/12 text-[13px] font-medium text-[#F4F2EC]">
                    For {SITE.whoWeHelp} in {SITE.city}
                  </p>
                </ScrollFadeUp>

                <WordReveal
                  text="Stop losing parent enquiries when your desk is closed"
                  as="h1"
                  className="mt-6 text-[clamp(2.35rem,5.2vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#FFFFFF] [text-wrap:balance] max-w-[14ch]"
                />

                <ScrollFadeUp delay={0.14}>
                  <p className="mt-6 text-base sm:text-lg lg:text-[19px] text-[#F4F2EC]/80 leading-relaxed max-w-[44ch]">
                    We set up WhatsApp replies for your school with your fees, age limits, and visit details, so parents get clear answers and leave their details for your team.
                  </p>
                </ScrollFadeUp>

                <ScrollFadeUp delay={0.22} className="mt-8 flex flex-col items-start gap-3.5">
                  <BookButton size="lg" variant="lime" />
                  <p className="text-[13px] sm:text-sm text-[#F4F2EC]/68 leading-relaxed max-w-[44ch]">
                    Free 1:1 call. You leave with a plan to grow your school with AI.
                  </p>
                </ScrollFadeUp>
              </div>

              <div className="lg:col-span-5">
                <ScrollFadeUp delay={0.16}>
                  <HeroChatPhone />
                </ScrollFadeUp>
              </div>
            </div>
          </section>

          {/* 3. Marquee */}
          <MarqueeStrip />

          {/* 4. What changes for you */}
          <section
            id="what-changes"
            className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 bg-[#F4F2EC]"
          >
            <div className="max-w-5xl mx-auto">
              <div className="max-w-2xl mb-12 sm:mb-14">
                <WordReveal
                  text="What changes for your school"
                  as="h2"
                  className="text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F2A22] [text-wrap:balance]"
                />
                <ScrollFadeUp delay={0.1}>
                  <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/74 leading-relaxed">
                    Two focused setups built on your WhatsApp so your team never starts from behind.
                  </p>
                </ScrollFadeUp>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SERVICES.map((service, idx) => (
                  <ScrollFadeUp key={service.id} delay={idx * 0.1} className="h-full">
                    <motion.article
                      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-[24px] bg-[#FFFFFF] border border-[#0F2A22]/8 p-7 sm:p-9 flex flex-col justify-between gap-6"
                    >
                      <div>
                        <div className="w-14 h-14 rounded-[16px] bg-[#C8F26B] flex items-center justify-center mb-6">
                          <ServiceIcon iconKey={service.iconKey} />
                        </div>
                        <p className="text-sm font-medium text-[#0F2A22]/60">
                          {service.name}
                        </p>
                        <h3 className="mt-2 font-display font-bold text-2xl sm:text-[26px] leading-[1.12] tracking-[-0.025em] text-[#0F2A22] [text-wrap:balance]">
                          {service.changeHeading}
                        </h3>
                        <p className="mt-4 text-[15px] sm:text-base text-[#0F2A22]/78 leading-relaxed">
                          {service.changeDescription}
                        </p>
                      </div>

                      <p className="pt-5 border-t border-[#0F2A22]/10 text-sm text-[#0F2A22]/72 leading-relaxed">
                        {service.bonusNote}
                      </p>
                    </motion.article>
                  </ScrollFadeUp>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Sample builds */}
          <section
            id="sample-builds"
            className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 bg-[#F4F2EC] border-t border-[#0F2A22]/8"
          >
            <div className="max-w-6xl mx-auto">
              <div className="max-w-2xl mb-14 sm:mb-20">
                <WordReveal
                  text="See how it works in your day"
                  as="h2"
                  className="text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F2A22] [text-wrap:balance]"
                />
              </div>

              <div className="space-y-20 sm:space-y-28">
                {SERVICES.map((service, idx) => {
                  const imageOnLeft = idx % 2 === 0;
                  return (
                    <div
                      key={service.id}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                    >
                      <div
                        className={`lg:col-span-7 relative ${
                          imageOnLeft ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <ParallaxPhoto
                          src={service.image}
                          alt={service.imageAlt}
                          width={1200}
                          height={800}
                          className="aspect-[3/2]"
                          wipeFrom={imageOnLeft ? 'left' : 'right'}
                        />

                        {/* Coded notification card overlapping photo corner */}
                        <ScrollFadeUp
                          delay={0.18}
                          className="relative sm:absolute sm:bottom-5 sm:left-5 -mt-6 mx-3 sm:mt-0 sm:mx-0 sm:max-w-[290px] z-10"
                        >
                          <div className="rounded-[18px] bg-[#FFFFFF] border border-[#0F2A22]/10 p-4 shadow-[0_14px_34px_rgba(15,42,34,0.16)] flex items-start gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#C8F26B] flex items-center justify-center shrink-0">
                              <MessageSquareText
                                className="w-4.5 h-4.5 text-[#0F2A22]"
                                aria-hidden="true"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-display font-bold text-sm text-[#0F2A22] leading-tight">
                                {service.overlaySender}
                              </p>
                              <p className="mt-1 text-[13px] text-[#0F2A22]/72 leading-snug">
                                {service.overlayMessage}
                              </p>
                              <p className="mt-1.5 text-[11px] font-medium text-[#0F2A22]/55">
                                {service.overlayMeta}
                              </p>
                            </div>
                          </div>
                        </ScrollFadeUp>
                      </div>

                      <div
                        className={`lg:col-span-5 ${
                          imageOnLeft ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <ScrollFadeUp delay={0.1}>
                          <p className="text-sm font-semibold text-[#0F2A22]/60">
                            Sample build
                          </p>
                          <h3 className="mt-2 font-display font-bold text-3xl sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-[#0F2A22] [text-wrap:balance]">
                            {service.sampleTitle}
                          </h3>

                          <div className="mt-7 space-y-6">
                            <div>
                              <h4 className="font-display font-bold text-base text-[#0F2A22]">
                                What you get
                              </h4>
                              <p className="mt-1.5 text-[15px] sm:text-base text-[#0F2A22]/76 leading-relaxed">
                                {service.whatYouGet}
                              </p>
                            </div>

                            <div className="pt-5 border-t border-[#0F2A22]/10">
                              <h4 className="font-display font-bold text-base text-[#0F2A22]">
                                What changes for you
                              </h4>
                              <p className="mt-1.5 text-[15px] sm:text-base text-[#0F2A22]/76 leading-relaxed">
                                {service.whatChanges}
                              </p>
                            </div>
                          </div>
                        </ScrollFadeUp>
                      </div>
                    </div>
                  );
                })}

                {/* Third photo showcase using work-3.jpg without inventing a service */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-7 relative lg:order-1">
                    <ParallaxPhoto
                      src={PARENT_EXPERIENCE_PHOTO.image}
                      alt={PARENT_EXPERIENCE_PHOTO.alt}
                      width={1200}
                      height={800}
                      className="aspect-[3/2]"
                      wipeFrom="left"
                    />

                    <ScrollFadeUp
                      delay={0.18}
                      className="relative sm:absolute sm:bottom-5 sm:right-5 -mt-6 mx-3 sm:mt-0 sm:mx-0 sm:max-w-[275px] z-10"
                    >
                      <div className="rounded-[18px] bg-[#0F2A22] text-[#F4F2EC] p-4 shadow-[0_14px_34px_rgba(15,42,34,0.22)] flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#C8F26B] flex items-center justify-center shrink-0">
                          <Check
                            className="w-4.5 h-4.5 text-[#0F2A22]"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display font-bold text-sm leading-tight">
                            {PARENT_EXPERIENCE_PHOTO.overlayTitle}
                          </p>
                          <p className="mt-1 text-[13px] text-[#F4F2EC]/78 leading-snug">
                            {PARENT_EXPERIENCE_PHOTO.overlayBody}
                          </p>
                        </div>
                      </div>
                    </ScrollFadeUp>
                  </div>

                  <div className="lg:col-span-5 lg:order-2">
                    <ScrollFadeUp delay={0.1}>
                      <p className="text-sm font-semibold text-[#0F2A22]/60">
                        For your parents
                      </p>
                      <h3 className="mt-2 font-display font-bold text-3xl sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-[#0F2A22] [text-wrap:balance]">
                        Every answer stays in your voice
                      </h3>

                      <div className="mt-7 space-y-6">
                        <div>
                          <h4 className="font-display font-bold text-base text-[#0F2A22]">
                            What you get
                          </h4>
                          <p className="mt-1.5 text-[15px] sm:text-base text-[#0F2A22]/76 leading-relaxed">
                            We write the WhatsApp replies together using your exact school details, and nothing goes live until you read and approve every message.
                          </p>
                        </div>

                        <div className="pt-5 border-t border-[#0F2A22]/10">
                          <h4 className="font-display font-bold text-base text-[#0F2A22]">
                            What changes for you
                          </h4>
                          <p className="mt-1.5 text-[15px] sm:text-base text-[#0F2A22]/76 leading-relaxed">
                            Parents arrive for campus visits already clear on your school, and your staff greets them calmly instead of catching up on missed messages.
                          </p>
                        </div>
                      </div>
                    </ScrollFadeUp>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Proof (Calculator because Case studies is empty) */}
          <MissedVisitsCalculator />

          {/* 7. How it works */}
          <HowItWorks />

          {/* 8. Founder */}
          <section
            id="founder"
            className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 bg-[#F4F2EC]"
          >
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
              <div className="md:col-span-5">
                <ScrollFadeUp>
                  <div className="w-full max-w-[360px] mx-auto md:mx-0 aspect-[4/5] rounded-[24px] bg-[#C8F26B] flex flex-col items-center justify-center p-10">
                    <LogoMark
                      className="w-28 h-28 sm:w-32 sm:h-32"
                      markColor="#0F2A22"
                    />
                  </div>
                </ScrollFadeUp>
              </div>

              <div className="md:col-span-7">
                <WordReveal
                  text={SITE.founderName}
                  as="h2"
                  className="text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F2A22]"
                />
                <ScrollFadeUp delay={0.1}>
                  <p className="mt-2.5 text-base font-semibold text-[#0F2A22]/65">
                    Founder, {SITE.businessName}
                  </p>
                  <p className="mt-6 text-base sm:text-lg text-[#0F2A22]/78 leading-relaxed max-w-[46ch]">
                    {SITE.aboutFallback}
                  </p>
                  <div className="mt-8">
                    <BookButton
                      label={`Book a free call with ${SITE.founderFirstName}`}
                      size="lg"
                      variant="lime"
                    />
                  </div>
                </ScrollFadeUp>
              </div>
            </div>
          </section>

          {/* 9. Free audit call */}
          <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-16 bg-[#F4F2EC]">
            <div className="max-w-5xl mx-auto">
              <ScrollFadeUp>
                <div className="rounded-[28px] bg-[#0F2A22] text-[#F4F2EC] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className="lg:col-span-7">
                    <div className="w-12 h-12 rounded-[14px] bg-[#C8F26B] flex items-center justify-center mb-6">
                      <CalendarCheck className="w-6 h-6 text-[#0F2A22]" aria-hidden="true" />
                    </div>
                    <WordReveal
                      text="Get your AI growth plan in a free 1:1 call"
                      as="h2"
                      className="text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#FFFFFF] [text-wrap:balance]"
                    />
                    <div className="mt-8">
                      <BookButton size="lg" variant="lime" />
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-sm font-semibold text-[#F4F2EC]/65 mb-4">
                      What you leave with
                    </p>
                    <ul className="space-y-4">
                      {AUDIT_TAKEAWAYS.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3.5 text-[15px] sm:text-base text-[#F4F2EC]/90 leading-snug"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#C8F26B] text-[#0F2A22] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollFadeUp>
            </div>
          </section>

          {/* 10. Questions */}
          <FaqAccordion />

          {/* 11. Closing */}
          <ClosingSection />
        </main>

        {/* Footer */}
        <footer className="bg-[#091A15] text-[#F4F2EC] border-t border-[#F4F2EC]/10 px-4 sm:px-6 lg:px-8 py-10">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <Logo variant="light" size="sm" />
            <p className="text-sm text-[#F4F2EC]/65">
              {SITE.city}
            </p>
          </div>
        </footer>

        {/* Mobile sticky bottom CTA bar */}
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#091A15]/95 backdrop-blur-md border-t border-[#F4F2EC]/12 px-4 py-2">
          <BookButton fullWidth size="sm" variant="lime" className="min-h-[44px] text-[15px]" />
        </div>
      </div>
    </MotionConfig>
  );
}
