"use client";

import { CheckCircle2, RotateCcw, ShieldAlert } from "lucide-react";
import { formatPhoneDisplay } from "@/lib/validation";

interface SuccessViewProps {
  name: string;
  phone: string;
  onReset: () => void;
}

export default function SuccessView({ name, phone, onReset }: SuccessViewProps) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-14">
      <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>

        <p className="mt-4 text-xs font-bold tracking-wider text-amber-700">CONSULTATION REQUESTED</p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900">
          {name}님, 상담 신청이 완료되었습니다
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          입력하신 연락처(<span className="font-bold text-slate-900">{formatPhoneDisplay(phone)}</span>)로
          담당 재무컨설턴트가 순차적으로 연락드려 맞춤 달러 연금·재무진단을 안내해 드립니다.
        </p>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left text-xs leading-relaxed text-slate-600">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <ShieldAlert className="h-4 w-4 text-amber-600" />
            상담 전 확인 안내
          </div>
          <p className="mt-1.5">
            • 환율 변동에 따라 원화 환산 시 원금 손실이 발생할 수 있으며, 중도 해지 시 해약환급금이 납입 원금보다 적을 수 있습니다.
          </p>
          <p className="mt-1">
            • 실제 가입 및 설계 조건은 상품설명서, 약관 및 세법상 비과세 요건에 따라 달라질 수 있습니다.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white py-3.5 text-sm font-bold text-slate-800 hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" />
          랜딩페이지 처음으로 돌아가기
        </button>
      </div>
    </main>
  );
}