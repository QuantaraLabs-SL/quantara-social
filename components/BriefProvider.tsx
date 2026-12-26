"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { briefServices, contact } from "@/lib/content";

type BriefContextValue = {
  openBrief: (projectName?: string) => void;
};

const BriefContext = createContext<BriefContextValue | null>(null);

export function useBrief() {
  const value = useContext(BriefContext);
  if (!value) {
    throw new Error("useBrief must be used within BriefProvider");
  }
  return value;
}

export function BriefProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const [projectName, setProjectName] = useState<string | undefined>();
  const [status, setStatus] = useState("");
  const [goalError, setGoalError] = useState("");

  const openBrief = useCallback((name?: string) => {
    setProjectName(name);
    setStatus("");
    setGoalError("");
    document.querySelectorAll("dialog[open]").forEach((dialog) => {
      if (dialog !== dialogRef.current) (dialog as HTMLDialogElement).close();
    });
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setStatus("");
      setGoalError("");
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const brand = String(data.get("brand") ?? "").trim();
    const service = String(data.get("service") ?? "");
    const goal = String(data.get("goal") ?? "").trim();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as
      | HTMLButtonElement
      | null;

    if (!goal) {
      setGoalError("Please describe your goal.");
      setStatus("");
      (form.elements.namedItem("goal") as HTMLTextAreaElement | null)?.focus();
      return;
    }

    const text = encodeURIComponent(
      `Hi Quantara Social, I’m ${name} from ${brand}.\nInterest: ${service}\nGoal: ${goal}`,
    );
    const url =
      submitter?.value === "email"
        ? `mailto:${contact.email}?subject=Quantara%20Social%20project&body=${text}`
        : `https://wa.me/${contact.whatsapp}?text=${text}`;

    setGoalError("");
    setStatus(
      `Send the message in your app to finish. If it didn’t open, email ${contact.email} or message ${contact.whatsappDisplay}.`,
    );

    if (url.startsWith("mailto")) location.href = url;
    else window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <BriefContext.Provider value={{ openBrief }}>
      {children}
      <dialog
        ref={dialogRef}
        id="modal"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          ref={closeRef}
          className="close"
          type="button"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
        <div className="dialog-body">
          <h2 id={titleId}>
            Start a project<span>.</span>
          </h2>
          <p>
            Tell us about your brand. Choose where to send your brief, then
            review it in WhatsApp or your email app.
          </p>
          <form onSubmit={onSubmit}>
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={80}
                pattern=".*\S.*"
              />
            </label>
            <label>
              Brand or business
              <input
                name="brand"
                autoComplete="organization"
                required
                maxLength={100}
                pattern=".*\S.*"
              />
            </label>
            <label>
              What do you need?
              <select name="service" defaultValue="Help me decide">
                {briefServices.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
            </label>
            <label>
              What would you like to achieve?
              <textarea
                name="goal"
                required
                rows={3}
                maxLength={650}
                placeholder="We’re opening a second store and want more local enquiries."
                defaultValue={
                  projectName
                    ? `I’m interested in a project like ${projectName}. `
                    : ""
                }
                key={projectName ?? "blank"}
              />
            </label>
            {goalError ? <p role="alert">{goalError}</p> : null}
            <div className="actions">
              <button className="pill" value="wa">
                Open WhatsApp
              </button>
              <button className="outline" value="email">
                Open email
              </button>
            </div>
            <p role="status">{status}</p>
          </form>
        </div>
      </dialog>
    </BriefContext.Provider>
  );
}
