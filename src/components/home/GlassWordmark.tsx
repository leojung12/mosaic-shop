import { MOLT_PATH, MOLT_VIEWBOX } from "@/components/home/molt-path";

// 시작 화면 가운데 로고 — 리퀴드 글래스 (2026-12-18).
// 글자 모양 안쪽만 뒤 사진을 흐리고 밝게 비추고(backdrop-filter), 그 위에 유리 테두리의 빛 반사와 볼록한 하이라이트를 얹는다.
const [vx, vy, vw, vh] = MOLT_VIEWBOX.split(" ").map(Number);

export default function GlassWordmark({
  className = "",
}: {
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label="MOLT"
      className={`relative block ${className}`}
      style={{ aspectRatio: `${vw} / ${vh}` }}
    >
      {/* 1) 유리 몸통: 글자 안쪽만 뒤 사진을 흐림·채도·밝기 */}
      <span
        aria-hidden
        className="absolute inset-0 bg-white/[0.14] backdrop-blur-[12px] backdrop-brightness-[1.25] backdrop-saturate-[1.7]"
        style={{ clipPath: "url(#molt-glass-clip)" }}
      />
      {/* 2) 빛 반사: 볼록한 면의 하이라이트 + 가장자리 테두리 */}
      <svg
        aria-hidden
        viewBox={MOLT_VIEWBOX}
        className="absolute inset-0 size-full overflow-visible"
      >
        <defs>
          <clipPath id="molt-glass-clip" clipPathUnits="objectBoundingBox">
            <path
              d={MOLT_PATH}
              transform={`scale(${1 / vw} ${1 / vh}) translate(${-vx} ${-vy})`}
            />
          </clipPath>
          <clipPath id="molt-glass-inner">
            <path d={MOLT_PATH} />
          </clipPath>
          {/* 글자 두께를 볼록한 면으로 보고 왼쪽 위에서 빛을 비춘다 */}
          <filter
            id="molt-glass-bevel"
            x="-5%"
            y="-10%"
            width="110%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="46" result="blur" />
            <feSpecularLighting
              in="blur"
              surfaceScale="14"
              specularConstant="1.6"
              specularExponent="18"
              lightingColor="#fff"
              result="spec"
            >
              <feDistantLight azimuth="235" elevation="38" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" />
          </filter>
          <linearGradient id="molt-glass-rim" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.25" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d={MOLT_PATH}
          fill="#fff"
          filter="url(#molt-glass-bevel)"
          opacity="0.55"
          style={{ mixBlendMode: "screen" }}
        />
        {/* 안쪽으로만 그린 얇은 테두리 (clip 으로 바깥 절반은 잘라냄) */}
        <path
          d={MOLT_PATH}
          fill="none"
          stroke="url(#molt-glass-rim)"
          strokeWidth="26"
          clipPath="url(#molt-glass-inner)"
        />
      </svg>
    </span>
  );
}
