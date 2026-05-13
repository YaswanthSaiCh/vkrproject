"use client";

import { useRef, useState, useEffect } from "react";
import CountUp from "react-countup";
import { ArrowUpRight, BarChart2, CalendarDays } from "lucide-react";

const statConfig = [
  {
    key: "highestPackageLPA",
    label: "Highest Package",
    icon: ArrowUpRight,
    suffix: " LPA",
    decimals: 0,
  },
  {
    key: "averageLPA",
    label: "Average Package",
    icon: BarChart2,
    suffix: " LPA",
    decimals: 1,
  },
  {
    key: "placements2024",
    label: "Placements 2024",
    icon: CalendarDays,
    suffix: "",
    decimals: 0,
  },
];

function ScrollTrigger({ children, placeholder }) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.4, rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="min-h-[200px]">
      {isInView ? children : placeholder}
    </div>
  );
}

export function PlacementStats({ stats }) {
  if (!stats) return null;

  const placements2025 = stats.placements2025;

  const placeholder = (
    <div className="space-y-6 opacity-0" aria-hidden="true">
      {placements2025 != null && (
        <p className="text-center text-2xl font-bold md:text-3xl">Total placements in 2025: —</p>
      )}
      <div className="flex flex-wrap justify-center gap-6">
        {statConfig.map(({ key, label }) => {
          if (stats[key] == null) return null;
          return (
            <div key={key} className="flex items-center gap-3 border-b border-border pb-4">
              <span className="text-muted-foreground">—</span>
              <span className="text-sm">{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div>
      <ScrollTrigger placeholder={placeholder}>
        <div className="flex flex-col items-center gap-10">
          {placements2025 != null && (
            <p className="animate-in fade-in duration-700 text-center text-2xl font-bold md:text-3xl">
              Total placements in 2025:{" "}
              <CountUp end={placements2025} duration={2} decimals={0} suffix=" and counting" />
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {statConfig.map(({ key, label, icon: Icon, suffix, decimals }, i) => {
            const value = stats[key];
            if (value == null) return null;

            const delayClass = ["delay-100", "delay-200", "delay-300"][i] ?? "delay-100";

            return (
              <div
                key={key}
                className={`animate-in fade-in duration-500 fill-mode-both ${delayClass} flex items-center gap-4 border-l-4 border-l-primary pl-4 py-2`}
              >
                <div className="flex size-10 shrink-0 items-center justify-center border border-primary/30 bg-primary/5 text-primary">
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{label}</p>
                  <p className="text-xl font-bold md:text-2xl tracking-tight">
                    <CountUp end={value} duration={2} decimals={decimals} suffix={suffix} />
                  </p>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </ScrollTrigger>
    </div>
  );
}
