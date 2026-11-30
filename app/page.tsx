"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getCampaignConfig } from "@/lib/campaigns";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import LeadForm from "@/components/LeadForm";
import FloatingCTA from "@/components/FloatingCTA";
import SuccessView from "@/components/SuccessView";

function LandingContent() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const campaign = useMemo(() => getCampaignConfig(typeParam), [typeParam]);

  const [submittedInfo, setSubmittedInfo] = useState<{ name: string; phone: string } | null>(null);
  const formRef = useRef<HTMLElement | null>(null);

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
    <div className="min-h-screen bg-white pb-20 text-slate-900 sm:pb-0">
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
          <p className="font-bold text-slate-200">DollarFit | 달러연금 · 개인 재무컨설팅 안내</p>
          <p>
            • 본 페이지는 달러 기반 연금·저축성 상품 및 개인 재무 설계에 대한 무료 상담 안내를 목적으로 제작되었습니다.
          </p>
          <p>
            • 외화(USD) 상품은 환율 변동에 따라 원화 환산 시 원금 손실이 발생할 수 있으며, 중도 해지 시 해약환급금이 납입 원금보다 적을 수 있습니다.
          </p>
          <p>
            • 세제 혜택 및 비과세 적용 여부는 관련 세법 요건 충족 여부에 따라 달라지며, 가입 전 상품설명서와 약관을 반드시 확인하시기 바랍니다.
          </p>
        </div>
      </footer>

      <FloatingCTA ctaLabel={campaign.ctaText} onCtaClick={scrollToForm} />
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