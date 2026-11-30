import { z } from "zod";
import { type EventApplication, successSchema } from "@/lib/event-application";

const validationFailureSchema = z.object({
  ok: z.literal(false),
  error: z.object({
    code: z.literal("VALIDATION_ERROR"),
    fields: z
      .object({
        email: z.string().optional(),
        consent: z.string().optional(),
      })
      .optional(),
  }),
});

export async function applyEvent(values: EventApplication) {
  const response = await fetch("/api/events/apply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const body: unknown = await response.json();

  if (response.ok) return successSchema.parse(body);

  if (response.status === 400) {
    return validationFailureSchema.parse(body);
  }

  throw new Error("이벤트 신청 요청 실패");
}
