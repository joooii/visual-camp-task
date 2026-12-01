import { randomUUID } from "node:crypto";
import { z } from "zod";
import { applicationSchema } from "@/lib/event-application";

export async function POST(request: Request) {
  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return Response.json(
      {
        ok: false,
        error: {
          code: "UNSUPPORTED_MEDIA_TYPE",
          message: "JSON 형식으로 요청해 주세요.",
        },
      },
      { status: 415 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      {
        ok: false,
        error: { code: "INVALID_JSON", message: "JSON 내용을 확인해 주세요." },
      },
      { status: 400 },
    );
  }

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
        error: {
          code: "INTERNAL_ERROR",
          message: "신청을 처리하지 못했습니다. 다시 시도해 주세요.",
        },
      },
      { status: 500 },
    );
  }
}
