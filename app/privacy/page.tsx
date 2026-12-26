import type { Metadata } from "next";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy — Quantara Social",
  description:
    "How Quantara Social handles project briefs sent through WhatsApp or email.",
};

export default function PrivacyPage() {
  return (
    <main id="main" className="page">
      <section className="block">
        <h2>
          Privacy<span>.</span>
        </h2>
        <p>
          This page prepares your project brief in your browser. Choosing
          WhatsApp passes your brief to WhatsApp in a link. Choosing email opens
          a draft in your email app. You decide whether to send it.
        </p>
        <p>
          We use messages you send to respond to your enquiry and discuss your
          project. Avoid including confidential details. Your messaging or email
          provider handles information under its own privacy policy.
        </p>
        <p>
          Questions about your information?{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </section>
    </main>
  );
}
