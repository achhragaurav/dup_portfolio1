import type { PlatformId } from "./platforms";

export type PreviewId = "orvel" | "forma" | "samay" | "meridian" | "aveline";
interface Service {
  id: string;
  name: string;
  timing: string;
  description: string;
  deliverables: readonly string[];
  platforms: readonly PlatformId[];
  tools?: string;
  preview: { id: PreviewId; name: string; sector: string };
}

export const services = [
  {
    id: "web-design",
    name: "Web design",
    timing: "2–3 weeks",
    description: "I turn your story into a clear path through your website, from the first headline to the last click.",
    deliverables: ["Content map & wireframes", "Responsive page designs", "Type & color system", "Interactive prototype"],
    platforms: ["framer", "wix-studio"],
    tools: "Figma",
    preview: { id: "orvel", name: "Orvel", sector: "Architecture" },
  },
  {
    id: "development",
    name: "Development",
    timing: "2–4 weeks",
    description: "I build fast, accessible sites from finished designs and give your team a way to publish changes without a developer.",
    deliverables: ["Responsive components", "CMS setup", "Motion & interactions", "Browser & device testing"],
    platforms: ["astro", "next-js", "wordpress"],
    preview: { id: "forma", name: "Forma", sector: "Creative studio" },
  },
  {
    id: "ui-ux",
    name: "UI/UX",
    timing: "1–3 weeks",
    description: "I map the tasks people come to your product to do, then prototype and test the screens that get them there.",
    deliverables: ["User journeys", "Usability sessions", "Component library", "Developer handoff"],
    platforms: ["custom-code"],
    tools: "Figma",
    preview: { id: "samay", name: "Samay", sector: "Time tracking" },
  },
  {
    id: "e-commerce",
    name: "E-commerce",
    timing: "3–6 weeks",
    description: "I design storefronts where shoppers can compare products, see the details that matter and check out with confidence.",
    deliverables: ["Collection navigation", "Product page templates", "Cart & checkout setup", "Order flow testing"],
    platforms: ["shopify", "wordpress", "next-js"],
    preview: { id: "meridian", name: "Meridian", sector: "Audio equipment" },
  },
  {
    id: "care-support",
    name: "Care & support",
    timing: "Ongoing",
    description: "I look after your live site, fix issues and make small improvements as your content and customers change.",
    deliverables: ["Monthly site review", "Content updates", "Performance checks", "Fixes & refinements"],
    platforms: ["wordpress", "shopify", "framer", "astro", "next-js", "wix-studio", "custom-code"],
    preview: { id: "aveline", name: "Aveline Dental", sector: "Healthcare" },
  },
] as const satisfies readonly Service[];

export type ServiceId = (typeof services)[number]["id"];
export const numberLabel = (value: number) => String(value).padStart(2, "0");
