import { BRAND_NAME } from "@/config/site";

// 로고 (2026-11). 이름은 아직 임시라서 로고가 이름에 묶이지 않게 했다.
//  워드마크 — 이름을 Bodoni Moda 굵은 대문자로. config/site.ts 의 BRAND_NAME 만 바꾸면 따라 바뀜
type P = { className?: string; title?: string };

export function Wordmark({ className = "" }: P) {
  return (
    <span className={`font-brand leading-none font-bold tracking-[0.02em] uppercase ${className}`}>{BRAND_NAME}</span>
  );
}

// MOLT 로고 (public/brand/molt-ring.svg, 2026-12-18) — Inter Tight 미디엄(500) 대문자에, O 만 비스듬히 놓인 반지로 그렸다 (아래쪽 띠가 두껍게 보임).
// SVG 를 마스크로 써서 글자색(currentColor)을 따라간다. 너비나 높이 하나만 정하면 비율은 유지된다.
export function ClubWordmark({ className = "" }: P) {
  return (
    <span
      role="img"
      aria-label={BRAND_NAME}
      className={`inline-block aspect-[5593/1655] bg-current [mask:url(/brand/molt-ring.svg)_center/contain_no-repeat] ${className}`}
    />
  );
}

// 시작 화면 첫 장: 동아리 로고 + 아래 양옆 두 줄 문구 (가운데 가는 세로선)
export function Lockup({ className = "" }: P) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <ClubWordmark className="w-[min(72vw,330px)]" />
      <div className="mt-6 flex items-stretch gap-4 font-mono text-[10.5px] leading-[1.4] tracking-[0.06em] uppercase md:text-[11.5px]">
        <span className="text-right">
          Metal goods
          <br />
          Based in Seoul
        </span>
        <span aria-hidden className="w-px bg-current" />
        <span>
          One piece
          <br />
          at a time
        </span>
      </div>
    </div>
  );
}

export default Wordmark;
