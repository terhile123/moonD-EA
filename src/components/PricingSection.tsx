import { useState } from 'react';
import { ArrowUpRight, Check, Lock } from 'lucide-react';
import { CHECKOUT_URL, INSTALLMENT_SCHEDULE, TOTAL_LICENSES } from '../data/moondData';
import { AllocationCountdown } from './AllocationCountdown';

type PlanView = 'schedule' | 'included';

const INSTANT_DELIVERY_ITEMS = [
  'Compiled MoonD EA (.ex5) native MetaTrader 5 file',
  'Automatic license provisioning right after $40 checkout',
  'Calibrated XAUUSD (Gold) breakout preset file',
  'Step-by-step MT5 terminal & VPS deployment manual',
  'Pre-configured Stop Loss & Take Profit risk templates',
  'Lifetime access with zero recurring fees after Month 3',
];

export function PricingSection() {
  const [view, setView] = useState<PlanView>('schedule');

  return (
    <section id="pricing" className="border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <AllocationCountdown variant="detailed" />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#C9A24D]">
              03. Licensing &amp; Installment Structure
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#ECEEF2] text-balance sm:text-4xl">
              Start Today for $40. Receive MoonD EA Automatically.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A7B5]">
              Instead of paying the standard $120 license fee upfront, MoonD EA is structured across
              three straightforward monthly installments. Your $40 first payment unlocks automatic
              delivery immediately—deploy on your MT5 terminal today, then settle $40 next month
              and $20 in your final month.
            </p>

            {/* Interactive Tab Switcher */}
            <div className="mt-8 inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#111318] p-1">
              <button
                type="button"
                onClick={() => setView('schedule')}
                className={`rounded px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C9A24D] ${
                  view === 'schedule'
                    ? 'bg-[#C9A24D] text-[#0A0B0E]'
                    : 'text-[#A1A7B5] hover:text-[#ECEEF2]'
                }`}
              >
                3-Month Schedule
              </button>
              <button
                type="button"
                onClick={() => setView('included')}
                className={`rounded px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C9A24D] ${
                  view === 'included'
                    ? 'bg-[#C9A24D] text-[#0A0B0E]'
                    : 'text-[#A1A7B5] hover:text-[#ECEEF2]'
                }`}
              >
                Instant Delivery Manifest
              </button>
            </div>

            {view === 'schedule' ? (
              <div className="mt-6 space-y-4">
                {INSTALLMENT_SCHEDULE.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-md border border-white/10 bg-[#111318] p-5"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="text-xs text-[#949AA8]">
                        <span className="font-mono-tabular text-[#C9A24D]">{item.step}</span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        <span>{item.timing}</span>
                      </div>
                      <span className="font-mono-tabular text-lg font-semibold text-[#ECEEF2]">
                        {item.amount}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-[#ECEEF2]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A7B5]">{item.detail}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-md border border-white/10 bg-[#111318] p-6">
                <h3 className="font-display text-base font-semibold text-[#ECEEF2]">
                  Automated Delivery Upon $40 Checkout
                </h3>
                <p className="mt-1.5 text-sm text-[#A1A7B5]">
                  Every item below is provisioned automatically after your first installment clears.
                </p>
                <ul className="mt-5 space-y-3.5">
                  {INSTANT_DELIVERY_ITEMS.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm text-[#D0D5DF]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Checkout Summary Panel */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#C9A24D]/35 bg-[#111318] p-8 sm:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <p className="text-xs font-medium text-[#C9A24D]">
                    MoonD EA · MT5 XAUUSD License
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#ECEEF2]">
                    3-Installment Access Plan
                  </h3>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-[#949AA8] line-through font-mono-tabular">
                    $120 Standard License
                  </span>
                  <div className="mt-0.5 flex items-baseline justify-end gap-1.5">
                    <span className="font-mono-tabular text-4xl font-semibold text-[#ECEEF2]">
                      $40
                    </span>
                    <span className="text-sm text-[#A1A7B5]">due today</span>
                  </div>
                </div>
              </div>

              {/* Tabular Payment Breakdown */}
              <div className="mt-6">
                <div className="grid grid-cols-3 border-b border-white/10 pb-3 text-xs font-medium text-[#949AA8]">
                  <span>Milestone</span>
                  <span>Access Status</span>
                  <span className="text-right">Payment</span>
                </div>
                <div className="divide-y divide-white/10 text-sm">
                  <div className="grid grid-cols-3 items-center py-4">
                    <span className="font-medium text-[#ECEEF2]">Payment 1 (Today)</span>
                    <span className="text-[#C9A24D]">Automatic EA Access</span>
                    <span className="text-right font-mono-tabular font-semibold text-[#ECEEF2]">
                      $40.00
                    </span>
                  </div>
                  <div className="grid grid-cols-3 items-center py-4">
                    <span className="text-[#D0D5DF]">Payment 2 (Month 2)</span>
                    <span className="text-[#A1A7B5]">License Continuity</span>
                    <span className="text-right font-mono-tabular text-[#D0D5DF]">$40.00</span>
                  </div>
                  <div className="grid grid-cols-3 items-center py-4">
                    <span className="text-[#D0D5DF]">Payment 3 (Month 3)</span>
                    <span className="text-[#A1A7B5]">Final Balance Paid</span>
                    <span className="text-right font-mono-tabular text-[#D0D5DF]">$20.00</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-md border border-white/10 bg-[#0A0B0E] p-4">
                <div className="grid gap-3 text-xs text-[#A1A7B5] sm:grid-cols-2">
                  <div>
                    <span className="block text-[#949AA8]">Supported Instrument</span>
                    <span className="mt-0.5 block font-medium text-[#ECEEF2]">
                      XAUUSD (Gold) Only
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#949AA8]">Terminal Compatibility</span>
                    <span className="mt-0.5 block font-medium text-[#ECEEF2]">
                      MetaTrader 5 (MT5) Desktop &amp; VPS
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#949AA8]">Cohort Availability</span>
                    <span className="mt-0.5 block font-medium text-[#C9A24D]">
                      Only {TOTAL_LICENSES} Licenses · Closes Monday
                    </span>
                  </div>
                  <div>
                    <span className="block text-[#949AA8]">Delivery Method</span>
                    <span className="mt-0.5 block font-medium text-[#ECEEF2]">
                      Automatic Dispatch Post-Checkout
                    </span>
                  </div>
                </div>
              </div>

              {/* Single Dominant Primary Checkout CTA */}
              <div className="mt-8">
                <a
                  href={CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#C9A24D] px-6 py-4 text-base font-semibold text-[#0A0B0E] transition-colors duration-150 hover:bg-[#D8B461] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24D]"
                >
                  <span>Complete $40 First Payment &amp; Get Instant Access</span>
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-[#949AA8]">
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    Encrypted checkout · Immediate MoonD EA delivery upon first $40 installment
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
