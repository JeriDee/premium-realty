"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import Container from "@/components/ui/Container";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 1200, suffix: "+", label: "Properties Listed" },
  { value: 850, suffix: "+", label: "Units Delivered" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 15, suffix: "+", label: "Years of Excellence" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 sm:py-24">
      {/* Decorative vertical hairlines */}
      <div aria-hidden className="absolute inset-0 hidden grid-cols-4 lg:grid">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={i === 0 ? "" : "border-l border-white/8"}
          />
        ))}
      </div>

      <Container className="relative">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-5xl font-semibold text-gold-light sm:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/60">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
