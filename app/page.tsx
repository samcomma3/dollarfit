"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getCampaignConfig } from "@/lib/campaigns";
import { trackMetaPageView } from "@/lib/tracking";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import LeadForm from "@/components/LeadForm";
import FloatingCTA from "@/components/FloatingCTA";
import SuccessView from "@/components/SuccessView";

const AGE_FILTERS = [
  { key: "default", label: "전체", href: "/" },
  { key: "30s", label: "30대", href: "/?type=30s" },
  { key: "40s", label: "40대", href: "/?type=40s" },
  { key: "50s", label: "50대", href: "/?type=50s" },
  { key: "60s", label: "60대", href: "/?type=60s" },
];

function LandingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const typeParam = searchParams.get("type");
  const campaign = useMemo(() => getCampaignConfig(typeParam), [typeParam]);

  const [submittedInfo, setSubmittedInfo] = useState<{ name: string; phone: string } | null>(null);
  const formRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    trackMetaPageView(process.env.NEXT_PUBLIC_META_PIXEL_ID);
  }, []);

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (submittedInfo) {
    return (
      <SuccessView
        name={submittedInfo.name}
        phone={submittedInfo.phone}
        onReset={() => setSubmittedInfo(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/95 px-5 py-3.5 text-white backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <a href="/" className="text-xl font-black tracking-tight text-white">
              DollarFit<span className="text-amber-400">.</span>
            </a>
            <span className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
              재무·연금설계
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToForm}
            className="rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300 sm:text-sm"
          >
            무료 진단 신청
          </button>
        </div>
      </header>

      <div className="bg-slate-950 px-5 pt-4 text-white">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold text-slate-400">맞춤 보기:</span>
          {AGE_FILTERS.map((item) => {
            const isActive = campaign.key === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => router.push(item.href)}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition ${
                  isActive
                    ? "bg-amber-400 text-slate-950"
                    : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <Hero campaign={campaign} onCtaClick={scrollToForm} />
      <Benefits />
      <LeadForm
        ref={formRef}
        campaign={campaign}
        onSuccess={(name, phone) => {
          setSubmittedInfo({ name, phone });
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      <footer className="border-t border-slate-200 bg-slate-950 px-5 py-10 text-xs leading-relaxed text-slate-400">
        <div className="mx-auto max-w-3xl space-y-2">
          <p className="font-bold text-slate-200">DollarFit | 달러연금 · 1:1 개인 재무컨설팅 안내</p>
          <p>
- 본 페이지는 달러 기반 연금·저축성 상품 및 1:1 개인 재무컨설팅 안내를 목적으로 제작되었습니다.
          </p>
          <p>
- 외화(USD) 상품은 환율 변동에 따라 원화 환산 시 원금 손실이 발생할 수 있으며, 중도 해지 시 해약환급금이 납입 원금보다 적을 수 있습니다.
          </p>
          <p>
- 세제 혜택 및 비과세 적용 여부는 관련 세법 요건 충족 여부에 따라 달라지며, 가입 전 상품설명서와 약관을 반드시 확인하시기 바랍니다.
          </p>
        </div>
      </footer>

      <FloatingCTA ctaLabel={campaign.ctaText} targetRef={formRef} onCtaClick={scrollToForm} />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950" />}>
      <LandingContent />
    </Suspense>
  );
}