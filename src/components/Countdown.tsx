import { useEffect, useState } from "react";

interface CountdownProps {
  targetDateISO: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCzechPlural(value: number, one: string, few: string, many: string) {
  if (value === 1) return one;
  if (value >= 2 && value <= 4) return few;
  return many;
}

function calculateTimeLeft(targetTimestamp: number): TimeLeft {
  const diff = Math.max(0, targetTimestamp - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown({ targetDateISO }: CountdownProps) {
  const targetTimestamp = new Date(targetDateISO).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetTimestamp));

    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetTimestamp));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetTimestamp]);

  const items = [
    {
      unit: "days",
      value: timeLeft.days,
      label: getCzechPlural(timeLeft.days, "den", "dny", "dnů"),
    },
    {
      unit: "hours",
      value: timeLeft.hours,
      label: getCzechPlural(timeLeft.hours, "hodina", "hodiny", "hodin"),
    },
    {
      unit: "minutes",
      value: timeLeft.minutes,
      label: getCzechPlural(timeLeft.minutes, "minuta", "minuty", "minut"),
    },
    {
      unit: "seconds",
      value: timeLeft.seconds,
      label: getCzechPlural(timeLeft.seconds, "sekunda", "sekundy", "sekund"),
    },
  ];

  return (
    <section
      aria-label="Odpočet do začátku plesu"
      className="bg-cream px-4 py-10 text-brown sm:py-14"
    >
      <div className="mx-auto flex max-w-2xl items-start justify-center gap-2 sm:gap-5">
        {items.map((item, idx) => (
          <div key={item.unit} className="flex items-start gap-2 sm:gap-5">
            <div className="flex min-w-[3.4rem] flex-col items-center sm:min-w-[4.8rem]">
              <span className="font-serif text-4xl font-normal tabular-nums tracking-tight sm:text-5xl md:text-[3.5rem]">
                {item.value}
              </span>
              <span className="mt-1.5 font-script text-base text-brown/90 sm:text-lg">
                {item.label}
              </span>
            </div>

            {idx < items.length - 1 && (
              <span
                aria-hidden="true"
                className="font-serif text-3xl leading-none text-brown/85 sm:text-5xl"
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
