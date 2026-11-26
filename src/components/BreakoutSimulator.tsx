import { useState } from 'react';

type ScenarioKey = 'bullish' | 'bearish' | 'stopguard';

interface ScenarioConfig {
  id: ScenarioKey;
  label: string;
  headline: string;
  description: string;
  entryPrice: number;
  stopPrice: number;
  targetPrice: number;
  direction: 'BUY STOP' | 'SELL STOP' | 'SL ENFORCED';
  outcomeLabel: string;
  points: number[];
  breakoutIndex: number;
}

const SCENARIOS: Record<ScenarioKey, ScenarioConfig> = {
  bullish: {
    id: 'bullish',
    label: 'Bullish Breakout',
    headline: 'Range High Clearance with Predefined TP & SL',
    description:
      'When XAUUSD breaks above the London/NY consolidation ceiling with confirmed momentum, MoonD EA executes a single Buy entry and binds a fixed Stop Loss below range structure and a Take Profit at 2.2R.',
    entryPrice: 2648.5,
    stopPrice: 2641.5,
    targetPrice: 2663.9,
    direction: 'BUY STOP',
    outcomeLabel: '+2.2R Target Reached',
    points: [2643.2, 2645.1, 2644.0, 2646.4, 2645.3, 2647.2, 2646.1, 2648.5, 2652.4, 2655.8, 2659.1, 2663.9],
    breakoutIndex: 7,
  },
  bearish: {
    id: 'bearish',
    label: 'Bearish Breakdown',
    headline: 'Support Floor Expansion with Bounded Risk',
    description:
      'If Gold rejects resistance and breaks cleanly below support liquidity, MoonD EA enters a disciplined Sell order with Stop Loss anchored above the failed shelf and Take Profit locked at the expansion target.',
    entryPrice: 2642.0,
    stopPrice: 2649.0,
    targetPrice: 2626.6,
    direction: 'SELL STOP',
    outcomeLabel: '+2.2R Target Reached',
    points: [2647.0, 2645.2, 2646.3, 2643.8, 2645.1, 2643.2, 2644.4, 2642.0, 2638.1, 2634.0, 2630.2, 2626.6],
    breakoutIndex: 7,
  },
  stopguard: {
    id: 'stopguard',
    label: 'Stop Loss Guard',
    headline: 'False Breakout Contained at Exact Stop Floor',
    description:
      'Breakout strategies inevitably encounter false moves. Rather than averaging down with martingale grids, MoonD EA closes cleanly at the predefined Stop Loss, preserving capital for the next clean session setup.',
    entryPrice: 2648.5,
    stopPrice: 2641.5,
    targetPrice: 2663.9,
    direction: 'SL ENFORCED',
    outcomeLabel: '-1.0R Controlled Exit',
    points: [2643.8, 2645.9, 2644.7, 2646.9, 2645.8, 2647.4, 2648.5, 2650.1, 2647.2, 2644.0, 2641.5, 2639.2],
    breakoutIndex: 6,
  },
};

const RISK_OPTIONS = [0.5, 1.0, 1.5] as const;
const BALANCE_OPTIONS = [2500, 5000, 10000] as const;

