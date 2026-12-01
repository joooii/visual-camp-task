import { z } from "zod";
import { type EventApplication, successSchema } from "@/lib/event-application";

const applicationFailureSchema = z.object({
  ok: z.literal(false),
  error: z.object({
    code: z.enum([
      "VALIDATION_ERROR",
      "INVALID_JSON",
      "UNSUPPORTED_MEDIA_TYPE",
      "INTERNAL_ERROR",
    ]),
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

  return applicationFailureSchema.parse(body);
}
