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
                className="block h-full rounded-full bg-primary transition-[width] duration-1000 ease-out motion-reduce:transition-none"
                style={{
                  width: isVisible ? `${value}%` : "0%",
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

      <div className="my-6 border-t border-line" />

      <h4 className="mb-4 font-semibold">지문과 문제를 읽은 비중</h4>
      <div aria-hidden="true" className="flex h-3 overflow-hidden rounded-full">
        <div
          className={`h-full bg-[#B2DFCD] ${
            isVisible ? "w-[69%] motion-safe:animate-reading-ratio" : "w-1/2"
          }`}
        />
        <div className="h-full flex-1 bg-[#EDB9CF]" />
      </div>
      <div className="mt-2 flex justify-between text-sm font-semibold">
        <span className="text-[#39876E]">지문 69%</span>
        <span className="text-[#B83D71]">문제 31%</span>
      </div>
    </div>
  );
}
