import { BRAND_NAME } from "@/config/site";

// 로고 (2026-11). 이름은 아직 임시라서 로고가 이름에 묶이지 않게 했다.
//  워드마크 — 이름을 Bodoni Moda 굵은 대문자로. config/site.ts 의 BRAND_NAME 만 바꾸면 따라 바뀜
type P = { className?: string; title?: string };

export function Wordmark({ className = "" }: P) {
  return (
    <span className={`font-brand leading-none font-bold tracking-[0.02em] uppercase ${className}`}>{BRAND_NAME}</span>
  );
}

// MOLT 로고 (2026-12-18) — 메뉴·안내 문구와 같은 타자기 글씨(Courier Prime 보통 굵기)에, O 만 반지 모양.
// 이름이 바뀌면 이 글자들도 직접 고쳐야 한다.
// 글자를 SVG 안에 그려서 너비나 높이 하나만 정하면 비율대로 커진다. 색은 글자색(currentColor)을 따라간다.
export function ClubWordmark({ className = "" }: P) {
  return (
    <svg
      viewBox="1 1 234 63"
      role="img"
      aria-label={BRAND_NAME}
      className={`aspect-[234/63] ${className}`}
      fill="currentColor"
    >
      <g fontSize="100" fontFamily="var(--font-courier), monospace">
        <text x="0" y="62">
          M
        </text>
        <text x="120" y="62">
          LT
        </text>
      </g>
      {/* O = 비스듬히 본 반지 (아래쪽 띠가 두껍다). 띠 굵기는 옆 글자 획에 맞춤. 탭 아이콘(app/icon.png)과 같은 모티프 */}
      <path
        fillRule="evenodd"
        d="M62 33a28 30 0 1 1 56 0a28 30 0 1 1 -56 0ZM69 27a21 18 0 1 1 42 0a21 18 0 1 1 -42 0Z"
      />
    </svg>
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
