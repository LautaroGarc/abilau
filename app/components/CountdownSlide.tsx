"use client";

import { useEffect, useState } from "react";

// 21/06/2026, 00:00 hora Buenos Aires (UTC-3, sin horario de verano)
const START_DATE = new Date("2026-06-21T00:00:00-03:00");

type Elapsed = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getElapsed(): Elapsed {
  const diff = Math.max(0, Date.now() - START_DATE.getTime());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSlide() {
  const [elapsed, setElapsed] = useState<Elapsed>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const update = () => setElapsed(getElapsed());
    const tick = setTimeout(update, 0);
    const id = setInterval(update, 1000);
    return () => {
      clearTimeout(tick);
      clearInterval(id);
    };
  }, []);

  const units = [
    { label: "días", value: elapsed.days },
    { label: "horas", value: elapsed.hours },
    { label: "min", value: elapsed.minutes },
    { label: "seg", value: elapsed.seconds },
  ];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-10 px-6 text-center">
      <h1 className="text-5xl font-light tracking-wide sm:text-7xl">
        Abi <span className="text-white/40">&amp;</span> Lau
      </h1>

      <div className="flex gap-4 sm:gap-8">
        {units.map((u) => (
          <div key={u.label} className="flex flex-col items-center">
            <span className="text-3xl font-semibold tabular-nums sm:text-5xl">
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-widest text-white/50 sm:text-sm">
              {u.label}
            </span>
          </div>
        ))}
      </div>

      <p className="text-xs uppercase tracking-widest text-white/30">
        21/06/2026
      </p>
    </div>
  );
}
