import { useState } from 'react';
import { Briefcase, Clock, ShieldCheck, User, Users } from 'lucide-react';
import {
  ALL_FILTERABLE_ACTIVITIES,
  FULL_DAY_COMBOS,
  HALF_DAY_COMBOS,
  MULTI_DAY_ACTIVITY_CARDS,
  RAFTING_OPTIONS,
  SINGLE_ACTIVITIES,
  type ActivityItem,
  type DurationFilter,
} from '../data/activities';
import { PhotoPlaceholder } from './PhotoPlaceholder';

interface ExperiencesSectionProps {
  onSelectPackage: (bookingValue: string) => void;
}

const FILTER_TABS: { value: DurationFilter; label: string }[] = [
  { value: 'all', label: 'All Experiences' },
  { value: 'half-day', label: 'Half Day' },
  { value: 'full-day', label: 'Full Day' },
  { value: 'multiple-day', label: 'Multiple Day' },
];

function ActivityCard({
  item,
  onSelectPackage,
  featured = false,
}: {
  item: ActivityItem;
  onSelectPackage: (bookingValue: string) => void;
  featured?: boolean;
}) {
  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-xl border border-[#222A27]/12 bg-[#FCFBF7] transition-transform duration-200 hover:-translate-y-0.5 ${
        featured ? 'md:grid md:grid-cols-12' : ''
      }`}
    >
      <div className={featured ? 'md:col-span-5' : ''}>
        <PhotoPlaceholder
          label={item.photoLabel}
          detail={item.photoDetail}
          tone={item.photoTone}
          size={featured ? 'md' : 'sm'}
          aspectClass={featured ? 'aspect-[16/10] md:h-full md:aspect-auto' : 'aspect-[16/10]'}
        />
      </div>

      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${featured ? 'md:col-span-7' : ''}`}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#52605A]">
          {item.grade && (
            <>
              <span className="text-[#2A8C82]">{item.grade}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span>{item.duration}</span>
          <span aria-hidden="true">·</span>
          <span>{item.minGuestsLabel}</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#1F4D36]">
          {item.title}
        </h3>

        {item.subtitle && (
          <p className="mt-1 text-sm text-[#52605A]">{item.subtitle}</p>
        )}

        {/* Pricing */}
        <div className="mt-4 border-t border-b border-[#222A27]/10 py-3">
          {item.pricingMode === 'enquiry' ? (
            <p className="font-display text-base font-semibold text-[#1F4D36]">
              Price on enquiry
            </p>
          ) : (
            <dl className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {item.priceTiers.map((tier) => (
                <div key={tier.label} className="flex items-baseline justify-between gap-2 sm:flex-col sm:gap-0">
                  <dt className="text-xs text-[#52605A]">
                    {tier.label}
                    {tier.note ? ` (${tier.note})` : ''}
                  </dt>
                  <dd className="font-display text-base font-bold text-[#222A27] tabular-nums">
                    {tier.amount !== null ? `RM ${tier.amount}` : tier.note}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Sample times */}
        <div className="mt-3.5 flex items-start gap-2 text-xs leading-relaxed text-[#4B5852]">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2A8C82]" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#222A27]">Sample times:</strong> {item.times}
          </span>
        </div>

        {/* Inclusions */}
        <div className="mt-3">
          <p className="text-xs font-semibold text-[#222A27]">Includes</p>
          <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[#4B5852]">
            {item.inclusions.map((inc) => (
              <li key={inc} className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1F4D36]" aria-hidden="true" />
                <span>{inc}</span>
              </li>
            ))}
          </ul>
        </div>

        {item.highlightNote && (
          <p className="mt-3 text-xs font-medium text-[#CF631E]">
            {item.highlightNote}
          </p>
        )}

        {/* Suitability icons row */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#222A27]/10 pt-3 text-xs text-[#52605A]">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-[#2A8C82]" aria-hidden="true" />
            {item.suitability.age}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#2A8C82]" aria-hidden="true" />
            {item.suitability.familyFriends}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5 text-[#2A8C82]" aria-hidden="true" />
            {item.suitability.corporate}
          </span>
        </div>

        <div className="mt-5 pt-1">
          <button
            type="button"
            onClick={() => onSelectPackage(item.bookingValue)}
            className="inline-flex min-h-[42px] w-full items-center justify-center rounded-lg bg-[#E8772E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#CF631E] sm:w-auto"
          >
            {item.pricingMode === 'enquiry' ? 'Enquire via WhatsApp' : 'Enquire This Activity'}
          </button>
        </div>
      </div>
    </article>
  );
}

export function ExperiencesSection({ onSelectPackage }: ExperiencesSectionProps) {
  const [filter, setFilter] = useState<DurationFilter>('all');

  const filteredItems =
    filter === 'all'
      ? ALL_FILTERABLE_ACTIVITIES
      : ALL_FILTERABLE_ACTIVITIES.filter((item) => item.durationFilter === filter);

  return (
    <section
      id="experiences"
      className="border-b border-[#222A27]/10 bg-[#F7F3E9] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2A8C82]">Activities &amp; Prices (RM per person)</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4D36] sm:text-4xl">
              Experiences on the Kiulu River
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5852]">
              From gentle Grade 1-2 rafting to village walks, single activities and full-day combos.
              All rates shown are in Malaysian Ringgit (RM).
            </p>
          </div>

          {/* Interactive Duration Filter Bar */}
          <div
            role="group"
            aria-label="Filter activities by duration"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#222A27]/12 bg-[#ECE5D5] p-1 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilter(tab.value)}
                  aria-pressed={isActive}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'bg-[#1F4D36] text-[#F7F3E9]'
                      : 'text-[#222A27] hover:bg-[#FCFBF7]/70'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filter === 'all' ? (
          <div className="mt-12 space-y-16">
            {/* Rafting */}
            <div>
              <div className="mb-6 flex flex-col gap-1 border-b border-[#222A27]/12 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-2xl font-bold text-[#1F4D36]">
                  Kiulu River Rafting
                </h3>
                <p className="text-sm text-[#52605A]">
                  Grade 1-2 · About 2 hours · Sessions at 10:00 AM and 2:00 PM
                </p>
              </div>
              <div className="grid gap-6">
                {RAFTING_OPTIONS.map((item) => (
                  <ActivityCard
                    key={item.id}
                    item={item}
                    onSelectPackage={onSelectPackage}
                    featured
                  />
                ))}
              </div>
            </div>

            {/* Single Activities */}
            <div>
              <div className="mb-6 flex flex-col gap-1 border-b border-[#222A27]/12 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-2xl font-bold text-[#1F4D36]">
                  Single Activities
                </h3>
                <p className="text-sm text-[#52605A]">
                  Tea break included except picnic · RM per person
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {SINGLE_ACTIVITIES.map((item) => (
                  <ActivityCard key={item.id} item={item} onSelectPackage={onSelectPackage} />
                ))}
              </div>
            </div>

            {/* Half-Day Combos */}
            <div>
              <div className="mb-6 flex flex-col gap-1 border-b border-[#222A27]/12 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-2xl font-bold text-[#1F4D36]">
                  Half-Day Combos
                </h3>
                <p className="text-sm text-[#52605A]">
                  Rafting plus one activity · Under 4 hours · 10 AM or 2 PM · Lunch &amp; tea break
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {HALF_DAY_COMBOS.map((item) => (
                  <ActivityCard key={item.id} item={item} onSelectPackage={onSelectPackage} />
                ))}
              </div>
            </div>

            {/* Full-Day Combos */}
            <div>
              <div className="mb-6 flex flex-col gap-1 border-b border-[#222A27]/12 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-2xl font-bold text-[#1F4D36]">
                  Full-Day Combos
                </h3>
                <p className="text-sm text-[#52605A]">
                  Under 8 hours · 9:00 AM · Hotel transfer included
                </p>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                {FULL_DAY_COMBOS.map((item) => (
                  <ActivityCard key={item.id} item={item} onSelectPackage={onSelectPackage} />
                ))}
              </div>
            </div>

            {/* Multiple Day summary */}
            <div>
              <div className="mb-6 flex flex-col gap-1 border-b border-[#222A27]/12 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-2xl font-bold text-[#1F4D36]">
                  Multiple Day Programmes
                </h3>
                <a
                  href="#team-building"
                  className="text-sm font-semibold text-[#2A8C82] hover:text-[#1F4D36]"
                >
                  View full day-by-day itineraries
                </a>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {MULTI_DAY_ACTIVITY_CARDS.map((item) => (
                  <ActivityCard key={item.id} item={item} onSelectPackage={onSelectPackage} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10">
            <p className="mb-6 text-sm text-[#52605A] tabular-nums">
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'experience' : 'experiences'}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <ActivityCard key={item.id} item={item} onSelectPackage={onSelectPackage} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
