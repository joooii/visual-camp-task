import * as crypto from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/events/apply/route";

vi.mock("node:crypto", { spy: true });

const valid = {
  email: " student@example.com ",
  consent: true,
};

const request = (body: string, type = "application/json; charset=UTF-8") =>
  new Request("http://localhost/api/events/apply", {
    method: "POST",
    headers: { "Content-Type": type },
    body,
  });

describe("POST /api/events/apply", () => {
  // 정상 신청
  it("신청에 성공하면 앞뒤 공백을 제거한 이메일과 모의 신청 결과를 반환한다", async () => {
    const response = await POST(request(JSON.stringify(valid)));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      ok: true,
      data: {
        applicationId: expect.stringMatching(
          /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i,
        ),
        email: "student@example.com",
        simulated: true,
      },
    });
  });

  // 입력값 검증
  it.each([
    ["email", undefined],
    ["email", "bad"],
    ["email", " ".repeat(3)],
    ["email", "a".repeat(250) + "@example.com"],
    ["consent", undefined],
    ["consent", false],
    ["consent", "true"],
  ])(
    "%s 값이 유효하지 않으면 400과 해당 필드 오류를 반환한다 (입력값: %s)",
    async (field, value) => {
      const response = await POST(
        request(JSON.stringify({ ...valid, [String(field)]: value })),
      );
      expect(response.status).toBe(400);
      expect(await response.json()).toEqual({
        ok: false,
        error: {
          code: "VALIDATION_ERROR",
          fields: { [String(field)]: expect.any(String) },
        },
      });
    },
  );

  // 요청 형식 검증
  it.each([
    ["{", "application/json", 400, "INVALID_JSON"],
    ["{}", "text/plain", 415, "UNSUPPORTED_MEDIA_TYPE"],
  ] as const)(
    "요청 본문 %j를 %s 형식으로 보내면 %i와 %s를 반환한다",
    async (body, type, status, code) => {
      const response = await POST(request(body, type));
      expect(response.status).toBe(status);
      expect(await response.json()).toEqual({
        ok: false,
        error: { code, message: expect.any(String) },
      });
    },
  );

  // 서버 내부 오류
  it("신청 ID 생성에 실패하면 내부 오류 내용을 노출하지 않고 500을 반환한다", async () => {
    vi.mocked(crypto.randomUUID).mockImplementationOnce(() => {
      throw new Error("private details");
    });
    const response = await POST(request(JSON.stringify(valid)));
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      ok: false,
      error: {
        code: "INTERNAL_ERROR",
        message: "신청을 처리하지 못했습니다. 다시 시도해 주세요.",
      },
    });
  });
});
