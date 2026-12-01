import Image from "next/image";

export function Brand() {
  return (
    <a className="flex shrink-0 items-center gap-2 text-[26px] font-[850] max-sm:gap-1 max-sm:text-[23px] text-primary cursor-pointer hover:opacity-80 transition-opacity duration-200">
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
