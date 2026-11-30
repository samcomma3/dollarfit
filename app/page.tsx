"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Hero from "@/components/Hero";
import DiagnosisCheck from "@/components/DiagnosisCheck";
import Benefits from "@/components/Benefits";
import LeadForm from "@/components/LeadForm";
import FloatingCTA from "@/components/FloatingCTA";
import SuccessView from "@/components/SuccessView";
import { CampaignType, getCampaignConfig } from "@/lib/campaigns";

function LandingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const typeParam = searchParams.get("type");

  const campaign = useMemo(() => getCampaignConfig(typeParam), [typeParam]);

  const [selectedDiagnosis, setSelectedDiagnosis] = useState<string[]>([]);
  const [submittedUser, setSubmittedUser] = useState<{ name: string; phone: string } | null>(null);

  const formRef = useRef<HTMLElement | null>(null);

  // URL ?type= 변경 시 진단 체크 상태 초기화
  useEffect(() => {
    setSelectedDiagnosis([]);
  }, [campaign.key]);

  function handleSelectType(nextType: CampaignType) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextType === "default") {
      params.delete("type");
    } else {
      params.set("type", nextType);
    }
    const query = params.toString();
    router.replace(query ? `/?${query}` : "/", { scroll: false });
  }

  function handleToggleDiagnosis(id: string) {
    setSelectedDiagnosis((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleScrollToForm() {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (submittedUser) {
    return (
      <SuccessView
        name={submittedUser.name}
        phone={submittedUser.phone}
        onReset={() => {
          setSubmittedUser(null);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-0">
      <Hero
        campaign={campaign}
        onSelectType={handleSelectType}
        onScrollToForm={handleScrollToForm}
      />

      <DiagnosisCheck
        items={campaign.diagnosisItems}
        selectedIds={selectedDiagnosis}
        onToggle={handleToggleDiagnosis}
        onScrollToForm={handleScrollToForm}
      />

      <Benefits />

      <LeadForm
        key={campaign.key}
        ref={formRef}
        campaign={campaign}
        selectedDiagnosis={selectedDiagnosis}
        onSuccess={(name, phone) => {
          setSubmittedUser({ name, phone });
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* 푸터 및 필수 유의사항 */}
      <footer className="border-t border-slate-200 bg-slate-950 px-5 py-10 text-xs leading-relaxed text-slate-400">
        <div className="mx-auto max-w-5xl space-y-2">
          <p className="font-bold text-slate-200">DollarFit 자산·연금 재무컨설팅 안내</p>
          <p>
            • 본 페이지는 달러 자산 배분 및 연금 설계 재무컨설팅 안내를 목적으로 제작되었으며, 특정 상품의 청약을 권유하기 전 충분한 설명을 제공합니다.
          </p>
          <p>
            • 외화(달러) 기반 금융·보험 상품은 환율 변동에 따라 원화 환산 가치 및 수령액이 변동될 수 있으며, 중도 해지 시 해약환급금이 납입 원금보다 적거나 없을 수 있습니다.
          </p>
          <p>
            • 세법상 비과세 혜택은 관련 법령에서 정한 요건(유지 기간, 납입 한도 등)을 충족하는 경우에 한해 적용됩니다.
          </p>
          <p className="pt-2 text-slate-500">
            상호명: (사업자명 입력) | 대표자: (대표자명) | 등록번호: (사업자/대리점 등록번호) | 문의: (대표연락처)
          </p>
        </div>
      </footer>

      <FloatingCTA
        targetRef={formRef}
        label={campaign.ctaText}
        onClick={handleScrollToForm}
      />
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