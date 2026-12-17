"use client";

import { getImageProps } from "next/image";
import { useEffect, useState } from "react";
import { HERO_SLIDES, type HeroSlide } from "@/config/hero-slides";

// 시작 화면 배경: 화면 전체 사진이 4.5초마다 부드럽게 겹쳐 바뀐다. 사진 목록은 config/hero-slides.ts
const DELAY = 4500;

// 화면 비율에 따라 가로/세로 사진을 고른다 (<picture> 아트 디렉션)
function Slide({ slide, priority }: { slide: HeroSlide; priority: boolean }) {
  const common = { alt: "", sizes: "100vw", quality: 90 };
  const { props: wide } = getImageProps({ ...common, src: slide.wide, width: 2560, height: 1440 });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ ...common, src: slide.tall, width: 1440, height: 2560, priority });
  return (
    <picture>
      <source media="(min-aspect-ratio: 1/1)" srcSet={wide.srcSet} />
      <source srcSet={tall} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- 장식 이미지 (alt="" 는 rest 에 들어 있다) */}
      <img {...rest} decoding="async" className="absolute inset-0 h-full w-full object-cover" />
    </picture>
  );
}

export default function HeroSlides() {
  const n = HERO_SLIDES.length;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (n < 2) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % n);
    }, DELAY);
    return () => window.clearInterval(id);
  }, [n]);

  return (
    <>
      <div aria-hidden className="absolute inset-0 bg-[#141414]">
        {HERO_SLIDES.map((s, i) => {
          // 지금 장·다음 장(미리 받기)·방금 장(사라지는 중)만 붙여 메모리 부담을 줄인다
          const near = i === index || i === (index + 1) % n || i === (index + n - 1) % n;
          return (
            <div
              key={s.key}
              className="absolute inset-0 transition-opacity duration-[1200ms] ease-in-out will-change-[opacity]"
              style={{ opacity: i === index ? 1 : 0 }}
            >
              {near && <Slide slide={s} priority={i === 0} />}
            </div>
          );
        })}
        {/* 가운데 로고가 읽히게 전체를 살짝, 메뉴가 있는 위·아래는 조금 더 어둡게 */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black/65 to-transparent" />
      </div>
      <p className="label absolute right-5 bottom-[calc(14px+env(safe-area-inset-bottom))] z-20 tabular-nums text-white/70 md:right-8">
        {index + 1} / {n}
      </p>
    </>
  );
}
