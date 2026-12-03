import Image from "next/image";
import { EventLink } from "@/components/common/EventLink";
import { Eye } from "lucide-react";

const paragraphTimes = [
  { paragraph: 1, seconds: 8, widthPercent: 32 },
  { paragraph: 2, seconds: 17, widthPercent: 68 },
  { paragraph: 3, seconds: 4, widthPercent: 18 },
];

export function Hero() {
  return (
    <section id="hero">
      <div className="wrap grid min-h-[calc(100svh-75px)] grid-cols-[1.02fr_1fr] items-center gap-8 py-[42px] max-lg:gap-5 max-sm:min-h-[calc(100svh-63px)] max-sm:justify-center max-md:grid-cols-2 max-sm:flex max-sm:flex-col max-sm:items-stretch max-sm:gap-[26px] max-sm:pt-[38px] max-sm:pb-6">
        <div>
          <p className="kicker flex items-center gap-[9px]">
            <span className="size-2 rounded-full bg-primary" />
            수능 국어 비문학에서 늘 시간이 부족한 수험생에게
          </p>
          <h1 className="mt-5 mb-6 text-[clamp(36px,4vw,60px)] leading-[1.42] font-extrabold max-sm:mt-4 max-sm:mb-5 max-sm:text-[clamp(28px,8.3vw,48px)]">
            정답 너머,
            <br />
            <em className="text-primary not-italic">읽는 습관</em>을 발견하다.
          </h1>
          <p className="sub text-lg leading-[1.7] max-md:text-[16px]">
            어디에 머물고, 어디를 훑었는지 <br />
            천지문에서 시선추적으로 내 읽기 습관을 확인해 보세요.
          </p>
          <div className="mt-[34px] flex max-sm:mt-6">
            <EventLink />
          </div>
        </div>
        <div className="relative isolate h-[460px] overflow-hidden rounded-[30px] bg-[#eae4fa] bg-[radial-gradient(#cfc5e4_0.8px,transparent_0.8px)] bg-size-[14px_14px] max-lg:h-[420px] max-md:h-[360px] max-sm:h-[305px]">
          <div
            className="absolute top-[8%] left-[15%] aspect-square w-[83%] rounded-full bg-[#ded4f6] shadow-[0_0_0_26px_#eee9fa,0_0_0_27px_#d5cbed,0_0_0_56px_#ece7f7,0_0_0_57px_#d8d0eb]"
            aria-hidden="true"
          />
          <div className="absolute top-[26px] left-[46%] w-[214px] rotate-6 rounded-[34px] bg-[#35323f] p-[5px] shadow-[7px_14px_26px_#48366329] max-lg:left-[44%] max-lg:w-[195px] max-md:left-[38%] max-md:w-[166px] max-sm:top-[14px] max-sm:left-[47%] max-sm:w-[157px]">
            <Image
              className="rounded-[29px]"
              src="/images/main.webp"
              width={590}
              height={1279}
              sizes="(min-width: 64rem) 204px, (min-width: 48rem) 185px, (min-width: 40rem) 156px, 147px"
              alt="천지문 홈 화면의 오늘의 지문과 주간 학습 기록"
              loading="eager"
            />
          </div>
          <div className="absolute bottom-[47px] left-[5%] w-[190px] rounded-2xl border border-[#e2dced] bg-white px-[19px] py-[17px] shadow-[0_6px_18px_#46306a12] max-lg:left-[4%] max-lg:w-[159px] max-lg:p-[14px] max-md:bottom-[25px] max-md:w-[138px] max-sm:bottom-[30px] max-sm:left-[7%] max-sm:w-[150px] max-xs:left-[3%]">
            <div className="flex items-center gap-[7px] text-[11px] font-bold text-primary">
              <Eye size={17} strokeWidth={1.7} aria-hidden="true" />
              시선 분석 예시
            </div>
            <strong className="mt-2 mb-[11px] block text-[17px]">
              문단별 체류 시간
            </strong>
            <div>
              {paragraphTimes.map(({ paragraph, seconds, widthPercent }) => (
                <div
                  key={paragraph}
                  className="my-[5px] flex items-center gap-[7px] text-[10px] text-muted"
                >
                  <span>{paragraph}문단</span>
                  <i className="h-[5px] flex-1 rounded bg-lavender">
                    <b
                      className="block h-full rounded bg-[#967ddd]"
                      style={{ width: `${widthPercent}%` }}
                    />
                  </i>
                  <small className="w-[21px] text-right">
                    {seconds}초
                  </small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