export function BreakoutSimulator() {
  const [scenario, setScenario] = useState<ScenarioKey>('bullish');
  const [riskPct, setRiskPct] = useState<(typeof RISK_OPTIONS)[number]>(1.0);
  const [balance, setBalance] = useState<(typeof BALANCE_OPTIONS)[number]>(5000);

  const active = SCENARIOS[scenario];
  const slDollars = Math.abs(active.entryPrice - active.stopPrice);
  const tpDollars = Math.abs(active.targetPrice - active.entryPrice);
  const riskAmount = (balance * riskPct) / 100;
  // Standard XAUUSD contract: 1.00 lot = $100 per $1.00 price move
  const calculatedLots = Math.max(0.01, Number((riskAmount / (slDollars * 100)).toFixed(2)));
  const projectedReward =
    scenario === 'stopguard' ? -riskAmount : Number((riskAmount * (tpDollars / slDollars)).toFixed(2));

  // Normalize points for clean SVG plot
  const allPrices = [...active.points, active.entryPrice, active.stopPrice, active.targetPrice];
  const minPrice = Math.min(...allPrices) - 3;
  const maxPrice = Math.max(...allPrices) + 3;
  const svgW = 640;
  const svgH = 260;
  const padX = 20;
  const padY = 20;

  const toX = (idx: number) =>
    padX + (idx / (active.points.length - 1)) * (svgW - padX * 2);
  const toY = (price: number) =>
    svgH - padY - ((price - minPrice) / (maxPrice - minPrice)) * (svgH - padY * 2);

  const polylinePoints = active.points.map((p, i) => `${toX(i).toFixed(1)},${toY(p).toFixed(1)}`).join(' ');

  return (
    <div className="rounded-lg border border-white/10 bg-[#111318] p-6 sm:p-8">
      <div className="flex flex-col gap-5 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#C9A24D]">
            Interactive Execution Model · XAUUSD M15 / H1
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold text-[#ECEEF2]">
            {active.headline}
          </h3>
        </div>

        {/* Scenario Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Breakout execution scenarios"
          className="inline-flex flex-wrap items-center gap-1 rounded-md border border-white/10 bg-[#0A0B0E] p-1"
        >
          {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => {
            const isSelected = scenario === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setScenario(key)}
                className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C9A24D] ${
                  isSelected
                    ? 'bg-[#C9A24D] text-[#0A0B0E]'
                    : 'text-[#A1A7B5] hover:text-[#ECEEF2]'
                }`}
              >
                {SCENARIOS[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#A1A7B5]">
        {active.description}
      </p>

      {/* SVG Price Structure Diagram */}
      <div className="mt-6 rounded-md border border-white/10 bg-[#0A0B0E] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-4 text-xs text-[#949AA8]">
          <span className="font-mono-tabular">
            XAUUSD · {active.direction} · Entry {active.entryPrice.toFixed(2)}
          </span>
          <span
            className={`font-mono-tabular font-medium ${
              scenario === 'stopguard' ? 'text-[#E07A5F]' : 'text-[#C9A24D]'
            }`}
          >
            {active.outcomeLabel}
          </span>
        </div>

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-56 w-full overflow-visible sm:h-64"
          role="img"
          aria-label={`Chart illustrating ${active.label} on XAUUSD with Entry at ${active.entryPrice}, Stop Loss at ${active.stopPrice}, and Take Profit at ${active.targetPrice}`}
        >
          {/* Take Profit Horizontal Line */}
          <line
            x1={padX}
            x2={svgW - padX}
            y1={toY(active.targetPrice)}
            y2={toY(active.targetPrice)}
            stroke="#C9A24D"
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.75"
          />
          <text
            x={svgW - padX}
            y={toY(active.targetPrice) - 6}
            textAnchor="end"
            fill="#C9A24D"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            TP {active.targetPrice.toFixed(2)}
          </text>

          {/* Entry Threshold Line */}
          <line
            x1={padX}
            x2={svgW - padX}
            y1={toY(active.entryPrice)}
            y2={toY(active.entryPrice)}
            stroke="#949AA8"
            strokeWidth="1"
            opacity="0.6"
          />
          <text
            x={padX}
            y={toY(active.entryPrice) - 6}
            textAnchor="start"
            fill="#ECEEF2"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            Breakout Entry {active.entryPrice.toFixed(2)}
          </text>

          {/* Stop Loss Horizontal Line */}
          <line
            x1={padX}
            x2={svgW - padX}
            y1={toY(active.stopPrice)}
            y2={toY(active.stopPrice)}
            stroke="#E07A5F"
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.85"
          />
          <text
            x={svgW - padX}
            y={toY(active.stopPrice) + 14}
            textAnchor="end"
            fill="#E07A5F"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            SL {active.stopPrice.toFixed(2)}
          </text>

          {/* Price Path */}
          <polyline
            fill="none"
            stroke="#ECEEF2"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylinePoints}
          />

          {/* Entry Node */}
          <circle
            cx={toX(active.breakoutIndex)}
            cy={toY(active.points[active.breakoutIndex])}
            r="5"
            fill="#C9A24D"
            stroke="#0A0B0E"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Interactive Risk Calculator Row */}
      <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="block text-xs text-[#949AA8]">Sample MT5 Balance</span>
          <div className="mt-2 flex items-center gap-1.5">
            {BALANCE_OPTIONS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBalance(b)}
                className={`rounded border px-2.5 py-1.5 text-xs font-mono-tabular whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  balance === b
                    ? 'border-[#C9A24D] bg-[#C9A24D]/15 text-[#F5E6C4]'
                    : 'border-white/10 bg-[#0A0B0E] text-[#A1A7B5] hover:text-[#ECEEF2]'
                }`}
              >
                ${b.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs text-[#949AA8]">Risk Per Breakout Trade</span>
          <div className="mt-2 flex items-center gap-1.5">
            {RISK_OPTIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRiskPct(r)}
                className={`rounded border px-2.5 py-1.5 text-xs font-mono-tabular whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  riskPct === r
                    ? 'border-[#C9A24D] bg-[#C9A24D]/15 text-[#F5E6C4]'
                    : 'border-white/10 bg-[#0A0B0E] text-[#A1A7B5] hover:text-[#ECEEF2]'
                }`}
              >
                {r.toFixed(1)}%
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <span className="text-xs text-[#949AA8]">Computed MT5 Lot & Max Risk</span>
          <div className="mt-2 font-mono-tabular text-base font-medium text-[#ECEEF2]">
            {calculatedLots.toFixed(2)} lots · -${riskAmount.toFixed(2)}
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <span className="text-xs text-[#949AA8]">
            {scenario === 'stopguard' ? 'Enforced Stop Loss Exit' : 'Fixed Take Profit Target'}
          </span>
          <div
            className={`mt-2 font-mono-tabular text-base font-medium ${
              scenario === 'stopguard' ? 'text-[#E07A5F]' : 'text-[#C9A24D]'
            }`}
          >
            {projectedReward >= 0
              ? `+$${projectedReward.toFixed(2)} (1:2.2)`
              : `-$${Math.abs(projectedReward).toFixed(2)} (1:1 SL)`}
          </div>
        </div>
      </div>
    </div>
  );
}
