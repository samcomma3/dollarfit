"use client";

import { Wallet, TrendingUp, ShieldCheck } from "lucide-react";

const STEPS = [
  {
    step: "STEP 01 · 통화 확장",
    title: "원화 100% 자산에서 벗어나 달러 파이프라인 추가",
    desc: "월급도, 예금도, 부동산도 모두 원화라면 자산 가치가 한 통화에 묶입니다. 자산의 일부를 달러로 쌓아 통화 분산 구조를 만듭니다.",
    icon: Wallet,
  },
  {
    step: "STEP 02 · 습관화 적립",
    title: "환율 타이밍 고민 없이 월급의 일부로 꾸준히 적립",
    desc: "오를 때 살지 내릴 때 살지 망설이는 대신, 매달 정해진 금액을 달러로 자동 적립해 10만 달러 목표를 향해 차곡차곡 쌓아갑니다.",
    icon: TrendingUp,
  },
  {
    step: "STEP 03 · 달러연금 솔루션",
    title: "목돈 적립부터 비과세 요건·은퇴 현금흐름까지 한 번에",
    desc: "단순 외화 예금을 넘어, 장기 유지 시 복리 효과와 세법상 비과세 요건, 이후 연금 수령까지 설계할 수 있는 달러연금 플랜을 제안합니다.",
    icon: ShieldCheck,
  },
];

export default function Benefits() {
  return (
    <section className="bg-white px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-xl">
        <p className="text-xs font-bold tracking-wider text-amber-700">WHY $100,000 PLAN</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          왜 ‘10만 달러 모으기’를
          <br />
          달러연금으로 시작할까요?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          막연한 노후 준비가 아니라, 지금 당장 시작해 눈에 보이는 달러 자산을 만드는 3단계 설계입니다.
        </p>

        <div className="mt-6 space-y-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-slate-300"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-extrabold tracking-wide text-amber-700">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-extrabold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}