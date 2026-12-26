import type { Metadata } from "next";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "About — Quantara Social",
  description:
    "Quantara Social is the creative marketing team at Quantara Labs, based in Sri Lanka.",
};

export default function AboutPage() {
  return (
    <main id="main" className="page">
      <section id="about" className="block split">
        <h2>
          Our studio<span>.</span>
        </h2>
        <div>
          <h3>
            Based in Sri Lanka.
            <br />
            Working across borders.
          </h3>
          <p>
            Quantara Social is the creative marketing team at{" "}
            <a href={contact.labsUrl}>Quantara Labs</a>. Led by Janith
            Wijesekara, we bring strategy, production and campaign reporting
            together.
          </p>
          <p>
            We start with a conversation about your business, agree on a brief
            and budget, then make the first round of creative. Once it’s live, we
            use the response to shape the next round.
          </p>
        </div>
      </section>
    </main>
  );
}
