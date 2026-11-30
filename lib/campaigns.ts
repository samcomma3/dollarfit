export interface CampaignConfig {
  key: string;
  badge: string;
  eyebrow: string;
  headlineTop: string;
  headlineHighlight: string;
  subheadline: string;
  goalCaption: string;
  ctaText: string;
  defaultPurpose: string;
}

export const CAMPAIGNS: Record<string, CampaignConfig> = {
  default: {
    key: "default",
    badge: "DOLLAR PROJECT",
    eyebrow: "나의 첫 달러자산 프로젝트",
    headlineTop: "1억 모으기를 넘어,\n이제는",
    headlineHighlight: "10만 달러 모으기.",
    subheadline: "월급의 일부로 차곡차곡 준비하는\n미래의 나를 위한 달러자산.",
    goalCaption: "오늘부터 시작하는 나의 달러자산 목표",
    ctaText: "나의 10만 달러 플랜 알아보기",
    defaultPurpose: "목돈 마련 및 절세·비과세",
  },
  "30s": {
    key: "30s",
    badge: "30s DOLLAR PROJECT",
    eyebrow: "월급에서 시작하는 달러자산",
    headlineTop: "첫 1억 다음 목표는,\n이제",
    headlineHighlight: "10만 달러 모으기.",
    subheadline: "시간의 복리를 가장 크게 쓸 수 있는 30대,\n매달 월급의 일부로 달러자산을 쌓아보세요.",
    goalCaption: "30대부터 차곡차곡 만드는 $100,000 목표",
    ctaText: "매달 얼마씩 모으면 될까?",
    defaultPurpose: "목돈 마련 및 절세·비과세",
  },
  "40s": {
    key: "40s",
    badge: "40s DOLLAR PROJECT",
    eyebrow: "원화를 넘어 달러자산까지",
    headlineTop: "내 자산은 왜 전부 원화일까?\n다음 목표는",
    headlineHighlight: "10만 달러 모으기.",
    subheadline: "원화에 집중된 자산 구조를 넓히고,\n비과세·장기 달러자산 파이프라인을 만드세요.",
    goalCaption: "자산 분산과 증식을 위한 $100,000 목표",
    ctaText: "나의 달러자산 설계 받기",
    defaultPurpose: "원화·달러 통화 분산",
  },
  "50s": {
    key: "50s",
    badge: "50s DOLLAR PROJECT",
    eyebrow: "미래의 나에게 보내는 달러 월급",
    headlineTop: "10년 뒤 통장에\n10만 달러가 있다면?",
    headlineHighlight: "지금 시작하는 달러자산.",
    subheadline: "은퇴 전 마지막 골든타임,\n목돈과 평생 달러 현금흐름을 함께 준비합니다.",
    goalCaption: "은퇴 전후 현금흐름을 위한 $100,000 목표",
    ctaText: "나에게 맞는 달러 플랜 받기",
    defaultPurpose: "노후 달러 연금 설계",
  },
  "60s": {
    key: "60s",
    badge: "60s DOLLAR PROJECT",
    eyebrow: "달러 현금흐름 & 가족 자산",
    headlineTop: "원화를 넘어\n달러 자산까지,",
    headlineHighlight: "10만 달러 플랜.",
    subheadline: "환율 리스크를 분산하고 은퇴 생활비와\n가족 자산 승계까지 한 번에 설계합니다.",
    goalCaption: "안정적인 달러 현금흐름 $100,000 목표",
    ctaText: "나의 달러자산 설계 받기",
    defaultPurpose: "자산 관리 및 가족·증여 활용",
  },
};

export function getCampaignConfig(typeParam?: string | null): CampaignConfig {
  if (!typeParam) return CAMPAIGNS.default;
  const normalized = typeParam.trim().toLowerCase();
  return CAMPAIGNS[normalized] ?? CAMPAIGNS.default;
}