const consentKey = "rd1CookieConsent";
const consentLifetime = 365 * 24 * 60 * 60 * 1000;

export type CookieConsent = "accepted" | "rejected";

export function readCookieConsent(): CookieConsent | null {
  try {
    const saved = localStorage.getItem(consentKey);
    if (saved === "accepted" || saved === "rejected") {
      saveCookieConsent(saved);
      return saved;
    }

    const consent = JSON.parse(saved ?? "null");
    if (
      (consent?.status === "accepted" || consent?.status === "rejected") &&
      typeof consent.timestamp === "number" &&
      consent.timestamp <= Date.now() &&
      Date.now() - consent.timestamp < consentLifetime
    ) {
      return consent.status;
    }
  } catch {
    // Storage can be unavailable, or a saved preference may be invalid.
  }
  return null;
}

export function saveCookieConsent(status: CookieConsent) {
  try {
    localStorage.setItem(consentKey, JSON.stringify({ status, timestamp: Date.now() }));
  } catch {
    // Keep the site usable when the browser blocks storage.
  }
}

const contactEvents = {
  phone: "employer_phone_click",
  whatsapp: "employer_whatsapp_click",
  web: "employer_enquiry_start",
} as const;

export function trackEmployerContact(channel: keyof typeof contactEvents) {
  pushEmployerEvent({ event: contactEvents[channel] });
}

export function trackEmployerSubmission(kind: "new_client_quote" | "existing_client_order" | "find_staff") {
  pushEmployerEvent({
    event: kind === "existing_client_order" ? "employer_order_submitted" : "employer_lead_submitted",
    enquiry_type: kind,
  });
}

function pushEmployerEvent(event: { event: string; enquiry_type?: string }) {
  if (readCookieConsent() !== "accepted") return;

  try {
    const analyticsWindow = window as Window & { dataLayer?: unknown[] };
    (analyticsWindow.dataLayer ??= []).push(event);
  } catch {
    // A tag failure must never interrupt an enquiry or navigation.
  }
}
