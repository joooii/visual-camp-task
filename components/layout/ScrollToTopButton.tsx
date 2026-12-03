"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setIsVisible(window.scrollY > 400);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="페이지 맨 위로 이동"
      className={`fixed right-3 bottom-4 z-40 inline-flex size-11 items-center justify-center rounded-full border border-primary/55 bg-white/80 text-muted shadow-md transition-all duration-200 hover:border-primary hover:bg-white hover:text-ink sm:right-6 sm:bottom-6 ${
        isVisible ? "opacity-100" : "invisible translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp size={20} strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
}
