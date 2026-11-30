"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface FloatingCTAProps {
  targetRef: React.RefObject<HTMLElement | null>;
  label: string;
  onClick: () => void;
  hidden?: boolean;
}

export default function FloatingCTA({
  targetRef,
  label,
  onClick,
  hidden = false,
}: FloatingCTAProps) {
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    const el = targetRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFormVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [targetRef]);

  if (hidden || isFormVisible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-md">
      <div className="mx-auto max-w-xl">
        <button
          type="button"
          onClick={onClick}
          className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-slate-950 py-3.5 text-sm font-extrabold text-amber-400 shadow-lg transition hover:bg-slate-900 active:scale-[0.99]"
        >
          <span>{label}</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}