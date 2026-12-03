"use client";

import { forwardRef, useState } from "react";
import { Lock, CheckCircle2, AlertCircle } from "lucide-react";
import { CampaignConfig } from "@/lib/campaigns";
import { createEventId, extractTrackingParams, trackMetaLead } from "@/lib/tracking";
import { formatPhoneInput, LeadPayload } from "@/lib/validation";
import PrivacyModal, { PolicyTab } from "./PrivacyModal";

interface LeadFormProps {
  campaign: CampaignConfig;
  onSuccess: (submittedName: string, submittedPhone: string) => void;
}

const BUDGET_OPTIONS = ["30만원", "50만원", "100만원", "200만원", "300만원 이상", "미정"];
const PERIOD_OPTIONS = ["5년", "7년", "10년", "미정"];
const PURPOSE_OPTIONS = [
  "목돈 마련 및 절세·비과세",
  "원화·달러 통화 분산",
  "노후 달러 연금 설계",
  "자산 관리 및 가족·증여 활용",
];
const TIME_OPTIONS = ["오전 (09~12시)", "오후 (12~18시)", "저녁 (18~21시)", "언제나 가능"];

function isValidBirthDate(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 8) {
    const year = Number(digits.slice(0, 4));
    const month = Number(digits.slice(4, 6));
    const day = Number(digits.slice(6, 8));
    if (year < 1920 || year > 2015 || month < 1 || month > 12 || day < 1 || day > 31) {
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

const LeadForm = forwardRef<HTMLElement, LeadFormProps>(({ campaign, onSuccess }, ref) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<"남성" | "여성" | "">("");
  const [birthDate, setBirthDate] = useState("");
  const [monthlyBudget, setMonthlyBudget] = useState("50만원");
  const [paymentPeriod, setPaymentPeriod] = useState("10년");
  const [purpose, setPurpose] = useState(campaign.defaultPurpose);
  const [consultTime, setConsultTime] = useState("언제나 가능");

  const [consentPrivacy, setConsentPrivacy] = useState(false);
  const [consentThirdParty, setConsentThirdParty] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);

  const [policyModal, setPolicyModal] = useState<PolicyTab | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedBirth = birthDate.trim();

    if (!trimmedName) {
      setErrorMessage("성함을 입력해 주세요.");
      return;
    }

    if (trimmedPhone.replace(/\D/g, "").length < 10) {
      setErrorMessage("휴대폰 번호를 정확히 입력해 주세요.");
      return;
    }

    if (!gender) {
      setErrorMessage("성별을 선택해 주세요.");
      return;
    }

    if (!trimmedBirth || !isValidBirthDate(trimmedBirth)) {
      setErrorMessage("생년월일 8자리를 정확히 입력해 주세요. (예: 19820514)");
      return;
    }

    if (!consentPrivacy || !consentThirdParty) {
      setErrorMessage("필수 개인정보 수집·이용 및 제3자 제공에 모두 동의해 주세요.");
      return;
    }

    setIsSubmitting(true);

    try {
      const tracking = extractTrackingParams();
      const eventId = createEventId("dollarfit_lead");
      const nowIso = new Date().toISOString();

      const payload: LeadPayload = {
        name: trimmedName,
        phone: trimmedPhone,
        gender,
        birthDate: trimmedBirth,
        monthlyBudget,
        paymentPeriod,
        purpose,
        consultTime,
        campaignType: campaign.key,
        utmSource: tracking.utmSource,
        utmMedium: tracking.utmMedium,
        utmCampaign: tracking.utmCampaign,
        utmContent: tracking.utmContent,
        fbclid: tracking.fbclid,
        consentPrivacy,
        consentThirdParty,
        consentMarketing,
        consentTimestamp: nowIso,
        consentVersion: "v1.0-2026",
      };

      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !data.ok) {
        setErrorMessage(data.message || "신청 처리 중 오류가 발생했습니다. 입력값을 확인해 주세요.");
        setIsSubmitting(false);
        return;
      }

      trackMetaLead(process.env.NEXT_PUBLIC_META_PIXEL_ID, eventId);
      onSuccess(trimmedName, trimmedPhone);
    } catch {
      setErrorMessage("네트워크 연결이 불안정합니다. 잠시 후 다시 시도해 주세요.");
      setIsSubmitting(false);
    }
  }

  return (
    <section ref={ref} id="lead-form" className="bg-slate-100 px-4 py-12 sm:px-5">
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold tracking-wider text-amber-700">1:1 DOLLAR PLAN</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
          10만 달러 모으기 맞춤 상담 신청
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          희망 조건을 남겨주시면 1:1 재무컨설팅으로 달러연금 설계안을 안내해 드립니다.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-800">
                성함 <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800">
                휴대폰 번호 <span className="text-rose-600">*</span>
              </label>
              <input
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                required
                maxLength={13}
                value={phone}
                onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
                placeholder="010-0000-0000"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-800">
                성별 <span className="text-rose-600">*</span>
              </label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {(["남성", "여성"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                      gender === g
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800">
                생년월일 <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                required
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value.replace(/\D/g, "").slice(0, 8))}
                placeholder="예: 19820514"
                maxLength={8}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800">
              희망 월 납입금액 <span className="text-rose-600">*</span>
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {BUDGET_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMonthlyBudget(item)}
                  className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                    monthlyBudget === item
                      ? "border-slate-900 bg-slate-900 text-amber-400"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800">
              희망 납입기간 <span className="text-rose-600">*</span>
            </label>
            <div className="mt-1.5 grid grid-cols-4 gap-2">
              {PERIOD_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPaymentPeriod(item)}
                  className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                    paymentPeriod === item
                      ? "border-slate-900 bg-slate-900 text-amber-400"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800">
              관심 목적 <span className="text-rose-600">*</span>
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {PURPOSE_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPurpose(item)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition ${
                    purpose === item
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800">
              상담 희망 시간 <span className="text-rose-600">*</span>
            </label>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {TIME_OPTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setConsultTime(item)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    consultTime === item
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <label className="flex cursor-pointer items-center gap-2 font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={consentPrivacy}
                  onChange={(e) => setConsentPrivacy(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-900"
                />
                <span>[필수] 개인정보 수집 및 이용 동의</span>
              </label>
              <button
                type="button"
                onClick={() => setPolicyModal("privacy")}
                className="text-[11px] font-semibold text-slate-500 underline"
              >
                보기
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <label className="flex cursor-pointer items-center gap-2 font-semibold text-slate-800">
                <input
                  type="checkbox"
                  checked={consentThirdParty}
                  onChange={(e) => setConsentThirdParty(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-900"
                />
                <span>[필수] 개인정보 제3자 제공 동의</span>
              </label>
              <button
                type="button"
                onClick={() => setPolicyModal("thirdParty")}
                className="text-[11px] font-semibold text-slate-500 underline"
              >
                보기
              </button>
            </div>

            <div className="flex items-center justify-between gap-2">
              <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-600">
                <input
                  type="checkbox"
                  checked={consentMarketing}
                  onChange={(e) => setConsentMarketing(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-slate-900"
                />
                <span>[선택] 마케팅 활용 및 안내 수신 동의</span>
              </label>
              <button
                type="button"
                onClick={() => setPolicyModal("marketing")}
                className="text-[11px] font-semibold text-slate-500 underline"
              >
                보기
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs font-semibold text-rose-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 py-4 text-base font-extrabold text-slate-950 shadow-md transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              "상담 신청 접수 중입니다..."
            ) : (
              <>
                <CheckCircle2 className="h-5 w-5" />
                {campaign.ctaText}
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
            <Lock className="h-3.5 w-3.5" />
            <span>입력하신 정보는 1:1 달러자산 상담 목적으로만 안전하게 처리됩니다.</span>
          </div>
        </form>
      </div>

      <PrivacyModal tab={policyModal} onClose={() => setPolicyModal(null)} />
    </section>
  );
});

LeadForm.displayName = "LeadForm";
export default LeadForm;