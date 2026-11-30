"use client";

import { RefObject, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface FloatingCTAProps {
  ctaLabel?: string;
  targetRef?: RefObject<HTMLElement | null>;
  onCtaClick: () => void;
}

export default function FloatingCTA({
  ctaLabel = "내 맞춤 달러 플랜 무료 진단하기",
  targetRef,
  onCtaClick,
}: FloatingCTAProps) {
  const [hiddenByForm, setHiddenByForm] = useState(false);

  useEffect(() => {
    const el = targetRef?.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = entries.some((entry) => entry.isIntersecting);
        setHiddenByForm(isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [targetRef]);

  if (hiddenByForm) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/95 px-4 py-3 shadow-2xl backdrop-blur">
      <div className="mx-auto max-w-3xl">
        <button
          type="button"
          onClick={onCtaClick}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:bg-amber-300 active:scale-[0.99] sm:text-base"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight className="h-5 w-5 shrink-0" />
        </button>
      </div>
    </div>
  );
}