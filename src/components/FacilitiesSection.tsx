import { FACILITIES_INTRO, FACILITIES_LIST } from '../data/facilities';
import { PhotoPlaceholder } from './PhotoPlaceholder';

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="border-b border-[#222A27]/10 bg-[#FCFBF7] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#2A8C82]">Facilities</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4D36] sm:text-4xl">
            {FACILITIES_INTRO.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5852]">
            {FACILITIES_INTRO.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FACILITIES_LIST.map((facility) => (
            <article
              key={facility.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#222A27]/10 bg-[#F7F3E9]"
            >
              <PhotoPlaceholder
                label={facility.photoLabel}
                tone={facility.tone}
                size="sm"
                aspectClass="aspect-[16/10]"
              />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-base font-bold text-[#1F4D36]">
                  {facility.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5852]">
                  {facility.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
