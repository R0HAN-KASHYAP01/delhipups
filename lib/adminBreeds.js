import { createClient } from "./supabase/server";

export const ADMIN_PAGE_SIZE = 15;

const TYPES = ["dog", "cat"];
const STATUSES = ["published", "draft"];
const SORTS = ["recent", "oldest", "az", "za", "popular"];

const first = (value) => (Array.isArray(value) ? value[0] : value);

// Turns raw URL search params into safe, known values
export function parseAdminBreedParams(searchParams = {}) {
  const type = first(searchParams.type);
  const status = first(searchParams.status);
  const sort = first(searchParams.sort);
  const page = parseInt(first(searchParams.page), 10);

  return {
    q: String(first(searchParams.q) ?? "").trim().slice(0, 100),
    type: TYPES.includes(type) ? type : "",
    status: STATUSES.includes(status) ? status : "",
    sort: SORTS.includes(sort) ? sort : "recent",
    page: Number.isFinite(page) ? Math.min(Math.max(page, 1), 10000) : 1,
  };
}

// One page of breeds for the admin list. Runs as the logged-in admin,
// so unpublished breeds are included.
export async function getAdminBreeds(params) {
  const supabase = await createClient();
  const from = (params.page - 1) * ADMIN_PAGE_SIZE;

  let query = supabase
    .from("breeds")
    .select(
      `id, animal_type, name, slug, is_published, is_featured, popularity,
       created_at, breed_images ( image_url, alt_text, is_primary, sort_order )`,
      { count: "exact" }
    );

  if (params.q) {
    const safeText = params.q.replace(/[\\%_]/g, "\\$&");
    query = query.ilike("name", `%${safeText}%`);
  }
  if (params.type) query = query.eq("animal_type", params.type);
  if (params.status === "published") query = query.eq("is_published", true);
  if (params.status === "draft") query = query.eq("is_published", false);

  switch (params.sort) {
    case "oldest":
      query = query.order("created_at", { ascending: true });
      break;
    case "az":
      query = query.order("name", { ascending: true });
      break;
    case "za":
      query = query.order("name", { ascending: false });
      break;
    case "popular":
      query = query
        .order("popularity", { ascending: false })
        .order("name", { ascending: true });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }
  query = query.order("id", { ascending: true });

  query = query.range(from, from + ADMIN_PAGE_SIZE - 1);

  const { data, count, error } = await query;

  if (error) {
    // Page number beyond the last page: fall back to page 1
    if (error.code === "PGRST103" && params.page > 1) {
      return getAdminBreeds({ ...params, page: 1 });
    }
    console.error("getAdminBreeds failed:", error.message);
    return { breeds: [], total: 0, page: params.page, error: true };
  }

  const breeds = data.map((row) => {
    const { breed_images, ...breed } = row;
    const image =
      [...(breed_images ?? [])].sort(
        (a, b) =>
          Number(b.is_primary) - Number(a.is_primary) ||
          a.sort_order - b.sort_order
      )[0] ?? null;
    return { ...breed, image };
  });

  return { breeds, total: count ?? breeds.length, page: params.page, error: false };
}