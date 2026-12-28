import { type FormEvent, useMemo, useState } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import {
  BOOKING_PACKAGES,
  calculateEstimate,
  PICKUP_SELECT_OPTIONS,
} from '../data/bookingOptions';
import { SITE_CONFIG } from '../data/siteConfig';

interface BookingSectionProps {
  selectedPackageValue: string;
  onPackageChange: (value: string) => void;
}

const PACKAGE_GROUPS = [
  'Rafting',
  'Single Activities',
  'Half-Day Combos',
  'Full-Day Combos',
  'Camping & Glamping',
  'Multi-Day & Groups',
] as const;

export function BookingSection({
  selectedPackageValue,
  onPackageChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [childrenAges, setChildrenAges] = useState('');
  const [nonRafters, setNonRafters] = useState(0);
  const [pickup, setPickup] = useState(PICKUP_SELECT_OPTIONS[0]);
  const [hotelDetails, setHotelDetails] = useState('');
  const [dietaryNeeds, setDietaryNeeds] = useState('');
  const [notes, setNotes] = useState('');

  const [errorMessage, setErrorMessage] = useState('');
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedPkg = useMemo(
    () =>
      BOOKING_PACKAGES.find((pkg) => pkg.value === selectedPackageValue) ?? BOOKING_PACKAGES[0],
    [selectedPackageValue]
  );

  const totalGuests = adults + children + nonRafters;
  const estimate = useMemo(
    () => calculateEstimate(selectedPkg, adults, children, nonRafters),
    [selectedPkg, adults, children, nonRafters]
  );

  const isSoloValid =
    totalGuests === 1 &&
    adults === 1 &&
    children === 0 &&
    nonRafters === 0 &&
    Boolean(selectedPkg.allowsSolo);

  const meetsMinimum = totalGuests >= selectedPkg.minGuests || isSoloValid;

  const validateAndBuild = (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage('');
    setCopied(false);

    if (!name.trim()) {
      setErrorMessage('Please enter your name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Please enter a phone or WhatsApp number.');
      return;
    }
    if (!date) {
      setErrorMessage('Please choose your preferred visit date.');
      return;
    }
    if (totalGuests < 1) {
      setErrorMessage('Please include at least 1 guest.');
      return;
    }
    if (!meetsMinimum) {
      setErrorMessage(
        `${selectedPkg.label} requires a minimum of ${selectedPkg.minGuests} guests.${
          selectedPkg.allowsSolo
            ? ' For 1 adult alone, set adults to 1 and children/non-rafters to 0 for the solo guest rate.'
            : ''
        }`
      );
      return;
    }
    if (children > 0 && !childrenAges.trim()) {
      setErrorMessage("Please provide the children's ages (rafting minimum age is 5).");
      return;
    }

    const lines = [
      'Hello Riverbug Kiulu! I would like to make an enquiry:',
      '',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Preferred date: ${date}`,
      `Package: ${selectedPkg.label}`,
      `Adults: ${adults}`,
      `Children: ${children}${children > 0 ? ` (Ages: ${childrenAges.trim()})` : ''}`,
      ...(selectedPkg.supportsNonRafters ? [`Non-rafters: ${nonRafters}`] : []),
      `Estimated total (subject to confirmation): ${estimate.label}`,
      `Pickup point / transport: ${pickup}`,
      ...(hotelDetails.trim() ? [`Hotel / pickup details: ${hotelDetails.trim()}`] : []),
      ...(dietaryNeeds.trim() ? [`Dietary needs: ${dietaryNeeds.trim()}`] : []),
      ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
      '',
      'Please confirm availability, meeting point and final rate.',
    ];

    setPreparedMessage(lines.join('\n'));
  };

  const whatsappUrl = preparedMessage
    ? `https://wa.me/${SITE_CONFIG.whatsappPlaceholderNumber}?text=${encodeURIComponent(preparedMessage)}`
    : '';

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="book-now" className="bg-[#F7F3E9] py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left info column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#2A8C82]">WhatsApp Enquiry</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#1F4D36] sm:text-4xl">
              Send Your Kiulu Enquiry
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5852]">
              No payment is taken on this website and no automatic booking is created. Complete the
              form to generate a prefilled WhatsApp message for the Riverbug Kiulu team to confirm
              availability, water-level meeting point and final pricing.
            </p>

            {/* Live transparent summary */}
            <div className="mt-8 rounded-xl border border-[#222A27]/12 bg-[#FCFBF7] p-6">
              <p className="text-xs font-medium text-[#52605A]">Selected package</p>
              <p className="mt-1 font-display text-xl font-bold text-[#1F4D36]">
                {selectedPkg.label}
              </p>
              {selectedPkg.sessionNote && (
                <p className="mt-1 text-xs text-[#52605A]">{selectedPkg.sessionNote}</p>
              )}

              <div className="mt-5 border-t border-[#222A27]/10 pt-4">
                <p className="text-xs font-medium text-[#52605A]">Estimate (to be confirmed)</p>
                <p className="mt-1 font-display text-2xl font-bold text-[#222A27] tabular-nums">
                  {estimate.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5852]">{estimate.detail}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#222A27]/10 pt-4 text-xs text-[#52605A] tabular-nums">
                <span>Total guests: {totalGuests}</span>
                <span aria-hidden="true">·</span>
                <span>
                  Minimum: {selectedPkg.minGuests}
                  {selectedPkg.allowsSolo && selectedPkg.minGuests > 1 ? ' (or 1 solo)' : ''}
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#52605A]">
              WhatsApp recipient: {SITE_CONFIG.whatsappPlaceholderDisplay}. {SITE_CONFIG.whatsappNote}
            </p>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={validateAndBuild}
              noValidate
              className="rounded-xl border border-[#222A27]/12 bg-[#FCFBF7] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="booking-package" className="block text-sm font-semibold text-[#222A27]">
                    Package
                  </label>
                  <select
                    id="booking-package"
                    value={selectedPackageValue}
                    onChange={(e) => {
                      onPackageChange(e.target.value);
                      setPreparedMessage(null);
                      setErrorMessage('');
                    }}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                  >
                    {PACKAGE_GROUPS.map((groupName) => (
                      <optgroup key={groupName} label={groupName}>
                        {BOOKING_PACKAGES.filter((p) => p.group === groupName).map((pkg) => (
                          <option key={pkg.value} value={pkg.value}>
                            {pkg.label}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-name" className="block text-sm font-semibold text-[#222A27]">
                    Full name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-email" className="block text-sm font-semibold text-[#222A27]">
                    Email *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="block text-sm font-semibold text-[#222A27]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+60 ..."
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-date" className="block text-sm font-semibold text-[#222A27]">
                    Preferred date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                  />
                </div>

                <div>
                  <label htmlFor="booking-adults" className="block text-sm font-semibold text-[#222A27]">
                    Adults
                  </label>
                  <input
                    id="booking-adults"
                    type="number"
                    min={0}
                    max={200}
                    value={adults}
                    onChange={(e) => setAdults(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27] tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="booking-children" className="block text-sm font-semibold text-[#222A27]">
                    Children (11 and below)
                  </label>
                  <input
                    id="booking-children"
                    type="number"
                    min={0}
                    max={200}
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27] tabular-nums"
                  />
                </div>

                {children > 0 && (
                  <div className="sm:col-span-2">
                    <label htmlFor="booking-children-ages" className="block text-sm font-semibold text-[#222A27]">
                      Children&apos;s ages *
                    </label>
                    <input
                      id="booking-children-ages"
                      type="text"
                      value={childrenAges}
                      onChange={(e) => setChildrenAges(e.target.value)}
                      placeholder="e.g. 6 and 9 (minimum rafting age is 5)"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                    />
                  </div>
                )}

                {selectedPkg.supportsNonRafters && (
                  <div className="sm:col-span-2">
                    <label htmlFor="booking-non-rafters" className="block text-sm font-semibold text-[#222A27]">
                      Non-rafters
                    </label>
                    <input
                      id="booking-non-rafters"
                      type="number"
                      min={0}
                      max={200}
                      value={nonRafters}
                      onChange={(e) => setNonRafters(Math.max(0, Number(e.target.value) || 0))}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27] tabular-nums sm:max-w-[200px]"
                    />
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label htmlFor="booking-pickup" className="block text-sm font-semibold text-[#222A27]">
                    Pickup point or transport
                  </label>
                  <select
                    id="booking-pickup"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                  >
                    {PICKUP_SELECT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="booking-hotel" className="block text-sm font-semibold text-[#222A27]">
                    Hotel name / location details (optional)
                  </label>
                  <input
                    id="booking-hotel"
                    type="text"
                    value={hotelDetails}
                    onChange={(e) => setHotelDetails(e.target.value)}
                    placeholder="Especially if staying outside Kota Kinabalu city centre"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="booking-dietary" className="block text-sm font-semibold text-[#222A27]">
                    Dietary needs (optional)
                  </label>
                  <input
                    id="booking-dietary"
                    type="text"
                    value={dietaryNeeds}
                    onChange={(e) => setDietaryNeeds(e.target.value)}
                    placeholder="Tell us about any special meals before your visit"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="booking-notes" className="block text-sm font-semibold text-[#222A27]">
                    Notes (optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred session time (10 AM or 2 PM), non-swimmers, questions or group details"
                    className="mt-1.5 w-full rounded-lg border border-[#222A27]/20 bg-white px-3.5 py-2.5 text-sm text-[#222A27]"
                  />
                </div>
              </div>

              {!meetsMinimum && !errorMessage && (
                <p
                  role="status"
                  className="mt-5 flex items-start gap-2 rounded-lg border border-[#E8772E]/35 bg-[#E8772E]/10 px-4 py-3 text-sm text-[#222A27]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#CF631E]" aria-hidden="true" />
                  <span>
                    Minimum guest check: {selectedPkg.label} needs at least {selectedPkg.minGuests}{' '}
                    guests{selectedPkg.allowsSolo ? ' (or 1 adult for the solo guest rate).' : '.'}
                  </span>
                </p>
              )}

              {errorMessage && (
                <p
                  role="alert"
                  className="mt-5 flex items-start gap-2 rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#7F1D1D]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#E8772E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#CF631E]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Prepare WhatsApp Enquiry
                </button>
              </div>

              {/* Prefilled WhatsApp message preview & direct link */}
              {preparedMessage && (
                <div className="mt-6 rounded-xl border border-[#1F4D36]/25 bg-[#F7F3E9] p-5">
                  <p className="font-display text-base font-bold text-[#1F4D36]">
                    Ready to send via WhatsApp
                  </p>
                  <p className="mt-1 text-xs text-[#4B5852]">
                    This is an enquiry only — not a confirmed booking or payment. Tap below to open
                    WhatsApp with your message prefilled.
                  </p>

                  <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-lg border border-[#222A27]/10 bg-white p-3 font-sans text-xs leading-relaxed text-[#222A27]">
                    {preparedMessage}
                  </pre>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1F4D36] px-5 py-2.5 text-sm font-semibold text-[#F7F3E9] transition-colors hover:bg-[#163827]"
                    >
                      Open WhatsApp Enquiry
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#1F4D36] px-4 py-2 text-sm font-semibold text-[#1F4D36] transition-colors hover:bg-[#ECE5D5]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
