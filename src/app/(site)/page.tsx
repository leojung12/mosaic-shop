import Link from "next/link";
import { ViewTransition } from "react";
import { BRAND_VT } from "@/lib/motion";
import Footer from "@/components/Footer";
import HeroSlides from "@/components/home/HeroSlides";
import HomeTheme from "@/components/home/HomeTheme";
import { ClubWordmark } from "@/components/Logo";
import { CATEGORIES } from "@/config/categories";
import { BRAND_NAME } from "@/config/site";

// 시작 화면: 화면 전체에 메탈 사진이 넘어감 → 가운데 큰 흰색 필기체 Molt 로고 + 소개 → 아래 카테고리.
// 이 화면에서만 헤더·footer 글자가 흰색 (HomeTheme 가 <html data-home> 을 켠다 → globals.css)
export default function HomePage() {
  return (
    <div className="relative flex h-svh min-h-[560px] flex-col overflow-hidden text-white">
      <HomeTheme />
      <HeroSlides />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-5 pt-16 md:gap-8">
        <h1 className="w-[60vw] md:w-[min(44vw,760px,90svh)]">
          {/* 다른 화면으로 가면 이 로고가 왼쪽 위 작은 로고 자리로 날아간다 (HeaderBrand 와 같은 전환 이름) */}
          <ViewTransition name={BRAND_VT} share="morph" default="none">
            <ClubWordmark className="block w-full text-white drop-shadow-[0_1px_12px_rgba(0,0,0,0.25)]" />
          </ViewTransition>
        </h1>
      </div>
      <nav aria-label="Categories" className="relative z-10 px-5 pb-4 md:pb-6">
        <p className="label mx-auto mb-5 max-w-[440px] text-center leading-[1.8] text-white/85">
          {BRAND_NAME}. Metal only.
          <br />
          Rings, ear cuffs and keyrings, selected in Seoul.
        </p>
        <ul className="label flex flex-wrap items-baseline justify-center gap-x-5 gap-y-1.5 md:gap-x-7">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/shop/${c.slug}`} className="hover-line text-white/80 hover:text-white">
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="relative z-10">
        <Footer compact />
      </div>
    </div>
  );
}
