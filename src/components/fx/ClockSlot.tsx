"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import Clock from "@/components/fx/Clock";

// 헤더 시계 자리: 시작 화면에서는 왼쪽 위, 다른 화면에서는 가운데.
// 시작 화면 큰 로고가 왼쪽 위로 날아갈 때 시계는 같은 전환(morph)으로 가운데로 옮겨 간다 (같은 이름 site-clock).
export default function ClockSlot({ place }: { place: "left" | "center" }) {
  const isHome = usePathname() === "/";
  if ((place === "left") !== isHome) return null;
  return (
    <ViewTransition name="site-clock" share="morph" default="none">
      <span className="inline-block">
        <Clock />
      </span>
    </ViewTransition>
  );
}
