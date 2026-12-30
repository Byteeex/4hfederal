import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Terms & Conditions",
  "4H Morocco SMS consent, opt-out, and assistance terms.",
  "/terms-and-conditions",
);

export default function TermsPage() {
  return (
    <section className="privacy-page">
      <div className="shell privacy-layout">
        <div>
          <span className="eyebrow eyebrow--gold">WEBSITE INFORMATION</span>
          <h1>Terms &amp; Conditions</h1>
        </div>
        <div className="privacy-content">
          <h2>SMS Communications</h2>
          <p>
            4H Morocco sends SMS messages only when you have provided your
            consent. Your phone number and consent are used solely to
            communicate with you about the services you have requested.
          </p>
          <ul>
            <li>Reply STOP to unsubscribe from SMS communications.</li>
            <li>Reply HELP for assistance.</li>
          </ul>

          <nav className="legal-links" aria-label="Policy navigation">
            <Link href="/">Back to home</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions" aria-current="page">
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
