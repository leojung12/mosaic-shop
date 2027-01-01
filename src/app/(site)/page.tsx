import { ViewTransition } from "react";
import { BRAND_VT } from "@/lib/motion";
import Footer from "@/components/Footer";
import HeroSlides from "@/components/home/HeroSlides";
import HomeTheme from "@/components/home/HomeTheme";
import { ClubWordmark } from "@/components/Logo";

// 시작 화면: 화면 전체에 메탈 사진이 넘어감 → 가운데 흰색 MOLT 로고(아래 문구와 같은 타자기 글씨에 O 는 반지, PC 화면 폭의 약 20%) + 소개 (카테고리 바로가기는 2026-12-18 뺐다 — 숍 맨 위 메뉴로).
// 이 화면에서만 헤더·footer 글자가 흰색 (HomeTheme 가 <html data-home> 을 켠다 → globals.css)
export default function HomePage() {
  return (
    <div className="relative flex h-svh min-h-[560px] flex-col overflow-hidden text-white">
      <HomeTheme />
      <HeroSlides />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-5 px-5 pt-16 md:gap-6">
        <h1 className="w-[52vw] md:w-[min(20vw,320px)]">
          {/* 다른 화면으로 가면 이 로고가 왼쪽 위 작은 로고 자리로 날아간다 (HeaderBrand 와 같은 전환 이름) */}
          <ViewTransition name={BRAND_VT} share="morph" default="none">
            <ClubWordmark className="block w-full text-white" />
          </ViewTransition>
        </h1>
        {/* 슬로건: 로고 바로 아래. 화면 전환 때도 움직이거나 번지지 않게 전환에서 뺀다 (globals.css home-slogan) */}
        <p
          className="label max-w-[440px] text-center leading-[1.8] text-white/85"
          style={{ viewTransitionName: "home-slogan" }}
        >
          Metal only.
          <br />
          Rings, ear cuffs and keyrings, selected in Seoul.
        </p>
      </div>
      <div className="relative z-10">
        <Footer compact />
      </div>
    </div>
  );
}
