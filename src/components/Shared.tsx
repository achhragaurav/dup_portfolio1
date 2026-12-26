"use client";

import { ArrowUpRight, Check, Copy, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { useInquiry } from "./InquiryModal";

export function Availability() {
  return (
    <span className="availability inline-flex items-center gap-2.5">
      <span className="signal" data-open={siteConfig.availability.open} aria-hidden />
      {siteConfig.availability.label}
    </span>
  );
}

export function StartButton({
  className = "", label = "Start a project", beforeOpen,
}: { className?: string; label?: string; beforeOpen?: () => void }) {
  const { openInquiry } = useInquiry();
  return (
    <button className={`pill ${className}`} aria-haspopup="dialog"
      onClick={() => { beforeOpen?.(); openInquiry(); }}>
      {label} <ArrowUpRight size={19} strokeWidth={2} aria-hidden />
    </button>
  );
}

export function CopyEmail() {
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "manual">("idle");
  const label = useRef<HTMLSpanElement>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);

  async function copy() {
    clearTimeout(timeout.current);
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setStatus("copied");
    } catch {
      if (label.current) {
        const range = document.createRange();
        range.selectNodeContents(label.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus("manual");
    }
    timeout.current = setTimeout(() => setStatus("idle"), 3000);
  }

  return (
    <span className="copy-wrap relative inline-flex">
      <button className="copy-email inline-flex items-center gap-2" aria-label={`Copy email ${siteConfig.email}`}
        onClick={copy} disabled={status === "copying"} title="Copy email address">
        <span ref={label}>{siteConfig.email}</span>
        {status === "copied" ? <Check size={15} aria-hidden /> :
          status === "copying" ? <LoaderCircle className="motion-safe:animate-spin" size={15} aria-hidden /> :
            <Copy size={14} strokeWidth={1.8} aria-hidden />}
      </button>
      <span role="status" className="copy-status">
        {status === "copied" ? "Email copied" : status === "manual" ? "Select the address and copy manually" :
          status === "copying" ? "Copying…" : ""}
      </span>
    </span>
  );
}

export function Burst({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="26" height="26" aria-hidden viewBox="0 0 32 32" fill="none">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d="M16 0v32" strokeWidth="3.6" stroke="currentColor" transform={`rotate(${30 * i} 16 16)`} />
      ))}
    </svg>
  );
}
