import { appStoreUrl } from "@/lib/store-url";
import { ScrollReveal } from "@/components/common/ScrollReveal";

const plans = [
  {
    name: "연간 베이직",
    period: "연",
    price: "79,000",
    trial: "7일",
    description: "한 해 동안 꾸준히 기출 지문을 읽고 싶다면",
  },
  {
    name: "월간 베이직",
    period: "월",
    price: "9,900",
    trial: "3일",
    description: "한 달 단위로 학습을 이어가고 싶다면",
  },
];

export function Membership() {
  return (
    <section id="membership" className="section-space">
      <div className="wrap">
        <ScrollReveal>
          <p className="kicker">천지문 베이직</p>
          <h2>내 학습 기간에 맞는 멤버십</h2>
          <p className="sub">매일 더 많은 추천 지문을 제한 없이 풀어보세요.</p>
        </ScrollReveal>

        <ScrollReveal className="mx-auto mt-9 max-w-204">
          <div className="grid gap-4 sm:grid-cols-2">
            {plans.map((plan, index) => (
              <div
                key={plan.period}
                className="flex min-h-80 flex-col rounded-2xl border border-primary/25 bg-white p-5 sm:min-h-88 sm:p-7"
              >
                <h3>{plan.name}</h3>
                <p className="sub mt-2 text-sm">{plan.description}</p>

                <div className="mt-auto pt-5 text-right">
                  <div className="mb-4 border-t border-line" />
                  <p className="text-sm font-semibold text-primary">
                    {plan.trial} 무료 체험 후
                  </p>
                  <p className="mt-1 text-3xl font-bold">
                    {plan.price}원{" "}
                    <span className="text-base font-medium text-muted">
                      / {plan.period}
                    </span>
                  </p>
                </div>

                <a
                  href={appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 w-full ${
                    index === 0
                      ? "button"
                      : "flex min-h-12 items-center justify-center rounded-xl border border-primary/40 bg-white font-semibold text-primary transition-colors hover:bg-primary/5"
                  }`}
                >
                  {plan.name} 시작하기
                </a>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
