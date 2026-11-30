"use client";

import type { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface ScrollRevealProps {
  as?: "div" | "article";
  children: ReactNode;
  className?: string;
}

export function ScrollReveal({
  as: Tag = "div",
  children,
  className,
}: ScrollRevealProps) {
  const ref = useScrollReveal();
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
