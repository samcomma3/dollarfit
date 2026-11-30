"use client";

import { CheckSquare, Square, Sparkles } from "lucide-react";
import { DiagnosisItem } from "@/lib/campaigns";

interface DiagnosisCheckProps {
  items: DiagnosisItem[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  onScrollToForm: () => void;
}

export default function DiagnosisCheck({
  items,
  selectedIds,
  onToggle,
  onScrollToForm,
}: DiagnosisCheckProps) {
  return (
    <section className="bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-700">
          <Sparkles className="h-4 w-4" />
          30초 셀프 재무진단
        </div>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900">
          해당되는 항목을 체크해 보세요
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          체크한 내용은 상담 신청 시 함께 전달되어 더 정확한 맞춤 분석을 도와드립니다.
        </p>

        <div className="mt-5 space-y-3">
          {items.map((item) => {
            const checked = selectedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggle(item.id)}
                className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                  checked
                    ? "border-slate-900 bg-white shadow-sm"
                    : "border-slate-200 bg-white/80 hover:border-slate-300"
                }`}
              >
                {checked ? (
                  <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                ) : (
                  <Square className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                )}
                <span
                  className={`text-sm leading-snug ${
                    checked ? "font-bold text-slate-900" : "font-medium text-slate-700"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {selectedIds.length > 0 && (
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-3.5 text-white">
            <p className="text-xs sm:text-sm">
              <span className="font-bold text-amber-400">{selectedIds.length}개 항목</span> 선택됨 ·
              맞춤 진단 리포트 신청 가능
            </p>
            <button
              type="button"
              onClick={onScrollToForm}
              className="shrink-0 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950"
            >
              결과 상담받기
            </button>
          </div>
        )}
      </div>
    </section>
  );
}