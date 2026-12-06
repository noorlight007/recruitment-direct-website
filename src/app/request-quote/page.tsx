import { redirect } from "next/navigation";

export default function RequestQuoteRedirectPage() {
  redirect("/hire-now-form?type=quote");
}
