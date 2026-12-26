export const categories = ["Marketing site", "Online store", "Custom"] as const;
export type Category = (typeof categories)[number];
export type Filter = "All" | Category;

interface Platform {
  id: string;
  name: string;
  categories: readonly Category[];
  description: string;
}

export const platforms = [
  { id: "framer", name: "Framer", categories: ["Marketing site"],
    description: "Launch a campaign quickly with expressive motion and visual editing." },
  { id: "wix-studio", name: "Wix Studio", categories: ["Marketing site", "Online store"],
    description: "Manage a service business, bookings and a small shop in one place." },
  { id: "astro", name: "Astro", categories: ["Marketing site", "Custom"],
    description: "Publish a fast, content-rich site with very little browser JavaScript." },
  { id: "wordpress", name: "WordPress", categories: ["Marketing site", "Online store"],
    description: "Give an editorial team a familiar CMS with room for WooCommerce." },
  { id: "shopify", name: "Shopify", categories: ["Online store"],
    description: "Run a product catalog, payments and fulfillment from a single dashboard." },
  { id: "custom-code", name: "Custom code", categories: ["Custom"],
    description: "Connect your own tools and data to an interface built around your workflow." },
  { id: "next-js", name: "Next.js", categories: ["Custom", "Online store"],
    description: "Build an interactive product or a custom storefront with account features." },
] as const satisfies readonly Platform[];

export type PlatformId = (typeof platforms)[number]["id"];

export function filterPlatforms(filter: Filter) {
  return platforms.filter((item: Platform) =>
    filter === "All" || item.categories.includes(filter),
  );
}

export const filters = (["All", ...categories] as const).map(name => ({
  name,
  count: filterPlatforms(name).length,
}));
