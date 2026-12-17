// 상품 카테고리. DB products.category 값(slug)과 맞춘다. 순서 = 숍 탭 순서.
// 2026-12-17 메탈 라인업으로 교체 (DB 쪽은 supabase/migrations/20261217000001_metal_categories.sql)
export const CATEGORIES = [
  { slug: "ring", label: "Rings", ko: "링" },
  { slug: "ear", label: "Ear cuffs & Hoops", ko: "이어커프·후프" },
  { slug: "keyring", label: "Keyrings & Charms", ko: "키링·카라비너·백참" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export const categoryOf = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
