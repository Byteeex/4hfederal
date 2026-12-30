import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "Privacy Policy",
  "How 4H Morocco collects, uses, and shares personal information, including mobile information and SMS consent.",
  "/privacy-policy",
);

export default function PrivacyPage() {
  return (
    <section className="privacy-page">
      <div className="shell privacy-layout">
        <div>
          <span className="eyebrow eyebrow--gold">WEBSITE INFORMATION</span>
          <h1>Privacy Policy</h1>
        </div>
        <div className="privacy-content">
          <h2>Mobile Information Privacy</h2>
          <p>
            No mobile information will be shared with third parties or
            affiliates for marketing or promotional purposes.
          </p>
          <p>
            All other categories of personal information exclude text messaging
            originator opt-in data and consent; this information will not be
            shared with any third parties.
          </p>
          <p>
            Your phone number and your consent to receive SMS messages are used
            solely for communicating with you regarding the services you have
            requested.
          </p>

          <h2>Information We Collect</h2>
          <p>We may collect information including:</p>
          <ul>
            <li>Name</li>
            <li>Company name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Business information submitted through our website</li>
            <li>Information you voluntarily provide when contacting us</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul>
            <li>Respond to inquiries</li>
            <li>Provide requested services</li>
            <li>Send customer service communications</li>
            <li>Send SMS messages only when you have provided your consent</li>
            <li>Improve our website and customer experience</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>Sharing of Information</h2>
          <p>We do not sell your personal information.</p>
          <p>
            We may share information with trusted service providers that help us
            operate our business (such as hosting providers, CRM systems, or
            communication platforms) only as necessary to provide our services.
          </p>
          <p>
            However, mobile phone numbers and SMS opt-in consent are never
            shared with third parties or affiliates for marketing purposes.
          </p>

          <h2>Technical Information</h2>
          <p>
            Our hosting service may process routine server logs. This website
            does not use analytics cookies or advertising trackers.
          </p>

          <h2>Your Choices</h2>
          <p>You may:</p>
          <ul>
            <li>Reply STOP to unsubscribe from SMS communications.</li>
            <li>Reply HELP for assistance.</li>
            <li>
              <Link href="/contact">Contact us</Link> to update or remove your
              information.
            </li>
            <li>
              Request information regarding the personal information we
              maintain.
            </li>
          </ul>

          <nav className="legal-links" aria-label="Policy navigation">
            <Link href="/">Back to home</Link>
            <Link href="/privacy-policy" aria-current="page">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </nav>
        </div>
      </div>
    </section>
  );
}
