import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE } from '@/src/data/site';

interface BookButtonProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'lime' | 'dark';
  fullWidth?: boolean;
  className?: string;
}

export function BookButton({
  label = 'Book a free audit call',
  size = 'md',
  variant = 'lime',
  fullWidth = false,
  className = '',
}: BookButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-sm gap-1.5 min-h-[40px]'
      : size === 'lg'
        ? 'px-7 py-4 text-base sm:text-[17px] gap-2 min-h-[54px]'
        : 'px-6 py-3.5 text-[15px] gap-2 min-h-[48px]';

  const colorClasses =
    variant === 'lime'
      ? 'bg-[#C8F26B] text-[#0F2A22] hover:bg-[#D4F685] focus-visible:outline-[#C8F26B]'
      : 'bg-[#0F2A22] text-[#F4F2EC] hover:bg-[#173D32] focus-visible:outline-[#0F2A22]';

  return (
    <motion.a
      href={SITE.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center justify-center rounded-full font-display font-bold tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${sizeClasses} ${colorClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className={size === 'sm' ? 'w-4 h-4 shrink-0' : 'w-4.5 h-4.5 shrink-0'} />
    </motion.a>
  );
}
