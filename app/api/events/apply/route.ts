import { randomUUID } from "node:crypto";
import { z } from "zod";
import { applicationSchema } from "@/lib/event-application";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = applicationSchema.safeParse(body);

  if (!result.success) {
    const { fieldErrors } = z.flattenError(result.error);

    return Response.json(
      {
        ok: false,
        error: {
          code: "VALIDATION_ERROR",
          fields: {
            email: fieldErrors.email?.[0],
            consent: fieldErrors.consent?.[0],
          },
        },
      },
      { status: 400 },
    );
  }

  const { email } = result.data;

  try {
    return Response.json({
      ok: true,
      data: {
        applicationId: randomUUID(),
        email,
        simulated: true,
      },
    });
  } catch {
    return Response.json(
      {
        ok: false,
        error: { code: "EMAIL_SEND_ERROR" },
      },
      { status: 502 },
    );
  }
}
