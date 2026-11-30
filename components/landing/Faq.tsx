import { ScrollReveal } from "@/components/common/ScrollReveal";

const questions = [
  {
    question: "천지문은 어떤 서비스인가요?",
    answer:
      "수능 국어 비문학을 공부하는 수험생을 위한 학습 앱이에요. 기출 지문을 읽고 문제를 풀면, 어느 문단에 오래 머물렀고 어느 부분을 다시 읽었는지 확인할 수 있어요.",
  },
  {
    question: "시선추적을 하려면 별도 장비가 필요한가요?",
    answer:
      "스마트폰이나 태블릿의 전면 카메라를 사용해요. 별도 장비를 준비할 필요 없이 천지문 앱에서 시작할 수 있어요.",
  },
  {
    question: "멤버십을 결제하기 전에 무료로 체험할 수 있나요?",
    answer:
      "천지문 앱의 멤버십 화면에서 이용 가능한 무료 체험을 확인해 보세요. 시작하기 전에 플랜별 체험 기간과 체험 후 구독 금액을 함께 살펴볼 수 있어요.",
  },
  {
    question: "학교나 학원에서 천지문을 이용하려면 어디로 문의하면 되나요?",
    answer:
      "수업 활용이나 단체 도입을 원하시면 비주얼캠프(development@visual.camp)로 문의해 주세요.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="section-space">
      <div className="wrap">
        <ScrollReveal>
          <p className="kicker">FAQ</p>
          <h2>자주 묻는 질문</h2>
        </ScrollReveal>

        <ScrollReveal className="divide-y divide-line border-y border-line">
          {questions.map(({ question, answer }) => (
            <div
              key={question}
              className="grid gap-2 py-7 sm:grid-cols-[2fr_3fr] sm:gap-6"
            >
              <p className="text-base font-semibold">Q. {question}</p>
              <p className="text-[15px] leading-relaxed text-muted">{answer}</p>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
