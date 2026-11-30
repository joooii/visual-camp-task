import { Brand } from "@/components/layout/Brand";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap flex flex-col gap-5 py-9 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col items-start gap-2">
          <Brand />
          <p className="text-sm font-semibold text-muted mt-2">
            천지문 개발사 | (주)비주얼캠프
          </p>
          <address className="flex flex-col gap-1 text-xs not-italic text-muted">
            <p>서울특별시 서초구 동산로 13, 정선빌딩 6층</p>
            <p>대표전화: 070-7945-7799</p>
            <p>팩스: 0303-3447-7798</p>
          </address>
        </div>

        <nav
          aria-label="서비스 정책"
          className="flex flex-wrap items-center gap-x-5 text-sm text-muted"
        >
          <a
            className="py-2 hover:underline"
            href="https://visualcamp.notion.site/3e32facb40e180a08545c909b84f1ba7"
          >
            서비스 이용약관
          </a>
          <a
            className="py-2 hover:underline"
            href="https://visualcamp.notion.site/3e32facb40e180f8b9f6f8342ae96c42"
          >
            개인정보 처리방침
          </a>
        </nav>
      </div>
    </footer>
  );
}
