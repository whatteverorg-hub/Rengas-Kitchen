import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="bg-[#141413] text-[#D6CFC3]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 border-b border-[#F8F6F2]/10 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl tracking-[0.22em] text-[#F8F6F2] uppercase">
              RENGAS KITCHENS
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D6CFC3]/75">
              Modular kitchen designers, custom kitchen furniture, and residential interior
              solutions in Madurai. Crafted for beauty, functionality, and everyday comfort.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6A76E]">
              Navigation
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-y-3 text-sm md:grid-cols-1">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#D6CFC3]/80 transition-colors hover:text-[#F8F6F2]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C6A76E]">
              Visit &amp; Connect
            </p>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A76E]" />
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed text-[#D6CFC3]/85 transition-colors hover:text-[#F8F6F2]"
                >
                  {BUSINESS_INFO.address}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A76E]" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-[#D6CFC3]/85 transition-colors hover:text-[#F8F6F2]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <p className="text-xs text-[#D6CFC3]/60">{BUSINESS_INFO.hoursNote}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 pb-16 text-xs text-[#D6CFC3]/55 sm:flex-row sm:items-center sm:pb-0">
          <p>&copy; {CURRENT_YEAR} Rengas Kitchens. All rights reserved.</p>
          <p>Modular Kitchens &amp; Interior Design · S S Colony, Madurai</p>
        </div>
      </div>
    </footer>
  );
}
