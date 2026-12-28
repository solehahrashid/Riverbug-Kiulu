import { useState } from 'react';
import { Calendar, ChevronDown, Clock, Users } from 'lucide-react';
import { COURSES_LIST } from '../data/activities';
import {
  CAMPING_GLAMPING_OPTIONS,
  GROUP_TOURS,
  TEAM_BUILDING_3D2N,
  TRADITIONAL_GAMES_HIGHLIGHTS,
} from '../data/staysAndGroups';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface CampingAndGroupsSectionProps {
  onSelectPackage: (bookingValue: string) => void;
}

export function CampingAndGroupsSection({ onSelectPackage }: CampingAndGroupsSectionProps) {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [openTourId, setOpenTourId] = useState<string>(GROUP_TOURS[0].id);

  return (
    <>
      {/* Camping & Glamping */}
      <section
        id="camping"
        className="border-b border-[#222A27]/10 bg-[#FCFBF7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2A8C82]">
              Overnight Stays · Check-in 2:00 PM · Check-out 12:00 PM
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4D36] sm:text-4xl">
              Camping and Glamping
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5852]">
              Stay right beside the Kiulu River at Traverse Adventure Centre with access to on-site
              toilets, showers, campfire grounds and night security for campers. Rates are RM per person.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CAMPING_GLAMPING_OPTIONS.map((stay) => (
              <article
                key={stay.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#222A27]/12 bg-[#F7F3E9]"
              >
                <PhotoPlaceholder
                  label={stay.photoLabel}
                  detail={stay.photoDetail}
                  tone={stay.tone}
                  size="sm"
                  aspectClass="aspect-[4/3]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-[#52605A]">{stay.checkInOut}</p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#1F4D36]">
                    {stay.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5852]">
                    {stay.description}
                  </p>

                  <dl className="mt-4 space-y-1.5 border-t border-[#222A27]/10 pt-3.5">
                    {stay.prices.map((price) => (
                      <div key={price.label} className="flex items-baseline justify-between gap-2">
                        <dt className="text-xs text-[#52605A]">{price.label}</dt>
                        <dd className="font-display text-base font-bold text-[#222A27] tabular-nums">
                          RM {price.amount}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(stay.bookingValue)}
                    className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center rounded-lg bg-[#E8772E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#CF631E]"
                  >
                    Enquire Stay
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team Building 3D2N & Group Tours */}
      <section
        id="team-building"
        className="border-b border-[#222A27]/10 bg-[#1F4D36] py-16 text-[#F7F3E9] sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#D9F0ED]">
                Price on enquiry · Schools &amp; Companies
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F7F3E9] sm:text-4xl">
                3D2N Camping &amp; Team Building
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#D7E4DC]">
                Three days of rafting, raft racing, traditional Sabahan games, heights activities and
                riverside evenings at Traverse Adventure Centre.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold text-[#F7F3E9]">Traditional Sabahan Games</p>
                <dl className="mt-3 grid grid-cols-1 gap-3 border-t border-[#F7F3E9]/15 pt-4 sm:grid-cols-2">
                  {TRADITIONAL_GAMES_HIGHLIGHTS.map((game) => (
                    <div key={game.name}>
                      <dt className="font-display text-sm font-semibold text-[#F7F3E9]">
                        {game.name}
                      </dt>
                      <dd className="text-xs text-[#D7E4DC]">{game.description}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage('multi-3d2n-team-building')}
                className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#E8772E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#CF631E]"
              >
                Enquire 3D2N Programme
              </button>
            </div>

            {/* Interactive Day Tabs for 3D2N Itinerary */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#F7F3E9]/15 bg-[#163827]">
                <div
                  role="tablist"
                  aria-label="3D2N itinerary days"
                  className="grid grid-cols-3 border-b border-[#F7F3E9]/15"
                >
                  {TEAM_BUILDING_3D2N.map((dayItem, index) => {
                    const selected = activeDayIndex === index;
                    return (
                      <button
                        key={dayItem.day}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveDayIndex(index)}
                        className={`flex min-h-[48px] items-center justify-center px-3 py-3 text-sm font-semibold transition-colors ${
                          selected
                            ? 'bg-[#2A8C82] text-white'
                            : 'text-[#D7E4DC] hover:bg-[#1F4D36]'
                        }`}
                      >
                        {dayItem.day}
                      </button>
                    );
                  })}
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#D9F0ED]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{TEAM_BUILDING_3D2N[activeDayIndex].day}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#F7F3E9]">
                    {TEAM_BUILDING_3D2N[activeDayIndex].title}
                  </h3>

                  <ol className="mt-5 divide-y divide-[#F7F3E9]/12">
                    {TEAM_BUILDING_3D2N[activeDayIndex].schedule.map((slot) => (
                      <li
                        key={`${slot.time}-${slot.activity}`}
                        className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-5"
                      >
                        <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#F7B27A] tabular-nums sm:w-28">
                          <Clock className="h-3.5 w-3.5 shrink-0 sm:hidden" aria-hidden="true" />
                          {slot.time}
                        </span>
                        <span className="text-sm leading-relaxed text-[#E7EFEA]">
                          {slot.activity}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Group Tours A & B */}
          <div className="mt-16 border-t border-[#F7F3E9]/15 pt-14">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-[#D9F0ED]">Schools &amp; Companies · Price on enquiry</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#F7F3E9] sm:text-3xl">
                  Group Tours Beyond Kiulu
                </h3>
              </div>
              <p className="flex items-center gap-2 text-sm text-[#D7E4DC]">
                <Users className="h-4 w-4 text-[#D9F0ED]" aria-hidden="true" />
                Tailored group itineraries
              </p>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {GROUP_TOURS.map((tour) => {
                const isOpen = openTourId === tour.id;
                return (
                  <article
                    key={tour.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#F7F3E9]/15 bg-[#163827]"
                  >
                    <PhotoPlaceholder
                      label={tour.photoLabel}
                      detail={tour.photoDetail}
                      tone={tour.tone}
                      size="sm"
                      aspectClass="aspect-[16/9]"
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-medium text-[#D9F0ED]">
                        Tour {tour.code} · {tour.duration} · {tour.priceNote}
                      </p>
                      <h4 className="mt-1.5 font-display text-2xl font-bold text-[#F7F3E9]">
                        {tour.title}
                      </h4>

                      <button
                        type="button"
                        onClick={() => setOpenTourId(isOpen ? '' : tour.id)}
                        aria-expanded={isOpen}
                        className="mt-4 flex min-h-[42px] items-center justify-between border-y border-[#F7F3E9]/15 py-2.5 text-sm font-semibold text-[#F7F3E9] transition-colors hover:text-[#D9F0ED]"
                      >
                        <span>{isOpen ? 'Hide day-by-day outline' : 'Show day-by-day outline'}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <ol className="mt-4 space-y-2.5 text-sm text-[#E7EFEA]">
                          {tour.days.map((d) => (
                            <li key={d.day} className="flex gap-3">
                              <span className="w-14 shrink-0 font-semibold text-[#F7B27A] tabular-nums">
                                {d.day}
                              </span>
                              <span className="leading-relaxed">{d.summary}</span>
                            </li>
                          ))}
                        </ol>
                      )}

                      <div className="mt-6 pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectPackage(tour.bookingValue)}
                          className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#E8772E] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#CF631E]"
                        >
                          Enquire {tour.duration} Tour
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section
        id="courses"
        className="border-b border-[#222A27]/10 bg-[#F7F3E9] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2A8C82]">Heights &amp; Challenge Activities</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4D36] sm:text-4xl">
              Adventure Courses
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5852]">
              Pair Kiulu River rafting with heights challenges available through our half-day combo,
              full-day combo and 3D2N Camping &amp; Team Building programme.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES_LIST.map((course) => (
              <article
                key={course.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#222A27]/12 bg-[#FCFBF7]"
              >
                <PhotoPlaceholder
                  label={course.photoLabel}
                  detail={course.photoDetail}
                  tone={course.tone}
                  size="sm"
                  aspectClass="aspect-[4/3]"
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold text-[#1F4D36]">
                    {course.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5852]">
                    {course.summary}
                  </p>
                  <p className="mt-4 border-t border-[#222A27]/10 pt-3 text-xs font-semibold text-[#2A8C82]">
                    {course.priceNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
