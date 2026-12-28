import { NAV_ITEMS, SITE_CONFIG } from '../data/siteConfig';
import { TRAVERSE_CENTRE_LOCATION } from '../data/locationsAndFaqs';

export function Footer() {
  return (
    <footer className="bg-[#222A27] py-12 text-[#E7EFEA]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F7F3E9]/15 pb-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <a href="#top" className="font-display text-xl font-bold text-[#F7F3E9]">
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-2 text-sm leading-relaxed text-[#C6D1CC]">
              {SITE_CONFIG.centreName}, {SITE_CONFIG.villageArea}.
            </p>
            <a
              href={TRAVERSE_CENTRE_LOCATION.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs font-semibold text-[#7AD3CA] underline underline-offset-4 hover:text-[#F7F3E9]"
            >
              View Traverse Adventure Centre on Google Maps
            </a>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#D5DDD9] transition-colors hover:text-[#F7F3E9]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-[#AEB9B4] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All enquiries confirmed via WhatsApp.</p>
          <p>Photos shown are labelled placeholders until real Riverbug Kiulu photography is supplied.</p>
        </div>
      </div>
    </footer>
  );
}
