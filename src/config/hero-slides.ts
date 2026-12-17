// 시작 화면 슬라이드 사진 (미드저니, 2026-12-17). 여기 줄을 더하거나 빼면 장수·순서가 바뀐다 (파일은 public/home/).
//  wide = 가로 16:9 (PC), tall = 세로 9:16 (휴대폰)
export type HeroSlide = { key: string; alt: string; wide: string; tall: string };

export const HERO_SLIDES: HeroSlide[] = [
  { key: "melt", alt: "A steel ring melting into a pool of chrome", wide: "/home/molt-melt-wide.webp", tall: "/home/molt-melt-tall.webp" },
  { key: "hand", alt: "A hand wearing bold polished steel rings", wide: "/home/molt-hand-wide.webp", tall: "/home/molt-hand-tall.webp" },
  { key: "silver", alt: "Liquid silver folding like silk", wide: "/home/molt-silver-wide.webp", tall: "/home/molt-silver-tall.webp" },
  { key: "ear", alt: "A polished ear cuff and a small hoop", wide: "/home/molt-ear-wide.webp", tall: "/home/molt-ear-tall.webp" },
  { key: "keyring", alt: "A steel carabiner and chain on a black leather bag", wide: "/home/molt-keyring-wide.webp", tall: "/home/molt-keyring-tall.webp" },
];
