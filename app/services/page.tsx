import type { Metadata } from "next";
import { ServicesList } from "@/components/ServicesList";
import { StartProjectButton } from "@/components/StartProjectButton";

export const metadata: Metadata = {
  title: "Services — Quantara Social",
  description:
    "Social strategy, content production, paid media, brand identity and social management.",
};

export default function ServicesPage() {
  return (
    <main id="main" className="page">
      <section className="block split">
        <div>
          <h2>
            What we do<span>.</span>
          </h2>
          <p>
            Bring us a launch, a slow sales month or a social feed that’s lost
            its voice.
          </p>
          <div className="actions">
            <StartProjectButton className="pill">Start a project</StartProjectButton>
          </div>
        </div>
        <ServicesList />
      </section>
    </main>
  );
}
