// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import EventForm from "@/components/landing/event/EventForm";

afterEach(cleanup);

const emailInput = () => screen.getByLabelText(/이메일/) as HTMLInputElement;
const submitButton = () => screen.getByRole("button") as HTMLButtonElement;

function fillApplicationForm() {
  fireEvent.change(emailInput(), { target: { value: "student@example.com" } });
  fireEvent.click(screen.getByRole("checkbox"));
}

const successResponse = () =>
  Response.json({
    ok: true,
    data: {
      applicationId: "1cc305b9-8257-49d0-a116-bcb77efb5359",
      email: "student@example.com",
      simulated: true,
    },
  });

it("빈 폼을 제출하면 입력 오류를 표시하고 신청 요청을 보내지 않는다", async () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);

  render(<EventForm />);
  fireEvent.click(submitButton());

  await screen.findByText("이메일을 입력해 주세요.");
  expect(emailInput().getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByRole("checkbox").getAttribute("aria-invalid")).toBe(
    "true",
  );
  expect(fetch).not.toHaveBeenCalled();
});

it("신청 중에는 제출 버튼을 비활성화하고 성공하면 완료 화면을 표시한다", async () => {
  // 응답을 잠시 보류해 사용자가 보는 ‘신청 중’ 상태를 확인한다.
  const pendingResponse = Promise.withResolvers<Response>();
  const fetch = vi.fn().mockReturnValue(pendingResponse.promise);
  vi.stubGlobal("fetch", fetch);

  render(<EventForm />);
  fillApplicationForm();
  fireEvent.click(submitButton());

  await waitFor(() => expect(fetch).toHaveBeenCalledOnce());
  expect(submitButton().disabled).toBe(true);
  expect(submitButton().textContent).toContain("신청 중");

  pendingResponse.resolve(successResponse());

  await screen.findByRole("heading", { name: "리포트 신청이 완료됐어요!" });
  expect(screen.getByText("student@example.com")).toBeDefined();
  expect(
    screen.getByRole("link", { name: "Google Play" }).getAttribute("href"),
  ).toContain("play.google.com");
  expect(
    screen.getByRole("link", { name: "App Store" }).getAttribute("href"),
  ).toContain("apps.apple.com");
});

it.each([
  [400, "INVALID_JSON"],
  [415, "UNSUPPORTED_MEDIA_TYPE"],
] as const)(
  "요청 형식 오류 %i (%s)에 재시도 안내를 표시한다",
  async (status, code) => {
    const fetch = vi
      .fn()
      .mockResolvedValue(
        Response.json({ ok: false, error: { code } }, { status }),
      );
    vi.stubGlobal("fetch", fetch);

    render(<EventForm />);
    fillApplicationForm();
    fireEvent.click(submitButton());

    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toBe(
      "신청 정보를 처리하지 못했어요. 다시 시도해 주세요.",
    );
  },
);

it("신청에 실패하면 입력값을 유지하고 같은 내용으로 다시 신청할 수 있다", async () => {
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(
      Response.json(
        { ok: false, error: { code: "INTERNAL_ERROR", message: "오류" } },
        { status: 500 },
      ),
    )
    .mockResolvedValueOnce(successResponse());
  vi.stubGlobal("fetch", fetch);

  render(<EventForm />);
  fillApplicationForm();
  fireEvent.click(submitButton());

  const alert = await screen.findByRole("alert");
  expect(alert.textContent).toBe(
    "지금은 신청을 완료할 수 없어요. 잠시 후 다시 시도해 주세요.",
  );
  expect(emailInput().value).toBe("student@example.com");
  expect((screen.getByRole("checkbox") as HTMLInputElement).checked).toBe(true);

  fireEvent.click(submitButton());

  await screen.findByRole("heading", { name: "리포트 신청이 완료됐어요!" });

  const expectedRequest = expect.objectContaining({
    body: JSON.stringify({ email: "student@example.com", consent: true }),
  });
  expect(fetch).toHaveBeenNthCalledWith(
    1,
    "/api/events/apply",
    expectedRequest,
  );
  expect(fetch).toHaveBeenNthCalledWith(
    2,
    "/api/events/apply",
    expectedRequest,
  );
});
