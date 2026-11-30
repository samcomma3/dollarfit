export interface TrackingParams {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  fbclid: string;
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function extractTrackingParams(searchParams?: URLSearchParams): TrackingParams {
  if (typeof window === "undefined") {
    return {
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      utmContent: "",
      fbclid: "",
    };
  }

  const params = searchParams ?? new URLSearchParams(window.location.search);
  return {
    utmSource: (params.get("utm_source") ?? "").trim(),
    utmMedium: (params.get("utm_medium") ?? "").trim(),
    utmCampaign: (params.get("utm_campaign") ?? "").trim(),
    utmContent: (params.get("utm_content") ?? "").trim(),
    fbclid: (params.get("fbclid") ?? "").trim(),
  };
}

export function createEventId(prefix = "lead"): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function trackMetaPageView(pixelId?: string): void {
  if (typeof window === "undefined" || !pixelId || !window.fbq) return;
  window.fbq("trackSingle", pixelId, "PageView");
}

export function trackMetaLead(pixelId?: string, eventId?: string): void {
  if (typeof window === "undefined" || !pixelId || !window.fbq) return;
  if (eventId) {
    window.fbq("trackSingle", pixelId, "Lead", {}, { eventID: eventId });
  } else {
    window.fbq("trackSingle", pixelId, "Lead");
  }
}