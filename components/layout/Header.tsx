import { appStoreUrl, storeUrl } from "@/lib/store-url";
import { Icon } from "@/components/common/Icon";
import { Brand } from "@/components/layout/Brand";

const stores = [
  { name: "App Store", url: appStoreUrl, icon: "appStore" },
  { name: "Google Play", url: storeUrl, icon: "googlePlay" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <div className="wrap flex h-17 items-center justify-between max-sm:h-14.5">
        <Brand />
        <nav aria-label="천지문 앱 설치" className="flex items-center gap-2">
          {stores.map(({ name, url, icon }) => (
            <a
              key={name}
              href={url}
              aria-label={`${name}에서 천지문 설치`}
              title={name}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white transition-colors hover:border-primary active:bg-lavender"
            >
              <Icon name={icon} size={24} />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
