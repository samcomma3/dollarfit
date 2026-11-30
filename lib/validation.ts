export interface LeadPayload {
  name: string;
  phone: string;
  gender?: "남성" | "여성" | "";
  birthDate?: string;
  monthlyBudget?: string;
  paymentPeriod?: string;
  purpose?: string;
  consultTime?: string;
  diagnosisSelected?: string[];
  campaignType?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  fbclid?: string;
  consentPrivacy: boolean;
  consentThirdParty: boolean;
  consentMarketing?: boolean;
  consentTimestamp: string;
  consentVersion: string;
}

export interface ValidationResult {
  valid: boolean;
  message?: string;
  normalizedPhone?: string;
}

export function normalizePhone(rawPhone: string): string {
  return rawPhone.replace(/\D/g, "");
}

export function isValidKoreanMobile(rawPhone: string): boolean {
  const digits = normalizePhone(rawPhone);
  return /^010\d{8}$/.test(digits);
}

export function formatPhoneDisplay(rawPhone: string): string {
  const digits = normalizePhone(rawPhone);
  if (digits.length === 11) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  }
  return rawPhone.trim();
}

// 입력 중 실시간 010-0000-0000 하이픈 포맷팅
export function formatPhoneInput(rawValue: string): string {
  const digits = normalizePhone(rawValue).slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export function validateLeadPayload(data: Partial<LeadPayload>): ValidationResult {
  const name = (data.name ?? "").trim();
  if (!name || name.length < 2 || name.length > 30) {
    return { valid: false, message: "성함을 2자 이상 정확히 입력해 주세요." };
  }

  const digits = normalizePhone(data.phone ?? "");
  if (!isValidKoreanMobile(digits)) {
    return { valid: false, message: "010으로 시작하는 11자리 휴대폰 번호를 입력해 주세요." };
  }

  if (!data.consentPrivacy) {
    return { valid: false, message: "[필수] 개인정보 수집 및 이용에 동의해 주세요." };
  }

  if (!data.consentThirdParty) {
    return { valid: false, message: "[필수] 개인정보 제3자 제공에 동의해 주세요." };
  }

  return {
    valid: true,
    normalizedPhone: formatPhoneDisplay(digits), // 010-0000-0000 형태로 반환
  };
}