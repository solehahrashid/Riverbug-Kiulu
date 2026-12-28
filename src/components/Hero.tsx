import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT, SITE_CONFIG } from '../data/siteConfig';
import { PhotoPlaceholder } from './PhotoPlaceholder';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#222A27]/10 bg-[#F7F3E9]"
    >
      <div className="mx-auto max-w-[1280px] px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="animate-gentle-rise text-sm font-medium text-[#2A8C82]">
              {SITE_CONFIG.centreName} · {SITE_CONFIG.villageArea}
            </p>

            <h1 className="animate-gentle-rise animation-delay-100 mt-3 text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#1F4D36]">
              {HERO_CONTENT.title}
            </h1>

            <p className="animate-gentle-rise animation-delay-100 mt-4 font-display text-lg font-medium text-[#222A27] sm:text-xl">
              {HERO_CONTENT.subtitle}
            </p>

            <p className="animate-gentle-rise animation-delay-180 mt-4 max-w-[58ch] text-base leading-relaxed text-[#4B5852]">
              {HERO_CONTENT.text}
            </p>

            <div className="animate-gentle-rise animation-delay-180 mt-8 flex flex-wrap items-center gap-3">
              <a
                href={HERO_CONTENT.buttons.primary.href}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#E8772E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#CF631E] whitespace-nowrap"
              >
                {HERO_CONTENT.buttons.primary.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={HERO_CONTENT.buttons.secondary.href}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#1F4D36] px-5 py-2.5 text-sm font-semibold text-[#1F4D36] transition-colors hover:bg-[#1F4D36] hover:text-[#F7F3E9] whitespace-nowrap"
              >
                {HERO_CONTENT.buttons.secondary.label}
              </a>

              <a
                href={HERO_CONTENT.buttons.tertiary.href}
                className="inline-flex min-h-[44px] items-center justify-center border-b border-[#2A8C82] px-1 py-2 text-sm font-semibold text-[#2A8C82] transition-colors hover:border-[#1F4D36] hover:text-[#1F4D36] whitespace-nowrap"
              >
                {HERO_CONTENT.buttons.tertiary.label}
              </a>
            </div>
          </div>

          <div className="animate-gentle-rise animation-delay-100 lg:col-span-6">
            <PhotoPlaceholder
              label={HERO_CONTENT.photoLabel}
              detail={HERO_CONTENT.photoDetail}
              ratioHint={HERO_CONTENT.photoRatio}
              tone="forest"
              size="lg"
              aspectClass="aspect-[16/10] lg:h-full lg:min-h-[420px] lg:aspect-auto"
              className="rounded-xl"
            />
          </div>
        </div>

        {/* Full-width quick facts strip below hero split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#222A27]/12 pt-8 md:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#52605A]">Kiulu River grade</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#1F4D36] tabular-nums">
              Grade 1-2
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#52605A]">Rafting duration</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#1F4D36]">
              About 2 hours
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#52605A]">Minimum rafting age</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#1F4D36] tabular-nums">
              Age 5+
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#52605A]">Riverbug experience</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#1F4D36]">
              Nearly 30 years
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
