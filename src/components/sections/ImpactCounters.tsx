"use client";

import { useEffect, useRef, useState } from "react";
import type { ImpactCountersContent } from "@/core/types";

interface ImpactCountersProps {
  content: ImpactCountersContent;
}

function useCountUp(target: number, isVisible: boolean): number {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let frame: number;
    const duration = 2000;
    const start = performance.now();

    function animate(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(Math.floor(eased * target));
      if (progress < 1) frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [target, isVisible]);

  return count;
}

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(value, visible);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl md:text-5xl font-bold text-white">
        {count}{suffix}
      </p>
      <p className="text-sm text-slate-400 mt-2">{label}</p>
    </div>
  );
}

export function ImpactCounters({ content }: ImpactCountersProps) {
  return (
    <section className="py-16 bg-slate-900 border-y border-slate-800">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {content.items.map((item) => (
            <Counter key={item.label} value={item.value} suffix={item.suffix} label={item.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
