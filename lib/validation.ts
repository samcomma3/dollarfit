export interface LeadPayload {
  name: string;
  phone: string;
  gender: "남성" | "여성";
  birthDate: string;
  monthlyBudget?: string;
  paymentPeriod?: string;
  purpose?: string;
  consultTime?: string;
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

export function formatPhoneInput(rawValue: string): string {
  const digits = normalizePhone(rawValue).slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export function isValidBirthDate(rawBirthDate: string): boolean {
  const digits = rawBirthDate.replace(/\D/g, "");

  if (digits.length === 8) {
    const year = Number(digits.slice(0, 4));
    const month = Number(digits.slice(4, 6));
    const day = Number(digits.slice(6, 8));
    if (year < 1920 || year > 2020 || month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    const date = new Date(year, month - 1, day);
    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    );
  }

  if (digits.length === 6) {
    const month = Number(digits.slice(2, 4));
    const day = Number(digits.slice(4, 6));
    return month >= 1 && month <= 12 && day >= 1 && day <= 31;
  }

  return false;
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

  if (data.gender !== "남성" && data.gender !== "여성") {
    return { valid: false, message: "성별을 선택해 주세요." };
  }

  const birthDate = (data.birthDate ?? "").trim();
  if (!birthDate || !isValidBirthDate(birthDate)) {
    return { valid: false, message: "생년월일을 정확히 입력해 주세요. (예: 19820514)" };
  }

  if (!data.consentPrivacy) {
    return { valid: false, message: "[필수] 개인정보 수집 및 이용에 동의해 주세요." };
  }

  if (!data.consentThirdParty) {
    return { valid: false, message: "[필수] 개인정보 제3자 제공에 동의해 주세요." };
  }

  return {
    valid: true,
    normalizedPhone: formatPhoneDisplay(digits),
  };
}