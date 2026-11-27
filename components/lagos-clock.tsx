"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: site.timeZone,
});

/** "LAGOS: 18:49:10" — live showroom time. Renders a placeholder until mounted. */
export function LagosClock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className={`label ${className}`}>
      Lagos: <span className="font-mono font-normal tabular-nums">{time ?? "--:--:--"}</span>
    </p>
  );
}
