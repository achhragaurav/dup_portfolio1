"use client";

import Image from "next/image";
import { useState } from "react";
import { media, type SlotId } from "@/data/media";

export function Media({ slot }: { slot: SlotId }) {
  const { file, fallback, alt } = media[slot];
  const [state, setState] = useState<"pending" | "ready" | "fallback" | "error">("pending");
  const useFile = file && state !== "fallback";
  if (state === "error") {
    return (
      <div className="unavailable" role="img" aria-label={alt}>
        <span>{slot === "hero" ? "✳" : "Preview unavailable"}</span>
      </div>
    );
  }
  return (
    <Image src={`/media/${useFile ? file : fallback}`} alt={alt} unoptimized fill
      loading={slot === "hero" ? "eager" : "lazy"} fetchPriority={slot === "hero" ? "high" : "auto"}
      onLoad={() => { if (state === "pending") setState("ready"); }}
      onError={() => setState(useFile ? "fallback" : "error")}
      className={slot === "hero" ? "object-contain" : "object-cover"} data-state={state} />
  );
}
