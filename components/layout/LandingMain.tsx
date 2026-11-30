import type { ReactNode } from "react";

interface LandingMainProps {
  children: ReactNode;
}

export function LandingMain({ children }: LandingMainProps) {
  return (
    <main
      id="main"
      className="[&>section]:bg-white [&>section:nth-of-type(odd)]:bg-section-tint"
    >
      {children}
    </main>
  );
}
