import Image from "next/image";
import { ScrollReveal } from "@/components/common/ScrollReveal";

const benefits = [
  {
    label: "시간 배분",
    title: "오래 머문 문단을 찾아요",
    text: "시간이 부족했다면, 어느 문단에서 오래 멈췄는지 확인해 보세요.",
    image: "report-para",
    width: 1179,
    height: 945,
    tone: "bg-lavender",
    labelColor: "bg-lavender text-primary",
    alt: "문단별 체류 시간과 비율을 표시한 학습 결과",
  },
  {
    label: "읽기 습관",
    title: "빠르게 훑은 흔적을 살펴요",
    text: "시선이 멈춘 횟수와 시간을 보고 다음 지문에서 읽는 속도를 조절해요.",
    image: "report-gaze",
    width: 1179,
    height: 597,
    tone: "bg-[#DDF2E9]",
    labelColor: "bg-[#EDF6F3] text-[#39876E]",
    alt: "시선 고정 시간과 읽기 속도에 대한 피드백",
  },
  {
    label: "근거 찾기",
    title: "정답의 근거를 찾아요",
    text: "문제를 푼 뒤 정답의 근거가 되는 문단을 내가 실제로 읽었는지 확인해 보세요.",
    image: "report-answer",
    width: 1015,
    height: 955,
    tone: "bg-[#F5E8CC]",
    labelColor: "bg-[#F8F4EB] text-[#B28B43]",
    alt: "근거가 있는 문단과 읽음 상태가 표시된 해설",
  },
];

export function ReadingBenefits() {
  return (
    <section id="benefits" className="section-space">
      <ScrollReveal className="wrap">
        <p className="kicker">읽기 분석의 이점</p>
        <h2>한 지문에서 발견하는 세 가지</h2>
      </ScrollReveal>

      <div className="wrap mt-10 flex flex-col gap-20 sm:mt-14 sm:gap-16">
        {benefits.map((item, index) => (
          <ScrollReveal
            key={item.label}
            className="grid items-center gap-6 sm:grid-cols-2 sm:gap-12"
          >
            <div className={index % 2 === 1 ? "sm:order-2" : ""}>
              <p
                className={`inline-block rounded-lg px-3 py-1.5 text-sm font-semibold ${item.labelColor}`}
              >
                {item.label}
              </p>
              <h3 className="mt-4 mb-3 text-2xl">{item.title}</h3>
              <p className="sub max-w-md">{item.text}</p>
            </div>

            <div
              className={`relative flex min-h-56 items-center justify-center px-4 py-6 sm:min-h-72 sm:px-8 ${
                index % 2 === 1 ? "sm:order-1" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className={`absolute inset-8 rounded-full opacity-80 blur-3xl ${item.tone}`}
              />

              <Image
                className="relative h-auto w-full max-w-[400px] rounded-xl shadow-md shadow-black/5"
                src={`/images/${item.image}.webp`}
                width={item.width}
                height={item.height}
                sizes="auto, 400px"
                alt={item.alt}
              />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
