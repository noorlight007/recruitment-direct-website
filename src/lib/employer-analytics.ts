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

export const ga4MeasurementId = "G-Q6Z221Z9M8";

type AnalyticsCommand =
  | [command: "js", loadedAt: Date]
  | [command: "config", measurementId: string]
  | [command: "event", name: string, parameters: { send_to: string; enquiry_type?: string }];

const contactEvents = {
  phone: "employer_phone_click",
  whatsapp: "employer_whatsapp_click",
  web: "employer_enquiry_start",
  email: "employer_email_click",
} as const;

let analyticsStarted = false;

export function startEmployerAnalytics() {
  if (analyticsStarted || readCookieConsent() !== "accepted") return;
  analyticsStarted = true;
  try {
    queueAnalytics("js", new Date());
    queueAnalytics("config", ga4MeasurementId);
  } catch {
    // A tag failure must never interrupt the website.
  }
}

export function trackEmployerContact(channel: keyof typeof contactEvents) {
  pushEmployerEvent(contactEvents[channel]);
}

export function trackEmployerSubmission(kind: "new_client_quote" | "existing_client_order" | "find_staff") {
  pushEmployerEvent(kind === "existing_client_order" ? "employer_order_submitted" : "generate_lead", kind);
}

function pushEmployerEvent(eventName: string, enquiryType?: string) {
  if (readCookieConsent() !== "accepted") return;
  try {
    startEmployerAnalytics();
    queueAnalytics("event", eventName, {
      send_to: ga4MeasurementId,
      ...(enquiryType ? { enquiry_type: enquiryType } : {}),
    });
  } catch {
    // A tag failure must never interrupt an enquiry or navigation.
  }
}

function queueAnalytics(...command: AnalyticsCommand) {
  const analyticsWindow = window as Window & { dataLayer?: unknown[] };
  // The Google tag reads command arguments from this shared data layer.
  if (command.length) (analyticsWindow.dataLayer ??= []).push(arguments);
}
