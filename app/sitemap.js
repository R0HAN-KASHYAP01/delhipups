import { createPublicClient } from "../lib/supabase/public";

// Rebuilt at most once an hour
export const revalidate = 3600;

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

const STATIC_PAGES = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/dogs", priority: 0.9, changeFrequency: "weekly" },
  { path: "/cats", priority: 0.9, changeFrequency: "weekly" },
  { path: "/services", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.5, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
];

// Lists the static pages plus every PUBLISHED breed.
// The public client runs as a visitor, so RLS already hides drafts.
export default async function sitemap() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("breeds")
    .select("animal_type, slug, updated_at")
    .eq("is_published", true)
    .order("name");

  if (error) {
    console.error("sitemap failed:", error.message);
  }

  const staticEntries = STATIC_PAGES.map(
    ({ path, priority, changeFrequency }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency,
      priority,
    })
  );

  const breedEntries = (data ?? []).map((breed) => ({
    url: `${SITE_URL}/${breed.animal_type}s/${breed.slug}`,
    lastModified: breed.updated_at,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...breedEntries];
}