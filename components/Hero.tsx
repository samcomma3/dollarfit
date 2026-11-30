"use client";

import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { CampaignConfig } from "@/lib/campaigns";

interface HeroProps {
  campaign: CampaignConfig;
  onCtaClick: () => void;
}

export default function Hero({ campaign, onCtaClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-5 pb-14 pt-6 text-white sm:pb-20 sm:pt-8">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-amber-300">
          <ShieldCheck className="h-4 w-4 text-amber-400" />
          <span>{campaign.badge}</span>
        </div>

        <h1 className="mt-5 whitespace-pre-line text-3xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-5xl">
          {campaign.headline}
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-lg">
          {campaign.subheadline}
        </p>

        <div className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
            <p className="text-[11px] font-semibold text-slate-400">통화 분산</p>
            <p className="mt-1 text-sm font-extrabold text-white sm:text-base">달러 자산 비중</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
            <p className="text-[11px] font-semibold text-slate-400">세후 효율</p>
            <p className="mt-1 text-sm font-extrabold text-white sm:text-base">비과세 요건 점검</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 sm:p-4">
            <p className="text-[11px] font-semibold text-slate-400">현금흐름</p>
            <p className="mt-1 text-sm font-extrabold text-white sm:text-base">1:1 재무컨설팅</p>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-6 py-4 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300 active:scale-[0.99] sm:w-auto sm:px-8"
          >
            <span>{campaign.ctaText}</span>
            <ArrowUpRight className="h-5 w-5" />
          </button>
          <p className="mt-2.5 text-[11px] text-slate-400">
            * 환율 변동에 따른 원화 환산 손실 및 중도 해지 시 원금 손실이 발생할 수 있습니다.
          </p>
        </div>
      </div>
    </section>
  );
}