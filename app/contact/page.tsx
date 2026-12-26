import type { Metadata } from "next";
import { StartProjectButton } from "@/components/StartProjectButton";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact — Quantara Social",
  description:
    "Start a project with Quantara Social on WhatsApp or email.",
};

export default function ContactPage() {
  return (
    <main id="main" className="page">
      <section id="contact" className="block">
        <h2>Let’s talk.</h2>
        <p>
          Tell us about your brand. We’ll prepare a brief you can send on
          WhatsApp or email.
        </p>
        <StartProjectButton className="pill">Start a project</StartProjectButton>
        <a href={`https://wa.me/${contact.whatsapp}`}>WhatsApp</a>
      </section>
    </main>
  );
}
