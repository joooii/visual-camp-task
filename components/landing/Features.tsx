import Image from "next/image";
import { ScrollReveal } from "@/components/common/ScrollReveal";

const features = [
  {
    title: "학습 모드 선택",
    body: "AI와 한 문단씩 읽거나, 실전처럼 지문 전체를 읽고 문제를 풀어요.",
    image: "feature-learn-modes",
    alt: "소크라테스 AI 학습과 기출 문제 학습 선택 화면",
    width: 1179,
    height: 618,
    tone: "from-[#F6F2FC] to-[#E1D5F7]",
    imageStyle: "w-full",
  },
  {
    title: "맞춤 지문 탐색",
    body: "분야, 학년, 출처별로 나에게 맞는 지문을 찾아 공부해요.",
    image: "feature-explore",
    alt: "분야와 학년, 출처별 지문 탐색 화면",
    width: 1178,
    height: 1312,
    tone: "from-[#F6F2FC] to-[#E4DAF8]",
    imageStyle: "max-h-full w-auto max-w-full",
  },
  {
    title: "학습 기록과 성장",
    body: "매일의 학습으로 나무를 키우고, 모은 씨앗으로 나만의 공간을 꾸며요.",
    image: "feature-forest",
    alt: "학습량에 따라 성장하는 나무",
    width: 1100,
    height: 803,
    tone: "from-[#F4F9EF] to-[#E0EFD8]",
    imageStyle: "absolute top-4 left-4 w-[calc(100%-2rem)]",
    subImage: {
      image: "feature-shop",
      alt: "씨앗으로 구매할 수 있는 상점 아이템",
      width: 1089,
      height: 969,
      className: "absolute right-4 bottom-4 w-[48%]",
    },
  },
  {
    title: "함께하는 학습",
    body: "친구와 함께 퀘스트에 도전하고, 학습량 랭킹을 확인해요.",
    image: "feature-ranking",
    alt: "친구들과 비교하는 학습량 랭킹",
    width: 1116,
    height: 981,
    tone: "from-[#F6F2FC] to-[#E1D5F7]",
    imageStyle: "absolute top-3 left-3 w-[56%]",
    subImage: {
      image: "feature-group-quest",
      alt: "그룹별 주간 학습 퀘스트",
      width: 1104,
      height: 985,
      className: "absolute right-3 bottom-2.5 w-[72%]",
    },
  },
];

export function Features() {
  return (
    <section id="features" className="section-space">
      <div className="wrap">
        <ScrollReveal>
          <p className="kicker">주요 기능</p>
          <h2>천지문에서는 이렇게 공부해요</h2>
        </ScrollReveal>

        <div className="mt-9 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {features.map((item) => (
            <ScrollReveal key={item.image} className="min-w-0">
              <div
                className={`relative flex aspect-[1.15] items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br p-4 lg:aspect-auto lg:h-60 ${item.tone}`}
              >
                <Image
                  src={`/images/${item.image}.webp`}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 90vw"
                  className={`h-auto rounded-lg shadow-md shadow-black/15 ${item.imageStyle}`}
                  alt={item.alt}
                />

                {item.subImage && (
                  <Image
                    src={`/images/${item.subImage.image}.webp`}
                    width={item.subImage.width}
                    height={item.subImage.height}
                    sizes="(min-width: 1024px) 240px, 50vw"
                    quality={90}
                    className={`h-auto rounded-lg shadow-md shadow-black/15 ${item.subImage.className}`}
                    alt={item.subImage.alt}
                  />
                )}
              </div>

              <div className="mt-5">
                <h3 className="text-lg">{item.title}</h3>
                <p className="sub mt-2 text-sm leading-relaxed">{item.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
