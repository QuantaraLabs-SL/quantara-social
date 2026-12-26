"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { StartProjectButton } from "@/components/StartProjectButton";
import { campaigns, type Campaign } from "@/lib/content";

export function WorkGallery({
  modal = true,
}: {
  modal?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Campaign | null>(null);

  function openCase(campaign: Campaign) {
    setActive(campaign);
    dialogRef.current?.showModal();
  }

  function closeCase() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  return (
    <>
      <div className="gallery">
        {campaigns.map((campaign) =>
          modal ? (
            <button
              key={campaign.slug}
              type="button"
              onClick={() => openCase(campaign)}
            >
              <div>
                <img src={campaign.image} alt={campaign.imageAlt} />
                <span>View concept</span>
              </div>
              <strong>{campaign.name}</strong>
              <small>{campaign.kicker}</small>
            </button>
          ) : (
            <Link key={campaign.slug} href={`/work/${campaign.slug}`}>
              <div>
                <img src={campaign.image} alt={campaign.imageAlt} />
                <span>View concept</span>
              </div>
              <strong>{campaign.name}</strong>
              <small>{campaign.kicker}</small>
            </Link>
          ),
        )}
      </div>
      {modal ? (
        <dialog
          ref={dialogRef}
          aria-labelledby="case-title"
          onClose={() => setActive(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <button
            className="close"
            type="button"
            aria-label="Close"
            onClick={closeCase}
          >
            ×
          </button>
          <div className="dialog-body">
            {active ? (
              <>
                <img src={active.image} alt={active.modalAlt} />
                <small>Studio concept · {active.name}</small>
                <h3 id="case-title">{active.title}</h3>
                <p>{active.idea}</p>
                <strong>How we’d test it</strong>
                <p>{active.test}</p>
                <div className="actions">
                  <StartProjectButton className="pill" projectName={active.name}>
                    Discuss a similar project
                  </StartProjectButton>
                  <Link
                    className="outline"
                    href={`/work/${active.slug}`}
                    onClick={closeCase}
                  >
                    Open case page
                  </Link>
                </div>
              </>
            ) : null}
          </div>
        </dialog>
      ) : null}
    </>
  );
}
