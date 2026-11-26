export const CHECKOUT_URL = 'https://share.google/teUnMVN8DxfmOUJBV';
export const TOTAL_LICENSES = 30;

export const IMAGES = {
  hero: '/src/assets/images/hero_gold_bullion_desk_1795708923678.jpg',
  strategy: '/src/assets/images/strategy_breakout_architecture_1795708924560.jpg',
  workspace: '/src/assets/images/mt5_execution_workspace_1795708924907.jpg',
} as const;

export interface InstallmentStep {
  step: string;
  timing: string;
  amount: string;
  title: string;
  detail: string;
}

export const INSTALLMENT_SCHEDULE: InstallmentStep[] = [
  {
    step: '01',
    timing: 'Today · Initial Checkout',
    amount: '$40',
    title: 'Automatic Instant Access',
    detail:
      'Immediately upon completing your $40 first payment, receive your compiled MoonD EA (.ex5) file, MT5 setup documentation, and active license access.',
  },
  {
    step: '02',
    timing: 'Month 2 · Day 30',
    amount: '$40',
    title: 'Second Installment',
    detail:
      'Scheduled second payment keeps your MT5 license uninterrupted while you continue running the XAUUSD breakout system on live or funded accounts.',
  },
  {
    step: '03',
    timing: 'Month 3 · Day 60',
    amount: '$20',
    title: 'Final Installment & Full Completion',
    detail:
      'Final $20 balance settles your installment schedule in full ($100 total across 3 installments vs. the $120 standard license price), with zero recurring subscription fees thereafter.',
  },
];

export interface MechanismItem {
  index: string;
  title: string;
  summary: string;
}

export const STRATEGY_PILLARS: MechanismItem[] = [
  {
    index: '01',
    title: 'Single-Instrument Precision (XAUUSD Only)',
    summary:
      'Rather than forcing generic indicators onto 28 currency pairs, MoonD EA is calibrated exclusively for Gold liquidity windows, session opens, and XAUUSD tick structure.',
  },
  {
    index: '02',
    title: 'Confirmed Range Breakout Entries',
    summary:
      'Enters only when price decisively clears a defined consolidation threshold with momentum confirmation, avoiding choppy mid-range whipsaws.',
  },
  {
    index: '03',
    title: 'Hard Stop Loss & Take Profit on Every Order',
    summary:
      'Every position transmits an explicit server-side Stop Loss and Take Profit directly to your MT5 broker at execution. Capital risk is bounded from the first millisecond.',
  },
  {
    index: '04',
    title: 'Zero Grid, Zero Martingale Averaging',
    summary:
      'MoonD EA never doubles lot sizes after a loss and never stacks unhedged losing baskets. Losses are accepted cleanly at the Stop Loss so one news spike cannot wipe an account.',
  },
];

export interface ComparisonRow {
  criterion: string;
  moond: string;
  typicalBots: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Market Focus',
    moond: 'XAUUSD (Gold) Exclusively',
    typicalBots: 'Generic Multi-Pair Templates',
  },
  {
    criterion: 'Execution Platform',
    moond: 'Native MetaTrader 5 (.ex5)',
    typicalBots: 'Legacy MT4 or Repackaged Scripts',
  },
  {
    criterion: 'Entry Methodology',
    moond: 'Structured Range Breakout',
    typicalBots: 'Counter-Trend Averaging',
  },
  {
    criterion: 'Risk Boundary',
    moond: 'Fixed Stop Loss & Take Profit Always Set',
    typicalBots: 'Hidden Virtual SL or No Stop Loss',
  },
  {
    criterion: 'Drawdown Architecture',
    moond: 'Single-Position Bounded Exposure',
    typicalBots: 'Martingale Lot Multiplier Grids',
  },
  {
    criterion: 'Upfront Cost to Start',
    moond: '$40 First Installment (Instant Access)',
    typicalBots: '$250–$900 Full Upfront Payment',
  },
];

export interface TraderReview {
  name: string;
  role: string;
  tenure: string;
  quote: string;
}

export const TRADER_REVIEWS: TraderReview[] = [
  {
    name: 'Henrik Lindqvist',
    role: 'Independent XAUUSD Trader · Stockholm',
    tenure: 'MT5 Live Account (IC Markets Raw)',
    quote:
      'Before MoonD EA, I kept overriding my manual stop losses during New York gold spikes. Moving to an automated breakout model with hard server-side SL and TP removed the hesitation completely.',
  },
  {
    name: 'Daniela Okafor',
    role: 'Proprietary Desk Participant · London',
    tenure: 'MT5 Evaluation & Funded Accounts',
    quote:
      'Most gold EAs fail prop firm daily drawdown rules because they hide behind martingale grids. MoonD EA places one clean breakout trade with predefined risk, and the $40 split entry let me validate it on my own terminal first.',
  },
  {
    name: 'Marcus Chen',
    role: 'Systematic Trader · Singapore',
    tenure: 'MT5 VPS Deployment',
    quote:
      'The installation took under ten minutes after the initial $40 checkout. Knowing the exact stop and target on every XAUUSD trigger gives me peace of mind when stepping away from the screen.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does automatic access work after the first $40 payment?',
    answer:
      'Once you complete your initial $40 payment via the checkout link, the delivery system automatically dispatches your MoonD EA (.ex5) file, recommended XAUUSD preset configuration, and step-by-step MetaTrader 5 installation guide so you can deploy immediately.',
  },
  {
    question: 'How does the 3-installment payment structure work?',
    answer:
      'Instead of paying the full $120 standard license price upfront, your access is split across three clear milestones: $40 today for immediate automatic access, $40 in Month 2, and a final $20 in Month 3. Once the third installment is settled, your license payments are complete with no ongoing monthly subscription.',
  },
  {
    question: 'Does MoonD EA work on MetaTrader 4 or other pairs besides Gold?',
    answer:
      'No. MoonD EA is engineered natively in MQL5 for MetaTrader 5 (MT5) and trades XAUUSD (Gold) exclusively. Focusing on one instrument and one modern execution engine prevents diluted logic and ensures accurate spread and tick handling.',
  },
  {
    question: 'Does every trade have a Stop Loss and Take Profit?',
    answer:
      'Yes. Both Stop Loss and Take Profit orders are calculated dynamically around the breakout structure and attached directly to the MT5 order at entry. MoonD EA does not use martingale, lot doubling, or open-ended grid recovery.',
  },
  {
    question: 'What account type, broker spread, and VPS setup are recommended?',
    answer:
      'We recommend an MT5 Raw/ECN account with competitive XAUUSD spreads (typically under 20–25 points), leverage of at least 1:100, and a low-latency Windows VPS running 24/5 so breakout triggers are never interrupted by local power or internet drops.',
  },
];
