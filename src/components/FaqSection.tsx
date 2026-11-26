import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/moondData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-white/10 py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#C9A24D]">04. Technical &amp; Billing FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#ECEEF2] text-balance">
              Direct Answers Before You Deploy.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A7B5]">
              Clear specifications regarding MT5 setup, Gold breakout execution, risk limits, and
              how the 3-month installment access works.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:text-[#C9A24D] focus-visible:outline-2 focus-visible:outline-[#C9A24D]"
                    >
                      <span className="font-display text-base font-medium text-[#ECEEF2]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#949AA8] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#C9A24D]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm leading-relaxed text-[#A1A7B5]">
                        {item.answer}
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
  );
}
