"use client";

import { ArrowRight } from "lucide-react";
import { CampaignConfig } from "@/lib/campaigns";

interface HeroProps {
  campaign: CampaignConfig;
  onCtaClick: () => void;
}

export default function Hero({ campaign, onCtaClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B1221] px-5 pb-12 pt-6 text-white sm:pb-16 sm:pt-8">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-md sm:max-w-lg">
        <header className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="text-xl font-black tracking-tight text-white">
            DollarFit<span className="text-amber-400">.</span>
          </span>
          <span className="text-[11px] font-bold tracking-[0.18em] text-slate-400">
            {campaign.badge}
          </span>
        </header>

        <p className="mt-7 text-sm font-semibold text-amber-300">{campaign.eyebrow}</p>

        <h1 className="mt-2 whitespace-pre-line text-[34px] font-extrabold leading-[1.22] tracking-tight text-white sm:text-[42px]">
          {campaign.headlineTop}{" "}
          <span className="mt-1 block text-amber-400">{campaign.headlineHighlight}</span>
        </h1>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900 to-[#070B14] p-5 shadow-2xl">
          <div className="relative mx-auto flex h-40 max-w-xs items-center justify-center">
            <div className="relative h-28 w-64">
              <div className="absolute inset-x-1 top-3 h-24 rounded-md border border-emerald-900/60 bg-[#9AB09A] shadow-md" />
              <div className="absolute inset-x-0.5 top-1.5 h-24 rounded-md border border-emerald-900/60 bg-[#B3C7B2] shadow-md" />
              <div className="relative flex h-24 w-full items-center justify-between rounded-md border-2 border-[#3E5844] bg-[#C9D8C5] px-4 text-[#1E3324] shadow-lg">
                <div className="flex h-full flex-col justify-between py-2">
                  <span className="font-serif text-xs font-black tracking-tighter">100</span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3E5844]/40 bg-[#B7C9B3]/70 text-[9px] font-bold">
                    USA
                  </div>
                  <span className="font-serif text-sm font-black tracking-tighter">100</span>
                </div>

                <div className="flex flex-col items-center">
                  <span className="text-[7px] font-extrabold tracking-[0.2em] text-[#283E2E]">
                    FEDERAL RESERVE NOTE
                  </span>
                  <div className="my-1 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#3E5844]/70 bg-[#B2C4AE]">
                    <span className="font-serif text-lg font-black text-[#243829]">$100</span>
                  </div>
                  <span className="text-[7px] font-bold tracking-widest text-[#283E2E]">
                    ONE HUNDRED DOLLARS
                  </span>
                </div>

                <div className="h-full w-3 bg-gradient-to-b from-sky-700/75 via-blue-800/85 to-sky-700/75" />

                <div className="flex h-full flex-col items-end justify-between py-2">
                  <span className="font-serif text-sm font-black tracking-tighter">100</span>
                  <span className="rounded border border-[#3E5844]/50 px-1 text-[8px] font-extrabold">
                    USD
                  </span>
                  <span className="font-serif text-xs font-black tracking-tighter">100</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 whitespace-pre-line text-base font-medium leading-relaxed text-slate-200 sm:text-lg">
          {campaign.subheadline}
        </p>

        <div className="mt-6 rounded-2xl border border-white/15 bg-[#121C30] p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-[0.16em] text-amber-300/90">
              MY DOLLAR GOAL
            </span>
            <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
              목표 달성 플랜
            </span>
          </div>

          <div className="mt-2 text-4xl font-black tracking-tight text-white sm:text-[42px]">
            $100,000
          </div>

          <div className="mt-3.5 h-1.5 w-full rounded-full bg-white/10">
            <div className="relative h-1.5 w-1/4 rounded-full bg-amber-400">
              <span className="absolute -right-1.5 -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#121C30] bg-amber-300 shadow" />
            </div>
          </div>

          <p className="mt-3 text-xs font-medium text-slate-400">{campaign.goalCaption}</p>
        </div>

        <button
          type="button"
          onClick={onCtaClick}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-6 py-4 text-base font-extrabold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300 active:scale-[0.99]"
        >
          <span>{campaign.ctaText}</span>
          <ArrowRight className="h-5 w-5" />
        </button>

        <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-400">
          달러연금보험 상담 안내 · 목표금액은 예시이며 수익 및 달성 금액을 보장하지 않습니다.
        </p>
      </div>
    </section>
  );
}