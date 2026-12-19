import { SITE } from '@/src/data/site';

interface LogoMarkProps {
  className?: string;
  markColor?: string;
}

export function LogoMark({ className = 'w-6 h-6', markColor = '#0F2A22' }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 5.5a2 2 0 0 1 2 2v1.25c4.45.95 7.75 4.86 7.75 9.55v5.1l2.25 2.72a1.25 1.25 0 0 1-.96 2.05H6.96a1.25 1.25 0 0 1-.96-2.05l2.25-2.72V18.3c0-4.69 3.3-8.6 7.75-9.55V7.5a2 2 0 0 1 2-2Z"
        fill={markColor}
      />
      <circle cx="18" cy="30.25" r="2.75" fill={markColor} />
    </svg>
  );
}

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function Logo({ variant = 'light', size = 'md' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-[#F4F2EC]' : 'text-[#0F2A22]';
  const tileSize = size === 'sm' ? 'w-8 h-8 rounded-[10px]' : 'w-9 h-9 rounded-[11px]';
  const iconSize = size === 'sm' ? 'w-4.5 h-4.5' : 'w-5 h-5';
  const wordSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <span
        className={`${tileSize} bg-[#C8F26B] inline-flex items-center justify-center shrink-0`}
      >
        <LogoMark className={iconSize} markColor="#0F2A22" />
      </span>
      <span
        className={`font-display font-bold tracking-[-0.03em] leading-none whitespace-nowrap ${wordSize} ${textColor}`}
      >
        {SITE.businessName}
      </span>
    </span>
  );
}
