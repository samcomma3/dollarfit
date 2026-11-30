"use client";

import { ArrowDownRight, ShieldCheck } from "lucide-react";
import { CampaignConfig, CampaignType } from "@/lib/campaigns";

interface HeroProps {
  campaign: CampaignConfig;
  onSelectType: (type: CampaignType) => void;
  onScrollToForm: () => void;
}

const QUICK_TABS: { key: CampaignType; label: string }[] = [
  { key: "default", label: "전체" },
  { key: "30s", label: "30대" },
  { key: "40s", label: "40대" },
  { key: "50s", label: "50대" },
  { key: "60s", label: "60대" },
];

export default function Hero({ campaign, onSelectType, onScrollToForm }: HeroProps) {
  return (
    <header className="relative overflow-hidden bg-slate-950 text-white">
      {/* 상단 고정 네비게이션 */}
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="text-lg font-extrabold tracking-tight text-white">
            Dollar<span className="text-amber-400">Fit.</span>
          </span>
          <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-300">
            재무·연금설계
          </span>
        </div>
        <button
          type="button"
          onClick={onScrollToForm}
          className="rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300 active:scale-95"
        >
          무료 진단 신청
        </button>
      </div>

      {/* 본문 히어로 */}
      <div className="mx-auto max-w-5xl px-5 pt-8 pb-12 md:py-16">
        {/* 연령별 빠른 전환 체험 바 (URL ?type= 연동) */}
        <div className="mb-6 flex items-center gap-1.5 overflow-x-auto pb-1">
          <span className="mr-1 shrink-0 text-[11px] text-slate-400">맞춤 보기:</span>
          {QUICK_TABS.map((tab) => {
            const active = campaign.key === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSelectType(tab.key)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "bg-amber-400 text-slate-950"
                    : "bg-white/10 text-slate-300 hover:bg-white/20"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-amber-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          {campaign.badge}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          {campaign.headlineLines.map((line, idx) => (
            <span key={idx} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {campaign.subheadline}
        </p>

        {/* 핵심 키워드 뱃지 */}
        <div className="mt-6 grid grid-cols-3 gap-2 max-w-md">
          <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-center">
            <p className="text-[11px] text-slate-400">통화 분산</p>
            <p className="mt-0.5 text-xs font-bold text-white">달러 자산 비중</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-center">
            <p className="text-[11px] text-slate-400">세후 효율</p>
            <p className="mt-0.5 text-xs font-bold text-white">비과세 요건 점검</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-center">
            <p className="text-[11px] text-slate-400">현금흐름</p>
            <p className="mt-0.5 text-xs font-bold text-white">1:1 재무컨설팅</p>
          </div>
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={onScrollToForm}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-amber-400 px-6 py-4 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 active:scale-[0.99]"
          >
            {campaign.ctaText}
            <ArrowDownRight className="h-5 w-5" />
          </button>
          <p className="mt-2.5 text-[11px] text-slate-400">
            * 환율 변동에 따른 원화 환산 손실 및 중도 해지 시 원금 손실이 발생할 수 있습니다.
          </p>
        </div>
      </div>
    </header>
  );
}