"use client";

import { useEffect, useRef, useState } from "react";

const shares = [37, 10, 43, 6, 4];

export function ReadingChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = chartRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={chartRef}>
      <h4 className="mb-4 font-semibold">문단별 시선 체류 비중</h4>

      <ul className="space-y-3">
        {shares.map((value, index) => (
          <li key={index} className="flex items-center gap-3 text-sm">
            <span className="shrink-0">{index + 1}문단</span>

            <span
              aria-hidden="true"
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-lavender"
            >
              <span
                className="block h-full origin-left rounded-full bg-primary transition-transform duration-1000 ease-out motion-reduce:transition-none"
                style={{
                  width: `${value}%`,
                  transform: isVisible ? "scaleX(1)" : "scaleX(0)",
                  transitionDelay: `${index * 100}ms`,
                }}
              />
            </span>

            <span className="w-10 text-right font-medium text-primary">
              {value}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
