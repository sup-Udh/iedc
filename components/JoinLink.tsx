"use client";

import Link from "next/link";
import { JOIN_TARGET, scrollToJoin } from "@/lib/joinScroll";

/** A link that glides to the Day 01 after-lunch events; on other pages it navigates there. */
export default function JoinLink({
  className,
  children,
  onNavigate,
  style,
  tabIndex,
}: {
  className?: string;
  children: React.ReactNode;
  onNavigate?: () => void;
  style?: React.CSSProperties;
  tabIndex?: number;
}) {
  return (
    <Link
      href={`/#${JOIN_TARGET}`}
      className={className}
      style={style}
      tabIndex={tabIndex}
      onClick={(e) => {
        onNavigate?.();
        if (scrollToJoin()) e.preventDefault();
      }}
    >
      {children}
    </Link>
  );
}
