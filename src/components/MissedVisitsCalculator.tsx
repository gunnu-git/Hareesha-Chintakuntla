import { useState } from 'react';
import { BookButton } from '@/src/components/BookButton';
import {
  CountUpCurrency,
  ScrollFadeUp,
  WordReveal,
} from '@/src/components/MotionPrimitives';

const rupeeFormat = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function MissedVisitsCalculator() {
  const [visitsPerMonth, setVisitsPerMonth] = useState(20);
  const [missedPercent, setMissedPercent] = useState(20);
  const [averageFee, setAverageFee] = useState(30000);

  const monthlyLost = Math.round(visitsPerMonth * (missedPercent / 100) * averageFee);
  const yearlyLost = monthlyLost * 12;

  return (
    <section
      id="calculator"
      className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28 bg-[#F4F2EC]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <WordReveal
            text="What missed admission visits cost you"
            as="h2"
            className="text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#0F2A22] [text-wrap:balance]"
          />
          <ScrollFadeUp delay={0.1}>
            <p className="mt-4 text-base sm:text-lg text-[#0F2A22]/75 leading-relaxed">
              Move the sliders to match your school. See what unfollowed visits add up to.
            </p>
          </ScrollFadeUp>
        </div>

        <ScrollFadeUp delay={0.12}>
          <div className="rounded-[24px] bg-[#FFFFFF] border border-[#0F2A22]/8 p-6 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sliders column */}
            <div className="lg:col-span-7 space-y-7">
              <p className="font-display font-bold text-sm tracking-[0.02em] text-[#0F2A22]">
                Your numbers
              </p>

              {/* Slider 1 */}
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="visits-slider"
                    className="text-[15px] font-semibold text-[#0F2A22]"
                  >
                    Admission visits a month
                  </label>
                  <span className="font-display font-bold text-xl text-[#0F2A22] tabular-nums">
                    {visitsPerMonth}
                  </span>
                </div>
                <input
                  id="visits-slider"
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={visitsPerMonth}
                  onChange={(e) => setVisitsPerMonth(Number(e.target.value))}
                  className="brand-slider"
                />
                <div className="flex justify-between text-xs text-[#0F2A22]/55 tabular-nums">
                  <span>5</span>
                  <span>100</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="missed-slider"
                    className="text-[15px] font-semibold text-[#0F2A22]"
                  >
                    Share who miss their visit
                  </label>
                  <span className="font-display font-bold text-xl text-[#0F2A22] tabular-nums">
                    {missedPercent}%
                  </span>
                </div>
                <input
                  id="missed-slider"
                  type="range"
                  min={5}
                  max={60}
                  step={5}
                  value={missedPercent}
                  onChange={(e) => setMissedPercent(Number(e.target.value))}
                  className="brand-slider"
                />
                <div className="flex justify-between text-xs text-[#0F2A22]/55 tabular-nums">
                  <span>5%</span>
                  <span>60%</span>
                </div>
              </div>

              {/* Slider 3 */}
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="fee-slider"
                    className="text-[15px] font-semibold text-[#0F2A22]"
                  >
                    Average fee per seat
                  </label>
                  <span className="font-display font-bold text-xl text-[#0F2A22] tabular-nums">
                    {rupeeFormat.format(averageFee)}
                  </span>
                </div>
                <input
                  id="fee-slider"
                  type="range"
                  min={10000}
                  max={150000}
                  step={5000}
                  value={averageFee}
                  onChange={(e) => setAverageFee(Number(e.target.value))}
                  className="brand-slider"
                />
                <div className="flex justify-between text-xs text-[#0F2A22]/55 tabular-nums">
                  <span>{rupeeFormat.format(10000)}</span>
                  <span>{rupeeFormat.format(150000)}</span>
                </div>
              </div>
            </div>

            {/* Result column */}
            <div className="lg:col-span-5 rounded-[20px] bg-[#0F2A22] text-[#F4F2EC] p-6 sm:p-8 flex flex-col justify-between gap-7">
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-[#F4F2EC]/70 font-medium">
                    Lost a month
                  </p>
                  <p className="mt-1.5 font-display font-bold tracking-[-0.03em] text-[clamp(2.1rem,4vw,2.9rem)] leading-none text-[#FFFFFF]">
                    <CountUpCurrency value={monthlyLost} />
                  </p>
                </div>

                <div className="pt-5 border-t border-[#F4F2EC]/15">
                  <p className="text-sm text-[#F4F2EC]/70 font-medium">
                    Lost a year
                  </p>
                  <p className="mt-1.5 font-display font-bold tracking-[-0.03em] text-[clamp(2rem,3.6vw,2.65rem)] leading-none text-[#C8F26B]">
                    <CountUpCurrency value={yearlyLost} />
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[13px] leading-relaxed text-[#F4F2EC]/75">
                  Your estimate. We go through it on the free audit call.
                </p>
                <BookButton fullWidth size="md" variant="lime" />
              </div>
            </div>
          </div>
        </ScrollFadeUp>
      </div>
    </section>
  );
}
