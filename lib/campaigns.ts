export type CampaignType = "default" | "asset" | "30s" | "40s" | "50s" | "60s";

export interface DiagnosisItem {
  id: string;
  label: string;
}

export interface CampaignConfig {
  key: CampaignType;
  badge: string;
  headlineLines: string[];
  subheadline: string;
  ctaText: string;
  defaultPurpose: string;
  diagnosisItems: DiagnosisItem[];
}

export const CAMPAIGNS: Record<CampaignType, CampaignConfig> = {
  default: {
    key: "default",
    badge: "GLOBAL ASSET · RETIREMENT CONSULTING",
    headlineLines: ["일하는 동안에는 원화,", "은퇴 이후에는 달러라는 선택."],
    subheadline:
      "통화 분산과 노후 현금흐름을 함께 보는 1:1 재무컨설팅으로 나에게 맞는 달러 연금 플랜을 설계해 보세요.",
    ctaText: "내 맞춤 달러 플랜 무료 진단하기",
    defaultPurpose: "노후 달러 연금 설계",
    diagnosisItems: [
      { id: "krw_only", label: "보유 자산 대부분이 원화 예금·부동산 등 원화에 집중되어 있다" },
      { id: "no_pension_flow", label: "은퇴 후 매달 꾸준히 나올 수 있는 현금흐름 파이프라인이 부족하다" },
      { id: "tax_rate", label: "금리 변동과 비과세·절세 요건을 고려한 장기 자산을 고민 중이다" },
    ],
  },
  asset: {
    key: "asset",
    badge: "CURRENCY DIVERSIFICATION · WEALTH PLAN",
    headlineLines: ["노후자산,", "원화로만 준비해야 할까요?"],
    subheadline:
      "기축통화 달러 비중을 점검하고, 장기 복리·비과세 요건·연금 전환 구조까지 한 번에 진단해 드립니다.",
    ctaText: "달러 자산 비중 점검 신청하기",
    defaultPurpose: "원화·달러 통화 분산",
    diagnosisItems: [
      { id: "fx_risk", label: "환율 변동에 대비한 달러 자산 포지션이 아직 없다" },
      { id: "idle_cash", label: "당장 쓰지 않는 여유 자금·목돈의 거치/운용 방향이 모호하다" },
      { id: "long_term_tax", label: "10년 이상 유지 관점에서 비과세 등 세후 실질 수익을 따져보고 싶다" },
    ],
  },
  "30s": {
    key: "30s",
    badge: "30S SMART START · COMPOUND PLAN",
    headlineLines: ["30대부터 시작하는", "작은 달러 습관의 차이"],
    subheadline:
      "부담 없는 월 납입액으로 통화 분산 감각과 장기 복리 구조를 일찍 세팅하는 30대 맞춤 재무컨설팅입니다.",
    ctaText: "30대 맞춤 달러 플랜 받아보기",
    defaultPurpose: "목돈 마련 및 장기 복리",
    diagnosisItems: [
      { id: "small_start", label: "큰돈보다는 월 30만~50만 원대부터 부담 없이 시작하고 싶다" },
      { id: "future_goal", label: "결혼·주거·이직·노후 등 미래 목적자금을 체계적으로 나누고 싶다" },
      { id: "early_habit", label: "남들보다 한발 빠르게 달러 자산과 연금 구조를 이해하고 싶다" },
    ],
  },
  "40s": {
    key: "40s",
    badge: "40S BALANCE · RETIREMENT & TAX",
    headlineLines: ["교육비와 노후 준비 사이,", "달러 현금흐름으로 균형을 맞추세요"],
    subheadline:
      "지출이 가장 큰 40대, 핵심 자산 형성기와 은퇴 준비기를 동시에 고려한 맞춤형 달러 연금 컨설팅을 제공합니다.",
    ctaText: "40대 현금흐름·연금 진단하기",
    defaultPurpose: "은퇴 준비 및 절세·비과세",
    diagnosisItems: [
      { id: "dual_burden", label: "자녀 교육·생활비 지출과 내 은퇴 준비를 함께 챙겨야 한다" },
      { id: "rate_defense", label: "금리 하락기에도 흔들리지 않는 안정적인 장기 플랜이 필요하다" },
      { id: "tax_efficiency", label: "세금 부담을 줄이며 세후 수령 효율을 높이는 방법을 찾고 있다" },
    ],
  },
  "50s": {
    key: "50s",
    badge: "50S RETIREMENT · CASHFLOW PLAN",
    headlineLines: ["은퇴가 가까워질수록,", "확실한 달러 연금 파이프라인이 필요합니다"],
    subheadline:
      "퇴직 전후 자금 흐름과 납입 기간·연금 개시 시점을 정교하게 맞춰 노후 생활의 안정성을 높여보세요.",
    ctaText: "50대 은퇴 달러 연금 상담하기",
    defaultPurpose: "은퇴 후 연금 수령 계획",
    diagnosisItems: [
      { id: "retirement_gap", label: "국민연금·퇴직연금 외에 추가적인 노후 현금흐름이 필요하다" },
      { id: "period_fit", label: "남은 경제활동 기간에 맞는 납입 기간(5년·7년·10년 등)을 알고 싶다" },
      { id: "capital_guard", label: "원화 가치 하락과 인플레이션에 대비한 안전장치를 원한다" },
    ],
  },
  "60s": {
    key: "60s",
    badge: "60S ASSET PRESERVATION · FAMILY PLAN",
    headlineLines: ["내 자산을 지키고 나누는", "간편한 달러 자산 설계"],
    subheadline:
      "복잡한 절차 없이 핵심 조건과 유의사항을 알기 쉽게 정리해 드리며, 노후 활용 및 가족 자산 계획을 돕습니다.",
    ctaText: "60대 맞춤 달러 상담 신청하기",
    defaultPurpose: "자산 관리 및 가족·증여 활용",
    diagnosisItems: [
      { id: "simple_guide", label: "어렵고 복잡한 금융 용어 대신 핵심만 알기 쉽게 듣고 싶다" },
      { id: "lump_or_flow", label: "보유 자금의 활용 시기와 연금·거치 구조 차이를 비교하고 싶다" },
      { id: "family_plan", label: "배우자·자녀 등 가족과 연계한 자산 활용 방향을 점검하고 싶다" },
    ],
  },
};

export function getCampaignConfig(typeParam?: string | null): CampaignConfig {
  if (!typeParam) return CAMPAIGNS.default;
  const normalized = typeParam.toLowerCase().trim() as CampaignType;
  return CAMPAIGNS[normalized] ?? CAMPAIGNS.default;
}