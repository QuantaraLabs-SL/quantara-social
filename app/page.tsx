import { Hero } from "@/components/Hero";
import { ServiceStrip } from "@/components/ServiceStrip";
import { ServicesList } from "@/components/ServicesList";
import { StartProjectButton } from "@/components/StartProjectButton";
import { WorkGallery } from "@/components/WorkGallery";
import { contact } from "@/lib/content";

export default function HomePage() {
  return (
    <main id="main">
      <Hero />
      <ServiceStrip />
      <section id="work" className="block">
        <div className="heading">
          <h2>
            Selected work<span>.</span>
          </h2>
          <p>
            Studio concepts exploring how a campaign can feel across food, sport
            and beauty.
          </p>
        </div>
        <WorkGallery />
      </section>
      <section className="block split" id="services">
        <div>
          <h2>
            What we do<span>.</span>
          </h2>
          <p>
            Bring us a launch, a slow sales month or a social feed that’s lost
            its voice.
          </p>
        </div>
        <ServicesList />
      </section>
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
      <section id="contact" className="block">
        <h2>Let’s talk.</h2>
        <StartProjectButton className="pill">Start a project</StartProjectButton>
        <a href={`https://wa.me/${contact.whatsapp}`}>WhatsApp</a>
      </section>
    </main>
  );
}
