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

    const commands = analyticsWindow.dataLayer?.map((entry) => Array.from(entry as ArrayLike<unknown>));
    const expectedDestination = { send_to: "G-Q6Z221Z9M8" };

    expect(commands).toEqual([
      ["js", expect.any(Date)],
      ["config", "G-Q6Z221Z9M8"],
      ["event", "employer_phone_click", expectedDestination],
      ["event", "employer_whatsapp_click", expectedDestination],
      ["event", "employer_enquiry_start", expectedDestination],
      ["event", "generate_lead", { ...expectedDestination, enquiry_type: "new_client_quote" }],
      ["event", "employer_order_submitted", { ...expectedDestination, enquiry_type: "existing_client_order" }],
      ["event", "generate_lead", { ...expectedDestination, enquiry_type: "find_staff" }],
    ]);
  });
});
