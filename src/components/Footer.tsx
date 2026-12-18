import Link from "next/link";
import { BUSINESS, isTBD } from "@/config/business";
import { BRAND_NAME, UI } from "@/config/site";

// 사업자 정보 한 줄 + 안내·약관·개인정보 링크 (2026-12-18: 위의 도장·링크 칸은 뺐다).
// compact: 모바일 홈 마지막 장처럼 자리가 좁은 곳에서는 한 줄만.
export default function Footer({ compact = false }: { compact?: boolean }) {
  const items = [
    isTBD(BUSINESS.companyName) ? `© ${BRAND_NAME}` : BUSINESS.companyName,
    `CEO ${BUSINESS.ceo}`,
    `Business Reg. No. ${BUSINESS.bizNumber}`,
    `Mail-order Reg. No. ${BUSINESS.mailOrderNumber}`,
  ];
  const line = (
    <div className="label flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[10px] text-muted md:justify-start">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-2">
          {t}
          <span aria-hidden>·</span>
        </span>
      ))}
      <Link href="/info" className="label hover:opacity-60">
        {UI.info}
      </Link>
      {/* 약관·개인정보처리방침은 법적으로 늘 보여야 해서 이 줄에 둔다 */}
      <span aria-hidden>·</span>
      <Link href="/terms" className="label hover:opacity-60">
        Terms
      </Link>
      <span aria-hidden>·</span>
      <Link href="/privacy" className="label hover:opacity-60">
        Privacy
      </Link>
    </div>
  );

  if (compact) {
    return (
     <footer className="relative z-10 px-5 pt-4 pb-[calc(20px+env(safe-area-inset-bottom))]">
         {line}
     </footer>
    );
  }

  return (
   <footer className="site-footer mt-24 border-t border-current/15 pt-6 pb-[calc(24px+env(safe-area-inset-bottom))] md:mt-32">
      <div className="px-5 md:px-8">
        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
          {line}
          <p className="label text-muted">Metal goods · Est. 2026</p>
        </div>
      </div>
    </footer>
  );
}
