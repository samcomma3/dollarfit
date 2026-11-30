import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { formatPhoneDisplay, LeadPayload, validateLeadPayload } from "@/lib/validation";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendToGoogleSheet(
  payload: LeadPayload
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const webhookUrl = process.env.DOLLARFIT_SHEET_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return {
      ok: true,
      skipped: true,
      error: "DOLLARFIT_SHEET_WEBHOOK_URL is not configured yet",
    };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!response.ok) {
      return { ok: false, error: `Sheet webhook HTTP ${response.status}` };
    }

    const text = await response.text();
    try {
      const parsed = JSON.parse(text) as { ok?: boolean; success?: boolean; error?: string };
      if (parsed.ok === false || parsed.success === false) {
        return { ok: false, error: parsed.error || "Sheet webhook reported failure" };
      }
    } catch {
      // JSON이 아닌 텍스트 응답만 돌려주는 Apps Script는 HTTP 200 기준으로 성공 처리
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown sheet webhook error",
    };
  }
}

async function sendLeadEmail(payload: LeadPayload): Promise<{ ok: boolean; error?: string }> {
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.trim();
  const rawTo = (process.env.LEAD_EMAIL_TO || user)?.trim();
  const recipients = rawTo
    ? rawTo
        .split(",")
        .map((addr) => addr.trim())
        .filter(Boolean)
    : [];

  if (!user || !pass || recipients.length === 0) {
    return { ok: false, error: "EMAIL_USER 또는 EMAIL_PASS 환경변수가 비어 있습니다." };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    const safeName = escapeHtml(payload.name);
    const safePhone = escapeHtml(formatPhoneDisplay(payload.phone));
    const safeGender = escapeHtml(payload.gender || "미선택");
    const safeBirth = escapeHtml(payload.birthDate || "미입력");
    const safeBudget = escapeHtml(payload.monthlyBudget || "미선택");
    const safePeriod = escapeHtml(payload.paymentPeriod || "미선택");
    const safePurpose = escapeHtml(payload.purpose || "기본 달러 연금 상담");
    const safeTime = escapeHtml(payload.consultTime || "언제나 가능");
    const safeCampaign = escapeHtml(payload.campaignType || "default");
    const safeDiagnosis = escapeHtml(
      payload.diagnosisSelected && payload.diagnosisSelected.length > 0
        ? payload.diagnosisSelected.join(", ")
        : "선택 없음"
    );

    await transporter.sendMail({
      from: `"DollarFit 상담알림" <${user}>`,
      to: recipients,
      subject: `[DollarFit 신규 상담] ${payload.name}님 (${payload.monthlyBudget || "금액미정"})`,
      html: `
        <div style="font-family: 'Malgun Gothic', sans-serif; line-height: 1.65; color: #111827; max-width: 560px;">
          <h2 style="margin-bottom: 12px;">신규 달러연금 · 재무컨설팅 상담 신청</h2>
          <p><strong>성함:</strong> ${safeName}</p>
          <p><strong>연락처:</strong> ${safePhone}</p>
          <p><strong>성별 / 생년월일:</strong> ${safeGender} / ${safeBirth}</p>
          <p><strong>희망 월 납입금액:</strong> ${safeBudget}</p>
          <p><strong>희망 납입기간:</strong> ${safePeriod}</p>
          <p><strong>관심 영역:</strong> ${safePurpose}</p>
          <p><strong>상담 희망 시간:</strong> ${safeTime}</p>
          <p><strong>재무진단 체크:</strong> ${safeDiagnosis}</p>
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #e5e7eb;" />
          <p><strong>유입 타입:</strong> ${safeCampaign}</p>
          <p><strong>UTM:</strong> source=${escapeHtml(payload.utmSource || "-")} / medium=${escapeHtml(payload.utmMedium || "-")} / campaign=${escapeHtml(payload.utmCampaign || "-")}</p>
          <p><strong>동의 기록:</strong> ${escapeHtml(payload.consentVersion)} (${escapeHtml(payload.consentTimestamp)})</p>
        </div>
      `,
    });

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown email error",
    };
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<LeadPayload>;
    const validation = validateLeadPayload(body);

    if (!validation.valid || !validation.normalizedPhone) {
      return NextResponse.json(
        { ok: false, message: validation.message || "입력값을 확인해 주세요." },
        { status: 400 }
      );
    }

    const nowIso = new Date().toISOString();
    const payload: LeadPayload = {
      name: (body.name ?? "").trim(),
      phone: validation.normalizedPhone,
      gender: body.gender ?? "",
      birthDate: (body.birthDate ?? "").trim(),
      monthlyBudget: (body.monthlyBudget ?? "").trim(),
      paymentPeriod: (body.paymentPeriod ?? "").trim(),
      purpose: (body.purpose ?? "").trim(),
      consultTime: (body.consultTime ?? "").trim(),
      diagnosisSelected: Array.isArray(body.diagnosisSelected) ? body.diagnosisSelected : [],
      campaignType: (body.campaignType ?? "default").trim(),
      utmSource: (body.utmSource ?? "").trim(),
      utmMedium: (body.utmMedium ?? "").trim(),
      utmCampaign: (body.utmCampaign ?? "").trim(),
      utmContent: (body.utmContent ?? "").trim(),
      fbclid: (body.fbclid ?? "").trim(),
      consentPrivacy: Boolean(body.consentPrivacy),
      consentThirdParty: Boolean(body.consentThirdParty),
      consentMarketing: Boolean(body.consentMarketing),
      consentTimestamp: body.consentTimestamp || nowIso,
      consentVersion: body.consentVersion || "v1.0-2026",
    };

    const sheetResult = await sendToGoogleSheet(payload);
    if (!sheetResult.ok) {
      console.error("[/api/lead] Sheet save failed:", sheetResult.error);
      return NextResponse.json(
        { ok: false, message: "상담 접수 저장 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요." },
        { status: 502 }
      );
    }

    const emailResult = await sendLeadEmail(payload);
    if (!emailResult.ok) {
      console.error("[/api/lead] Email alert failed:", emailResult.error);
      return NextResponse.json(
        {
          ok: false,
          sheetSaved: !sheetResult.skipped,
          emailSent: false,
          message: `메일 발송 실패: ${emailResult.error || "환경변수를 확인해 주세요."}`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      sheetSaved: !sheetResult.skipped,
      emailSent: true,
      message: "상담 신청이 정상 접수되었습니다.",
    });
  } catch (err) {
    console.error("[/api/lead] Unexpected error:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      { ok: false, message: "요청 처리 중 문제가 발생했습니다." },
      { status: 500 }
    );
  }
}