import { Camera } from 'lucide-react';
import type { PlaceholderTone } from '../data/activities';

interface PhotoPlaceholderProps {
  label: string;
  detail?: string;
  aspectClass?: string;
  tone?: PlaceholderTone;
  size?: 'sm' | 'md' | 'lg';
  ratioHint?: string;
  className?: string;
}

const TONE_STYLES: Record<
  PlaceholderTone,
  {
    bg: string;
    border: string;
    line: string;
    iconBg: string;
    iconText: string;
    titleText: string;
    metaText: string;
  }
> = {
  forest: {
    bg: 'bg-[#1F4D36]',
    border: 'border-[#163827]',
    line: '#2E6A4C',
    iconBg: 'bg-[#F7F3E9]/14',
    iconText: 'text-[#F7F3E9]',
    titleText: 'text-[#F7F3E9]',
    metaText: 'text-[#D7E4DC]',
  },
  river: {
    bg: 'bg-[#2A8C82]',
    border: 'border-[#206E66]',
    line: '#3EA69B',
    iconBg: 'bg-[#F7F3E9]/16',
    iconText: 'text-[#F7F3E9]',
    titleText: 'text-[#F7F3E9]',
    metaText: 'text-[#D9F0ED]',
  },
  sunset: {
    bg: 'bg-[#222A27]',
    border: 'border-[#333E3A]',
    line: '#E8772E',
    iconBg: 'bg-[#E8772E]/20',
    iconText: 'text-[#F7F3E9]',
    titleText: 'text-[#F7F3E9]',
    metaText: 'text-[#D5DDD9]',
  },
  cream: {
    bg: 'bg-[#ECE5D5]',
    border: 'border-[#D7CEB9]',
    line: '#1F4D36',
    iconBg: 'bg-[#1F4D36]/10',
    iconText: 'text-[#1F4D36]',
    titleText: 'text-[#222A27]',
    metaText: 'text-[#4B5852]',
  },
};

export function PhotoPlaceholder({
  label,
  detail,
  aspectClass = 'aspect-[4/3]',
  tone = 'forest',
  size = 'md',
  ratioHint,
  className = '',
}: PhotoPlaceholderProps) {
  const style = TONE_STYLES[tone];

  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}${detail ? `. ${detail}` : ''}`}
      className={`group relative overflow-hidden border ${style.bg} ${style.border} ${aspectClass} ${className}`}
    >
      {/* Subtle topographic river contour lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-30 70 C 70 20, 150 120, 260 65 C 330 30, 380 55, 430 40"
          stroke={style.line}
          strokeWidth="1.5"
        />
        <path
          d="M-30 105 C 80 55, 165 160, 280 100 C 345 65, 390 95, 435 80"
          stroke={style.line}
          strokeWidth="1.5"
        />
        <path
          d="M-30 145 C 90 100, 175 195, 295 140 C 355 110, 395 135, 435 120"
          stroke={style.line}
          strokeWidth="1.25"
        />
        <path
          d="M-30 190 C 95 145, 195 235, 315 180 C 365 155, 405 178, 435 165"
          stroke={style.line}
          strokeWidth="1.25"
        />
        <path
          d="M-30 235 C 110 190, 210 275, 330 225 C 380 205, 410 225, 435 215"
          stroke={style.line}
          strokeWidth="1"
        />
        <circle cx="325" cy="70" r="46" stroke={style.line} strokeWidth="0.9" strokeDasharray="4 6" />
      </svg>

      {/* Corner registration marks for editorial photo-slot clarity */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l ${
          tone === 'cream' ? 'border-[#1F4D36]/35' : 'border-[#F7F3E9]/35'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r ${
          tone === 'cream' ? 'border-[#1F4D36]/35' : 'border-[#F7F3E9]/35'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l ${
          tone === 'cream' ? 'border-[#1F4D36]/35' : 'border-[#F7F3E9]/35'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b ${
          tone === 'cream' ? 'border-[#1F4D36]/35' : 'border-[#F7F3E9]/35'
        }`}
      />

      {/* Centered label */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-5 text-center">
        <span
          className={`mb-2.5 flex items-center justify-center rounded-full ${style.iconBg} ${style.iconText} ${
            size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10'
          }`}
        >
          <Camera className={size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5'} aria-hidden="true" />
        </span>

        <span
          className={`text-xs font-medium tracking-wide ${style.metaText} ${
            size === 'sm' ? 'text-[11px]' : ''
          }`}
        >
          Photo placeholder{ratioHint ? ` · ${ratioHint}` : ''}
        </span>

        <p
          className={`mt-1 max-w-[26ch] font-semibold leading-snug ${style.titleText} ${
            size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg sm:text-xl' : 'text-[15px]'
          }`}
        >
          {label}
        </p>

        {detail && size !== 'sm' && (
          <p className={`mt-1.5 max-w-[34ch] text-xs leading-relaxed ${style.metaText}`}>
            {detail}
          </p>
        )}
      </div>
    </div>
  );
}
