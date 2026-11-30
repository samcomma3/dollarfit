"use client";

import { X } from "lucide-react";

export type PolicyTab = "privacy" | "thirdParty" | "marketing";

interface PrivacyModalProps {
  tab: PolicyTab | null;
  onClose: () => void;
}

export default function PrivacyModal({ tab, onClose }: PrivacyModalProps) {
  if (!tab) return null;

  const contentMap: Record<PolicyTab, { title: string; body: string[] }> = {
    privacy: {
      title: "[필수] 개인정보 수집 및 이용 동의",
      body: [
        "1. 수집 항목: 성함, 휴대폰 번호, 성별, 생년월일(선택/추가입력), 희망 월 납입금액, 희망 납입기간, 재무컨설팅 관심 영역 및 진단 선택 항목, 상담 희망 시간, 접속/광고 유입 정보(UTM, fbclid).",
        "2. 수집 및 이용 목적: 달러 연금 및 재무컨설팅 상담 안내, 맞춤형 시뮬레이션 제공, 상담 이력 관리 및 민원 대응.",
        "3. 보유 및 이용 기간: 상담 목적 달성 시까지 보관하며, 법령상 보존 의무가 있는 경우 해당 기간 동안 보관 후 파기합니다.",
        "4. 동의 거부 권리: 동의를 거부할 수 있으나, 거부 시 맞춤 재무·연금 상담 신청이 제한됩니다.",
      ],
    },
    thirdParty: {
      title: "[필수] 개인정보 제3자 제공 동의",
      body: [
        "1. 제공받는 자: 제휴 재무컨설팅 전문 상담사 및 위탁 영업·상담 운영 조직(구글 스프레드시트·이메일 알림 시스템 연동 포함).",
        "2. 제공 목적: 신청하신 달러 자산 및 연금 설계 상담 진행, 상품 구조 및 유의사항 안내.",
        "3. 제공 항목: 성함, 휴대폰 번호, 희망 납입 조건, 재무진단 항목, 상담 희망 시간.",
        "4. 보유 및 이용 기간: 상담 완료 및 안내 목적 달성 시까지(최대 1년 이내 또는 관련 법령 기준).",
      ],
    },
    marketing: {
      title: "[선택] 마케팅 활용 및 광고성 정보 수신 동의",
      body: [
        "1. 활용 목적: 달러 자산 트렌드, 재무컨설팅 뉴스레터, 신규 설계 안내 및 이벤트 정보 제공.",
        "2. 수신 방법: 문자(SMS/LMS), 전화, 이메일 등.",
        "3. 선택 동의 사항이므로 미동의 시에도 기본 상담 신청 및 진행에는 불이익이 없습니다.",
      ],
    },
  };

  const current = contentMap[tab];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-white p-6 text-slate-900 shadow-2xl max-h-[82vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-base font-extrabold">{current.title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs sm:text-sm leading-relaxed text-slate-600">
          {current.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-2xl bg-slate-900 py-3.5 text-sm font-bold text-white hover:bg-slate-800"
        >
          확인
        </button>
      </div>
    </div>
  );
}