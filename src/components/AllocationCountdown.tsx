import { useEffect, useState } from 'react';
import { CalendarClock, ShieldCheck } from 'lucide-react';
import { TOTAL_LICENSES } from '../data/moondData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetLabel: string;
}

function getNextMondayDeadline(): Date {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 1 = Mon, ... 4 = Thu
  // Days until upcoming Monday (if already Monday before 23:59:59, use today; otherwise next Monday)
  let daysUntilMonday = (1 - day + 7) % 7;
  if (daysUntilMonday === 0 && now.getHours() >= 23 && now.getMinutes() >= 59) {
    daysUntilMonday = 7;
  }
  const target = new Date(now);
  target.setDate(now.getDate() + daysUntilMonday);
  target.setHours(23, 59, 59, 999);
  return target;
}

function calculateTimeLeft(target: Date): TimeLeft {
  const diff = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const formattedDate = target.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return {
    days,
    hours,
    minutes,
    seconds,
    targetLabel: `${formattedDate} · 23:59`,
  };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

interface AllocationCountdownProps {
  variant?: 'compact' | 'detailed';
}

export function AllocationCountdown({ variant = 'compact' }: AllocationCountdownProps) {
  const [targetDate] = useState<Date>(() => getNextMondayDeadline());
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  if (variant === 'compact') {
    return (
      <div className="mt-6 rounded-md border border-white/10 bg-[#111318] px-4 py-3.5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-[#A1A7B5]">
            <span className="font-semibold text-[#ECEEF2]">
              Only {TOTAL_LICENSES} Licenses Available
            </span>
            <span aria-hidden="true" className="mx-2 text-white/25">
              ·
            </span>
            <span>Closes {timeLeft.targetLabel}</span>
          </div>

          <div
            className="flex items-center gap-2 font-mono-tabular text-xs font-medium text-[#C9A24D]"
            aria-label={`Time remaining until Monday deadline: ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds`}
          >
            <span>{pad(timeLeft.days)}d</span>
            <span className="text-white/25" aria-hidden="true">
              :
            </span>
            <span>{pad(timeLeft.hours)}h</span>
            <span className="text-white/25" aria-hidden="true">
              :
            </span>
            <span>{pad(timeLeft.minutes)}m</span>
            <span className="text-white/25" aria-hidden="true">
              :
            </span>
            <span>{pad(timeLeft.seconds)}s</span>
          </div>
        </div>
      </div>
    );
  }

  const timelineStages = [
    {
      step: 'Stage 01 · Active Now',
      title: `${TOTAL_LICENSES} Licenses Released`,
      detail: '3-installment window open at $48 initial payment with immediate EA dispatch.',
      active: true,
    },
    {
      step: `Stage 02 · ${timeLeft.targetLabel}`,
      title: 'Monday Enrollment Cutoff',
      detail: 'This 30-license installment cohort closes permanently at Monday midnight.',
      active: false,
    },
    {
      step: 'Stage 03 · Post-Deadline',
      title: 'Full $120 Single Payment',
      detail: 'Any future availability reverts to single-payment $120 licensing without split pay.',
      active: false,
    },
  ];

  return (
    <div className="mb-12 rounded-lg border border-white/10 bg-[#111318] p-6 sm:p-8">
      <div className="flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#C9A24D]">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Limited Batch · Only {TOTAL_LICENSES} Licenses Available</span>
          </div>
          <h3 className="mt-2 font-display text-xl font-semibold text-[#ECEEF2] sm:text-2xl">
            Enrollment Window Closes Monday
          </h3>
          <p className="mt-1.5 text-sm text-[#A1A7B5]">
            Access is capped at {TOTAL_LICENSES} MT5 licenses for this release and closes on{' '}
            <span className="text-[#ECEEF2]">{timeLeft.targetLabel}</span>.
          </p>
        </div>

        {/* Live Tabular Countdown */}
        <div
          className="grid grid-cols-4 gap-2.5 sm:gap-3"
          role="timer"
          aria-live="off"
          aria-label={`Countdown to Monday closing: ${timeLeft.days} days, ${timeLeft.hours} hours, ${timeLeft.minutes} minutes, ${timeLeft.seconds} seconds`}
        >
          {[
            { label: 'Days', value: pad(timeLeft.days) },
            { label: 'Hours', value: pad(timeLeft.hours) },
            { label: 'Mins', value: pad(timeLeft.minutes) },
            { label: 'Secs', value: pad(timeLeft.seconds) },
          ].map((unit) => (
            <div
              key={unit.label}
              className="flex min-w-[64px] flex-col items-center rounded-md border border-white/10 bg-[#0A0B0E] px-3 py-2.5 sm:min-w-[76px]"
            >
              <span className="font-mono-tabular text-2xl font-semibold text-[#ECEEF2] sm:text-[26px]">
                {unit.value}
              </span>
              <span className="mt-0.5 text-[11px] text-[#949AA8]">{unit.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal 3-Stage Closing Timeline */}
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {timelineStages.map((stage) => (
          <div key={stage.step} className="relative flex flex-col">
            <div className="flex items-center gap-2 text-xs">
              <CalendarClock
                className={`h-3.5 w-3.5 shrink-0 ${
                  stage.active ? 'text-[#C9A24D]' : 'text-[#949AA8]'
                }`}
                aria-hidden="true"
              />
              <span className={stage.active ? 'font-medium text-[#C9A24D]' : 'text-[#949AA8]'}>
                {stage.step}
              </span>
            </div>
            <h4 className="mt-2 font-display text-sm font-semibold text-[#ECEEF2]">
              {stage.title}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#A1A7B5]">{stage.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
