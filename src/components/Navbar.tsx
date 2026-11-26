import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { CHECKOUT_URL } from '../data/moondData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Strategy', href: '#strategy' },
    { label: 'Execution', href: '#execution' },
    { label: 'Installments', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0B0E]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-lg font-semibold tracking-tight text-[#ECEEF2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
        >
          MoonD EA
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A7B5]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#ECEEF2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#C9A24D] px-4 py-2 text-sm font-semibold text-[#0A0B0E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D8B461] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24D]"
          >
            <span>Start for $40</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 text-[#ECEEF2] md:hidden hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#C9A24D]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0F1116] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#ECEEF2] border-b border-white/5 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C9A24D] px-4 py-2.5 text-sm font-semibold text-[#0A0B0E]"
            >
              <span>Start with $40 Today</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
