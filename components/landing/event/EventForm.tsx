"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { applyEvent } from "@/lib/applyEvent";
import {
  type ApplicationResult,
  type EventApplication,
  applicationSchema,
  emailLimit,
} from "@/lib/event-application";
import { Icon } from "@/components/common/Icon";
import { ApplicationSuccess } from "@/components/landing/event/ApplicationSuccess";

export default function EventForm() {
  const [application, setApplication] = useState<ApplicationResult | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      email: "",
      consent: false,
    },
  });

  async function onSubmit(values: EventApplication) {
    try {
      const result = await applyEvent(values);

      if (result.ok) {
        setApplication(result.data);
        return;
      }

      const { code, fields: fieldErrors } = result.error;

      if (code !== "VALIDATION_ERROR") {
        setError("root", {
          message:
            code === "INTERNAL_ERROR"
              ? "지금은 신청을 완료할 수 없어요. 잠시 후 다시 시도해 주세요."
              : "신청 정보를 처리하지 못했어요. 다시 시도해 주세요.",
        });
        return;
      }

      if (fieldErrors?.email) {
        setError("email", { message: fieldErrors.email });
      }

      if (fieldErrors?.consent) {
        setError("consent", { message: fieldErrors.consent });
      }

      if (!fieldErrors?.email && !fieldErrors?.consent) {
        setError("root", {
          message: "입력 내용을 확인한 후 다시 신청해 주세요.",
        });
      }
    } catch {
      setError("root", {
        message: "리포트 신청에 실패했어요. 다시 시도해 주세요.",
      });
    }
  }

  return (
    <div className="rounded-[20px] bg-white p-5 sm:p-8">
      <div role="status">
        {application && (
          <ApplicationSuccess
            email={application.email}
            simulated={application.simulated}
          />
        )}
      </div>

      {!application && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-busy={isSubmitting}
        >
          <h3>상세 학습 리포트 신청</h3>

          <p className="mt-2 mb-5 text-sm text-muted">
            학습 리포트를 받아볼 이메일을 입력해 주세요.
          </p>

          <fieldset
            className="flex min-w-0 flex-col gap-5"
            disabled={isSubmitting}
          >
            <div className="grid gap-2">
              <label className="font-semibold" htmlFor="apply-email">
                이메일 <span className="text-red-500">*</span>
              </label>

              <input
                id="apply-email"
                className="field-control"
                type="email"
                required
                autoComplete="email"
                maxLength={emailLimit}
                placeholder="student@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                {...register("email")}
              />

              {errors.email && (
                <p id="email-error" className="field-error">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="rounded-lg bg-section-tint p-3 text-xs leading-relaxed text-muted">
              이메일은 리포트 발송을 위한 목적으로만 사용하며, 별도의
              데이터베이스에 저장하지 않습니다. 테스트 환경에서는 실제 이메일이
              발송되지 않습니다.
            </div>

            <div className="grid gap-2">
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  required
                  className="size-4 shrink-0 accent-primary"
                  aria-invalid={!!errors.consent}
                  aria-describedby={
                    errors.consent ? "consent-error" : undefined
                  }
                  {...register("consent")}
                />

                <span>
                  개인정보 안내를 확인하고 동의합니다.
                  <span className="ml-1 text-red-500">*</span>
                </span>
              </label>

              {errors.consent && (
                <p id="consent-error" className="field-error">
                  {errors.consent.message}
                </p>
              )}
            </div>
          </fieldset>

          {errors.root && (
            <p role="alert" className="field-error mt-4">
              {errors.root.message}
            </p>
          )}

          <button
            type="submit"
            className="button mt-6 w-full disabled:cursor-wait disabled:bg-[#766c8c]"
            disabled={isSubmitting}
          >
            {isSubmitting ? "신청 중…" : "상세 리포트 받아보기"}
            <Icon name="arrow" />
          </button>
        </form>
      )}
    </div>
  );
}
