import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCheck, MessageCircle } from 'lucide-react';
import { SERVICES } from '@/src/data/site';
import { LogoMark } from '@/src/components/Logo';

export function HeroChatPhone() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(
    prefersReducedMotion ? SERVICES[0].chatMessages.length : 1
  );
  const [isTyping, setIsTyping] = useState(false);
  const [autoCycle, setAutoCycle] = useState(true);
  const timersRef = useRef<number[]>([]);

  const activeService = SERVICES[activeIndex];
  const messages = activeService.chatMessages;

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    clearTimers();

    if (prefersReducedMotion) {
      setVisibleCount(messages.length);
      setIsTyping(false);
      return;
    }

    setVisibleCount(1);
    setIsTyping(false);

    let elapsed = 850;
    for (let i = 1; i < messages.length; i++) {
      const typingStart = elapsed;
      const msgReveal = elapsed + 820;

      timersRef.current.push(
        window.setTimeout(() => {
          setIsTyping(true);
        }, typingStart)
      );

      timersRef.current.push(
        window.setTimeout(() => {
          setIsTyping(false);
          setVisibleCount(i + 1);
        }, msgReveal)
      );

      elapsed = msgReveal + 1150;
    }

    if (autoCycle) {
      timersRef.current.push(
        window.setTimeout(() => {
          setActiveIndex((prev) => (prev + 1) % SERVICES.length);
        }, elapsed + 2400)
      );
    }

    return clearTimers;
  }, [activeIndex, autoCycle, messages.length, prefersReducedMotion]);

  const handleTabSelect = (index: number) => {
    setAutoCycle(false);
    setActiveIndex(index);
  };

  return (
    <div className="w-full max-w-[380px] mx-auto lg:ml-auto lg:mr-0">
      {/* Tabs above phone */}
      <div
        role="tablist"
        aria-label="Example WhatsApp setups"
        className="flex items-center gap-1.5 p-1.5 mb-4 rounded-full bg-[#091A15]/90 border border-[#F4F2EC]/12"
      >
        {SERVICES.map((service, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabSelect(idx)}
              className={`relative flex-1 min-h-[40px] px-3.5 py-2 rounded-full text-[13px] font-display font-bold tracking-[-0.01em] whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B] ${
                isActive
                  ? 'text-[#0F2A22]'
                  : 'text-[#F4F2EC]/75 hover:text-[#F4F2EC]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="hero-chat-tab-pill"
                  className="absolute inset-0 rounded-full bg-[#C8F26B]"
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
              <span className="relative z-10">{service.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Phone shell */}
      <div className="rounded-[28px] bg-[#091A15] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.38)] border border-[#F4F2EC]/10">
        <div className="rounded-[22px] overflow-hidden bg-[#EFECE4] flex flex-col">
          {/* WhatsApp-style header */}
          <div className="flex items-center gap-3 px-4 py-3.5 bg-[#0F2A22] text-[#F4F2EC]">
            <div className="w-9 h-9 rounded-full bg-[#C8F26B] flex items-center justify-center shrink-0">
              <LogoMark className="w-4.5 h-4.5" markColor="#0F2A22" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold text-sm leading-tight truncate">
                Your school desk
              </p>
              <p className="text-[11px] text-[#F4F2EC]/70 leading-tight mt-0.5 truncate">
                {activeService.name}
              </p>
            </div>
            <MessageCircle className="w-4.5 h-4.5 text-[#C8F26B] shrink-0" aria-hidden="true" />
          </div>

          {/* Chat body with fixed min-height to avoid layout shift */}
          <div className="relative px-3.5 py-4 min-h-[340px] sm:min-h-[360px] flex flex-col justify-start gap-2.5 bg-[#EAE6DC]">
            <div className="mx-auto mb-1 px-3 py-1 rounded-full bg-[#FFFFFF]/80 text-[11px] font-medium text-[#0F2A22]/70">
              WhatsApp chat preview
            </div>

            <AnimatePresence mode="popLayout" initial={false}>
              {messages.slice(0, visibleCount).map((msg, idx) => {
                const isSchool = msg.sender === 'school';
                return (
                  <motion.div
                    key={`${activeService.id}-${idx}`}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 12, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className={`max-w-[88%] rounded-[18px] px-3.5 py-2.5 text-[13px] leading-[1.45] shadow-sm ${
                      isSchool
                        ? 'self-end bg-[#0F2A22] text-[#F4F2EC] rounded-tr-[6px]'
                        : 'self-start bg-[#FFFFFF] text-[#0F2A22] rounded-tl-[6px]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {isSchool && (
                      <div className="flex justify-end mt-1">
                        <CheckCheck
                          className="w-3.5 h-3.5 text-[#C8F26B]"
                          aria-hidden="true"
                        />
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {isTyping && !prefersReducedMotion && (
                <motion.div
                  key={`${activeService.id}-typing`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.2 }}
                  className="self-end bg-[#0F2A22] rounded-[16px] rounded-tr-[6px] px-3.5 py-2.5 inline-flex items-center gap-1"
                  aria-label="Typing reply"
                >
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="w-1.5 h-1.5 rounded-full bg-[#C8F26B]"
                      animate={{ opacity: [0.35, 1, 0.35], y: [0, -2.5, 0] }}
                      transition={{
                        duration: 0.75,
                        repeat: Infinity,
                        delay: dot * 0.14,
                        ease: 'easeInOut',
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <p className="mt-3.5 text-center text-[13px] font-medium text-[#F4F2EC]/65 tracking-[0.01em]">
        Example chat
      </p>
    </div>
  );
}
