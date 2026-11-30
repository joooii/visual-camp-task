import { z } from "zod";

export const emailLimit = 254;
export const fields = ["email", "consent"] as const;

export const applicationSchema = z.object({
  email: z
    .string({ error: "이메일을 입력해 주세요." })
    .trim()
    .min(1, "이메일을 입력해 주세요.")
    .max(emailLimit, "이메일은 254자 이내로 입력해 주세요.")
    .email("이메일 형식을 확인해 주세요."),

  consent: z
    .boolean({ error: "개인정보 안내 확인 및 동의가 필요합니다." })
    .refine((value) => value, "개인정보 안내 확인 및 동의가 필요합니다."),
});

export const successSchema = z.object({
  ok: z.literal(true),
  data: z.object({
    applicationId: z.uuid(),
    email: z.string(),
    simulated: z.boolean(),
  }),
});

export type EventApplication = z.infer<typeof applicationSchema>;

export interface ApplicationResult {
  applicationId: string;
  email: string;
  simulated: boolean;
}
