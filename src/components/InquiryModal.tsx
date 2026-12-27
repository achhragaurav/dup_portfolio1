"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, X } from "lucide-react";
import { services, type ServiceId } from "@/data/services";
import { platforms, type PlatformId } from "@/data/platforms";
import { siteConfig } from "@/data/siteConfig";
import styles from "./InquiryModal.module.css";

type InquiryOptions = { service?: ServiceId; platform?: PlatformId };
type InquiryActions = { openInquiry: (options?: InquiryOptions) => void };
type Draft = { subject: string; body: string };
type Errors = Partial<Record<"name" | "email" | "details", string>>;

const InquiryContext = createContext<InquiryActions | null>(null);

export function useInquiry() {
  const context = useContext(InquiryContext);
  if (!context) throw new Error("useInquiry requires an InquiryProvider.");
  return context;
}

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [options, setOptions] = useState<InquiryOptions | null>(null);
  const actions = useMemo<InquiryActions>(() => ({
    openInquiry: (preset = {}) => setOptions(preset),
  }), []);

  return (
    <InquiryContext.Provider value={actions}>
      {children}
      {options && <InquiryModal preset={options} onClose={() => setOptions(null)} />}
    </InquiryContext.Provider>
  );
}

function InquiryModal({ preset, onClose }: { preset: InquiryOptions; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    const panel = dialog.current;
    if (!panel) return;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    title.current?.focus({ preventScroll: true });
  }, [draft]);

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name")).trim();
    const emailField = form.elements.namedItem("email") as HTMLInputElement;
    const email = emailField.value.trim();
    const details = String(fields.get("details")).trim();
    const invalid: Errors = {};
    if (!name) invalid.name = "Enter your name.";
    if (!emailField.validity.valid || !email.split("@")[1]?.includes(".")) {
      invalid.email = "Enter a valid email address.";
    }
    if (!details) invalid.details = "Describe your project in a few words.";
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      const field = form.elements.namedItem(first);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    const service = services.find((item) => item.id === fields.get("service"))?.name;
    const platform = platforms.find((item) => item.id === fields.get("platform"))?.name;
    setDraft({
      subject: [service ?? "Project inquiry", platform, name].filter(Boolean).join(" — "),
      body: [
        "Hello,",
        "",
        details,
        "",
        `Service: ${service ?? "Not sure yet"}`,
        `Platform: ${platform ?? "No preference"}`,
        "",
        name,
        email,
      ].join("\n"),
    });
  }

  function validation(key: keyof Errors) {
    return {
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? `brief-${key}-error` : undefined,
      onInput: () => {
        if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
      },
    };
  }

  return (
    <dialog
      ref={dialog}
      className={styles.drawer}
      aria-labelledby="inquiry-title"
      aria-describedby="inquiry-intro"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className={styles.inner}>
        <div className={styles.header}>
          <span>Project inquiry</span>
          <button
            type="button"
            className={styles.close}
            aria-label="Close inquiry"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <h2 id="inquiry-title" ref={title} tabIndex={-1} className={styles.title}>
          {draft ? "Review your brief" : "Start a project"}
        </h2>
        <p className={styles.intro} id="inquiry-intro">
          {draft
            ? "Send this draft in your email app, or copy the brief and email it to the address below."
            : "Tell me a little about your project. You’ll review the brief before sending it from your email app."}
        </p>

        {/* Keep native field values available when returning from the review. */}
        <form className={styles.form} onSubmit={review} noValidate hidden={!!draft}>
          <label>
            Your name
            <input
              name="name" autoComplete="name" placeholder="Full name"
              required maxLength={80} {...validation("name")}
            />
            {errors.name && <span role="alert" id="brief-name-error">{errors.name}</span>}
          </label>
          <label>
            Email address
            <input
              name="email" type="email" autoComplete="email" placeholder="you@example.com"
              required maxLength={254} {...validation("email")}
            />
            {errors.email && <span role="alert" id="brief-email-error">{errors.email}</span>}
          </label>
          <div className={styles.choices}>
            <label>
              Service
              <select name="service" defaultValue={preset.service ?? ""}>
                <option value="">Not sure yet</option>
                {services.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            </label>
            <label>
              Platform
              <select name="platform" defaultValue={preset.platform ?? ""}>
                <option value="">No preference</option>
                {platforms.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
              </select>
            </label>
          </div>
          <label>
            Project details
            <textarea
              name="details" placeholder="What are you building, and when would you like to launch?"
              rows={4} required maxLength={900} {...validation("details")}
            />
            {errors.details && <span role="alert" id="brief-details-error">{errors.details}</span>}
          </label>
          <button type="submit" className={styles.primary}>
            Review brief <ArrowRight size={18} aria-hidden="true" />
          </button>
        </form>

        {draft && <Review draft={draft} onEdit={() => setDraft(null)} />}
      </div>
    </dialog>
  );
}

export function Review({ draft, onEdit }: { draft: Draft; onEdit: () => void }) {
  const message = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "manual">("idle");
  const href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;

  async function copy() {
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(draft.body);
      setStatus("copied");
    } catch {
      message.current?.focus();
      message.current?.select();
      setStatus("manual");
    }
  }

  return (
    <div className={styles.review}>
      <div>
        <p>To <strong>{siteConfig.email}</strong></p>
        <p>Subject <strong>{draft.subject}</strong></p>
      </div>
      <textarea value={draft.body} rows={10} ref={message} readOnly aria-label="Email draft" />
      <div className={styles.tools}>
        <button type="button" onClick={onEdit}>
          <ArrowLeft size={16} aria-hidden="true" /> Edit brief
        </button>
        <button type="button" disabled={status === "copying"} onClick={copy}>
          {status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {status === "copying" ? "Copying…" : status === "copied" ? "Copied" : "Copy brief"}
        </button>
      </div>
      <p role="status" className={styles.feedback}>
        {status === "manual" && "Clipboard unavailable. Use your device’s Copy command on the selected text."}
        {status === "copied" && "Brief copied to your clipboard."}
      </p>
      <a className={styles.primary} href={href}>
        Open email app <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </div>
  );
}
