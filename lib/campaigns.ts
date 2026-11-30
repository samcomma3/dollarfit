export interface CampaignConfig {
  key: string;
  label: string;
  badge: string;
  headline: string;
  subheadline: string;
  ctaText: string;
  defaultPurpose: string;
}

export const CAMPAIGNS: Record<string, CampaignConfig> = {
  default: {
    key: "default",
    label: "전체",
    badge: "GLOBAL ASSET · $100,000 DOLLAR PROJECT",
    headline: "1억 모으기를 넘어,\n이제는 10만 달러 모으기.",
    subheadline:
      "매달 월급의 일부로 차곡차곡 쌓아가는 나만의 달러자산 프로젝트. 통화 분산과 노후 현금흐름을 함께 보는 1:1 재무컨설팅으로 달러연금 플랜을 설계해 보세요.",
    ctaText: "내 맞춤 달러 플랜 무료 진단하기",
    defaultPurpose: "목돈 마련 및 절세·비과세",
  },
  "30s": {
    key: "30s",
    label: "30대",
    badge: "30s DOLLAR PROJECT · $100,000",
    headline: "첫 1억 다음 목표는,\n이제 10만 달러 모으기.",
    subheadline:
      "시간의 복리를 가장 크게 쓸 수 있는 30대, 매달 월급의 일부로 시작하는 첫 달러자산 플랜을 1:1 재무컨설팅으로 설계해 보세요.",
    ctaText: "내 맞춤 달러 플랜 무료 진단하기",
    defaultPurpose: "목돈 마련 및 절세·비과세",
  },
  "40s": {
    key: "40s",
    label: "40대",
    badge: "40s DOLLAR PROJECT · $100,000",
    headline: "내 자산은 왜 전부 원화일까?\n다음 목표는 10만 달러 모으기.",
    subheadline:
      "원화에 집중된 자산에 달러 통화를 더하는 현실적인 방법. 통화 분산과 비과세 요건을 1:1 재무컨설팅으로 함께 점검해 보세요.",
    ctaText: "내 맞춤 달러 플랜 무료 진단하기",
    defaultPurpose: "원화·달러 통화 분산",
  },
  "50s": {
    key: "50s",
    label: "50대",
    badge: "50s DOLLAR PROJECT · $100,000",
    headline: "10년 뒤 통장에\n10만 달러가 있다면?",
    subheadline:
      "은퇴 전 마지막 골든타임, 미래의 나에게 보내는 두 번째 달러 월급 파이프라인을 1:1 재무컨설팅으로 지금 준비해 보세요.",
    ctaText: "내 맞춤 달러 플랜 무료 진단하기",
    defaultPurpose: "노후 달러 연금 설계",
  },
  "60s": {
    key: "60s",
    label: "60대",
    badge: "60s DOLLAR PROJECT · $100,000",
    headline: "원화를 넘어 달러까지,\n10만 달러 자산 플랜.",
    subheadline:
      "환율 리스크를 분산하고 은퇴 생활비와 가족 자산 활용까지 한 번에 보는 1:1 재무컨설팅을 받아보세요.",
    ctaText: "내 맞춤 달러 플랜 무료 진단하기",
    defaultPurpose: "자산 관리 및 가족·증여 활용",
  },
};

export function getCampaignConfig(typeParam?: string | null): CampaignConfig {
  if (!typeParam) return CAMPAIGNS.default;
  const normalized = typeParam.trim().toLowerCase();
  return CAMPAIGNS[normalized] ?? CAMPAIGNS.default;
}