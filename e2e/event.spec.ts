import { expect, test } from "@playwright/test";

test("히어로 CTA에서 상세 학습 리포트 신청을 완료한다", async ({ page }) => {
  await page.goto("/");
  const initialUrl = page.url();
  await page
    .locator("#hero")
    .getByRole("link", { name: "읽기 습관 진단 체험 신청하기" })
    .click();
  await expect(page.locator("#event")).toBeFocused();
  await expect(page.locator("#event")).toBeInViewport();
  await expect(page).toHaveURL(initialUrl);
  const event = page.locator("#event");
  const email = "student@example.com";
  await event.getByRole("textbox", { name: /이메일/ }).fill(email);
  await event.getByRole("checkbox", { name: /개인정보 안내/ }).check();
  await event.getByRole("button", { name: "상세 리포트 받아보기" }).click();

  const completion = event.getByRole("status");
  await expect(
    completion.getByRole("heading", { name: "리포트 신청이 완료됐어요!" }),
  ).toBeVisible();
  await expect(completion.getByText(email)).toBeVisible();
  await expect(
    completion.getByText(
      "신청하신 학습 리포트의 발송을 요청했어요. 메일함을 확인해 주세요.",
    ),
  ).toBeVisible();
  await expect(
    completion.getByRole("link", { name: "Google Play" }),
  ).toBeVisible();
  await expect(
    completion.getByRole("link", { name: "App Store" }),
  ).toBeVisible();
});

test("이점, 예시 결과, 멤버십, FAQ를 한 페이지에서 확인한다", async ({
  page,
}) => {
  await page.goto("/");
  const initialUrl = page.url();
  await expect(page.locator("#benefits img")).toHaveCount(3);
  await expect(
    page.locator("#features").getByRole("heading", { level: 3 }),
  ).toHaveCount(4);
  await expect(page.locator("#result")).toContainText("문단별 시선 체류 비중");
  await expect(
    page.locator("#membership").getByRole("heading", { name: "연간 베이직" }),
  ).toBeVisible();
  await expect(page.locator("header nav a")).toHaveCount(2);
  await expect(page.locator("footer nav a")).toHaveCount(2);
  await expect(
    page
      .locator("#faq")
      .getByText("Q. 천지문은 어떤 서비스인가요?", { exact: true }),
  ).toBeVisible();
  await page.locator("#result").getByRole("link").press("Enter");
  await expect(page.locator("#event")).toBeFocused();
  await expect(page.locator("#event")).toBeInViewport();
  await expect(page).toHaveURL(initialUrl);
});
