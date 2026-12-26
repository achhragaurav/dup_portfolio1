import manifest from "../../public/media/manifest.json";
import type { PreviewId } from "./services";

export type SlotId = "hero" | PreviewId;
export type MediaSlot = { file: string | null; fallback: string; alt: string };
export const media: Record<SlotId, MediaSlot> = manifest;
