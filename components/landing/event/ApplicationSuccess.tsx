import { appStoreUrl, googlePlayUrl } from "@/lib/store-url";
import { CheckCircle, SquareArrowUpRightExit } from "lucide-react";

interface ApplicationSuccessProps {
  email: string;
}

export function ApplicationSuccess({ email }: ApplicationSuccessProps) {
  return (
    <div className="text-center">
      <CheckCircle
        size={48}
        className="mx-auto mb-5 text-primary"
        aria-hidden="true"
      />

      <h3>리포트 신청이 완료됐어요!</h3>

      <p className="mt-3 font-semibold wrap-anywhere text-primary">{email}</p>

      <p className="sub mt-2 text-sm">
        신청하신 학습 리포트의 발송을 요청했어요. 메일함을 확인해 주세요.
      </p>

      <div className="my-6 border-t border-line" />

      <h4 className="font-bold">나의 읽기 습관도 궁금하다면?</h4>

      <p className="sub mt-2 text-sm">
        천지문에서 직접 지문을 읽고 나만의 학습 결과를 확인해 보세요.
      </p>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <a href={appStoreUrl} className="button gap-3">
          <SquareArrowUpRightExit
            size={18}
            strokeWidth={2.5}
            aria-hidden="true"
          />
          App Store
        </a>

        <a href={googlePlayUrl} className="button gap-3">
          <SquareArrowUpRightExit
            size={18}
            strokeWidth={2.5}
            aria-hidden="true"
          />
          Google Play
        </a>
      </div>
    </div>
  );
}
