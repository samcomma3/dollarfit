"use client";

import { Compass, ShieldCheck, Landmark, CheckCircle2 } from "lucide-react";

const CONSULTING_POINTS = [
  {
    title: "1:1 개인 재무컨설팅 & 현금흐름 진단",
    desc: "현재 소득, 원화 예금·부동산 비중, 은퇴 시점을 종합 점검해 무리 없는 월 납입액과 10만 달러 목표 플랜을 잡습니다.",
    icon: Compass,
  },
  {
    title: "통화 분산 & 비과세 요건 점검",
    desc: "원화에 치중된 자산 구조에 달러 자산을 더하는 방식과 세법상 비과세·장기 유지 요건을 1:1로 비교 안내합니다.",
    icon: ShieldCheck,
  },
  {
    title: "달러연금 수령 구조 & 목표 설계",
    desc: "적립 기간부터 거치·연금 개시 또는 목돈 활용 시점까지 내 상황에 맞는 달러연금 시나리오를 설계합니다.",
    icon: Landmark,
  },
];

const CHECKLIST = [
  "원화 자산만 보유 중이라 통화 분산이 필요한 분",
  "월급 일부로 10만 달러 모으기 목표를 세우고 싶은 분",
  "노후 달러 현금흐름과 세후 수령 효율을 1:1로 상담받고 싶은 분",
];

export default function Benefits() {
  return (
    <section className="bg-white px-5 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-bold tracking-wider text-amber-700">1:1 재무컨설팅 안내</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          통화 분산과 노후 현금흐름을 함께 보는
          <br />
          1:1 재무컨설팅
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          단순 상품 소개가 아니라 현재 재무 상태와 목표 금액($100,000)에 맞춘 1:1 재무컨설팅으로 달러연금 플랜을 함께 설계합니다.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {CONSULTING_POINTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-amber-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-amber-200/80 bg-amber-50/60 p-5">
          <p className="text-xs font-extrabold tracking-wide text-amber-800">
            이런 분들께 1:1 재무컨설팅을 권해드립니다
          </p>
          <ul className="mt-3 space-y-2">
            {CHECKLIST.map((line) => (
              <li key={line} className="flex items-start gap-2 text-xs font-semibold text-slate-800 sm:text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}