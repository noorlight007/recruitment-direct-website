import { beforeEach, describe, expect, it } from "vitest";
import { saveCookieConsent, trackEmployerContact, trackEmployerSubmission } from "./employer-analytics";

const analyticsWindow = window as Window & { dataLayer?: unknown[] };

beforeEach(() => {
  localStorage.clear();
  delete analyticsWindow.dataLayer;
});

describe("employer analytics", () => {
  it("queues events only while consent is current", () => {
    trackEmployerContact("phone");
    saveCookieConsent("rejected");
    trackEmployerSubmission("new_client_quote");

    localStorage.setItem("rd1CookieConsent", JSON.stringify({ status: "accepted", timestamp: 1 }));
    trackEmployerContact("whatsapp");

    expect(analyticsWindow.dataLayer).toBeUndefined();
  });

  it("separates contact clicks, new leads and existing client orders", () => {
    saveCookieConsent("accepted");
    trackEmployerContact("phone");
    trackEmployerContact("whatsapp");
    trackEmployerContact("web");
    trackEmployerSubmission("new_client_quote");
    trackEmployerSubmission("existing_client_order");
    trackEmployerSubmission("find_staff");

    expect(analyticsWindow.dataLayer).toEqual([
      { event: "employer_phone_click" },
      { event: "employer_whatsapp_click" },
      { event: "employer_enquiry_start" },
      { event: "employer_lead_submitted", enquiry_type: "new_client_quote" },
      { event: "employer_order_submitted", enquiry_type: "existing_client_order" },
      { event: "employer_lead_submitted", enquiry_type: "find_staff" },
    ]);
  });
});
