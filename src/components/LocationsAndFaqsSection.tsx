import { useState } from 'react';
import { ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import {
  KK_PICKUP_POINTS,
  OUTSIDE_CITY_PICKUP_NOTE,
  RAFTING_FAQS,
  RAFTING_START_POINTS,
  TRAVERSE_CENTRE_LOCATION,
} from '../data/locationsAndFaqs';

export function LocationsAndFaqsSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(RAFTING_FAQS[0].id);

  return (
    <>
      {/* FAQs */}
      <section
        id="faqs"
        className="border-b border-[#222A27]/10 bg-[#F7F3E9] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#2A8C82]">Before You Go</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4D36] sm:text-4xl">
                Rafting FAQs
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4B5852]">
                Key details on experience, swimming, age, health, what to wear, meals, waivers and
                same-day flights.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#222A27]/12 rounded-xl border border-[#222A27]/12 bg-[#FCFBF7]">
                {RAFTING_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <h3>
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                          aria-expanded={isOpen}
                          aria-controls={`${faq.id}-panel`}
                          className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#1F4D36] transition-colors hover:bg-[#F7F3E9]/70 sm:px-6"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-[#2A8C82] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      {isOpen && (
                        <div
                          id={`${faq.id}-panel`}
                          className="px-5 pb-5 text-sm leading-relaxed text-[#4B5852] sm:px-6"
                        >
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plan Your Visit & Locations */}
      <section
        id="plan-your-visit"
        className="border-b border-[#222A27]/10 bg-[#FCFBF7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2A8C82]">Plan Your Visit</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4D36] sm:text-4xl">
              Locations &amp; Pickup Points
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5852]">
              Rafting start points depend on the water level and are separate from Traverse
              Adventure Centre. Guests must confirm the meeting point before travelling.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Traverse Adventure Centre */}
            <article className="flex flex-col justify-between rounded-xl border border-[#222A27]/12 bg-[#1F4D36] p-6 text-[#F7F3E9] lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#D9F0ED]">Main Centre</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F7F3E9]">
                  {TRAVERSE_CENTRE_LOCATION.name}
                </h3>
                <p className="mt-1 text-sm text-[#D7E4DC]">{TRAVERSE_CENTRE_LOCATION.role}</p>
                {TRAVERSE_CENTRE_LOCATION.note && (
                  <p className="mt-4 text-sm leading-relaxed text-[#E7EFEA]">
                    {TRAVERSE_CENTRE_LOCATION.note}
                  </p>
                )}
              </div>

              <a
                href={TRAVERSE_CENTRE_LOCATION.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-lg bg-[#E8772E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#CF631E]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>

            {/* Rafting start points */}
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {RAFTING_START_POINTS.map((loc) => (
                <article
                  key={loc.id}
                  className="flex flex-col justify-between rounded-xl border border-[#222A27]/12 bg-[#F7F3E9] p-6"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#2A8C82]">{loc.role}</p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#1F4D36]">
                      {loc.name}
                    </h3>
                    {loc.note && (
                      <p className="mt-3 text-sm leading-relaxed text-[#4B5852]">{loc.note}</p>
                    )}
                  </div>
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-[#1F4D36] px-4 py-2 text-sm font-semibold text-[#1F4D36] transition-colors hover:bg-[#1F4D36] hover:text-[#F7F3E9]"
                  >
                    View map
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>

          {/* Kota Kinabalu city pickup points */}
          <div className="mt-10 rounded-xl border border-[#222A27]/12 bg-[#F7F3E9] p-6 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-2xl font-bold text-[#1F4D36]">
                Kota Kinabalu City Pickup Points
              </h3>
              <p className="text-xs font-medium text-[#CF631E]">
                Next-day hotel pickup: book before 8 PM
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {KK_PICKUP_POINTS.map((point) => (
                <a
                  key={point.id}
                  href={point.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-lg border border-[#222A27]/12 bg-[#FCFBF7] p-4 transition-colors hover:border-[#2A8C82]"
                >
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2A8C82]" aria-hidden="true" />
                    <span className="text-sm font-semibold leading-snug text-[#222A27] group-hover:text-[#1F4D36]">
                      {point.name}
                    </span>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#2A8C82]">
                    Open map
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-5 border-t border-[#222A27]/10 pt-4 text-sm text-[#4B5852]">
              {OUTSIDE_CITY_PICKUP_NOTE}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
