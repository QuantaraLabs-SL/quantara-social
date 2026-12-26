import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { StartProjectButton } from "@/components/StartProjectButton";
import { campaigns, getCampaign } from "@/lib/content";

export function generateStaticParams() {
  return campaigns.map((campaign) => ({ slug: campaign.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const campaign = getCampaign(slug);
  if (!campaign) return { title: "Work — Quantara Social" };
  return {
    title: `${campaign.name} — Quantara Social`,
    description: campaign.idea,
  };
}

async function CaseDetails({
  params,
}: {
  params: PageProps<"/work/[slug]">["params"];
}) {
  const { slug } = await params;
  const campaign = getCampaign(slug);
  if (!campaign) notFound();

  return (
    <section className="block split">
      <img
        className="case-visual"
        src={campaign.image}
        alt={campaign.imageAlt}
      />
      <div>
        <small>Studio concept · {campaign.name}</small>
        <h2>
          {campaign.name}
          <span>.</span>
        </h2>
        <h3>{campaign.title}</h3>
        <p>{campaign.idea}</p>
        <p>
          <strong>How we’d test it</strong>
        </p>
        <p>{campaign.test}</p>
        <div className="actions">
          <StartProjectButton className="pill" projectName={campaign.name}>
            Discuss a similar project
          </StartProjectButton>
          <Link className="outline" href="/work">
            Back to work
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function CasePage({ params }: PageProps<"/work/[slug]">) {
  return (
    <main id="main" className="page">
      <Suspense
        fallback={
          <section className="block split">
            <div className="case-visual" />
            <div>
              <h2>
                Work<span>.</span>
              </h2>
            </div>
          </section>
        }
      >
        <CaseDetails params={params} />
      </Suspense>
    </main>
  );
}
