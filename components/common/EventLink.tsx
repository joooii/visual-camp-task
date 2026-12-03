"use client";

import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";

function scrollToEvent(event: MouseEvent<HTMLAnchorElement>) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const section = document.getElementById("event");
  if (!section) return;

  event.preventDefault();
  section.focus({ preventScroll: true });
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  section.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
}

export function EventLink() {
  return (
    <a
      className="button max-sm:min-h-12 max-sm:gap-2 max-sm:px-[15px]"
      href="#event"
      onClick={scrollToEvent}
    >
      읽기 습관 진단 체험 신청하기 <ArrowRight size={20} strokeWidth={1.7} aria-hidden="true" />
    </a>
  );
}
