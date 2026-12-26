import type { Metadata } from "next";
import { WorkGallery } from "@/components/WorkGallery";

export const metadata: Metadata = {
  title: "Work — Quantara Social",
  description:
    "Studio concepts exploring how a campaign can feel across food, sport and beauty.",
};

export default function WorkPage() {
  return (
    <main id="main" className="page">
      <section className="block">
        <div className="heading">
          <h2>
            Selected work<span>.</span>
          </h2>
          <p>
            Studio concepts exploring how a campaign can feel across food, sport
            and beauty.
          </p>
        </div>
        <WorkGallery modal={false} />
      </section>
    </main>
  );
}
