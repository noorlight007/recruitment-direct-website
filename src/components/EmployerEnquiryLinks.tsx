import Link from "next/link";

export default function EmployerEnquiryLinks() {
  return (
    <nav aria-label="Employer enquiries" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm font-semibold">
      <Link href="/hire-now-form?type=quote" data-employer-contact="web" className="underline underline-offset-4">
        Request a staffing quote
      </Link>
      <a href="tel:+441324613198" data-employer-contact="phone" className="underline underline-offset-4">
        Call 01324 613198
      </a>
      <a
        href="https://wa.me/447590882626"
        data-employer-contact="whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-4"
      >
        WhatsApp 07590 882626
      </a>
    </nav>
  );
}
