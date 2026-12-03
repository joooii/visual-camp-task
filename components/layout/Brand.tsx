"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import { scrollToTop } from "@/lib/scrollToTop";

function handleBrandClick(event: MouseEvent<HTMLAnchorElement>) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  scrollToTop();
}

export function Brand() {
  return (
    <a
      href="#top"
      onClick={handleBrandClick}
      className="flex shrink-0 items-center gap-2 text-[26px] font-[850] max-sm:gap-1 max-sm:text-[23px] text-primary cursor-pointer hover:opacity-80 transition-opacity duration-200"
    >
      <Image
        src="/images/logo.webp"
        alt=""
        width={36}
        height={38}
        className="h-auto w-9 shrink-0"
      />
      천지문
    </a>
  );
}
