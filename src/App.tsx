import { ArrowUpRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { BreakoutSimulator } from './components/BreakoutSimulator';
import { AllocationCountdown } from './components/AllocationCountdown';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import {
  CHECKOUT_URL,
  COMPARISON_ROWS,
  IMAGES,
  STRATEGY_PILLARS,
  TOTAL_LICENSES,
  TRADER_REVIEWS,
} from './data/moondData';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0B0E] text-[#ECEEF2]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="pt-12 pb-16 lg:pt-20 lg:pb-24">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
              {/* Left Narrative Column */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <p className="text-xs font-medium text-[#C9A24D]">
                    XAUUSD Exclusively · MetaTrader 5 · Breakout Automation
                  </p>
                  <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#ECEEF2] text-balance">
                    Disciplined Gold Breakout Execution for MetaTrader 5.
                  </h1>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A7B5]">
                    MoonD EA is engineered strictly for Gold (XAUUSD) on MT5. It identifies
                    high-conviction range breakouts and attaches explicit server-side Take Profit
                    and Stop Loss levels to every trade—with zero grid or martingale averaging.
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#949AA8]">
                    Total license price is{' '}
                    <span className="font-mono-tabular text-[#D0D5DF]">$120</span>, split into 3
                    transparent payments: pay{' '}
                    <span className="font-mono-tabular font-medium text-[#ECEEF2]">$48 today</span>{' '}
                    for automatic immediate EA access,{' '}
                    <span className="font-mono-tabular text-[#D0D5DF]">$48 next month</span>, and
                    the{' '}
                    <span className="font-mono-tabular text-[#D0D5DF]">$24 final balance</span> in
                    month three.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                      href={CHECKOUT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#C9A24D] px-6 py-3.5 text-sm font-semibold text-[#0A0B0E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#D8B461] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24D]"
                    >
                      <span>Get Instant Access for $48</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#pricing"
                      className="inline-flex items-center rounded-md border border-white/15 px-5 py-3.5 text-sm font-medium text-[#ECEEF2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24D]"
                    >
                      View 3-Part Payment Plan
                    </a>
                  </div>

                  <AllocationCountdown variant="compact" />
                </div>
              </div>

              {/* Right Visual Column */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-lg border border-white/10 bg-[#111318]">
                  <ResilientImage
                    src={IMAGES.hero}
                    alt="Matte 24k gold ingot measured by a precision caliper on dark charcoal slate"
                    fallbackLabel="MoonD EA · Gold Precision Execution"
                    className="h-full w-full object-cover lg:h-full"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/80 via-[#0A0B0E]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D0D5DF]">
                    <span>Single-Asset Focus: XAUUSD</span>
                    <span className="font-mono-tabular text-[#C9A24D]">
                      Hard SL &amp; TP Enforced
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Specification Strip */}
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 lg:grid-cols-4">
              <div className="bg-[#111318] p-5">
                <span className="block text-xs text-[#949AA8]">Traded Instrument</span>
                <span className="mt-1.5 block font-display text-base font-semibold text-[#ECEEF2]">
                  Gold (XAUUSD Only)
                </span>
              </div>
              <div className="bg-[#111318] p-5">
                <span className="block text-xs text-[#949AA8]">Platform Architecture</span>
                <span className="mt-1.5 block font-display text-base font-semibold text-[#ECEEF2]">
                  MetaTrader 5 (.ex5)
                </span>
              </div>
              <div className="bg-[#111318] p-5">
                <span className="block text-xs text-[#949AA8]">Execution Protection</span>
                <span className="mt-1.5 block font-display text-base font-semibold text-[#ECEEF2]">
                  Fixed Stop Loss &amp; Take Profit
                </span>
              </div>
              <div className="bg-[#111318] p-5">
                <span className="block text-xs text-[#949AA8]">Release Cap &amp; Entry</span>
                <span className="mt-1.5 block font-mono-tabular text-base font-semibold text-[#C9A24D]">
                  {TOTAL_LICENSES} Licenses · $48 Today
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Strategy & Mechanism Section */}
        <section id="strategy" className="border-t border-white/10 py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#C9A24D]">01. Strategy Architecture</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#ECEEF2] text-balance sm:text-4xl">
                Built Around Gold Volatility, Bounded by Deterministic Risk.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A7B5]">
                Gold rewards directional momentum when liquidity breaks key intraday ranges—and
                punishes unhedged averaging bots. MoonD EA isolates confirmed XAUUSD breakouts and
                defines maximum downside before entry.
              </p>
            </div>

            {/* Interactive Breakout Simulator */}
            <div className="mt-12">
              <BreakoutSimulator />
            </div>

            {/* Asymmetric Mechanism Grid */}
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[300px] overflow-hidden rounded-lg border border-white/10 bg-[#111318]">
                  <ResilientImage
                    src={IMAGES.strategy}
                    alt="Precision steel blocks and calibrated gold bar aligned along a straight threshold on dark granite"
                    fallbackLabel="Threshold Breakout Calibration"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs text-[#C9A24D]">Rule-Based Thresholds</p>
                    <p className="mt-1 text-sm font-medium text-[#ECEEF2]">
                      Every breakout entry carries a pre-calculated Stop Loss and Take Profit.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-7">
                {STRATEGY_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="bg-[#111318] p-6 sm:p-7">
                    <span className="font-mono-tabular text-xs font-medium text-[#C9A24D]">
                      {pillar.index}.
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#ECEEF2]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A7B5]">
                      {pillar.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Execution Standards, Comparison & Trader Proof */}
        <section id="execution" className="border-t border-white/10 py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium text-[#C9A24D]">
                  02. MetaTrader 5 Execution &amp; Standards
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#ECEEF2] text-balance sm:text-4xl">
                  Institutional Discipline vs. Retail Grid Bots.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A1A7B5]">
                  Many automated gold tools display smooth equity curves by refusing to close losing
                  trades until margin runs out. MoonD EA operates transparently: one breakout
                  position at a time, protected by hard MT5 Stop Loss and Take Profit levels.
                </p>

                {/* Comparison Table */}
                <div className="mt-8 overflow-x-auto rounded-lg border border-white/10 bg-[#111318]">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs text-[#949AA8]">
                        <th className="px-4 py-3.5 font-medium">Specification</th>
                        <th className="px-4 py-3.5 font-medium text-[#C9A24D]">MoonD EA</th>
                        <th className="px-4 py-3.5 font-medium">Typical Gold Bots</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {COMPARISON_ROWS.map((row) => (
                        <tr key={row.criterion}>
                          <td className="px-4 py-3.5 font-medium text-[#ECEEF2]">
                            {row.criterion}
                          </td>
                          <td className="px-4 py-3.5 text-[#D0D5DF]">{row.moond}</td>
                          <td className="px-4 py-3.5 text-[#949AA8]">{row.typicalBots}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-lg border border-white/10 bg-[#111318]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src={IMAGES.workspace}
                      alt="Institutional trader seated at a quiet dark wood desk monitoring minimalist gold candlestick levels on MetaTrader 5"
                      fallbackLabel="MT5 Execution Environment"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="border-t border-white/10 p-6">
                    <div className="grid grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="block text-[#949AA8]">Setup Time</span>
                        <span className="mt-1 block font-mono-tabular text-sm font-medium text-[#ECEEF2]">
                          &lt; 10 Minutes
                        </span>
                      </div>
                      <div>
                        <span className="block text-[#949AA8]">Recommended Broker</span>
                        <span className="mt-1 block font-medium text-[#ECEEF2]">
                          MT5 Raw / ECN
                        </span>
                      </div>
                      <div>
                        <span className="block text-[#949AA8]">Access Delivery</span>
                        <span className="mt-1 block font-medium text-[#C9A24D]">
                          Instant Post-$48
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Adjacent Attributable Trader Feedback */}
            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {TRADER_REVIEWS.map((review) => (
                <article
                  key={review.name}
                  className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111318] p-6"
                >
                  <p className="text-sm leading-relaxed text-[#D0D5DF]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="font-display text-sm font-semibold text-[#ECEEF2]">
                      {review.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#949AA8]">{review.role}</p>
                    <p className="mt-1 text-xs text-[#C9A24D]">{review.tenure}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing & 3-Installment Section */}
        <PricingSection />

        {/* FAQ Section */}
        <FaqSection />
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="border-t border-white/10 bg-[#07080A] py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="font-display text-base font-semibold text-[#ECEEF2]">MoonD EA</span>
              <p className="mt-1 text-xs text-[#949AA8]">
                Automated XAUUSD Breakout Expert Advisor for MetaTrader 5
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-xs text-[#A1A7B5]">
              <a href="#strategy" className="hover:text-[#ECEEF2] transition-colors">
                Strategy
              </a>
              <a href="#execution" className="hover:text-[#ECEEF2] transition-colors">
                Execution
              </a>
              <a href="#pricing" className="hover:text-[#ECEEF2] transition-colors">
                Installment Plan
              </a>
              <a href="#faq" className="hover:text-[#ECEEF2] transition-colors">
                FAQ
              </a>
              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#C9A24D] hover:text-[#D8B461] transition-colors"
              >
                Checkout ($48 First Payment)
              </a>
            </div>
          </div>

          <div className="mt-8 space-y-2 text-xs leading-relaxed text-[#7E8492]">
            <p>
              Risk Disclosure: Trading leveraged commodities and spot Gold (XAUUSD) on MetaTrader 5
              carries substantial risk and may not be suitable for all investors. Past performance or
              simulated breakout behavior is not indicative of future results. Always validate
              parameters on a demo account before deploying live capital.
            </p>
            <p>© {new Date().getFullYear()} MoonD EA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
