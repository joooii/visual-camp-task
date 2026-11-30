import { EventLink } from "@/components/common/EventLink";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { ReadingChart } from "@/components/landing/learning-result/ReadingChart";
import { CheckCircle, Clock, RotateCcw, Timer } from "lucide-react";

const metrics = [
  {
    name: "읽기 시간",
    value: "30초",
    icon: Clock,
  },
  {
    name: "되돌아 읽기",
    value: "21%",
    icon: RotateCcw,
  },
  {
    name: "맞힌 문항",
    value: "2 / 2",
    icon: CheckCircle,
  },
];

export function LearningResult() {
  return (
    <section id="result" className="section-space">
      <div className="wrap grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
        <ScrollReveal>
          <p className="kicker">학습 결과 예시</p>
          <h2>
            문제를 푸는 것에서
            <br />
            끝나지 않아요.
          </h2>
          <p className="sub mb-6 max-w-md">
            얼마나 오래 읽었는지, 어디를 다시 읽었는지 학습 결과를 통해 나의
            읽기 습관을 돌아보세요. <br />더 자세한 분석은 학습 리포트에서
            확인할 수 있어요.
          </p>
          <EventLink />
        </ScrollReveal>

        <ScrollReveal className="rounded-2xl border border-line bg-white p-5 shadow-md shadow-black/5 sm:p-8">
          <div className="flex items-center justify-between gap-2">
            <h3>한 지문의 학습 결과</h3>
            <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-[#39876E]">
              <CheckCircle size={14} aria-hidden="true" />
              학습 완료
            </span>
          </div>

          <dl className="my-5 grid grid-cols-3 gap-2 sm:gap-3">
            {metrics.map(({ name, value, icon: Icon }) => (
              <div key={name} className="rounded-xl bg-section-tint p-3 sm:p-4">
                <Icon
                  size={20}
                  className="mb-3 text-primary"
                  aria-hidden="true"
                />
                <dt className="text-xs text-muted sm:text-sm">{name}</dt>
                <dd className="mt-1 text-xl font-bold sm:text-2xl">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex items-center gap-2 rounded-xl bg-[#EDF6F3] p-3 text-sm font-medium text-[#39876E]">
            <Timer size={18} aria-hidden="true" />
            제한시간 내 풀이 완료
          </div>

          <div className="my-6 border-t border-line" />

          <ReadingChart />

          <p className="mt-5 text-xs text-muted">
            실제 앱의 학습 결과를 바탕으로 구성한 예시입니다.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
