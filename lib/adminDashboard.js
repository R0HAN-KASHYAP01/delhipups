import { createClient } from "./supabase/server";

// Counts rows. Returns null (shown as "—") if the request fails.
async function countRows(supabase, table, applyFilters) {
  let query = supabase
    .from(table)
    .select("id", { count: "exact", head: true });
  if (applyFilters) query = applyFilters(query);

  const { count, error } = await query;
  if (error) {
    console.error(`Dashboard count for ${table} failed:`, error.message);
    return null;
  }
  return count ?? 0;
}

// Everything the /admin overview shows. Runs as the logged-in admin,
// so RLS lets it see unpublished breeds and contact messages.
export async function getDashboardData() {
  const supabase = await createClient();

  const [
    dogs,
    dogsPublished,
    cats,
    catsPublished,
    images,
    unreadMessages,
    totalMessages,
    recentBreedsResult,
    recentMessagesResult,
  ] = await Promise.all([
    countRows(supabase, "breeds", (q) => q.eq("animal_type", "dog")),
    countRows(supabase, "breeds", (q) =>
      q.eq("animal_type", "dog").eq("is_published", true)
    ),
    countRows(supabase, "breeds", (q) => q.eq("animal_type", "cat")),
    countRows(supabase, "breeds", (q) =>
      q.eq("animal_type", "cat").eq("is_published", true)
    ),
    countRows(supabase, "breed_images"),
    countRows(supabase, "contact_messages", (q) => q.eq("is_read", false)),
    countRows(supabase, "contact_messages"),
    supabase
      .from("breeds")
      .select("id, animal_type, name, is_published, is_featured, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("contact_messages")
      .select("id, name, subject, is_read, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  if (recentBreedsResult.error) {
    console.error("Recent breeds failed:", recentBreedsResult.error.message);
  }
  if (recentMessagesResult.error) {
    console.error("Recent messages failed:", recentMessagesResult.error.message);
  }

  return {
    counts: {
      dogs,
      dogsPublished,
      cats,
      catsPublished,
      images,
      unreadMessages,
      totalMessages,
    },
    recentBreeds: recentBreedsResult.data ?? [],
    recentMessages: recentMessagesResult.data ?? [],
  };
}