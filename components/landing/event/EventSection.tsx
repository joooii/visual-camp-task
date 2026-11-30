import { ScrollReveal } from "@/components/common/ScrollReveal";
import EventForm from "@/components/landing/event/EventForm";
import { CheckCircle } from "lucide-react";

const reportContents = [
  "문단별 시선 체류 시간",
  "지문과 문제의 읽기 비중",
  "시선 지표 및 학습 피드백",
  "문제별 해설과 정답 근거",
];

export function EventSection() {
  return (
    <section
      id="event"
      className="section-space flex items-center"
      tabIndex={-1}
      aria-labelledby="event-title"
    >
      <div className="wrap split items-center">
        <ScrollReveal>
          <p className="kicker">무료 학습 리포트 이벤트</p>
          <h2 id="event-title">
            천지문의 학습 리포트를
            <br />
            미리 만나보세요
          </h2>
          <p className="sub">
            시선 분석부터 문제별 정답 근거까지, 천지문의 상세 학습 결과 예시를
            이메일로 받아보세요.
          </p>

          <ul className="mt-6 space-y-3">
            {reportContents.map((content) => (
              <li key={content} className="flex items-center gap-2">
                <CheckCircle
                  size={18}
                  className="shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{content}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 text-sm text-muted">
            천지문 앱 이용 문의: development@visual.camp
          </div>
        </ScrollReveal>

        <ScrollReveal className="min-w-0">
          <EventForm />
        </ScrollReveal>
      </div>
    </section>
  );
}
