import Link from "next/link";
import { Suspense } from "react";
import AccountLink from "@/components/AccountLink";
import BagButton from "@/components/cart/BagButton";
import HeaderBrand from "@/components/HeaderBrand";
import ClockSlot from "@/components/fx/ClockSlot";
import { UI } from "@/config/site";

// 왼쪽 로고(시작 화면에서는 시계) / 가운데 서울 시계(PC, 시작 화면 밖) / 오른쪽 SHOP · SEARCH(PC) · LOGIN · INFO · BAG
// 시작 화면(html[data-home])에서는 사진 위에 투명하게 얹힌다
export default function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 grid grid-cols-[1fr_auto] items-center gap-3 px-5 pt-[calc(14px+env(safe-area-inset-top))] pb-3.5 md:grid-cols-[1fr_auto_1fr] md:px-8">
      <div className="flex h-6 items-center">
        <HeaderBrand />
        <ClockSlot place="left" />
      </div>
      <div className="hidden md:block">
        <ClockSlot place="center" />
      </div>
      <nav
        aria-label="Main navigation"
        className="label flex items-center justify-end gap-3.5 md:gap-5"
      >
        <Link href="/shop" className="hover-line">
          Shop
        </Link>
        <Link href="/search" className="hover-line hidden sm:inline">
          Search
        </Link>
        <Suspense fallback={<Link href="/login">LOGIN</Link>}>
          <AccountLink />
        </Suspense>
        <Link href="/info" className="hover-line">
          {UI.info}
        </Link>
        <BagButton />
      </nav>
    </header>
  );
}
