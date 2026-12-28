import { ShieldCheck } from 'lucide-react';
import { GALLERY_CONTENT, SAFETY_CONTENT } from '../data/siteConfig';
import { PhotoPlaceholder } from './PhotoPlaceholder';

export function SafetyAndGallerySection() {
  return (
    <>
      {/* Safety and Guides */}
      <section
        id="safety"
        className="border-b border-[#222A27]/10 bg-[#F7F3E9] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#2A8C82]">Safety &amp; Guides</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4D36] sm:text-4xl">
                {SAFETY_CONTENT.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5852]">
                {SAFETY_CONTENT.body}
              </p>

              <ul className="mt-8 grid gap-5 border-t border-[#222A27]/12 pt-6 sm:grid-cols-2">
                {SAFETY_CONTENT.highlights.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1F4D36]" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#222A27]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5852]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <PhotoPlaceholder
                label={SAFETY_CONTENT.photoLabel}
                detail={SAFETY_CONTENT.photoDetail}
                tone="river"
                size="lg"
                ratioHint="4:3"
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                className="rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section
        id="gallery"
        className="border-b border-[#222A27]/10 bg-[#FCFBF7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2A8C82]">Gallery</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4D36] sm:text-4xl">
                {GALLERY_CONTENT.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4B5852]">
                {GALLERY_CONTENT.subtext}
              </p>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#52605A]">
              {GALLERY_CONTENT.notice}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_CONTENT.placeholders.map((slot) => (
              <PhotoPlaceholder
                key={slot.id}
                label={slot.label}
                detail={slot.note}
                tone={slot.tone}
                aspectClass={slot.aspect === 'wide' ? 'aspect-[16/10] sm:col-span-2 lg:col-span-2 lg:aspect-[21/10]' : 'aspect-[4/3]'}
                className="rounded-xl"
              />
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-[#222A27]/12 bg-[#F7F3E9] px-6 py-5">
            <h3 className="font-display text-base font-bold text-[#1F4D36]">
              Guest reviews placeholder
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#4B5852]">
              Verified guest stories and reviews from Riverbug Kiulu families and beginners will be
              added here when supplied. No fabricated reviews or star ratings are shown.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
