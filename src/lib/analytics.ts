declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type ConversionEvent =
  | "whatsapp_click"
  | "contact_form_submit"
  | "email_click"
  | "phone_click"
  | "consultation_cta_click"
  | "service_inquiry_click";

export function trackConversion(
  eventName: ConversionEvent,
  params: Record<string, string | number> = {},
) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}
